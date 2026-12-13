# 02 — Data model

Everything is a JSON document at a path `collection/id`. The server stores them as they are; it only needs to understand the parts used for **permissions** (04), **reminders** (05) and **portals**. Ids are random strings made by the app (`uid()`, 10–12 chars, can start with a digit). Dates are `"YYYY-MM-DD"` strings (local dates, no time zone). Times are epoch milliseconds (`created`, `updated`, `t`, `at`). Money is in DH unless a field says `c:"USD"` (then `r` = the rate used).

Documents marked **sample** (`"sample": true`, ids starting `s_`) are demo content Karim will delete; import them like the rest.

## Paths

| Path | Content |
|---|---|
| `ws/meta` | The core: categories, businesses, projects (and their page list), team users, portals, pins, project/page trash |
| `wsp/{pageId}` | Content of one project page (8 kinds), also the 5 spaces of a "not project dependent" business |
| `wsh/{projectId}` | History of a project |
| `wsb/{bizId}` | A business's links, brand kit (colors, fonts, logo, files) |
| `wst/main` | All to-dos (each can have `tags:[{x,c}]` custom badges) |
| `wsc/main` | Calendar events |
| `wsn/main`, `wsn/{pageId}` | Notebook index + one doc per notebook page |
| `wsv/main`, `wsv/{boardId}` | Vision boards index + one doc per board |
| `wsy/main`, `wsy/{itemId}` | Library index (items + blueprints) + docs of SOPs, guides, tables |
| `wsf/main` | Staff cards |
| `wsl/main` | **Logins vault — encrypted in the browser. Never read or change it.** |
| `wsg/main`, `wsg/y{YYYY}` | Finances: businesses, rate, debts / entries of one year |
| `wsu/main` | Subscriptions |
| `wsw/main` | Weekly review notes |
| `wsd/main`, `wsd/{sheetId}` | Drawing space: sheets index `{sheets:[{id,title,created,updated}]}` + one sketch doc per sheet `{items:[…],bg,view,lock?:true}` (`lock` = locked sheet, set in the app) |
| `wsx/main` | Trash for to-dos, library items, blueprints, boards, staff, subscriptions, businesses |
| `wsa/main` | Old Home alert state (unused since v100, keep) |
| `wsi/main`, `wsk/main`, `wsr/main`, `wsm/*` | Removed spaces (Inbox, Check-ins, Clients, Templates). Keep the data, nothing reads it. |

Valid path regex: `^ws[a-z]?\/[A-Za-z0-9_-]{1,64}$`.

## `ws/meta`

```jsonc
{
  "v": 3, "created": 1700000000000,
  "cats": [{ "id": "c1", "name": "E-commerce", "icon": "bag", "created": 0 }],
  "biz": [{
    "id": "b1", "name": "Faizat", "desc": "", "color": "violet", "cat": "c1" /* or null */, "created": 0,
    "mode": "spaces",            // missing = project dependent; "spaces" = not project dependent
    "sp": { "images": "pg1", "voice": "pg2", "videos": "pg3", "table": "pg4", "phases": "pg5" },  // page ids of its spaces → wsp/{id}
    "fin": "fs1",                // id of its Finances business in wsg/main ("" = disconnected on purpose)
    "goal": { "m": "profit"|"income", "a": 100000, "per": "month"|"year" },
    "sample": true               // demo data
  }],
  "projects": [{
    "id": "p1", "name": "Ramadan collection", "biz": "b1" /* null = Personal */, "status": "active"|"paused"|"done",
    "flags": ["URGENT"], "pinned": false, "archived": false, "created": 0, "updated": 0,
    "pages": [{ "id": "pg9", "kind": "note"|"phases"|"table"|"diagram"|"images"|"videos"|"voice"|"sheet", "title": "Brief", "created": 0 }],
    "share": {}                   // old, unused
  }],
  "trash": [{ "type": "project", "at": 0, "project": { /* project */ } }, { "type": "page", "at": 0, "pid": "p1", "idx": 2, "page": { /* page */ } }],
  "team": { "members": [{ "id": "u1", "name": "Omar", "email": "omar@…", "title": "Manager", "c": "teal", "added": 0,
                          "fin": { "all": true } | { "all": false, "spaces": ["fs1"] } /* missing = no access */ }] },
  "portals": [{ "id": "x1", "token": "24 chars [A-Za-z0-9]", "kind": "project"|"board"|"lib"|"bp"|"sheet"|"note", "ref": "<id>", "on": true, "created": 0 }],
  "portalBase": "https://portal.devlops.ma",
  "ltypes": [{ "id": "t1", "name": "Ads account", "color": "orange" }],
  "pins": [{ "k": "biz"|"cat"|"proj"|"board"|"lib"|"bp", "id": "<id>" }]
}
```
`team.members` are the people Karim will turn into **manager accounts** (04). Their e-mail is the login.

