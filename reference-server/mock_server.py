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
MANAGER = None   # set of Finances business ids when the server runs with --manager (simulates a signed-in manager)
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
        biz = [{k: b.get(k) for k in ("id", "name", "color", "cat", "fin")} for b in data.get("biz", []) if b.get("fin") in MANAGER]
        cats = [c for c in data.get("cats", []) if any(b["cat"] == c["id"] for b in biz)]
        return {"v": 3, "cats": cats, "biz": biz, "projects": [], "trash": [], "team": {"members": []}}
    if path == "wsg/main":
        return {"rate": data.get("rate", 10), "years": data.get("years", []), "spaces": [x for x in data.get("spaces", []) if x["id"] in MANAGER], "debts": [], "cats": []}
    if re.match(r"^wsg/y\d{4}$", path):
        return {"entries": [e for e in data.get("entries", []) if e.get("s") in MANAGER]}
    return None


def mgr_merge(path, cur, new):
    """A manager's write only changes his own businesses; everything else is kept as it is on the server."""
    cur = cur or {}
    if path == "wsg/main":
        out = dict(cur); sp = {x["id"]: x for x in new.get("spaces", []) if x["id"] in MANAGER}
        out["spaces"] = [dict(x, projects=sp[x["id"]].get("projects", x.get("projects", []))) if x["id"] in sp else x for x in cur.get("spaces", [])]
        out["years"] = sorted(set(cur.get("years", [])) | set(new.get("years", [])))
        return out
    mine = [dict(e, by="manager") for e in new.get("entries", []) if e.get("s") in MANAGER]
    return {"entries": [e for e in cur.get("entries", []) if e.get("s") not in MANAGER] + mine}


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
        user = {"id": "m1", "name": "Omar", "role": "manager"} if MANAGER else {"id": "owner", "name": "Karim", "role": "owner"}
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
            data = json.loads(self.body() or b"{}").get("data")
            if MANAGER is not None:
                if not (path == "wsg/main" or re.match(r"^wsg/y\d{4}$", path)):
                    return self.send_json(403, {"code": "forbidden", "message": "Managers only change Finances"})
                data = mgr_merge(path, (DOCS.get(path) or {}).get("data"), data or {})
            DOCS[path] = {"data": data, "version": next_version()}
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
    a = ap.parse_args()
    STORE = a.store
    if a.store and os.path.exists(a.store):
        DOCS.update(json.load(open(a.store)))
        VERSION[0] = max([v["version"] for v in DOCS.values()] + [0])
    if a.manager:
        MANAGER = set(x for x in a.manager.split(",") if x)
    if a.data:
        j = json.load(open(a.data, encoding="utf-8"))
        DOCS["ws/meta"] = {"data": j["meta"], "version": next_version()}
        for k, v in (j.get("docs") or {}).items():
            if PATH_RE.match(k):
                DOCS[k] = {"data": v, "version": next_version()}
    print("Karim's Workspace reference server on http://localhost:%d/" % a.port)
    ThreadingHTTPServer(("127.0.0.1", a.port), H).serve_forever()
