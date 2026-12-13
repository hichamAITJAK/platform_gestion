"""Reference server — the smallest working version of the API in docs/03-API.md.

It is NOT the production backend (no login, no users, everything in memory). It exists so the
developer can see the exact contract the front-end expects, and run the real app against it:

    python3 mock_server.py            # then open http://localhost:8765/
    python3 mock_server.py --data backup.json   # start from a Backup file downloaded in the workspace

Python 3.10+ standard library only.
"""
import json, os, re, sys, secrets, time, argparse
from email.parser import BytesParser
from email.policy import default as email_default
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

HERE = os.path.dirname(os.path.abspath(__file__))
FRONT = os.path.join(HERE, "..", "frontend")
DOCS = {}        # path -> {"data": obj, "version": int}
ASSETS = {}      # id -> {"bytes": b, "type": str, "created": float}
VERSION = [0]
HISTORY = {}     # path -> {version: data}: what each version contained (the base of a 3-way merge)
MANAGER = None   # set of Finances business ids when the server runs with --manager (simulates a signed-in manager)
MID = "u_omar"   # the signed-in manager's ws/meta.team.members[].id (the server stamps it as entries[].by)
MANAGER_RO = set()  # --manager-ro: businesses this user may only LOOK at (a "partner")
PASSWORDS = {}   # POST /api/team/password: member_id -> {email, hash} (a real server stores a bcrypt hash in users.password)
VIS = lambda: (MANAGER or set()) | MANAGER_RO  # what the manager may read
STORE = None     # optional JSON file to keep the documents between runs
PATH_RE = re.compile(r"^ws[a-z]?/[A-Za-z0-9_-]{1,64}$")   # ws/meta, wst/main, wsp/<id>, wsg/y2026 ...


def portal_view(tok, path):
    """What a portal visitor may read (docs/04-SECURITY.md, "Portals"). Returns (allowed, data)."""
    meta = (DOCS.get("ws/meta") or {}).get("data") or {}
    x = next((p for p in meta.get("portals", []) if p.get("token") == tok), None)
    if not x:
        return (path == "ws/meta", {"v": 3, "cats": [], "biz": [], "projects": [], "trash": [], "team": {"members": []}, "portals": []})
    m = {"v": 3, "cats": [], "biz": [], "projects": [], "trash": [], "team": {"members": []}, "portals": [x], "portalBase": meta.get("portalBase")}
    allowed = set()
    if x.get("on"):
        if x["kind"] == "project":
            pr = next((q for q in meta.get("projects", []) if q["id"] == x["ref"] and not q.get("archived")), None)
            if pr:
                m["projects"] = [pr]; m["biz"] = [b for b in meta.get("biz", []) if b["id"] == pr.get("biz")]
                allowed |= {"wsp/" + pg["id"] for pg in pr.get("pages", [])}
        elif x["kind"] == "board":
            vb = (DOCS.get("wsv/main") or {}).get("data") or {}
            bs = [b for b in vb.get("boards", []) if b["id"] == x["ref"] and not b.get("biz")]
            if bs:
                allowed.add("wsv/" + x["ref"])
                allowed |= {"wsv/%s-%s" % (x["ref"], sh["id"]) for sh in bs[0].get("sheets", []) if sh.get("id")}  # extra diagram sheets of the board
                if path == "wsv/main": return (True, {"boards": bs})
        elif x["kind"] in ("lib", "bp"):
            lb = (DOCS.get("wsy/main") or {}).get("data") or {}
            if x["kind"] == "lib":
                its = [i for i in lb.get("items", []) if i["id"] == x["ref"]]; bps = []
            else:
                bps = [b for b in lb.get("bps", []) if b["id"] == x["ref"]]
                refs = {r["ref"] for b in bps for r in b.get("rows", []) if r.get("t") == "it"}
                its = [i for i in lb.get("items", []) if i["id"] in refs]
            allowed |= {"wsy/" + i["id"] for i in its}
            if path == "wsy/main": return (True, {"items": its, "bps": bps})
        elif x["kind"] == "note":
            nb = (DOCS.get("wsn/main") or {}).get("data") or {}
            for bk in nb.get("books", []):
                pg = next((q for q in bk.get("pages", []) if q["id"] == x["ref"]), None)
                if pg:
                    allowed.add("wsn/" + x["ref"])
                    if path == "wsn/main": return (True, {"books": [{"id": bk["id"], "name": bk.get("name", ""), "pages": [pg]}], "quick": []})
                    break
        elif x["kind"] == "sheet":
            dw = (DOCS.get("wsd/main") or {}).get("data") or {}
            sh = [h for h in dw.get("sheets", []) if h["id"] == x["ref"]]
            if sh:
                allowed.add("wsd/" + x["ref"])
                if path == "wsd/main": return (True, {"sheets": sh})
    if path == "ws/meta": return (True, m)
    if path in allowed: return (True, (DOCS.get(path) or {}).get("data"))
    return (False, None)