## Finances — `wsg/main` and `wsg/y{YYYY}`

```jsonc
// wsg/main
{ "rate": 10,                                  // default USD → DH rate
  "years": [2026],                             // which wsg/yYYYY docs exist
  "spaces": [{ "id": "fs1", "name": "Faizat", "color": "violet", "created": 0,
               "projects": [{ "id": "fp1", "name": "Eclat", "created": 0 }],
               "solo": true }],                // solo = kept although its workspace business was deleted/disconnected
  "debts": [{ "id": "d1", "l": "Loan from Ahmed", "a": 20000, "c": "MAD"|"USD", "r": 10, "d": "2026-11-02",
              "s": "fs1" /* business it financed, or null */, "n": "note",
              "pays": [{ "id": "q1", "a": 5000, "d": "2026-12-01", "t": 0 }], "t": 0 }],
  "cats": [ /* old Finances categories, unused since v106 (categories now come from ws/meta) */ ] }

// wsg/y2026
{ "entries": [{ "id": "e1", "k": "in"|"out", "a": 1200, "c": "MAD"|"USD", "r": 10 /* USD only */,
                "d": "2026-12-07", "s": "fs1" | "personal", "p": "fp1" | null, "l": "Sales of the day", "n": "note", "t": 0,
                "by": "<member id>"   /* who ADDED it: ws/meta.team.members[].id, stamped by the server on a team user's new entry; missing = Karim */ }] }
```
Money in DH = `a` (MAD) or `a × (r || rate)` (USD). Profit = income − charges. Personal entries (`s:"personal"`) are charges only.

## To-dos — `wst/main`
```jsonc
{ "items": [{ "id": "t1", "text": "Call the supplier", "who": null, "biz": "b1"|null, "pid": "p1"|null,
              "due": "2026-12-09"|null, "pri": "high"|"normal"|"low", "rep": null|"daily"|"weekly"|"monthly",
              "note": "", "tags": [{ "x": "Shooting", "c": "orange" }], "done": false, "doneAt": 0, "created": 0 }] }
```

## Staff — `wsf/main`
```jsonc
{ "people": [{ "id": "s1", "name": "Mehdi Tazi", "role": "Confirmer", "status": "active"|"test"|"paused"|"left",
               "kind": "full"|"part"|"free"|"intern", "biz": ["b1"], "phone": "", "email": "", "city": "", "pay": "3,000 DH",
               "start": "2026-01-10", "testEnd": "2026-02-10", "end": null, "notes": "",
               "tags": [{ "x": "Night shift", "c": "orange" }], "photo": { "aid": "<asset id>" } | { "src": "data:…" },
               "docs": [{ "id": "", "aid": "<asset id>", "name": "contract.pdf", "size": 0, "type": "" }],
               "paySch": { "ev": "month"|"15"|"10"|"week"|"n", "n": 20, "from": "2026-12-31" },
               "paid": { "2026-11-30": 1700000000000 } }] }
```

## Subscriptions — `wsu/main`
```jsonc
{ "subs": [{ "id": "u1", "name": "Shopify", "price": "390", "cur": "MAD"|"USD", "per": "month"|"year"|"week"|"days", "n": 90,
             "next": "2026-12-09", "day": 9, "remind": 3, "biz": "b1"|null, "url": "", "note": "", "on": true,
             "paid": { "2026-11-09": 0 }, "created": 0 }] }
```

