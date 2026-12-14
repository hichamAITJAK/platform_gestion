/* claude-shim.js — Karim's Workspace on its own server.
   The app (index.html) was built on Claude's artifact platform and talks to storage only through
   window.claude.use("db" | "assets" | "downloads"). This file gives it the same three objects, backed by
   the Laravel API described in docs/03-API.md. Load it in <head> BEFORE the app's own <script>:
     <meta name="csrf-token" content="{{ csrf_token() }}">
     <script src="/claude-shim.js"></script>
   Nothing else in the app has to change for the owner. Managers and portals need the small changes
   listed in docs/08-FRONTEND-CHANGES.md. */
(() => {
  "use strict";
  // Portal visitors open /portal/<24-char token>: read-only, only what that portal shows
  // (an editable note portal may save its note: the server checks and cleans it).
  const PT = (location.pathname.match(/^\/portal\/([A-Za-z0-9]{24})\/?$/) || [])[1] || null;
  const API = PT ? "/api/portal/" + PT : "/api";
  if (PT) { document.documentElement.dataset.portal = "1"; if (location.hash !== "#portal/" + PT) history.replaceState(null, "", "#portal/" + PT); }

  const csrf = () => (document.querySelector('meta[name="csrf-token"]') || {}).content || "";
  const fail = (code, message) => { const e = new Error(message || code); e.code = code; return e; };
  const enc = p => p.split("/").map(encodeURIComponent).join("/");
  const copy = v => v == null ? v : JSON.parse(JSON.stringify(v));

  async function req(method, url, body, isForm) {
    const headers = { Accept: "application/json", "X-CSRF-TOKEN": csrf(), "X-Requested-With": "XMLHttpRequest" };
    if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";
    let r;
    try { r = await fetch(url, { method, credentials: "same-origin", headers, body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined }); }
    catch (e) { throw fail("network", "No connection"); }
    if (r.status === 401 && !PT) { location.href = "/login"; throw fail("unauthenticated"); }
    if (!r.ok) { let j = {}; try { j = await r.json(); } catch (e) {} throw fail(j.code || "http_" + r.status, j.message); }
    return r.status === 204 ? null : r.json();
  }

  /* ---------- db: documents addressed by "collection/id" (e.g. "ws/meta", "wst/main", "wsp/abc123") ---------- */
  // The app subscribes with onSnapshot. Here one batch request polls every open document (4 s, 15 s when the tab is hidden).
  const subs = new Map(); // path -> { ver, data, cbs:Set }
  const vers = new Map(); // path -> the version whose content this page holds (also for documents it writes without watching)
  let timer = null;
  const snap = d => ({ exists: d != null, data: () => copy(d) ?? undefined, metadata: { hasPendingWrites: false, fromCache: false } });
  const fire = (path, s) => s.cbs.forEach(cb => { try { cb(snap(s.data)); } catch (e) { console.error(e); } });
  function schedule() { if (!timer && subs.size) timer = setTimeout(poll, document.hidden ? 15000 : 4000); }
  async function poll() {
    timer = null; if (!subs.size) return;
    const paths = {}; subs.forEach((s, p) => { if (s.ver !== undefined) paths[p] = s.ver; });
    try {
      const r = await req("POST", API + "/docs/poll", { paths });
      (r.changed || []).forEach(c => { const s = subs.get(c.path); if (!s) return; s.ver = c.version; s.data = c.data; fire(c.path, s); });
    } catch (e) { /* keep polling; the app shows its own "not saved" state on write errors */ }
    schedule();
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { clearTimeout(timer); timer = null; poll(); } });

  const db = {
    doc(path) {
      return {
        onSnapshot(next, error) {
          let s = subs.get(path); const first = !s;
          if (!s) { s = { ver: undefined, data: null, cbs: new Set() }; subs.set(path, s); }
          s.cbs.add(next);
          if (first) req("GET", API + "/docs/" + enc(path)).then(r => { s.ver = r.version; s.data = r.data; fire(path, s); schedule(); }).catch(e => { error && error(e); });
          else if (s.ver !== undefined) setTimeout(() => next(snap(s.data)), 0);
          return () => { s.cbs.delete(next); if (!s.cbs.size) subs.delete(path); };
        },
        async set(obj) {
          // In a portal the server refuses every save (403 read_only), except the note of an editable note portal.
          const s0 = subs.get(path), b0 = s0 && s0.ver != null ? s0.ver : vers.has(path) ? vers.get(path) : null;
          const r = await req("PUT", API + "/docs/" + enc(path), { data: obj, base: b0 }); // base = the version this page last had: the server merges Finances entries written by others meanwhile (docs/04)s Finances entries)
          const s = subs.get(path);
          const changed = JSON.stringify(r.data) !== JSON.stringify(obj);
          if (s) { s.ver = r.version; vers.set(path, r.version); s.data = r.data; if (changed) fire(path, s); } // the page gets the merged document
          else if (!changed) vers.set(path, r.version); // not watched: if the server merged, keep the old base so the next save still merges correctly
        },
        async delete() {
          if (PT) throw fail("read_only");
          const r = await req("DELETE", API + "/docs/" + enc(path));
          const s = subs.get(path); if (r) vers.set(path, r.version); if (s) { s.data = null; s.ver = r && r.version; }
        }
      };
    },
    collection(c) {
      return { async get() { const r = await req("GET", API + "/docs?collection=" + encodeURIComponent(c)); return { docs: (r.docs || []).map(d => ({ id: d.id, data: () => copy(d.data) })) }; } };
    }
  };

  /* ---------- assets: uploaded files, served back at /_blob/<id> ---------- */
  const assets = {
    async upload(blob, opts = {}) {
      if (PT) throw fail("read_only");
      const f = new FormData(); f.append("file", blob, blob.name || "file"); if (opts.type) f.append("type", opts.type);
      return req("POST", API + "/assets", f, true);              // -> { id }
    },
    async list() { return req("GET", API + "/assets"); },        // -> { assets:[{id,bytes,type,created}], usage:{bytes,maxBytes} }
    async delete(id) { if (PT) throw fail("read_only"); return req("DELETE", API + "/assets/" + encodeURIComponent(id)); }
  };

  /* ---------- downloads: a normal browser download on your own server ---------- */
  const downloads = {
    async save({ filename, data }) {
      const u = URL.createObjectURL(data), a = document.createElement("a");
      a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    }
  };

  window.claude = { use: async k => (k === "db" ? db : k === "assets" ? assets : k === "downloads" ? downloads : null) };
})();