def persist():
    if STORE:
        json.dump({k: v for k, v in DOCS.items()}, open(STORE, "w"))


def mgr_view(path, data):
    """What a manager may read (docs/04-SECURITY.md, "Managers"). None = not allowed."""
    if data is None:
        return None
    if path == "ws/meta":
        biz = [{k: b.get(k) for k in ("id", "name", "color", "cat", "fin")} for b in data.get("biz", []) if b.get("fin") in VIS()]
        cats = [c for c in data.get("cats", []) if any(b["cat"] == c["id"] for b in biz)]
        return {"v": 3, "cats": cats, "biz": biz, "projects": [], "trash": [], "team": {"members": []}}
    if path == "wsg/main":
        return {"rate": data.get("rate", 10), "years": data.get("years", []), "spaces": [x for x in data.get("spaces", []) if x["id"] in VIS()], "debts": [], "cats": []}
    if re.match(r"^wsg/y\d{4}$", path):
        return {"entries": [e for e in data.get("entries", []) if e.get("s") in VIS()]}
    return None


def mgr_merge(path, cur, new):
    """A manager's write only changes his own businesses; everything else is kept as it is on the server."""
    cur = cur or {}
    if path == "wsg/main":
        out = dict(cur); sp = {x["id"]: x for x in new.get("spaces", []) if x["id"] in MANAGER}
        out["spaces"] = [dict(x, projects=sp[x["id"]].get("projects", x.get("projects", []))) if x["id"] in sp else x for x in cur.get("spaces", [])]
        out["years"] = sorted(set(cur.get("years", [])) | set(new.get("years", [])))
        return out
    old = {e["id"]: e for e in cur.get("entries", [])}
    mine = [dict(e, by=old[e["id"]]["by"]) if e["id"] in old and old[e["id"]].get("by") else ({k: v for k, v in e.items() if k != "by"} if e["id"] in old else dict(e, by=MID))
            for e in new.get("entries", []) if e.get("s") in MANAGER]
    return {"entries": [e for e in cur.get("entries", []) if e.get("s") not in MANAGER] + mine}


YEAR_RE = re.compile(r"^wsg/y\d{4}$")


def merge_entries(base, cur, new, allowed=None, by=None):
    """3-way merge of a Finances year doc by entry id (docs/04, "Several people writing").
    base = what the writer's page had (the version it sent as `base`), cur = the server now, new = what it sends.
    Keeps entries others added meanwhile; applies only what this writer added, changed or removed.
    allowed = the manager's business ids (None = owner: everything)."""
    bm = {e["id"]: e for e in (base or {}).get("entries", [])}
    nm = {e["id"]: e for e in (new or {}).get("entries", [])}
    ok = (lambda e: True) if allowed is None else (lambda e: e.get("s") in allowed)
    out = {e["id"]: e for e in (cur or {}).get("entries", [])}
    for i, e in nm.items():
        if ok(e) and (i not in bm or e != bm[i]):
            if by:  # "by" = who ADDED the entry: stamped once, never changed by a later edit
                was = out.get(i) or bm.get(i)
                e = dict(e, by=was["by"]) if was and was.get("by") else (dict(e) if was else dict(e, by=by))
                if was and not was.get("by"): e.pop("by", None)
            out[i] = e
    for i, e in bm.items():
        if i not in nm and ok(e):
            out.pop(i, None)
    return {**(cur or {}), "entries": list(out.values())}