## Library — `wsy/main` and `wsy/{itemId}`
```jsonc
{ "items": [{ "id": "l1", "kind": "sop"|"checklist"|"guide"|"prompt"|"template"|"code"|"link"|"file"|"video"|"insp"|"tool"|"learning"|"canvas"|"table",
              "title": "", "desc": "", "tags": [], "biz": null, "fav": false, "created": 0, "updated": 0,
              // by kind:
              "text": "",                                   // prompt, template, code, insp (why), video (notes)
              "lang": "Liquid",                             // code
              "links": [{ "id": "", "n": "Name", "u": "https://…" }], "url": "",   // link (url = first link), tool, learning
              "files": [{ "id": "", "aid": "<asset>", "name": "", "size": 0, "type": "" }],  // file, insp
              "srcu": "", "vurl": "", "vfile": { "aid": "", "name": "", "size": 0, "type": "" },
              "use": "", "price": "", "cur": "MAD", "per": "month", "renew": "2026-12-20",   // tool
              "author": "", "st": "to"|"doing"|"done", "ideas": [{ "id": "", "x": "" }],      // learning
              "checks": [{ "id": "", "x": "", "done": false }],                              // checklist
              "cv": { "problem": "", "customers": "", "offer": "", "channels": "", "money": "", "costs": "", "numbers": "" },
              "n": 3 }],                                    // steps/rows count (sop, table)
  "bps": [{ "id": "bp1", "name": "Launch a new COD store", "intro": "",
            "rows": [{ "id": "", "t": "sec", "x": "1. Setup" }, { "id": "", "t": "it", "ref": "l1" }], "created": 0, "updated": 0 }] }
// wsy/{id}: SOP {"steps":[{"id","t","x"}]} · guide {"blocks":[…]} (Block note) · table {"head":true,"rows":[["…"]]}
```

## Vision boards — `wsv/main` and `wsv/{boardId}`
```jsonc
{ "boards": [{ "id": "v1", "title": "Open a Dubai store", "biz": "b1" /* business board */ | missing /* general */, "cat": "c1",
               "stage": "dream"|"plan"|"doing"|"done", "due": "2027-03-26", "created": 0, "updated": 0,
               "sheets": [{ "id": "", "name": "Sheet 1" }, { "id": "s2x", "name": "Plan B" }] /* optional: extra diagram sheets → wsv/{boardId}-{sheetId} */ }] }
// wsv/{id}: {"nodes":[…],"edges":[…],"view":{x,y,z},"vlock":true,"notes":[{"id","text","tone","tags":[{x,c}],"list":[…],"t"}],
//            "todos":[…]  /* general boards only */}
```

## Others (stored as they are)
- `wsc/main` `{events:[{id,kind,title,start,end,t1,t2,rep,biz,place,note,created}]}`
- `wsn/main` `{books:[{id,name,pages:[{id,title,created,updated,pin}]}],quick:[{id,text,t}]}` · `wsn/{id}` Block note `{blocks:[…]}`
- `wsb/{bizId}` `{links:[{id,url,label,type}],colors:[],fonts:[],files:[{aid,…}],logo:{aid}}`
- `wsh/{projectId}` `{items:[{id,t,who,k,txt,pg}]}`
- `wsw/main` `{weeks:{"2026-12-07":{good,fix,next,at}}}`
- `wsx/main` `{items:[{id,type:"todo"|"lib"|"bp"|"board"|"staff"|"sub"|"biz",at,data,label,sub,pos,…}]}`
- `wsp/{id}` by page kind: note `{blocks}`, phases/table `{tables:[…]}`, diagram `{nodes,edges,view}`, images/videos `{items:[{id,name,aid|src,…}],size}`, voice `{items:[{id,aid,dur,…}]}`, sheet `{items,bg,view}`

## Files (assets)
Any `aid` in any document is an asset id; the browser loads it at `/_blob/{aid}`. Assets the app made in local mode are `src: "data:…"` strings inside the document instead (no file).