def next_version():
    VERSION[0] += 1
    return VERSION[0]


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send_json(self, code, obj):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        return self.rfile.read(n) if n else b""

    def page(self):
        html = open(os.path.join(FRONT, "index.html"), encoding="utf-8").read()
        user = {"id": 2, "mid": MID, "name": "Omar", "role": "manager", "ro": sorted(MANAGER_RO)} if MANAGER is not None else {"id": "owner", "name": "Karim", "role": "owner"}
        inject = '<meta name="csrf-token" content="dev"><meta name="ws-user" content=\'' + json.dumps(user) + '\'><script src="/claude-shim.js"></script>'
        html = html.replace("<head>", "<head>" + inject, 1)
        b = html.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        p = self.path.split("?")[0]
        if p == "/" or p.startswith("/portal/"):
            return self.page()
        if p == "/claude-shim.js":
            b = open(os.path.join(FRONT, "claude-shim.js"), "rb").read()
            self.send_response(200); self.send_header("Content-Type", "application/javascript"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
        if p.startswith("/_blob/"):
            a = ASSETS.get(p[7:])
            if not a:
                return self.send_json(404, {"code": "not_found"})
            self.send_response(200); self.send_header("Content-Type", a["type"] or "application/octet-stream"); self.send_header("Content-Length", str(len(a["bytes"]))); self.end_headers(); self.wfile.write(a["bytes"]); return
        mt = re.match(r"^/api/portal/([A-Za-z0-9]{24})/docs/(.+)$", p)
        if mt:
            ok, data = portal_view(mt.group(1), mt.group(2))
            return self.send_json(200, {"path": mt.group(2), "data": data if ok else None, "version": 1})
        if p == "/api/docs":
            c = (self.path.split("collection=", 1) + [""])[1].split("&")[0]
            out = [{"id": k.split("/", 1)[1], "data": v["data"]} for k, v in DOCS.items() if k.split("/", 1)[0] == c and v["data"] is not None]
            return self.send_json(200, {"docs": out})
        if p.startswith("/api/docs/"):
            path = p[10:]
            if not PATH_RE.match(path):
                return self.send_json(400, {"code": "bad_path"})
            d = DOCS.get(path)
            data = d["data"] if d else None
            if MANAGER is not None:
                data = mgr_view(path, data)
            return self.send_json(200, {"path": path, "data": data, "version": d["version"] if d else 0})
        if p == "/api/assets":
            tot = sum(len(a["bytes"]) for a in ASSETS.values())
            return self.send_json(200, {"assets": [{"id": k, "bytes": len(a["bytes"]), "type": a["type"], "created": a["created"]} for k, a in ASSETS.items()], "usage": {"bytes": tot, "maxBytes": 5 * 1024 ** 3}})
        if p == "/api/me":
            return self.send_json(200, {"id": "owner", "name": "Karim", "role": "owner"})
        self.send_json(404, {"code": "not_found"})

    def do_POST(self):
        p = self.path.split("?")[0]
        if p == "/api/team/password":  # owner only: set or change a team user's password (docs/03)
            if MANAGER is not None:
                return self.send_json(403, {"code": "forbidden", "message": "Only the owner sets passwords"})
            j = json.loads(self.body() or b"{}")
            if len(j.get("password") or "") < 8:
                return self.send_json(422, {"code": "weak_password", "message": "The password needs at least 8 characters"})
            if not j.get("member_id") or "@" not in (j.get("email") or ""):
                return self.send_json(422, {"code": "bad_user", "message": "member_id and e-mail are needed"})
            import hashlib
            PASSWORDS[j["member_id"]] = {"email": j["email"].lower(), "hash": hashlib.sha256(j["password"].encode()).hexdigest()}
            return self.send_json(200, {"ok": True})
        if re.match(r"^/api/portal/[A-Za-z0-9]{24}/docs/poll$", p):
            return self.send_json(200, {"changed": []})
        if p == "/api/docs/poll":
            q = json.loads(self.body() or b"{}").get("paths", {})
            changed = []
            for path, ver in q.items():
                d = DOCS.get(path)
                cur = d["version"] if d else 0
                if cur != ver:
                    data = d["data"] if d else None
                    if MANAGER is not None:
                        data = mgr_view(path, data)
                    changed.append({"path": path, "data": data, "version": cur})
            return self.send_json(200, {"changed": changed})
        if p == "/api/assets":
            ctype = self.headers.get("Content-Type", "")
            raw = self.body()
            msg = BytesParser(policy=email_default).parsebytes(b"Content-Type: " + ctype.encode() + b"\r\n\r\n" + raw)
            f, typ = None, ""
            for part in msg.iter_parts():
                name = part.get_param("name", header="content-disposition")
                if name == "file":
                    f = part.get_payload(decode=True); typ = typ or part.get_content_type()
                elif name == "type":
                    typ = part.get_payload(decode=True).decode()
            if f is None:
                return self.send_json(422, {"code": "no_file"})
            if len(f) > 20 * 1024 ** 2:
                return self.send_json(413, {"code": "too_large", "message": "Files are limited to 20 MB"})
            aid = secrets.token_urlsafe(24)
            ASSETS[aid] = {"bytes": f, "type": typ, "created": time.time()}
            return self.send_json(201, {"id": aid})
        self.send_json(404, {"code": "not_found"})

    def do_PUT(self):
        p = self.path.split("?")[0]
        if p.startswith("/api/docs/"):
            path = p[10:]
            if not PATH_RE.match(path):
                return self.send_json(400, {"code": "bad_path"})
            j = json.loads(self.body() or b"{}")
            data, base = j.get("data"), j.get("base")
            cur = DOCS.get(path)
            stale = cur is not None and base is not None and base != cur["version"]
            if MANAGER is not None:
                if not (path == "wsg/main" or YEAR_RE.match(path)):
                    return self.send_json(403, {"code": "forbidden", "message": "Managers only change Finances"})
                if YEAR_RE.match(path) and base in HISTORY.get(path, {}):
                    data = merge_entries(HISTORY[path][base], (cur or {}).get("data"), data or {}, MANAGER, MID)
                else:
                    data = mgr_merge(path, (cur or {}).get("data"), data or {})
            elif stale and YEAR_RE.match(path) and base in HISTORY.get(path, {}):
                data = merge_entries(HISTORY[path][base], cur["data"], data or {})
            DOCS[path] = {"data": data, "version": next_version()}
            h = HISTORY.setdefault(path, {}); h[DOCS[path]["version"]] = data
            for v in sorted(h)[:-200]: del h[v]
            persist()
            out = mgr_view(path, data) if MANAGER is not None else data
            return self.send_json(200, {"path": path, "data": out, "version": DOCS[path]["version"]})
        self.send_json(404, {"code": "not_found"})

    def do_DELETE(self):
        p = self.path.split("?")[0]
        if p.startswith("/api/docs/"):
            path = p[10:]
            if MANAGER is not None:
                return self.send_json(403, {"code": "forbidden"})
            DOCS[path] = {"data": None, "version": next_version()}
            persist()
            return self.send_json(200, {"path": path, "version": DOCS[path]["version"]})
        if p.startswith("/api/assets/"):
            ASSETS.pop(p[12:], None)
            self.send_response(204); self.end_headers(); return
        self.send_json(404, {"code": "not_found"})


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--data", help="a Backup .json downloaded from the workspace")
    ap.add_argument("--store", help="keep the documents in this JSON file between runs")
    ap.add_argument("--manager", help="act as a manager who has these Finances business ids (comma separated)")
    ap.add_argument("--member-id", default="u_omar", help="with --manager: the manager's ws/meta.team.members[].id")
    ap.add_argument("--manager-ro", help="with --manager: businesses this manager may only look at (partner), comma separated")
    a = ap.parse_args()
    STORE = a.store
    if a.store and os.path.exists(a.store):
        DOCS.update(json.load(open(a.store)))
        VERSION[0] = max([v["version"] for v in DOCS.values()] + [0])
    if a.manager is not None:
        MANAGER = set(x for x in a.manager.split(",") if x)
    MID = a.member_id
    if a.manager_ro:
        MANAGER_RO = set(x for x in a.manager_ro.split(",") if x) - (MANAGER or set())
        if MANAGER is None: MANAGER = set()
    if a.data:
        j = json.load(open(a.data, encoding="utf-8"))
        DOCS["ws/meta"] = {"data": j["meta"], "version": next_version()}
        for k, v in (j.get("docs") or {}).items():
            if PATH_RE.match(k):
                DOCS[k] = {"data": v, "version": next_version()}
    for k, v in DOCS.items():
        HISTORY.setdefault(k, {})[v["version"]] = v["data"]
    print("Karim's Workspace reference server on http://localhost:%d/" % a.port)
    ThreadingHTTPServer(("127.0.0.1", a.port), H).serve_forever()
