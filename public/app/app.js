
/* ======================= helpers ======================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const clone=o=>JSON.parse(JSON.stringify(o));
const OWNER="Karim";

const IC={
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
 check:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 idcard:'<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4M14 14h4"/>',
 clipboard:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
 key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M15 8l2 2"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
 wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/><path d="M21 11h-5a2 2 0 0 0 0 4h5z"/>',
 card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.4c-.4-.9-1.5-1.5-2.8-1.5-1.6 0-2.8.8-2.8 1.9 0 2.5 5.6 1.4 5.6 4.1 0 1.1-1.2 2-2.8 2-1.4 0-2.5-.6-2.9-1.6M12 6.4v11.2"/>',
 library:'<path d="M5 4v16M10 4v16M15 4l4 16"/>',
 handshake:'<path d="M3 11h3l3-3 4 1 4-3 4 4"/><path d="m21 11-6 6-3-2-3 3-6-6"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 template:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',
 archive:'<rect x="2" y="3" width="20" height="5" rx="1.5"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
 trash:'<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 upload:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 chev:'<path d="m6 9 6 6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>', wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', grad:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>', grid4:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>', map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>', undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>', chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>', bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>', shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>', briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>', code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>', globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>', heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>', truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>', gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C9 3 12 8 12 8s3-5 4.5-5a2.5 2.5 0 0 1 0 5"/>', leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>', up:'<path d="M12 19V5M6 11l6-6 6 6"/>', down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
 dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>', tick:'<path d="M20 6 9 17l-5-5"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 pin:'<path d="M12 17v5"/><path d="M9 10.76V6h6v4.76l2.5 3.24v2h-11v-2z"/><path d="M8 3h8"/>',
 move:'<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 restore:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
 diagram:'<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v4.5A1.5 1.5 0 0 0 8 15h6"/>',
 phases:'<path d="M10 6h11M10 12h11M10 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
 table:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
 video:'<path d="m22 8-6 4 6 4z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
 mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
 history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
 left:'<path d="m15 18-6-6 6-6"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="10" r="1" fill="currentColor"/><path d="M12 21a2.5 2.5 0 0 1 0-5h2.5A3.5 3.5 0 0 0 18 12.5"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
 type:'<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
 store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/>',
 megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 8 9 6 9-6"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
 send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s?` style="width:${s}px;height:${s}px"`:""}>${IC[n]||""}</svg>`;

/* business colors: [main, tint] */
const COLORS={violet:["#6D28D9","#EDE9FE"],teal:["#0F766E","#CCFBF1"],rose:["#BE123C","#FFE4E6"],blue:["#1D4ED8","#DBEAFE"],
  orange:["#C2410C","#FFEDD5"],green:["#15803D","#DCFCE7"],amber:["#A16207","#FEF3C7"],pink:["#BE185D","#FCE7F3"],slate:["#334155","#E2E8F0"]};
const bvars=c=>{const k=COLORS[c]||COLORS.slate;return `--bc:${k[0]};--bt:${k[1]}`;};
const PERSONAL={id:null,name:"Personal",color:"slate"};
const STATUS={active:"Active",paused:"Paused",done:"Done"};
/* the 8 kinds of project pages; "part" = the part of step 2 that brings their tools back */
const KINDS={
 note:{label:"Block note",sub:"Writing and checkboxes",icon:"note",tint:["#E5EFFD","#0A4FB8"],part:2},
 phases:{label:"Phase table",sub:"Phases with checkboxes",icon:"phases",tint:["#E3F7EC","#15803D"],part:2},
 table:{label:"Table",sub:"Rows and columns",icon:"table",tint:["#FFF1E5","#C2410C"],part:2},
 diagram:{label:"Diagramograph",sub:"Boxes, columns and arrows",icon:"diagram",tint:["#F1EAFE","#6D28D9"],part:3},
 images:{label:"Images",sub:"Upload and name pictures",icon:"image",tint:["#FCE7F3","#BE185D"],part:4},
 videos:{label:"Videos",sub:"Upload and name videos",icon:"video",tint:["#CCFBF1","#0F766E"],part:4},
 voice:{label:"Voice notes",sub:"Record and play voice memos",icon:"mic",tint:["#FFE4E6","#BE123C"],part:4},
 sheet:{label:"Drawing sheet",sub:"Free drawing on a sheet",icon:"pen",tint:["#FEF3C7","#A16207"],part:5},
};
const kindOf=pg=>KINDS[pg.kind]||KINDS.note;
const kicon=(pg,s=13)=>{const k=kindOf(pg);return `<span class="ki" style="background:${k.tint[0]};color:${k.tint[1]}">${ic(k.icon,s)}</span>`;};

/* ======================= store: your account (db) or this device =======================
   Fresh v3 data lives under its own names ("ws/…", "kw3:…"). The old v54 data is left untouched. */
const S={mode:"local",db:null,meta:null,ready:false,timer:null,last:"",inflight:false,queued:false};
/* v109, for the server version: ME = the signed-in user from <meta name="ws-user" content='{"id":…,"name":…,"role":"owner"|"manager"}'>.
   A manager only sees Finances (the businesses given to him). PORTALV = a visitor of a public portal link (read-only). */
const ME=(()=>{try{const m=document.querySelector('meta[name="ws-user"]');return m?JSON.parse(m.content):{role:"owner"};}catch(e){return{role:"owner"};}})(),PTNR=ME.role==="partner",MGR=ME.role==="manager"||PTNR,FNPER=ME.role==="manager"&&ME.per===true/* SERVER: Karim shared his Personal expenses with this manager */,PORTALV=document.documentElement.dataset.portal==="1",ONSRV=!!document.querySelector('meta[name="ws-user"]')||PORTALV; /* ONSRV = running on Karim's own server */
const MPATH="ws/meta", LS="kw3:";
const blank=()=>({v:3,cats:[],biz:[],projects:[],trash:[],created:Date.now()});
function lsGet(k){try{const v=localStorage.getItem(LS+k);return v?JSON.parse(v):null}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(LS+k,JSON.stringify(v));return true}catch(e){return false}}
function setStatus(kind,t){const d=$("#sdot"),x=$("#stxt");if(!d)return;d.className="sdot "+({saving:"busy",error:"err",local:"local"}[kind]||"");x.textContent=t;}
function fix(m){m=m&&typeof m==="object"?m:blank();m.cats=Array.isArray(m.cats)?m.cats:[];m.biz=Array.isArray(m.biz)?m.biz:[];m.projects=Array.isArray(m.projects)?m.projects:[];m.trash=Array.isArray(m.trash)?m.trash:[];if(!m.team||typeof m.team!=="object")m.team={members:[]};if(!Array.isArray(m.team.members))m.team.members=[];return m;}
async function boot(){
  let db=null;try{if(window.claude&&typeof window.claude.use==="function")db=await window.claude.use("db");}catch(e){}
  if(!db){S.mode="local";S.meta=fix(lsGet("meta"));S.ready=true;route();setStatus("local","Saved on this device only");return;}
  S.mode="db";S.db=db;
  const slow=setTimeout(()=>{if(!S.ready)$("#page").innerHTML=`<div class="card"><div class="empty-box"><p>Your workspace can't be reached yet. It opens as soon as the connection answers.</p></div></div>`;},10000);
  db.doc(MPATH).onSnapshot(snap=>{
    if(snap.metadata.hasPendingWrites)return;const d=snap.exists?snap.data():null;
    if(!S.ready){if(snap.metadata.fromCache&&!d)return;clearTimeout(slow);S.meta=fix(d?clone(d):null);S.last=JSON.stringify(S.meta);S.ready=true;route();setStatus("saved","Saved to your account");return;}
    const j=JSON.stringify(fix(d?clone(d):null));if(j===S.last||S.inflight||S.timer)return;S.last=j;S.meta=JSON.parse(j);UN.base.__meta=JSON.stringify(S.meta);route(true);
  },e=>{clearTimeout(slow);if(!S.ready){S.mode="local";S.meta=fix(lsGet("meta"));S.ready=true;route();}setStatus("error","Saving unavailable — kept on this device");});
}
function save(){if(MGR||PORTALV)return;unRec("__meta");
  if(S.mode==="local"){clearTimeout(S.timer);S.timer=setTimeout(()=>{S.timer=null;if(!lsSet("meta",S.meta))toast("This device's storage is full or blocked");},150);return;}
  setStatus("saving","Saving…");clearTimeout(S.timer);S.timer=setTimeout(flush,400);
}
async function flush(){
  S.timer=null;if(S.inflight){S.queued=true;return;}
  const j=JSON.stringify(S.meta);if(j===S.last){setStatus("saved","Saved to your account");return;}
  S.inflight=true;S.last=j;
  try{await S.db.doc(MPATH).set(JSON.parse(j));setStatus("saved","Saved to your account");}
  catch(e){S.last="";setStatus("error","Not saved yet — check your connection");toast("A change couldn't be saved");}
  S.inflight=false;if(S.queued){S.queued=false;flush();}
}
/* ---------- undo / redo (v106): every save records what the document was before; changes close together make one step ---------- */
const UN={base:{},stack:[],redo:[],cur:null,curT:0,busy:false,act:0};
["pointerdown","keydown","input","change","drop","paste"].forEach(t=>addEventListener(t,()=>{UN.act=Date.now();},true));
const unSnap=p=>p==="__meta"?JSON.stringify(S.meta):JSON.stringify(DS.docs[p]??null);
function unSeen(p){if(!(p in UN.base))UN.base[p]=unSnap(p);}
function unRec(p){if(UN.busy||p===VA||!S.ready)return;const now=unSnap(p),was=UN.base[p];UN.base[p]=now;if(was===undefined||was===now)return;
  const t=Date.now();if(t-UN.act>8000)return;if(!UN.cur||t-UN.curT>1200){UN.cur={};UN.stack.push(UN.cur);if(UN.stack.length>300)UN.stack.shift();}UN.curT=t;if(!(p in UN.cur))UN.cur[p]=was;UN.redo=[];unPaint();}
function unApply(p,j){UN.base[p]=j;const v=JSON.parse(j);if(p==="__meta"){S.meta=fix(v);save();}else{DS.docs[p]=v;saveDoc(p,0);}}
function unMove(from,to,word){const g=from.pop();if(!g){toast(word==="Undone"?"Nothing to undo":"Nothing to redo");return;}UN.cur=null;const back={};UN.busy=true;
  try{Object.entries(g).forEach(([p,j])=>{back[p]=unSnap(p);unApply(p,j);});}finally{UN.busy=false;}to.push(back);
  $$(".scrim").forEach(x=>x._close?x._close():x.remove());closePops();if(typeof LEG!=="undefined"){LEG.fbHide();LEG.nbHide();LEG.closePop();}
  renderSide();renderPage();unPaint();toast(word);}
const undo=()=>unMove(UN.stack,UN.redo,"Undone"),redo=()=>unMove(UN.redo,UN.stack,"Done again");
function unPaint(){const u=$("#unB"),r=$("#reB");if(u)u.disabled=!UN.stack.length;if(r)r.disabled=!UN.redo.length;}
addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();if(k!=="z"&&k!=="y")return;
  const a=document.activeElement;if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))return;if($(".scrim"))return;
  e.preventDefault();if(k==="y"||e.shiftKey)redo();else undo();});
/* page contents and project history live in their own documents: wsp/<pageId>, wsh/<projectId> */
const DS={docs:{},subs:{},timers:{},last:{}};
const PG=id=>"wsp/"+id, HP=pid=>"wsh/"+pid, BP=id=>"wsb/"+id, TD="wst/main", IN="wsi/main", CA="wsc/main", NBK="wsn/main", VA="wsl/main", SF="wsf/main", CK="wsk/main", LB="wsy/main", CR="wsr/main", DW="wsd/main", TP="wsm/main", FN="wsg/main", VB="wsv/main";
function lsDel(k){try{localStorage.removeItem(LS+k)}catch(e){}}
function getDoc(path){
  if(S.mode==="local"){if(!(path in DS.docs))DS.docs[path]=lsGet("doc:"+path);unSeen(path);return Promise.resolve(DS.docs[path]);}
  if(DS.subs[path])return Promise.resolve(DS.docs[path]??null);
  return new Promise(res=>{let first=true;const t=setTimeout(()=>{if(first){first=false;res(DS.docs[path]??null);}},8000);
    DS.subs[path]=S.db.doc(path).onSnapshot(snap=>{
      if(snap.metadata.hasPendingWrites)return;const d=snap.exists?snap.data():null;
      if(first){if(snap.metadata.fromCache&&!d)return;first=false;clearTimeout(t);if(DS.docs[path]==null||(d&&!DS.timers[path]))DS.docs[path]=d?clone(d):null;DS.last[path]=JSON.stringify(d);unSeen(path);res(DS.docs[path]);return;}
      const j=JSON.stringify(d);if(j===DS.last[path]||DS.timers[path])return;DS.last[path]=j;DS.docs[path]=d?clone(d):null;UN.base[path]=JSON.stringify(DS.docs[path]??null);onRemoteDoc(path);
    },()=>{if(first){first=false;clearTimeout(t);res(DS.docs[path]??null);}});});
}
let PTED=null;/* SERVER: the one note a visitor of an editable note portal may save */
function saveDoc(path,delay=500){if((PORTALV&&path!==PTED)||(MGR&&!/^wsg\//.test(path)))return;unRec(path);
  if(S.mode==="local"){clearTimeout(DS.timers[path]);DS.timers[path]=setTimeout(()=>{DS.timers[path]=null;const v=DS.docs[path];if(v==null)lsDel("doc:"+path);else if(!lsSet("doc:"+path,v))toast("This device's storage is full or blocked");},150);return;}
  setStatus("saving","Saving…");clearTimeout(DS.timers[path]);DS.timers[path]=setTimeout(()=>flushDoc(path),delay);
}
async function flushDoc(path){
  DS.timers[path]=null;const d=DS.docs[path],j=JSON.stringify(d??null);if(j===DS.last[path]){saved();return;}DS.last[path]=j;
  try{if(d==null)await S.db.doc(path).delete();else await S.db.doc(path).set(JSON.parse(j));saved();}
  catch(e){delete DS.last[path];setStatus("error",e&&e.code==="invalid_argument"?"Not saved: this page is too big":"Not saved yet — check your connection");toast("A change couldn't be saved");}
}
function saved(){if(S.timer||S.inflight||Object.values(DS.timers).some(Boolean))return;setStatus("saved","Saved to your account");}
function delDoc(path){DS.docs[path]=null;saveDoc(path,0);}
function onRemoteDoc(path){if((path===HA||path===SF||path.startsWith("wsg/"))&&view.a==="home"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if(path===VB&&view.a==="vision"&&!view.b&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if(path.startsWith("wsg/")&&view.a==="finances"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if((path===DW&&view.a==="drawing"&&!view.b||path===TP&&view.a==="templates")&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if(path===CR){renderSide();if(view.a==="clients"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}if(path===LB&&view.a==="library"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if(path===CK){renderSide();if(view.a==="checkins"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}if(path===SF){renderSide();if(view.a==="staff"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}if(path===VA){vRemote();return;}if(path===NBK&&view.a==="notebook"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();if(path===CA&&view.a==="calendar"&&!$(".scrim"))calPaint();if(path===IN){renderSide();if(view.a==="inbox"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}if(path===TD){renderSide();if(view.a==="todos"&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}if(view.a==="b"&&view.biz&&path===BP(view.biz)){const pg=$("#page");if(pg&&!pg.contains(document.activeElement)&&!$(".scrim"))renderPage();}if(view.hist&&path===HP(view.pid))histPaint();const c=LEGCUR,box=$("#pbody");if(c&&box&&path===PG(c.pg.id)&&!box.contains(document.activeElement))pageView(box,c.p,c.pg);}
async function allDocs(){
  const out={};
  if(S.mode==="local"){for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(LS+"doc:")){const p=k.slice((LS+"doc:").length);out[p]=DS.docs[p]??lsGet("doc:"+p);}}}
  else await Promise.all(["wsp","wsh","wsb","wst","wsi","wsc","wsn","wsl","wsf","wsk","wsy","wsr","wsd","wsm","wsg","wsv","wsa","wsu","wsw","wsx"].map(async c=>{try{const q=await S.db.collection(c).get();q.docs.forEach(d=>{const p=c+"/"+d.id;out[p]=DS.docs[p]??d.data();});}catch(e){}}));
  Object.entries(DS.docs).forEach(([p,v])=>{if(v!=null)out[p]=v;else delete out[p];});
  return out;
}
addEventListener("beforeunload",()=>{if(S.timer&&S.mode==="db"){clearTimeout(S.timer);flush();}Object.keys(DS.timers).forEach(p=>{if(DS.timers[p]&&S.mode==="db"){clearTimeout(DS.timers[p]);flushDoc(p);}});});

/* project history: who did what, when */
const q=s=>"“"+s+"”";
function hlog(pid,k,txt,o={}){
  const path=HP(pid);getDoc(path).then(d=>{d=DS.docs[path]||d;if(!d||!Array.isArray(d.items))d={items:[]};const t=Date.now(),top=d.items[0];
    if(o.merge&&top&&top.merge===o.merge&&t-top.t<15*60e3){top.t=t;top.n=(top.n||1)+1;top.txt=txt;}
    else d.items.unshift({id:uid(),t,who:"owner",k,txt,...(o.pg?{pg:o.pg}:{}),...(o.merge?{merge:o.merge}:{})});
    if(d.items.length>400)d.items.length=400;DS.docs[path]=d;saveDoc(path,1200);if(view.hist&&view.pid===pid)histPaint();});
}

/* ======================= data helpers ======================= */
const M=()=>S.meta;
const bizList=()=>M().biz;
const CATIC=["layers","bag","store","shirt","briefcase","code","megaphone","rocket","globe","truck","gift","heart","leaf","spark","star","wallet","coin","users","palette","image","video","home","book","handshake"];
const catIc=c=>c&&CATIC.includes(c.icon)?c.icon:"layers";
const catList=()=>M().cats||[];const catOf=id=>id?catList().find(c=>c.id===id)||null:null;
const bizOf=id=>id?M().biz.find(b=>b.id===id)||PERSONAL:PERSONAL;
const proj=id=>M().projects.find(p=>p.id===id);
const live=p=>!p.archived;
const projOf=bid=>M().projects.filter(p=>live(p)&&(p.biz||null)===(bid||null));
const sortProj=a=>a.slice().sort((x,y)=>(y.pinned-x.pinned)||(y.updated-x.updated));
function touch(p){p.updated=Date.now();}
function ago(t){if(!t)return "";const s=(Date.now()-t)/1000;if(s<60)return "Just now";if(s<3600)return Math.floor(s/60)+" min ago";if(s<86400)return Math.floor(s/3600)+" h ago";
  const d=new Date(t),y=new Date();y.setDate(y.getDate()-1);if(d.toDateString()===y.toDateString())return "Yesterday";
  return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",...(d.getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{})});}
const initials=s=>(String(s).trim()[0]||"?").toUpperCase();

/* ======================= UI pieces ======================= */
let toastT;function toast(m,act){const t=$("#toast");t.innerHTML=`<span>${esc(m)}</span>`+(act?`<button type="button">${esc(act.label)}</button>`:"");
  if(act)t.querySelector("button").onclick=()=>{t.classList.remove("on");act.run();};t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),act?6000:2600);}
function closePops(){$$(".pop").forEach(p=>p.remove());}
function menu(anchor,items){
  closePops();const m=document.createElement("div");m.className="pop";m.setAttribute("role","menu");
  m.innerHTML=items.map((it,i)=>it==="-"?"<hr>":it.label&&it.head?`<div class="lab">${esc(it.label)}</div>`:`<button type="button" role="menuitem" data-i="${i}" class="${it.danger?"dan":""}">${it.icon?ic(it.icon):""}${esc(it.label)}${it.on?`<span style="margin-left:auto;color:var(--accent)">${ic("tick")}</span>`:""}</button>`).join("");
  document.body.appendChild(m);const r=anchor.getBoundingClientRect();const w=m.offsetWidth,h=m.offsetHeight;
  let x=Math.min(r.right-w,innerWidth-w-8);x=Math.max(8,x);let y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);m.style.left=x+"px";m.style.top=y+"px";
  m.onclick=e=>{const b=e.target.closest("button[data-i]");if(!b)return;closePops();items[+b.dataset.i].run();};
  setTimeout(()=>{const f=m.querySelector("button");f&&f.focus();},0);
  m.onkeydown=e=>{const bs=$$("button",m),i=bs.indexOf(document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();bs[(i+1)%bs.length].focus();}if(e.key==="ArrowUp"){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus();}if(e.key==="Escape"){closePops();anchor.focus();}};
}
let BELLWAS=false;addEventListener("pointerdown",e=>{BELLWAS=!!$(".npop")&&!!e.target.closest("#bell");},true);
addEventListener("pointerdown",e=>{if(!e.target.closest(".pop"))closePops();},true);
function dialog({title,sub,body,ok="Save",danger=false,onOk,cls=""}){const foot=ok!==null;
  const s=document.createElement("div");s.className="scrim";
  s.innerHTML=`<div class="dlg ${cls}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="dlg-h"><div><h2>${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:""}</div><button type="button" class="ib sm" data-x aria-label="Close">${ic("x")}</button></div>
    <form class="dlg-b" novalidate>${body}</form>${foot?`<div class="dlg-f"><button type="button" class="btn g" data-x>Cancel</button><button type="button" class="btn ${danger?"d":"p"}" data-ok>${esc(ok)}</button></div>`:""}</div>`;
  document.body.appendChild(s);const prev=document.activeElement;
  const close=()=>{s.remove();prev&&prev.focus&&prev.focus();};
  const go=()=>{const r=onOk&&onOk(s);if(r!==false)close();};
  $$("[data-x]",s).forEach(b=>b.onclick=close);if(foot)$("[data-ok]",s).onclick=go;s._close=close;
  s.addEventListener("pointerdown",e=>{if(e.target===s)close();});
  s.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();close();}if(e.key==="Enter"&&e.target.tagName==="INPUT"&&foot){e.preventDefault();go();}});
  $("form",s).onsubmit=e=>{e.preventDefault();go();};
  setTimeout(()=>{const f=$("input,select,textarea",s)||$("[data-ok]",s)||$(".kopt",s)||$("[data-x]",s);f.focus();if(f.select)f.select();},0);
  return s;
}
const confirmDlg=(title,sub,ok,run)=>dialog({title,sub,body:"",ok,danger:true,onOk:()=>{run();}});
function swatchesHTML(cur){return `<div class="swatches" role="group" aria-label="Color">${Object.keys(COLORS).map(c=>`<button type="button" class="bsw" style="${bvars(c)}" data-c="${c}" aria-pressed="${c===cur}" aria-label="${c}">${ic("tick")}</button>`).join("")}</div>`;}
function wireSwatches(root){$$(".bsw",root).forEach(b=>b.onclick=()=>{$$(".bsw",root).forEach(x=>x.setAttribute("aria-pressed",x===b));});}
const pickedColor=root=>($(".bsw[aria-pressed=true]",root)||{}).dataset?.c||"slate";

/* ======================= actions ======================= */
function bizDialog(b,preCat,opt={}){
  const isNew=!b;const curCat=b?(catOf(b.cat)?b.cat:""):(preCat||"");const used=bizList().map(x=>x.color);const free=Object.keys(COLORS).find(c=>!used.includes(c))||"blue";
  const dl=dialog({title:isNew?"New business":"Edit business",sub:isNew?"A business holds its own projects, people and tools.":"",ok:isNew?"Create business":"Save",
    body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="60" placeholder="e.g. Devlops" value="${esc(b?b.name:"")}"></label>
      <label class="field"><span>Short description</span><input class="in" name="d" maxlength="120" placeholder="Optional — what this business does" value="${esc(b?b.desc||"":"")}"></label>
      <label class="field"><span>Category</span><select class="in" name="cat"><option value="">No category</option>${catList().map(c=>`<option value="${c.id}"${c.id===curCat?" selected":""}>${esc(c.name)}</option>`).join("")}</select><small>${catList().length?"The group this business sits in, e.g. E-commerce.":"Make a category first with the + next to Businesses."}</small></label>
      <div class="field"><span>Type</span><div class="clist bzmode">${[["projects","Project dependent business","The work lives inside its projects."],["spaces","Not project dependent business","The business holds the work itself: vision board, to-do list, images, voice notes, videos, table, phases… You can still make projects in it."]].map(([k,l,h])=>`<label class="crow"><input type="radio" name="mode" value="${k}"${(b&&b.mode==="spaces"?"spaces":"projects")===k?" checked":""}><span>${l}<small>${h}</small></span></label>`).join("")}</div></div>
      <div class="field"><span>Color</span>${swatchesHTML(b?b.color:free)}<small>Used for this business everywhere in the workspace.</small></div>`,
    onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the business a name");return false;}
      const d=$("[name=d]",s).value.trim(),c=pickedColor(s),ct=$("[name=cat]",s).value||null,md=($("[name=mode]:checked",s)||{value:"projects"}).value;
      if(isNew){const nb={id:uid(),name:n,desc:d,color:c,cat:ct,created:Date.now()};if(md==="spaces")nb.mode="spaces";M().biz.push(nb);save();openSet.add(nb.id);saveOpen();const sy=fnSync();if(opt.stay)sy.then(()=>{const sp=fnLink(nb);go(sp?"finances/"+sp.id:"finances");});else go("b/"+nb.id);toast("Business created");}
      else{b.name=n;b.desc=d;b.color=c;b.cat=ct;if(md==="spaces")b.mode="spaces";else delete b.mode;save();fnSync();route();toast("Saved");}}});
  wireSwatches(dl);
}
/* categories (v91): a category groups businesses — M().cats=[{id,name,created}], biz.cat = category id or null */
function catDialog(c,opt={}){const isNew=!c;let pick=catIc(c);
  const dl=dialog({title:isNew?"New category":"Edit category",sub:isNew?"A category groups your businesses, e.g. E-commerce or Services.":"",ok:isNew?"Create category":"Save",
    body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="40" placeholder="e.g. E-commerce" value="${esc(c?c.name:"")}"></label>
      <div class="field"><span>Icon</span><div class="cicg" role="group" aria-label="Icon">${CATIC.map(k=>`<button type="button" class="cic" data-cic="${k}" aria-pressed="${k===pick}" aria-label="${k}" title="${k}">${ic(k,18)}</button>`).join("")}</div><small>Shown next to the category in the sidebar and on its page.</small></div>`,
    onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the category a name");return false;}
      if(isNew){const nc={id:uid(),name:n,icon:pick,created:Date.now()};M().cats.push(nc);save();if(opt.stay)go("finances/c/"+nc.id);else go("c/"+nc.id);toast("Category created");}else{c.name=n;c.icon=pick;save();route();toast("Saved");}}});
  $$("[data-cic]",dl).forEach(x=>x.onclick=()=>{pick=x.dataset.cic;$$("[data-cic]",dl).forEach(y=>y.setAttribute("aria-pressed",y===x));});}
function catMenu(c,anchor,opt={}){const L=bizList().filter(b=>b.cat===c.id);
  menu(anchor,[{label:"New business here",icon:"plus",run:()=>bizDialog(null,c.id,opt)},{label:"Edit category",icon:"edit",run:()=>catDialog(c,opt)},pinItem("cat",c.id),
    ...(catList().indexOf(c)>0?[{label:"Move up",icon:"up",run:()=>{const A=M().cats,k=A.indexOf(c);A.splice(k,1);A.splice(k-1,0,c);save();route();}}]:[]),
    ...(catList().indexOf(c)<catList().length-1?[{label:"Move down",icon:"down",run:()=>{const A=M().cats,k=A.indexOf(c);A.splice(k,1);A.splice(k+1,0,c);save();route();}}]:[]),"-",
    {label:"Delete category",icon:"trash",danger:true,run:()=>confirmDlg(`Delete the category "${c.name}"?`,L.length?`Its ${L.length} business${L.length>1?"es":""} stay${L.length>1?"":"s"} with all ${L.length>1?"their":"its"} projects, just without a category.`:"There is no business in it.","Delete category",()=>{
      const k=M().cats.indexOf(c);L.forEach(b=>b.cat=null);M().cats=M().cats.filter(x=>x!==c);save();if(view.a==="c"&&view.b===c.id)go("home");else if(view.a==="finances"&&parse().b==="c")go("finances");else route();
      toast("Category deleted",{label:"Undo",run:()=>{M().cats.splice(Math.min(k,M().cats.length),0,c);L.forEach(b=>{if(M().biz.includes(b)&&!b.cat)b.cat=c.id;});save();go("c/"+c.id);}});})}]);}
function newBizMenu(anchor){menu(anchor,[{label:"New category",icon:"layers",run:()=>catDialog()},{label:"New business",icon:"folder",run:()=>bizDialog(null,view.a==="c"&&catOf(view.b)?view.b:"")}]);}
let tplPick="";
function projectDialog(defBiz,tpl){tplPick=tpl||"";
  if(defBiz===undefined)defBiz=view.biz??(bizList()[0]?.id??null);
  const opts=[...bizList(),PERSONAL].map(b=>`<option value="${b.id??""}"${(b.id??null)===(defBiz??null)?" selected":""}>${esc(b.name)}</option>`).join("");
  const s=dialog({title:"New project",ok:"Create project",
    body:`<label class="field"><span>Project name</span><input class="in" name="n" maxlength="80" placeholder="e.g. Eclat checkout redesign"></label>
      <label class="field"><span>Business</span><select class="in" name="b">${opts}</select></label>
      <div class="field"><span>Status</span><div class="seg" data-seg>${Object.entries(STATUS).map(([k,v])=>`<button type="button" data-v="${k}" class="${k==="active"?"on":""}">${v}</button>`).join("")}</div></div>`,
    onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the project a name");return false;}
      const b=$("[name=b]",s).value||null,st=$("[data-seg] .on",s).dataset.v;
      const p={id:uid(),name:n,biz:b,status:st,flags:[],pinned:false,archived:false,pages:[],created:Date.now(),updated:Date.now()};
      M().projects.push(p);save();hlog(p.id,"create","created the project");if(b){openSet.add(b);saveOpen();}go("p/"+p.id);toast("Project created");}});
  $$("[data-seg] button",s).forEach(x=>x.onclick=()=>{$$("[data-seg] button",s).forEach(y=>y.classList.toggle("on",y===x));});
}
function setStatusP(p,st){if(p.status===st)return;p.status=st;touch(p);save();hlog(p.id,"status","marked the project "+STATUS[st]);route();}
function moveDialog(p){
  const opts=[...bizList(),PERSONAL].map(b=>`<option value="${b.id??""}"${(b.id??null)===(p.biz??null)?" selected":""}>${esc(b.name)}</option>`).join("");
  dialog({title:"Move project",sub:`Choose the business for "${p.name}".`,ok:"Move",body:`<label class="field"><span>Business</span><select class="in" name="b">${opts}</select></label>`,
    onOk:s=>{const nb=$("[name=b]",s).value||null;if(nb===(p.biz??null))return;p.biz=nb;touch(p);save();hlog(p.id,"biz","moved the project to "+q(bizOf(nb).name));route();toast("Moved to "+bizOf(p.biz).name);}});
}
function flagDialog(p){
  dialog({title:"Flags",sub:"Short labels like URGENT or ASAP. Separate them with commas.",ok:"Save",
    body:`<label class="field"><span>Flags</span><input class="in" name="f" maxlength="80" value="${esc((p.flags||[]).join(", "))}" placeholder="URGENT, ASAP"></label>`,
    onOk:s=>{const old=p.flags||[];p.flags=$("[name=f]",s).value.split(",").map(x=>x.trim().toUpperCase()).filter(Boolean).slice(0,4);touch(p);save();
      p.flags.filter(f=>!old.includes(f)).forEach(f=>hlog(p.id,"flag","added the flag "+q(f)));old.filter(f=>!p.flags.includes(f)).forEach(f=>hlog(p.id,"flag","removed the flag "+q(f)));route();}});
}
function trashProject(p){
  const i=M().projects.indexOf(p);if(i<0)return;M().projects.splice(i,1);M().trash.unshift({type:"project",at:Date.now(),project:p});save();hlog(p.id,"trash","moved the project to Trash");
  if(view.pid===p.id)go(p.biz?"b/"+p.biz:"b/personal");else route();
  toast(`"${p.name}" moved to Trash`,{label:"Undo",run:()=>{const k=M().trash.findIndex(t=>t.project&&t.project.id===p.id);if(k>=0){M().trash.splice(k,1);M().projects.push(p);save();hlog(p.id,"restore","brought the project back from Trash");route();}}});
}
function projectMenu(p,anchor){
  menu(anchor,[
    {label:"Status",head:true},...Object.entries(STATUS).map(([k,v])=>({label:v,on:p.status===k,run:()=>setStatusP(p,k)})),"-",
    {label:p.pinned?"Unpin from the top":"Pin to the top of the list",icon:"pin",run:()=>{p.pinned=!p.pinned;save();route();}},pinItem("proj",p.id),
    {label:"Flags…",icon:"spark",run:()=>flagDialog(p)},
    {label:"Move to another business…",icon:"move",run:()=>moveDialog(p)},
    {label:"Duplicate",icon:"copy",run:()=>dupProject(p)},
    {label:ptlOn("project",p.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("project",p.id,p.name)},
    {label:"Archive",icon:"archive",run:()=>{p.archived=true;touch(p);save();hlog(p.id,"arch","archived the project");if(view.pid===p.id)go(p.biz?"b/"+p.biz:"b/personal");else route();toast(`"${p.name}" archived`,{label:"Undo",run:()=>{p.archived=false;save();hlog(p.id,"arch","brought the project back from the archive");route();}});}},
    "-",{label:"Move to Trash",icon:"trash",danger:true,run:()=>trashProject(p)}]);
}
function copyDoc(from,to){getDoc(PG(from)).then(d=>{if(d){DS.docs[PG(to)]=clone(d);saveDoc(PG(to));}});}
function dupProject(p){const c=clone(p);c.id=uid();c.name=p.name+" (copy)";c.created=c.updated=Date.now();c.pinned=false;
  c.pages=(p.pages||[]).map(pg=>{const n={...pg,id:uid()};copyDoc(pg.id,n.id);return n;});
  M().projects.push(c);save();hlog(c.id,"create","created the project as a copy of "+q(p.name));route();toast("Duplicated");}
function bizMenu(b,anchor){
  menu(anchor,[{label:"Edit business",icon:"edit",run:()=>bizDialog(b)},{label:"New project here",icon:"plus",run:()=>projectDialog(b.id)},{label:b.goal?"Change the goal…":"Set a goal…",icon:"star",run:()=>goalDlg(b)},pinItem("biz",b.id),...(fnNow().spaces.length?[{label:"Connect to Finances…",icon:"wallet",run:()=>fnLinkDlg(b)}]:[]),"-",
    {label:"Delete business",icon:"trash",danger:true,run:()=>bizDelete(b)}]);
}

/* ======================= router ======================= */
let view={};
const SPACES={
 
};
function parse(){const h=decodeURIComponent(location.hash.slice(1))||"home";const [a,b,c,d]=h.split("/");return {a,b,c,d};}
function go(h){if(location.hash.slice(1)===h)route();else location.hash=h;}
addEventListener("hashchange",()=>route());
function route(remote){
  if(!S.ready)return;unSeen("__meta");
  if(MGR){const r=parse();if(r.a!=="finances"||!r.b||["personal","debt","compare","calculator"].includes(r.b)&&!(r.b==="personal"&&FNPER))return go("finances/businesses");}/* SERVER: FNPER may open Personal */
  if(PORTALV&&parse().a!=="portal"){const t=(location.pathname.match(/^\/portal\/([A-Za-z0-9]{24})/)||[])[1];if(t)return go("portal/"+t);}
  const r=parse();view={a:r.a,b:r.b,c:r.a==="library"?r.c:undefined,biz:undefined,pid:null,pg:null,hist:false,btab:null};
  if(r.a==="b"){const b=M().biz.find(x=>x.id===r.b);if(!b&&r.b!=="personal"){if(!remote)return go("home");view={a:"home"};}else{view.biz=b?b.id:null;view.btab=b&&bzTabs(b).includes(r.c)?r.c:"overview";view.vb=view.btab==="vision"&&r.d||null;}}
  if(r.a==="p"){const p=proj(r.b);if(!p){if(!remote)return go("home");view={a:"home"};}else{view.pid=p.id;view.biz=p.biz||null;view.hist=r.c==="history";view.todos=r.c==="todos";view.pg=r.c&&r.c!=="history"&&r.c!=="todos"?r.c:null;}}
  document.body.classList.remove("nav-open");closePops();if(typeof LEG!=="undefined"){LEG.fbHide();LEG.nbHide();LEG.closePop();}
  renderSide();renderPage();
  if(!route._td&&MGR){route._td=1;fnDoc().then(()=>renderSide());}
  if(!route._td&&PORTALV){route._td=1;}
  if(!route._td){route._td=1;Promise.all([todoDoc(),inboxDoc(),calDoc(),nbDoc(),sfDoc(),ckDoc(),lbDoc(),fnDoc(),vbDoc(),haDoc(),suDoc(),txDoc(),dwDoc()]).then(()=>{renderSide();vbMoveBizTodos();fnSync();});}
}

/* ======================= sidebar ======================= */
const openSet=new Set(lsGet("open")||[]);const saveOpen=()=>lsSet("open",[...openSet]);
function ni(href,icon,label,{on,cnt,lead,hot}={}){return `<a class="ni${on?" on":""}" href="#${href}"${on?' aria-current="page"':""}>${lead||ic(icon)}<span class="lbl">${esc(label)}</span>${cnt!=null?`<span class="cnt${hot?" hot":""}">${cnt}</span>`:""}</a>`;}
function renderSide(){setTimeout(bellDot,0);document.body.classList.toggle("mgr",MGR);
  if(MGR){$("#sideIn").innerHTML=`<div class="side-top"><div class="ws"><span class="ws-logo">${esc(initials(ME.name||"?"))}</span><span><b>${esc(ME.name||"Manager")}</b><small>Finances</small></span></div></div>
     <nav class="side-scroll" aria-label="Main"><div class="nav">${ni("finances/businesses","wallet","Finances",{on:view.a==="finances"&&!(FNPER&&parse().b==="personal")})}${FNPER?ni("finances/personal","user","Personal expenses",{on:view.a==="finances"&&parse().b==="personal"}):""/* SERVER: Personal for FNPER */}</div></nav>
     <div class="side-foot"><a class="ni" href="/logout">${ic("left")}<span class="lbl">Sign out</span></a></div>`;return;}
  const a=view.a;const isOn=k=>a===k;
  /* v92: the sidebar lists only the categories (and "No category" when a business has none) + Personal; a category opens its own page #c/<id> */
  const curCat=a==="c"?view.b:(a==="b"||a==="p")&&view.biz?(catOf((bizOf(view.biz)||{}).cat)?bizOf(view.biz).cat:"none"):null;
  const loose=bizList().filter(b=>!catOf(b.cat));
  const bizRows=catList().map(c=>ni("c/"+c.id,catIc(c),c.name,{on:curCat===c.id,cnt:bizList().filter(b=>b.cat===c.id).length||null})).join("")
    +(loose.length?ni("c/none","briefcase","Businesses",{on:curCat==="none",cnt:loose.length}):"")
    +ni("b/personal","user","Personal",{on:(a==="b"||a==="p")&&view.biz===null,cnt:projOf(null).length||null});
  $("#sideIn").innerHTML=`
   <div class="side-top">
     <button type="button" class="ws" id="wsBtn"><span class="ws-logo">K</span><span><b>Karim's Workspace</b><small>Owner</small></span><span style="margin-left:auto;color:var(--icon)">${ic("chev")}</span></button>
     <button type="button" class="search" id="srch">${ic("search")}Search<kbd>Ctrl K</kbd></button>
   </div>
   <nav class="side-scroll" aria-label="Main">
     <div class="nav">${ni("home","home","Home",{on:isOn("home")})}${ni("todos","check","To-dos",{on:isOn("todos"),cnt:myOpen()||null,hot:true})}${ni("calendar","calendar","Calendar",{on:isOn("calendar")})}${ni("notebook","book","Notebook",{on:isOn("notebook")})}${ni("vision","spark","Vision board",{on:isOn("vision")})}${ni("review","history","Weekly review",{on:isOn("review")})}</div>
     ${pins().length?`<div class="nav"><div class="nav-l">Pinned</div>${pinRows()}</div>`:""}
     <div class="nav"><div class="nav-l">Businesses<button type="button" id="addBiz" aria-label="New category or business" title="New category or business">${ic("plus",15)}</button></div>
       ${catList().length?"":`<button type="button" class="ni" id="addBiz2" style="color:var(--muted);text-align:left;width:100%">${ic("plus")}<span class="lbl">Add a category</span></button>`}<div class="tree">${bizRows}</div>
</div>
     <div class="nav"><div class="nav-l">People</div>${ni("team","users","Team",{on:isOn("team")})}${ni("staff","idcard","Staff",{on:isOn("staff"),cnt:sfDue().length||null,hot:true})}</div>
     <div class="nav"><div class="nav-l">Space</div>${ni("logins","key","Logins",{on:isOn("logins")})}${ni("finances","wallet","Finances",{on:isOn("finances")&&parse().b!=="calculator"})}${ni("subs","repeat","Subscriptions",{on:isOn("subs"),cnt:suDue().length||null,hot:true})}${ni("library","library","Library",{on:isOn("library")})}</div>
     <div class="nav"><div class="nav-l">Tools</div>${ni("drawing","pen","Drawing",{on:isOn("drawing")})}${ni("finances/calculator","calc","COD profit calculator",{on:isOn("finances")&&parse().b==="calculator"})/* SERVER: COD profit calculator in Tools; Finances is not lit there */}${ni("archive","archive","Archive",{on:isOn("archive"),cnt:M().projects.filter(p=>p.archived).length||null})}${ni("trash","trash","Trash",{on:isOn("trash"),cnt:(M().trash.length+txCount())||null})}${ni("backup","download","Backup",{on:isOn("backup")})}</div>
   </nav>
   <div class="side-foot"><span class="sdot" id="sdot"></span><span id="stxt">${S.mode==="local"?"Saved on this device only":"Saved to your account"}</span></div>${ONSRV&&!PORTALV?`
   <div class="side-foot"><a class="ni" href="/logout">${ic("left")}<span class="lbl">Sign out</span></a></div>`:""}`;
  if(S.mode==="local")$("#sdot").classList.add("local");
  $$("[data-open]").forEach(b=>b.onclick=()=>{const k=b.dataset.open;openSet.has(k)?openSet.delete(k):openSet.add(k);saveOpen();renderSide();});
  $("#addBiz").onclick=e=>newBizMenu(e.currentTarget);const ab2=$("#addBiz2");if(ab2)ab2.onclick=()=>catDialog();
  $("#srch").onclick=openCmd;
  $("#wsBtn").onclick=e=>menu(e.currentTarget,[{label:"New category",icon:"folder",run:()=>catDialog()},{label:"New business",icon:"plus",run:()=>bizDialog()},{label:"New project",icon:"folder",run:()=>projectDialog()},"-",{label:"Backup",icon:"download",run:()=>go("backup")}]);
}

/* ======================= top bar ======================= */
function topBar(crumbs,actions=""){
  $("#top").innerHTML=`<button type="button" class="ib menu-btn" id="menuBtn" aria-label="Open menu">${ic("menu",17)}</button>
   <nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
   <div class="top-r">${actions}<span class="unr"><button type="button" class="ib" id="unB" aria-label="Undo" title="Undo (Ctrl+Z)">${ic("undo",17)}</button><button type="button" class="ib" id="reB" aria-label="Redo" title="Redo (Ctrl+Shift+Z)">${ic("redo",17)}</button></span><button type="button" class="ib" id="bell" aria-label="Notifications">${ic("bell",17)}<i class="bdot" id="bdot" hidden></i></button><button type="button" class="btn p" id="newBtn">${ic("plus",15)}New</button></div>`;
  $("#menuBtn").onclick=()=>document.body.classList.add("nav-open");
  $("#bell").onclick=e=>bellPanel(e.currentTarget);bellDot();$("#unB").onclick=undo;$("#reB").onclick=redo;unPaint();
  $("#newBtn").onclick=e=>menu(e.currentTarget,[{label:"New project",icon:"folder",run:()=>projectDialog()},{label:"New business",icon:"layers",run:()=>bizDialog()},{label:"New category",icon:"folder",run:()=>catDialog()}]);
}
const crumb=(icon,label)=>`${ic(icon,15)}<b>${esc(label)}</b>`;

/* ======================= pages ======================= */
/* portals (v96): a private read-only link to one project, one general vision board or one library item.
   M().portals=[{id,token,kind:"project"|"board"|"lib",ref,on,created}], M().portalBase = Karim's server address.
   In this preview the link opens only inside the workspace (#portal/<token>); the live public page is built on his server. */
const ptls=()=>(M().portals=Array.isArray(M().portals)?M().portals:[]),ptlOf=(kind,ref)=>ptls().find(x=>x.kind===kind&&x.ref===ref)||null,ptlOn=(kind,ref)=>{const x=ptlOf(kind,ref);return !!(x&&x.on);};
const ptlTok=()=>{const A="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",a=new Uint8Array(24);crypto.getRandomValues(a);return [...a].map(x=>A[x%A.length]).join("");};
const PTLDOM="https://gestion.karimnait.com";
const ptlBase=()=>{if(ONSRV)return location.origin;const b=String(M().portalBase||"").trim();return(!b||/your-server\.com/i.test(b)?PTLDOM:b).replace(/\/+$/,"");};
const ptlUrl=x=>ptlBase()+"/portal/"+x.token;
const PTLK={project:"project",board:"vision board",lib:"library item",bp:"blueprint",sheet:"drawing sheet",note:"note"};
function ptlTarget(x){if(!x)return null;if(x.kind==="project"){const p=proj(x.ref);return p&&!p.archived?{t:p.name,o:p}:null;}if(x.kind==="board"){const b=vbNow().boards.find(y=>y.id===x.ref&&!y.biz);return b?{t:b.title,o:b}:null;}if(x.kind==="lib"){const i=lbNow().items.find(y=>y.id===x.ref);return i?{t:i.title,o:i}:null;}if(x.kind==="bp"){const b=lbBps().find(y=>y.id===x.ref);return b?{t:b.name,o:b}:null;}if(x.kind==="sheet"){const h=dwNow().sheets.find(y=>y.id===x.ref);return h?{t:h.title,o:h}:null;}if(x.kind==="note"){const f=nbFind(x.ref);return f?{t:f.p.title,o:f.p}:null;}return null;}
function portalDlg(kind,ref,title){
  const dl=dialog({title:"Portal",sub:`A private link to this ${PTLK[kind]}. Whoever has the link can open “${title}” and only look: no editing, no login, no team account.${kind==="note"?" For a note, you can let them edit it below.":""/* SERVER: editable note portal */}`,ok:null,body:`<div id="ptlb" style="display:flex;flex-direction:column;gap:16px"></div>`});
  const paint=()=>{const box=$("#ptlb",dl),x=ptlOf(kind,ref);
    if(!x){box.innerHTML=`<p class="muted" style="margin:0;font-size:var(--t-sm)">Nobody can see it from outside yet. Make a link when you want to share it.</p><button type="button" class="btn p" id="ptc" style="align-self:flex-start">${ic("link",15)}Make the portal link</button>`;
      $("#ptc",dl).onclick=()=>{ptls().push({id:uid(),token:ptlTok(),kind,ref,on:true,created:Date.now()});save();paint();renderPage();toast("Portal link ready");};return;}
    box.innerHTML=`<label class="crow ptlsw"><input type="checkbox" id="pton"${x.on?" checked":""}><span><b>${x.on?"The portal is on":"The portal is off"}</b><small>${x.on?"People with the link can open it.":"The link shows “This portal is off”."}</small></span></label>
      ${kind==="note"?`<label class="crow ptlsw"><input type="checkbox" id="pted"${x.edit?" checked":""}><span><b>${x.edit?"Visitors can edit this note":"Visitors can only look"}</b><small>${x.edit?"They change the text and tick the to-dos, without an account. Their changes are saved as a guest.":"Tick it to let people with the link edit this note."}</small></span></label>`:""/* SERVER: editable note portal */}
      <div class="field"><span>Private link</span><div class="ltrow"><input class="in" id="ptu" readonly value="${esc(ptlUrl(x))}" aria-label="Private link"><button type="button" class="btn g sm" id="ptcp">${ic("copy",14)}Copy</button></div></div>
      ${ONSRV?"":`<div class="note-b">${ic("info",15)}<span>This link works on your own server (${esc(ptlBase().replace(/^https?:\/\//,""))}). Here on Claude, open the preview to see exactly what they will see.</span></div>`}
      <div style="display:flex;gap:8px;flex-wrap:wrap">${ONSRV?`<a class="btn p sm" href="${esc(ptlUrl(x))}" target="_blank" rel="noopener" id="ptopen">${ic("eye",14)}Open the link</a>`:`<a class="btn p sm" href="#portal/${x.token}" id="ptpv">${ic("eye",14)}Open the preview</a>`}<button type="button" class="btn g sm" id="ptnew">${ic("repeat",14)}Make a new link</button><button type="button" class="btn g sm" id="ptdel" style="color:var(--danger)">${ic("trash",14)}Delete the portal</button></div>
      ${ONSRV?"":`<label class="field"><span>Your portal address</span><input class="in" id="ptbase" placeholder="${PTLDOM}" value="${esc(ptlBase())}"><small>The address of your server, used for every portal link. On your server it is filled in by itself.</small></label>`}`;
    $("#pton",dl).onchange=e=>{x.on=e.target.checked;save();paint();renderPage();toast(x.on?"Portal on":"Portal off");};
    const pe=$("#pted",dl);if(pe)pe.onchange=e=>{if(e.target.checked)x.edit=true;else delete x.edit;save();paint();renderPage();toast(x.edit?"Visitors can edit this note":"Visitors can only look");};/* SERVER: editable note portal */
    $("#ptcp",dl).onclick=()=>copyText(ptlUrl(x),"Link");
    const pv=$("#ptpv",dl);if(pv)pv.onclick=()=>dl._close();
    $("#ptnew",dl).onclick=()=>{x.token=ptlTok();save();paint();if(view.a==="portal")history.replaceState(null,"","#portal/"+x.token);toast("New link made: the old one no longer works");};
    $("#ptdel",dl).onclick=()=>{const L=ptls(),i=L.indexOf(x);L.splice(i,1);save();paint();renderPage();toast("Portal deleted",{label:"Undo",run:()=>{ptls().splice(i,0,x);save();renderPage();}});};
    const pb=$("#ptbase",dl);if(pb)pb.onchange=e=>{const v=e.target.value.trim();if(v&&!/^https?:\/\/[^\s]+$/i.test(v)){toast("Write the full address, like "+PTLDOM);return;}M().portalBase=v;save();$("#ptu",dl).value=ptlUrl(x);};};
  paint();return dl;}
/* the read-only page the visitor sees (preview inside the workspace) */
function ptlLock(root){const stop=e=>{if(e.target.closest&&(e.target.closest("[data-ptok]")||(/^(pointerdown|touchstart)$/.test(e.type)&&e.target.closest(".cv"))))return;e.stopPropagation();if(e.type!=="wheel")e.preventDefault();};
  ["pointerdown","mousedown","click","dblclick","keydown","beforeinput","paste","drop","dragstart","contextmenu","touchstart"].forEach(t=>root.addEventListener(t,stop,true));
  root.addEventListener("wheel",e=>{if(e.target.closest(".dw")||(e.target.closest(".cv")&&!(e.ctrlKey||e.metaKey)))e.stopPropagation();},true);
  const fix=()=>{$$("input,textarea,select",root).forEach(x=>{if(!x.closest("[data-ptok]")){x.readOnly=true;x.tabIndex=-1;}});$$("[contenteditable]",root).forEach(x=>x.setAttribute("contenteditable","false"));};
  fix();const mo=new MutationObserver(fix);mo.observe(root,{subtree:true,childList:true});}
async function pPortal(P){LEGCUR=null;await Promise.all([vbDoc(),lbDoc(),dwDoc(),nbDoc()]);if(view.a!=="portal")return;
  const x=ptls().find(y=>y.token===view.b),tg=ptlTarget(x),back=!x?"home":x.kind==="project"?"p/"+x.ref:x.kind==="board"?"vision/"+x.ref:x.kind==="bp"?"library/bp/"+x.ref:x.kind==="sheet"?"drawing/"+x.ref:x.kind==="note"?"notebook/"+x.ref:"library/"+x.ref;
  P.innerHTML=PORTALV?`<div class="ptlw" id="ptlw"></div>`:`<div class="ptlbar"><span>${ic("eye",15)}<b>Portal preview</b><span class="muted">· what the person with the link sees</span></span>${x&&tg?`<button type="button" class="btn g sm" id="ptset" data-ptok>${ic("link",14)}Portal settings</button>`:""}<a class="btn g sm" href="#${back}" data-ptok>${ic("left",14)}Back to the workspace</a></div><div class="ptlw" id="ptlw"></div>`;
  const W=$("#ptlw"),st=$("#ptset");if(st)st.onclick=()=>portalDlg(x.kind,x.ref,tg.t);if(PORTALV)document.title=tg?tg.t:"Karim's Workspace";
  const msg=(h,t)=>{W.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("lock")}</span><h2>${h}</h2><p>${t}</p></div></section>`;};
  if(!x)return msg("This link does not work","The portal was deleted, or what it showed is gone.");
  if(!x.on)return msg("This portal is off",PORTALV?"This link was turned off by its owner.":"Turn it on again from Portal settings.");
  if(!tg)return msg("This link does not work","The portal was deleted, or what it showed is gone.");
  const head=(lead,title,sub)=>`<div class="ptlhd">${lead}<div style="min-width:0"><h1 class="pt">${esc(title)}</h1><p>${sub}</p></div></div>`;
  if(x.kind==="project"){const p=tg.o,b=bizOf(p.biz),pages=p.pages||[];let cur=pages[0]||null;
    const draw=()=>{W.innerHTML=head(`<span class="bi lg" style="${bvars(b.color)}">${esc(initials(p.name))}</span>`,p.name,`${esc(b.name)} · ${STATUS[p.status]}`)
        +(pages.length>1?`<div class="ptabs" role="tablist" aria-label="Pages"><div class="ptabs-s">${pages.map(pg=>`<span class="ptw${pg===cur?" on":""}"><button type="button" class="ptab" role="tab" aria-selected="${pg===cur}" data-ptp="${pg.id}" data-ptok>${kicon(pg)}<span class="tt">${esc(pg.title)}</span></button></span>`).join("")}</div></div>`:"")
        +`<div id="pbody"></div>`;
      $$("[data-ptp]",W).forEach(t=>t.onclick=()=>{cur=pages.find(y=>y.id===t.dataset.ptp);draw();});
      const box=$("#pbody",W);if(!cur){box.innerHTML=`<section class="card"><div class="empty-box"><p>Nothing in this project yet.</p></div></section>`;return;}
      pageView(box,p,cur);box.classList.add("ptlro");ptlLock(box);};
    return draw();}
  if(x.kind==="board"){const cur=tg.o,path=VBP(cur.id);
    W.innerHTML=head(`<span class="ctile">${ic("spark",22)}</span>`,cur.title,`Vision board · ${esc(vbStageL(vbStage(cur)))}`)+`<div id="pbody" class="leg lwrap board vbh ptlro"></div><section class="vbns ptlro" id="vbnotes"></section><section class="vbns ptlro" id="vbtodos"></section>`;
    LEGCUR={p:{id:"_vb"},pg:{id:cur.id,path,title:cur.title,kind:"diagram"},touch:()=>{}};
    $$(".ptlro",W).forEach(ptlLock);
    const d=await getDoc(path);if(view.a!=="portal"||!document.contains(W))return;if(!d||typeof d!=="object")return msg("Nothing on this board yet","");
    LEG.renderBoard(LEGCUR.p,LEGCUR.pg,d);vbNotes(cur,path);vbTodos(cur,path);
    if(vbSheets(cur).length>1){const pbx=$("#pbody",W);pbx.insertAdjacentHTML("beforebegin",`<div class="vbsh" id="vbsh" data-ptok>${vbSheets(cur).map(x=>`<span class="vbsw${x.id?"":" on"}"><button type="button" class="vbst" data-vbsh="${x.id}">${esc(x.name)}</button></span>`).join("")}</div>`);
      $$("[data-vbsh]",W).forEach(bt=>bt.onclick=async()=>{const sp=vbSheetPath(cur,bt.dataset.vbsh);$$(".vbsw",W).forEach(s2=>s2.classList.toggle("on",s2.contains(bt)));LEGCUR.pg.path=sp;const d2=await getDoc(sp);if(!document.contains(pbx))return;LEG.renderBoard(LEGCUR.p,LEGCUR.pg,d2&&typeof d2==="object"?d2:LEG.blank.diagram());});}
    if(!(d.notes||[]).length)$("#vbnotes",W).remove();if(!(d.todos||[]).length)$("#vbtodos",W).remove();return;}
  if(x.kind==="bp")return lbBpPortal(W,tg.o,head);
  if(x.kind==="note"){const cur=tg.o,path=NBP(cur.id),ed=PORTALV&&x.edit===true;/* SERVER: editable note portal */
    W.innerHTML=head(`<span class="ctile">${ic("book",22)}</span>`,cur.title,"Note"+(x.edit?" · "+(PORTALV?"you can edit it, changes are saved by themselves":"visitors can edit it"):"")+(cur.updated?" · edited "+esc(ago(cur.updated).toLowerCase()):""))+`<section class="card"><div id="pbody" class="leg nbed${ed?"":" ptlro"}"></div></section>`;
    const pb=$("#pbody",W);if(ed)PTED=path;else ptlLock(pb);LEGCUR={p:{id:"_nb"},pg:{id:cur.id,path,title:cur.title},touch:()=>{}};
    const d=await getDoc(path);if(view.a!=="portal"||!document.contains(pb))return;if(!d||!Array.isArray(d.blocks)||!d.blocks.length)return msg("Nothing on this note yet","");
    LEG.renderNote(LEGCUR.p,LEGCUR.pg,d);return;}
  if(x.kind==="sheet"){const cur=tg.o,path=DWP(cur.id);
    W.innerHTML=head(`<span class="ctile" style="background:#FEF3C7;color:#A16207">${ic("pen",22)}</span>`,cur.title,"Drawing sheet")+`<div id="pbody" class="leg lwrap board ptlro"></div>`;
    LEGCUR={p:{id:"_dw"},pg:{id:cur.id,path,title:cur.title,kind:"sheet"},touch:()=>{}};ptlLock($("#pbody",W));
    const d=await getDoc(path);if(view.a!=="portal"||!document.contains(W))return;if(!d||typeof d!=="object"||!(d.items||[]).length)return msg("Nothing on this sheet yet","");
    LEG.renderSketch(LEGCUR.p,LEGCUR.pg,d);const dw=$("#dw",W);if(dw)dw.classList.add("ptlv");return;}
  const it=tg.o,m=LIBK[it.kind]||LIBK.file;
  W.innerHTML=head(`<span class="ctile" style="background:${m[3]};color:${m[4]}">${ic(m[2],22)}</span>`,it.title,esc(m[0])+(it.desc?" · "+esc(it.desc):""))+`<div id="ptli"></div>`;
  const box=$("#ptli",W);
  if(it.kind==="guide"){box.outerHTML=`<section class="card"><div id="pbody" class="leg nbed ptlro"></div></section>`;const pb=$("#pbody",W),path=LBP(it.id);ptlLock(pb);
    LEGCUR={p:{id:"_lib"},pg:{id:it.id,path,title:it.title},touch:()=>{}};const d=await getDoc(path);if(view.a!=="portal"||!document.contains(pb))return;LEG.renderNote(LEGCUR.p,LEGCUR.pg,d&&Array.isArray(d.blocks)?d:LEG.blank.note());return;}
  box.innerHTML=`<section class="card"><div class="lbb"></div></section>`;libBody($(".lbb",box),it,true);}
function renderPage(){
  const a=view.a,P=$("#page");document.body.classList.toggle("ptlmode",a==="portal");
  if(a==="portal")return pPortal(P);
  if(a==="home")return pHome(P);
  if(a==="c")return pCat(P);
  if(a==="b")return pBiz(P);
  if(a==="p")return pProject(P);
  if(a==="archive")return pArchive(P);
  if(a==="trash")return pTrash(P);
  if(a==="backup")return pBackup(P);
  if(a==="team")return pTeam(P);
  if(a==="todos")return pTodos(P);
  if(a==="calendar")return pCalendar(P);
  if(a==="notebook")return pNotebook(P);
  if(a==="logins")return pLogins(P);
  if(a==="staff")return pStaff(P);
  if(a==="library")return pLibrary(P);
  if(a==="subs")return pSubs(P);
  if(a==="review")return pReview(P);
  if(a==="finances")return pFinances(P);
  if(a==="vision")return pVision(P);
  if(a==="drawing")return pDrawing(P);
  if(SPACES[a])return pSoon(P,a);
  go("home");
}
function hello(){const h=new Date().getHours();return h<12?"Good morning":h<18?"Good afternoon":"Good evening";}
function bizCard(b){const ps=projOf(b.id),act=ps.filter(p=>p.status==="active").length;
  return `<a class="bcard" href="#b/${b.id??"personal"}" style="${bvars(b.color)}"><div class="top-b"><span class="bi md">${esc(initials(b.name))}</span><span style="min-width:0"><b>${esc(b.name)}</b><small>${ps.length} project${ps.length===1?"":"s"}</small></span></div>
    <div class="nums"><span><strong>${act}</strong> active</span><span><strong>${ps.filter(p=>p.status==="paused").length}</strong> paused</span><span><strong>${ps.filter(p=>p.status==="done").length}</strong> done</span></div></a>`;}
/* ---------- Home: what is next, what needs Karim, then to-dos, inbox, today and businesses. The bell lists the same "needs you" items. ---------- */
function needsYou(){const out=[],T=todayS();
  const mine=todosNow().filter(t=>!t.done&&t.due),late=mine.filter(t=>t.due<T),tod=mine.filter(t=>t.due===T);
  if(late.length)out.push({icon:"check",hot:true,title:late.length+" late to-do"+(late.length>1?"s":""),sub:late[0].text,href:"todos"});
  if(tod.length)out.push({icon:"check",title:tod.length+" to-do"+(tod.length>1?"s":"")+" due today",sub:tod[0].text,href:"todos"});
  sfDue().forEach(p=>{const t=sfTest(p);out.push({icon:"idcard",hot:t[0]==="late",title:"Decide for "+p.name,sub:t[1].replace(" — decide",""),href:"staff/"+p.id});});
  if(DS.docs[SF])payAlerts().forEach(a=>out.push({icon:"wallet",hot:a.n<0,title:"Pay "+a.p.name,sub:a.n<0?-a.n+" days late":a.n===0?"Today":"In "+a.n+" days",href:"home"}));
  alertNeeds().forEach(x=>out.push(x));
  return out;}
const needRow=(n,i)=>`<a class="nrow" href="#${n.href}" data-need="${i}"><span class="ntile${n.hot?" hot":""}">${ic(n.icon,16)}</span><span class="tx"><b>${esc(n.title)}</b><span class="meta">${esc(String(n.sub||"").split("\n")[0])}</span></span><span class="chev">${ic("right",16)}</span></a>`;
const wireNeeds=(root,L)=>$$("[data-need]",root).forEach(x=>x.addEventListener("click",()=>{const n=L[+x.dataset.need];if(n&&n.run)n.run();closePops();}));
function bellDot(){const d=$("#bdot");if(!d)return;const n=needsYou().length;d.hidden=!n;d.textContent=n>9?"9+":n;const b=$("#bell");if(b)b.setAttribute("aria-label",n?"Notifications, "+n+" waiting":"Notifications");}
function bellPanel(anchor){if(BELLWAS){BELLWAS=false;closePops();return;}closePops();const L=needsYou(),m=document.createElement("div");m.className="pop npop";m.setAttribute("role","dialog");m.setAttribute("aria-label","Notifications");
  m.innerHTML=`<div class="nph"><b>Notifications</b><span class="count">${L.length||""}</span></div>${L.length?L.map(needRow).join(""):`<div class="nclear">You are all caught up.</div>`}<div class="npf">This is your own list. On your server every user gets theirs, and an e-mail for the important ones.</div>`;
  document.body.appendChild(m);const r=anchor.getBoundingClientRect(),w=m.offsetWidth;m.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+"px";m.style.top=(r.bottom+8)+"px";wireNeeds(m,L);}
function nextUp(){const T=todayS(),now=new Date(),nm=now.getHours()*60+now.getMinutes(),occ=evOcc(T,addD(T,14)).filter(o=>o.en>=T);
  const key=o=>{const today=o.s<=T,timed=o.e.t1&&o.en===o.s;if(today&&timed){const a=tMin(o.e.t1),b=o.e.t2?tMin(o.e.t2):a+60;if(b<=nm)return null;return[0,a];}if(today)return[1,0];return[2+dGap(T,o.s),timed?tMin(o.e.t1):-1];};
  const L=occ.map(o=>[key(o),o]).filter(x=>x[0]).sort((x,y)=>x[0][0]-y[0][0]||x[0][1]-y[0][1]);if(!L.length)return null;const o=L[0][1],k=L[0][0];let lab;
  if(k[0]===0){const d=k[1]-nm;lab=d<=0?"now":d<60?"in "+d+" min":"in "+Math.floor(d/60)+" h"+(d%60?" "+(d%60)+" min":"");}else lab=k[0]===1?"today":dNice(o.s).toLowerCase();
  return{o,lab};}
/* ---------- Home (v83): only what Karim listed on 2 Dec ----------
   coming up (his dated to-dos + events), last messages from the team, profit graph, pay-the-team alert, progress */
const HA="wsa/main";let _haP=null,HMF="d15";
function haDoc(){return _haP||(_haP=getDoc(HA).then(d=>{if(!d||typeof d!=="object")DS.docs[HA]={paid:{}};return haNow();}));}
const haNow=()=>{const d=DS.docs[HA]||(DS.docs[HA]={paid:{}});if(!d.paid||typeof d.paid!=="object")d.paid={};return d;};
const mEnd=ym=>{const a=ym.split("-").map(Number);return dS(new Date(a[0],a[1],0));};
const mNext=ym=>{const a=ym.split("-").map(Number);return dS(new Date(a[0],a[1],1)).slice(0,7);};
const haMonth=ym=>dAt(ym+"-01").toLocaleDateString("en-GB",{month:"long"});
/* the team is paid at the end of the month: the alert shows 10 days before and stays until "I paid" */
function haAlerts(){const D=haNow(),cur=todayS().slice(0,7),out=[];let ym=D.from&&D.from<=cur?D.from:cur,g=0;
  while(ym<=cur&&g++<36){const end=mEnd(ym),n=dDiff(end);if(!D.paid[ym]&&n<=10)out.push({ym,end,n});ym=mNext(ym);}return out;}
function hmAlerts(A){
  if(!A.length){const nx=payNext(),ns=DS.docs[SU]?suNow().subs.filter(x=>suOn(x)&&x.next).sort((a,b)=>a.next.localeCompare(b.next))[0]:null;
    const L=[nx?`pay ${esc(nx.p.name)} on ${esc(dShort(nx.d))}`:"",ns?`renew ${esc(ns.name)} on ${esc(dShort(ns.next))}`:""].filter(Boolean);
    return `<section class="card hmal" aria-label="Alerts"><div class="ch"><h2>Alerts</h2></div><div class="row"><span class="ltile">${ic("bell",16)}</span><span class="tx"><b>Nothing due right now</b><span class="meta">${L.length?"Next: "+L.join(", then "+"")+".":"Set pay days on staff cards and add your subscriptions: their reminders show here."}</span></span>${L.length?"":`<a class="btn g sm" href="#subs">Subscriptions</a>`}</div></section>`;}
  return `<section class="card hmal" aria-label="Alerts"><div class="ch"><h2>Alerts</h2><span class="count">${A.length}</span></div>${A.map(hmAlertRow).join("")}</section>`;}
/* coming up: his own to-dos that have a date (late, today, next 7 days) and the events of the next 7 days */
function hmComing(){const T=todayS(),T2=addD(T,1),L=[],ok=d=>d===T||d===T2;
  todosNow().filter(t=>!t.done&&ok(t.due)).forEach(t=>L.push({g:t.due,o:0,k:-(t.created||0),h:tdRow(t,{showWho:false,showBiz:true})}));
  calVbTodos().filter(t=>ok(t.due)).forEach(t=>L.push({g:t.due,o:1,k:0,h:vbTdRow(t)}));
  L.sort((x,y)=>x.g.localeCompare(y.g)||x.o-y.o||x.k-y.k);const show=L.slice(0,14);let last=null;
  return `<section class="card" aria-label="Coming up"><div class="ch"><h2>Coming up</h2><span class="count">to-dos of today and tomorrow</span><div class="r"><a class="slink" href="#todos">To-dos${ic("right",14)}</a><a class="slink" href="#calendar">Calendar${ic("right",14)}</a></div></div>
    ${show.length?show.map(x=>{const head=x.g!==last?`<div class="tgrp">${dNice(x.g)}</div>`:"";last=x.g;return head+x.h;}).join("")+(L.length>show.length?`<a class="row" href="#todos"><span class="tx"><span class="meta">and ${L.length-show.length} more</span></span></a>`:"")
      :`<div class="row"><span class="tx"><span class="meta">No to-do for today or tomorrow.</span></span></div>`}</section>`;}
/* progress: what is done out of what he set (his to-dos of the month, projects, vision boards) */
function hmRows(){const ym=todayS().slice(0,7),mine=todosNow(),td=mine.filter(t=>t.done&&t.doneAt&&dS(new Date(t.doneAt)).slice(0,7)===ym).length,to=mine.filter(t=>!t.done).length,
    Pj=M().projects.filter(live),V=vbNow().boards.filter(b=>!b.biz);
  return [["To-dos this month",td,td+to,"#todos"],["Projects",Pj.filter(p=>p.status==="done").length,Pj.length,""],["Vision boards",V.filter(b=>vbStage(b)==="done").length,V.length,"#vision"]];}
/* "How you're doing": one score out of 100 for this month = the average of the parts that have data:
   progress (average of the 3 circles), money (profit so far vs the same days of last month), margins (average margin of the businesses with income) */
function hmScore(){const T=todayS(),ym=T.slice(0,7),pe=addD(ym+"-01",-1),pd=Math.min(+T.slice(8),+pe.slice(8)),pEnd=pe.slice(0,8)+String(pd).padStart(2,"0"),
    E=fnAll().filter(e=>e.s!=="personal"&&e.d),G=hmGenDays(),sum=(a,b)=>{let net=0,n=0;for(const d in G)if(d>=a&&d<=b){const x=G[d];net+=x.inc-x.out-x.per-x.debt;n+=x.n;}return{net,n};},
    cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pts=[];
  const rw=hmRows().filter(r=>r[2]>0),pv=rw.length?rw.reduce((n,r)=>n+r[1]/r[2]*100,0)/rw.length:null;
  pts.push({l:"Progress",v:pv,h:rw.length?"Average of your "+rw.length+" circles":"Nothing to measure yet"});
  const c=sum(ym+"-01",T),pr=sum(pe.slice(0,8)+"01",pEnd);let mv=null,mh="Nothing entered in Finances this month yet";
  if(c.n){if(!pr.n){mv=c.net>0?60:30;mh="Result "+fnM(c.net)+" · nothing last month to compare with";}
    else{const ch=pr.net?(c.net-pr.net)/Math.abs(pr.net)*100:(c.net>0?100:c.net<0?-100:0);mv=50+cl(ch,-100,100)/2;if(c.net<0)mv=Math.min(mv,30);
      mh="Your result (businesses, personal, debt) "+(Math.abs(ch)<.5?"is the same as":(ch>0?"is up ":"is down ")+(Math.abs(ch)>999?"more than 999":Math.round(Math.abs(ch)))+"% vs")+" the same days of last month";}}
  pts.push({l:"Money",v:mv,h:mh});
  const ms=fnNow().spaces.map(sp=>{let i=0,o=0;E.forEach(e=>{if(e.s===sp.id&&e.d>=ym+"-01"&&e.d<=T){const v=fnDH(e);if(e.k==="in")i+=v;else o+=v;}});return i>0?(i-o)/i*100:null;}).filter(x=>x!=null),
    am=ms.length?ms.reduce((a,b)=>a+b,0)/ms.length:null;
  pts.push({l:"Margins",v:am==null?null:cl(am,0,50)*2,h:am==null?"No business with income this month":"Average margin "+Math.round(am)+"% ("+ms.length+(ms.length>1?" businesses":" business")+") · 50% or more = full"});
  const ok=pts.filter(x=>x.v!=null),t=ok.length?ok.reduce((n,x)=>n+x.v,0)/ok.length:null,
    lab=t==null?["","Not enough data yet"]:t>=80?["good","Doing great"]:t>=60?["good","Doing well"]:t>=40?["mid","Holding steady"]:["low","Needs attention"];
  return{t,lab,pts,mon:dAt(T).toLocaleDateString("en-GB",{month:"long"})};}
const HMART=`<svg viewBox="0 0 160 150" aria-hidden="true"><g fill="none" stroke="#16161A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 152c2-22 12-36 34-42l14-5h36l14 5c22 6 32 20 34 42" fill="#fff"/>
  <path d="M66 96v12c0 6 6 10 14 10s14-4 14-10V96" fill="#fff"/>
  <path d="M62 105 80 124 98 105" fill="#fff"/><path d="M62 105l-8 16 12 4 14-1M98 105l8 16-12 4-14-1" fill="#16161A"/>
  <path d="M80 124v26"/><circle cx="80" cy="132" r="1.4" fill="#16161A"/><circle cx="80" cy="142" r="1.4" fill="#16161A"/>
  <path d="M51 58c-6-2-9 6-5 12 2 3 5 4 7 3M109 58c6-2 9 6 5 12-2 3-5 4-7 3" fill="#fff"/>
  <path d="M52 52c0 26 11 46 28 46s28-20 28-46c0-6-1-11-3-15H55c-2 4-3 9-3 15Z" fill="#fff"/>
  <path d="M50 56c-4-24 10-40 32-40 16 0 30 8 30 26 0 6-1 10-3 14-4-10-10-16-18-18-10 6-24 8-41 18Z" fill="#16161A"/>
  <path d="M68 62c2-1 5-1 7 0M85 62c2-1 5-1 7 0"/><circle cx="71" cy="68" r="1.8" fill="#16161A"/><circle cx="89" cy="68" r="1.8" fill="#16161A"/>
  <path d="M80 70v8h-3M73 85c4 3 10 3 14 0"/></g></svg>`;
function hmScoreCard(){const S=hmScore();
  return `<section class="card hmsc" aria-label="How you are doing"><div class="hmscx"><h2>How you're doing, ${esc(OWNER)}</h2><span class="hmpill">This month · ${S.mon}</span>
    <div class="hmscv"><span class="hmscn">${S.t==null?"–":Math.round(S.t)}<small>/100</small></span><span class="hmsct ${S.lab[0]}">${S.lab[1]}</span></div>
    <div class="hmscp">${S.pts.map(x=>`<div class="hmsp"><span class="hmspl">${x.l}<b>${x.v==null?"–":Math.round(x.v)}</b></span><span class="hmspb"><i style="width:${x.v==null?0:Math.round(x.v)}%"></i></span><span class="meta">${x.h}</span></div>`).join("")}</div></div>
    <span class="hmart">${HMART}</span></section>`;}
function hmProgress(){const rows=hmRows(),C=2*Math.PI*40;
  return `<section class="hmpgs" aria-label="Your progress">${rows.map(r=>{const p=r[2]?Math.round(r[1]/r[2]*100):0;
    return `<${r[3]?"a":"div"} class="card hmpc"${r[3]?` href="${r[3]}"`:""}><span class="hmring" role="progressbar" aria-label="${r[0]}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="hmrt" cx="48" cy="48" r="40"/>${p?`<circle class="hmrv" cx="48" cy="48" r="40" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C*(1-p/100)).toFixed(2)}"/>`:""}</svg><b>${r[2]?p+"<small>%</small>":"–"}</b></span>
      <span class="hmpcx"><b>${r[0]}</b><span class="meta">${r[2]?`${r[1]} of ${r[2]} done`:"None yet"}</span></span></${r[3]?"a":"div"}>`;}).join("")}</section>`;}
/* profit graph: all the businesses together (personal charges are not in it) */
const hmK=n=>{const a=Math.abs(n),g=n<0?"-":"";return a>=1e6?g+(+(a/1e6).toFixed(1))+"M":a>=1e3?g+(+(a/1e3).toFixed(a>=1e4?0:1))+"K":g+Math.round(a);};
const hmNice=v=>{if(v<=0)return 0;const p=Math.pow(10,Math.floor(Math.log10(v))),m=v/p;return (m<=1?1:m<=2?2:m<=5?5:10)*p;};
function hmMoney(card,opt){if(!card)return;
  const T=todayS(),gen=!opt;let by={};if(gen)by=hmGenDays();else fnAll().filter(e=>e.s===opt.space&&e.d).forEach(e=>{const v=fnDH(e),o=by[e.d]||(by[e.d]={inc:0,out:0,per:0,debt:0});if(e.k==="in")o.inc+=v;else o.out+=v;});
  const rng=(a,b)=>{let inc=0,out=0,per=0,debt=0,n=0;for(const d in by)if(d>=a&&d<=b){inc+=by[d].inc;out+=by[d].out;per+=by[d].per||0;debt+=by[d].debt||0;n++;}return{inc,out,per,debt,biz:inc-out,net:inc-out-per-debt,n};},p2=n=>String(n).padStart(2,"0"),
    dTip=d=>dAt(d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}),B=[];let cur,prev,lab,cmp,unit;
  if(HMF==="month"){const ym=T.slice(0,7),last=+mEnd(ym).slice(8),pe=addD(ym+"-01",-1),pym=pe.slice(0,7),pd=Math.min(+T.slice(8),+pe.slice(8));
    for(let i=1;i<=last;i++){const d=ym+"-"+p2(i),o=rng(d,d);B.push({...o,tip:dTip(d),xl:i===1?dShort(d):(i===last||(i%7===1&&i<last-3))?String(i):"",fut:d>T});}
    cur=rng(ym+"-01",T);prev=rng(pym+"-01",pym+"-"+p2(pd));lab=dAt(T).toLocaleDateString("en-GB",{month:"long",year:"numeric"});cmp=(pd>1?"1–"+pd:"1")+" "+dAt(pe).toLocaleDateString("en-GB",{month:"short"});unit="day";}
  else if(HMF==="year"){const y=+T.slice(0,4);
    for(let m=1;m<=12;m++){const a=y+"-"+p2(m)+"-01",o=rng(a,mEnd(y+"-"+p2(m))),dt=dAt(a);B.push({...o,tip:dt.toLocaleDateString("en-GB",{month:"long",year:"numeric"}),xl:dt.toLocaleDateString("en-GB",{month:"short"}),xs:dt.toLocaleDateString("en-GB",{month:"narrow"}),fut:a>T});}
    cur=rng(y+"-01-01",T);prev=rng((y-1)+"-01-01",(y-1)+T.slice(4));lab="Year "+y;cmp="the same days of "+(y-1);unit="month";}
  else{const a=addD(T,-14);for(let i=0;i<15;i++){const d=addD(a,i),o=rng(d,d);B.push({...o,tip:dTip(d),xl:i%7===0?dShort(d):""});}
    cur=rng(a,T);prev=rng(addD(T,-29),addD(T,-15));lab="Last 15 days";cmp="the 15 days before";unit="day";}
  const d=cur.net-prev.net,arrow=up=>`<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="${up?"M5 1.5 9 8H1Z":"M5 8.5 1 2h8Z"}" fill="currentColor"/></svg>`;let dl;
  if(!prev.n)dl=`<span class="hmdl">No figures for ${cmp} to compare with</span>`;
  else if(Math.abs(d)<.5)dl=`<span class="hmdl">Same as ${cmp}</span>`;
  else{const pc=prev.net?Math.abs(d/prev.net*100):null,up=d>0;dl=`<span class="hmdl ${up?"up":"down"}">${arrow(up)}${up?"Up":"Down"} ${pc==null?fnM(Math.abs(d)):(pc>999?"more than 999":Math.round(pc))+"%"}</span><span>compared with ${cmp} (${fnM(prev.net)})</span>`;}
  const none=!B.some(b=>b.inc||b.out||b.per||b.debt);if(gen)B.forEach(b=>b.rows=[["Your result",b.net,"hmtk"],["Business profit",b.biz,""],["Personal expenses",-b.per,""],["Debt",-b.debt,""]]);
  card.innerHTML=`<div class="hmmc"><div class="hmml">
      <div class="hmmh"><div class="hmmt"><h2>${gen?"Your profit":"Profit"}</h2><span class="hmsub">${lab} · ${opt?esc(opt.name):"businesses, personal and debt together"}</span></div><div class="seg" role="group" aria-label="Period">${[["d15","15 days"],["month","Month"],["year","Year"]].map(([k,l])=>`<button type="button" data-hmf="${k}" class="${HMF===k?"on":""}"${HMF===k?' aria-pressed="true"':""}>${l}</button>`).join("")}</div></div>
      <div class="hmcmp">${dl}</div>
      <div class="hmplot" id="hmplot" tabindex="0" aria-label="Graph of the profit for each ${unit}. Use the left and right arrow keys to read each point."><svg role="img" aria-label="${lab}: ${gen?"your result "+fnM(cur.net)+", business profit "+fnM(cur.biz)+", personal expenses "+fnM(cur.per)+", debt "+fnM(cur.debt):"profit "+fnM(cur.net)+", income "+fnM(cur.inc)+", charges "+fnM(cur.out)}"></svg><div class="hmtip" role="status"></div>${none?`<div class="hmnone">Nothing entered in Finances for this period yet.</div>`:""}</div></div>
    <div class="hmmr"><div class="hmmh"><div class="hmmt"><h2>${opt?"Money":"Your money"}</h2><span class="hmsub">${lab}</span></div><a class="slink" href="#finances${opt?"/"+opt.space:""}">Finances${ic("right",14)}</a></div>
      <div class="hmtls${opt||gen?" four":""}">${(gen?[["hin","wallet","Business profit",cur.biz],["hout","user","Personal expenses",-cur.per],["hout","card","Debt (taken − paid back)",-cur.debt],["hnet","coin","Your result",cur.net]]:[["hin","wallet","Income",cur.inc],["hout","card","Charges",cur.out],["hnet","coin","Profit",cur.net]]).map(([k,i,l,v])=>`<div class="hmtl ${k}"><span class="hmti">${ic(i,20)}</span><span class="hmtv"><span>${l}</span><b>${fnM(v)}</b></span></div>`).join("")}${opt?hmMarginTile(cur):""}</div></div></div>`;
  $$("[data-hmf]",card).forEach(x=>x.onclick=()=>{HMF=x.dataset.hmf;hmMoney(card,opt);const n=$(`[data-hmf="${HMF}"]`,card);if(n)n.focus();});
  const box=$("#hmplot",card);box._draw=()=>hmChart(box,B);box._draw();}
/* v106: everything by day — business income and charges, personal expenses, debt taken minus paid back */
function hmGenDays(){const D=fnNow(),ids=new Set(D.spaces.map(x=>x.id)),by={},o=d=>by[d]||(by[d]={inc:0,out:0,per:0,debt:0,n:0});
  fnAll().forEach(e=>{if(!e.d)return;const v=fnDH(e);if(e.s==="personal"){o(e.d).per+=v;o(e.d).n++;}else if(ids.has(e.s)){const x=o(e.d);if(e.k==="in")x.inc+=v;else x.out+=v;x.n++;}});
  (D.debts||[]).forEach(d=>{if(d.d){o(d.d).debt+=fnDebtDH(d,d.a);o(d.d).n++;}(d.pays||[]).forEach(p=>{if(p.d){o(p.d).debt-=fnDebtDH(d,Math.min(p.a,d.a));o(p.d).n++;}});});return by;}
/* margin of the period as a ring (business page, v94) */
function hmMarginTile(cur){const C=2*Math.PI*40,m=cur.inc>0?(cur.inc-cur.out)/cur.inc*100:null,f=m==null?0:Math.max(0,Math.min(100,m));
  return `<div class="hmtl hmmg"><span class="hmring hmrs" role="img" aria-label="Margin ${m==null?"not known yet":Math.round(m)+"%"}"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="hmrt" cx="48" cy="48" r="40"/>${f?`<circle class="hmrv${m<0?" neg":""}" cx="48" cy="48" r="40" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C*(1-f/100)).toFixed(2)}"/>`:""}</svg><b class="${m!=null&&m<0?"neg":""}">${m==null?"–":Math.round(m)}${m==null?"":"<small>%</small>"}</b></span><span class="hmtv"><span>Margin</span><b>${m==null?"No income yet":Math.round(m)+"%"}</b><span class="hmmgh">profit ÷ income</span></span></div>`;}
/* which business in Finances belongs to a workspace business: the one chosen (b.fin), else the one with the same name */
function fnLink(b){const L=fnNow().spaces;return (b.fin&&L.find(x=>x.id===b.fin))||(b.fin===""?null:L.find(x=>x.name.trim().toLowerCase()===b.name.trim().toLowerCase()))||null;}
function fnLinkDlg(b){const cur=fnLink(b),L=fnNow().spaces.filter(x=>x===cur||(!x.solo&&!fnBizOf(x))||(x.solo&&!fnBizOf(x)));
  dialog({title:"Connect to Finances",sub:`Which business in Finances holds the money of ${b.name}?`,ok:"Save",
    body:`<label class="field"><span>Business in Finances</span><select class="in" name="f"><option value="">Not connected</option>${L.map(x=>`<option value="${x.id}"${cur&&cur.id===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`,
    onOk:s=>{const v=$("[name=f]",s).value,old=cur;b.fin=v;const nw=v&&fnNow().spaces.find(x=>x.id===v);if(nw)delete nw.solo;
      if(old&&old.id!==v){if(fnAll().some(e=>e.s===old.id)||(fnNow().debts||[]).some(d=>d.s===old.id))old.solo=true;else fnNow().spaces.splice(fnNow().spaces.indexOf(old),1);}
      fnSave();save();renderPage();toast(v?"Connected":"Not connected");}});}
function bizFinCard(card,b){const sp=fnLink(b);
  if(sp)return hmMoney(card,{space:sp.id,name:sp.name});
  const L=fnNow().spaces;
  card.innerHTML=`<div class="ch"><h2>Finances</h2></div><div class="row"><span class="ltile">${ic("wallet",16)}</span><span class="tx"><b>Not connected to Finances yet</b><span class="meta">${L.length?`Choose which business in Finances is ${esc(b.name)} to see its profit, income, charges and margin here.`:`Make ${esc(b.name)} in Finances first, then connect it here.`}</span></span>${L.length?`<button type="button" class="btn g sm" id="fnc">${ic("link",14)}Connect</button>`:`<a class="btn g sm" href="#finances">Open Finances</a>`}</div>`;
  const c=$("#fnc",card);if(c)c.onclick=()=>fnLinkDlg(b);}
let HMG=0;
function hmChart(box,B){
  const svg=$("svg",box),tip=$(".hmtip",box),W=Math.max(240,Math.round(svg.getBoundingClientRect().width)||0),H=Math.round(svg.getBoundingClientRect().height)||240,x0=46,x1=W-10,yT=12,yB=H-30,n=B.length;
  let k=n-1;while(k>0&&B[k].fut)k--;
  const vals=B.slice(0,k+1).map(b=>b.net),mx=Math.max(0,...vals),mn=Math.min(0,...vals),st=hmNice((mx-mn)/4)||1,bot=Math.floor(mn/st)*st,top=Math.max(Math.ceil(mx/st)*st,bot+st),
    Y=v=>yT+(top-v)/(top-bot)*(yB-yT),gap=n>1?(x1-x0)/(n-1):0,X=i=>n>1?x0+i*gap:(x0+x1)/2,y0=Y(0),f=v=>v.toFixed(1),id="hmg"+(++HMG),none=!B.some(b=>b.inc||b.out);
  let g=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop class="hmg0" offset="0"/><stop class="hmg1" offset="1"/></linearGradient></defs>`;
  for(let t=bot;t<=top+st/1e6;t+=st){const y=Math.round(Y(t))+.5;g+=`<line class="${Math.abs(t)<st/1e6?"hmzl":"hmgl"}" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/><text x="${x0-10}" y="${y}" text-anchor="end" dominant-baseline="middle">${hmK(Math.abs(t)<st/1e6?0:t)}</text>`;}
  B.forEach((b,i)=>{const l=gap<30&&b.xs?b.xs:b.xl;if(l)g+=`<text x="${f(X(i))}" y="${H-8}" text-anchor="${n>1&&i===0?"start":n>1&&i===n-1?"end":"middle"}">${l}</text>`;});
  if(!none){const P=B.slice(0,k+1).map((b,i)=>f(X(i))+" "+f(Y(b.net)));
    if(k>0){g+=`<path class="hmar" fill="url(#${id})" d="M${f(X(0))} ${f(y0)}L${P.join("L")}L${f(X(k))} ${f(y0)}Z"/><path class="hmln" d="M${P.join("L")}"/>`;}
    else g+=`<circle class="hmpt" cx="${f(X(0))}" cy="${f(Y(B[0].net))}" r="4"/>`;}
  B.forEach((b,i)=>{const a=Math.max(x0-8,X(i)-gap/2),z=Math.min(x1+8,X(i)+gap/2);g+=`<rect class="hmband" data-i="${i}" x="${f(n>1?a:x0)}" y="${yT-6}" width="${f(n>1?z-a:x1-x0)}" height="${yB-yT+12}"/>`;});
  g+=`<line class="hmcx" x1="0" x2="0" y1="${yT}" y2="${yB}"/><circle class="hmdot" r="5" cx="0" cy="0"/>`;
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=g;let at=-1;const cx=$(".hmcx",svg),dot=$(".hmdot",svg);
  const hide=()=>{at=-1;tip.classList.remove("on");svg.classList.remove("hov");$$(".hmband.on",svg).forEach(x=>x.classList.remove("on"));};
  const show=i=>{const b=B[i];if(!b||b.fut){hide();return;}if(at===i)return;hide();at=i;$(`.hmband[data-i="${i}"]`,svg).classList.add("on");
    const px=X(i),py=Y(b.net);cx.setAttribute("x1",f(px));cx.setAttribute("x2",f(px));dot.setAttribute("cx",f(px));dot.setAttribute("cy",f(py));svg.classList.add("hov");
    tip.textContent="";const h=document.createElement("h4");h.textContent=b.tip;tip.appendChild(h);
    (b.rows||[["Profit",b.net,"hmtk"],["Income",b.inc,""],["Charges",b.out,""]]).forEach(([k,v,c])=>{const r=document.createElement("div");if(c)r.className=c;const a=document.createElement("span");a.textContent=k;const n=document.createElement("b");n.textContent=fnM(v);r.append(a,n);tip.appendChild(r);});
    tip.classList.add("on");const rs=svg.getBoundingClientRect(),rb=box.getBoundingClientRect(),sx=rs.left-rb.left+px*rs.width/W,sy=rs.top-rb.top+py*rs.height/H,tw=tip.offsetWidth,th=tip.offsetHeight;
    const rt=sx+14,lf=rt+tw<=box.clientWidth?rt:sx-14-tw;tip.style.left=Math.max(0,Math.min(box.clientWidth-tw,lf))+"px";tip.style.top=Math.max(0,Math.min(box.clientHeight-th-4,sy-th/2))+"px";};
  svg.onpointermove=e=>{const t=e.target.closest(".hmband");if(t)show(+t.dataset.i);};svg.onpointerdown=svg.onpointermove;svg.onpointerleave=hide;
  box.onkeydown=e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault();show(Math.max(0,Math.min(k,at<0?k:at+(e.key==="ArrowLeft"?-1:1))));};
  box.onfocus=()=>{if(box.matches(":focus-visible"))show(k);};box.onblur=hide;}
addEventListener("resize",()=>{const b=document.getElementById("hmplot");if(b&&b._draw)b._draw();});
async function pHome(P){
  topBar(crumb("home","Home"));
  const _d=new Date(),date=_d.toLocaleDateString("en-GB",{weekday:"long"})+", "+_d.toLocaleDateString("en-GB",{day:"numeric",month:"long"}),hi=`<div class="hello"><small>${date}</small><h1>${hello()}, ${OWNER}</h1></div>`;
  const bs=bizList();
  if(!bs.length&&!M().projects.length){
    P.innerHTML=hi+`<div class="card"><div class="empty-box"><span class="tile">${ic("layers")}</span><h2>Start with your first business</h2>
       <p>Everything lives inside a business: its projects, people, to-dos and tools. Create one for each company you run — Devlops, Easy Flow, your stores…</p>
       <button type="button" class="btn p" id="first">${ic("plus",15)}Create a business</button></div></div>`;
    $("#first").onclick=()=>bizDialog();return;}
  if(!P.querySelector(".hello"))P.innerHTML=hi;
  await Promise.all([todoDoc(),calDoc(),fnDoc(),vbDoc(),sfDoc(),suDoc(),lbDoc()]);await Promise.all(vbScope(null).map(b=>getDoc(VBP(b.id)).catch(()=>null)));if(view.a!=="home")return;
  const A=allAlerts(),al=hmAlerts(A);
  P.innerHTML=hi+hmScoreCard()+(A.length?`<div style="margin-top:20px">${al}</div>`:"")+`<section class="card hmfin" id="hmfin" aria-label="Your money"></section>${hmGoals()}${hmProgress()}
    <div class="cols" style="margin-top:20px"><div class="c2">${hmComing()}</div>${A.length?"":`<div class="c1">${al}</div>`}</div>`;
  hmMoney($("#hmfin"));wireEv(P);wireTodos(P);
  $$("[data-surn]",P).forEach(x=>x.onclick=()=>{const o=suNow().subs.find(y=>y.id===x.dataset.surn);if(o)suRenewed(o);});
  $$("[data-sfpaid]",P).forEach(x=>x.onclick=()=>{const p=sfNow().people.find(y=>y.id===x.dataset.sfpaid),d=x.dataset.d;if(!p)return;if(!p.paid||typeof p.paid!=="object")p.paid={};p.paid[d]=Date.now();sfSave();renderPage();toast("Marked as paid: "+p.name+", "+dShort(d),{label:"Undo",run:()=>{delete p.paid[d];sfSave();renderPage();}});});
}
function bizRow(b){const ps=projOf(b.id),act=ps.filter(p=>p.status==="active").length;
  return `<a class="row" href="#b/${b.id??"personal"}" style="${bvars(b.color)}"><span class="bi md">${esc(initials(b.name))}</span><span class="tx"><b>${esc(b.name)}</b><span class="meta">${ps.length} project${ps.length===1?"":"s"} · ${act} active</span></span><span style="color:var(--icon)">${ic("right",16)}</span></a>`;}
function projRow(p){const b=bizOf(p.biz);
  return `<a class="row" href="#p/${p.id}"><span class="pi" style="${bvars(b.color)}">${esc(initials(p.name))}</span><span class="tx"><b>${esc(p.name)}</b><span class="meta">${esc(b.name)} · ${ago(p.updated)}</span></span><span class="badge st-${p.status}">${STATUS[p.status]}</span></a>`;}

let FILT={st:"all",q:"",biz:"all"};
function projTable(list,{showBiz=true}={}){
  if(!list.length)return `<div class="empty-box" style="padding:40px"><p>No projects match.</p></div>`;
  return `<div class="tw"><table class="t"><thead><tr><th scope="col">Project</th>${showBiz?'<th scope="col" class="hp">Business</th>':""}<th scope="col">Status</th><th scope="col" class="hp">Flags</th><th scope="col" class="hp">Updated</th><th scope="col"><span class="sr" style="position:absolute;left:-9999px">Actions</span></th></tr></thead><tbody>
   ${sortProj(list).map(p=>{const b=bizOf(p.biz);return `<tr data-p="${p.id}"><td class="name"><span class="pn"><span class="pi" style="${bvars(b.color)}">${esc(initials(p.name))}</span><a href="#p/${p.id}">${esc(p.name)}</a>${p.pinned?`<span class="pin" title="Pinned">${ic("pin",14)}</span>`:""}</span></td>
     ${showBiz?`<td class="hp"><span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span></td>`:""}<td><span class="badge st-${p.status}">${STATUS[p.status]}</span></td>
     <td class="hp">${(p.flags||[]).map(f=>`<span class="badge flag">${esc(f)}</span>`).join(" ")||'<span class="muted">—</span>'}</td><td class="muted hp">${ago(p.updated)}</td>
     <td style="width:40px;text-align:right"><button type="button" class="ib sm" data-pm="${p.id}" aria-label="Actions for ${esc(p.name)}">${ic("dots")}</button></td></tr>`;}).join("")}</tbody></table></div>`;
}
function wireTable(P){$$("tr[data-p]",P).forEach(tr=>tr.onclick=e=>{if(e.target.closest("button,a"))return;go("p/"+tr.dataset.p);});
  $$("[data-pm]",P).forEach(b=>b.onclick=e=>{e.stopPropagation();projectMenu(proj(b.dataset.pm),b);});}
function filterBar(withBiz){
  return `<div class="tools"><div class="seg" role="group" aria-label="Status">${[["all","All"],...Object.entries(STATUS)].map(([k,v])=>`<button type="button" data-st="${k}" class="${FILT.st===k?"on":""}">${v}</button>`).join("")}</div>
   ${withBiz?`<select class="in sm" id="fb" aria-label="Business" style="width:auto;min-width:170px"><option value="all">All businesses</option>${[...bizList(),PERSONAL].map(b=>`<option value="${b.id??"personal"}"${FILT.biz===(b.id??"personal")?" selected":""}>${esc(b.name)}</option>`).join("")}</select>`:""}
   <div class="r"><label class="sinput">${ic("search",15)}<input class="in sm" id="fq" placeholder="Search projects" value="${esc(FILT.q)}" aria-label="Search projects" style="width:220px"></label></div></div>`;
}
function applyFilt(list,withBiz){return list.filter(p=>(FILT.st==="all"||p.status===FILT.st)&&(!FILT.q||p.name.toLowerCase().includes(FILT.q.toLowerCase()))&&(!withBiz||FILT.biz==="all"||(p.biz??"personal")===FILT.biz));}
function wireFilters(P,rerender){
  $$("[data-st]",P).forEach(b=>b.onclick=()=>{FILT.st=b.dataset.st;rerender();});
  const fb=$("#fb",P);if(fb)fb.onchange=()=>{FILT.biz=fb.value;rerender();};
  const fq=$("#fq",P);fq.oninput=()=>{FILT.q=fq.value;const pos=fq.selectionStart;rerender();const n=$("#fq");n.focus();n.setSelectionRange(pos,pos);};
}
function pProjects(P){
  topBar(crumb("folder","All projects"));
  const all=M().projects.filter(live);
  const draw=()=>{const list=applyFilt(all,true);
    P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">All projects</h1><p>Every project across your businesses.</p></div></div><span class="count">${list.length} of ${all.length}</span><button type="button" class="btn p" id="np">${ic("plus",15)}New project</button></div>
     <section class="card">${filterBar(true)}${all.length?projTable(list):`<div class="empty-box"><span class="tile">${ic("folder")}</span><h2>No projects yet</h2><p>Create a project inside one of your businesses.</p></div>`}</section>`;
    $("#np").onclick=()=>projectDialog();wireTable(P);wireFilters(P,draw);};
  draw();
}
/* ---------- Inbox: conversations with team users (doc wsi/main). The team's side is simulated in the preview ("Acting as"). ---------- */
async function inboxDoc(){let d=await getDoc(IN);if(!d||typeof d!=="object")d={};if(!Array.isArray(d.threads))d.threads=[];if(!Array.isArray(d.items))d.items=[];return DS.docs[IN]=d;}
const inboxNow=()=>DS.docs[IN]||{threads:[],items:[]};
const inSave=()=>{saveDoc(IN);renderSide();};
const thItems=th=>inboxNow().items.filter(i=>i.th===th.id).sort((a,b)=>a.t-b.t);
const thPeople=th=>(th.members||[]).map(member).filter(Boolean);
const thName=th=>th.name||thPeople(th).map(m=>m.name).join(", ");
const thUnread=th=>inboxNow().items.filter(i=>i.th===th.id&&i.from!=="owner"&&i.t>(th.readAt||0)).length;
const inboxUnread=()=>inboxNow().threads.reduce((n,th)=>n+(thPeople(th).length?thUnread(th):0),0);
const RLAB={noted:"Noted",up:"👍",ok:"✅ Done",accept:"Accepted",decline:"Declined"};
const dNice=s=>{const n=dDiff(s);return n===0?"Today":n===1?"Tomorrow":n===-1?"Yesterday":dAt(s).toLocaleDateString("en-GB",{weekday:"short"})+", "+dShort(s);};
let INAS={},COMPK="note";
function itemStatus(i,th){
  if(i.cancel)return["Cancelled","bad"];const ms=thPeople(th),n=ms.length,re=i.kind==="meeting"?meetRe(i):(i.react||{}),se=i.seen||{};if(!n)return["Sent","sent"];
  if(i.kind==="todo"){const dn=ms.filter(m=>{const t=todosNow().find(x=>x.id===(i.todo||{})[m.id]);return t&&t.done;}).length;if(dn===n)return["Done","ok"];if(dn)return[`Done ${dn}/${n}`,"ok"];}
  else if(i.kind==="meeting"){const ac=ms.filter(m=>re[m.id]==="accept").length,de=ms.filter(m=>re[m.id]==="decline").length;
    if(n===1&&ac)return["Accepted","ok"];if(n===1&&de)return["Declined","bad"];if(ac||de)return[`${ac} accepted`+(de?` · ${de} declined`:""),ac?"ok":"bad"];}
  else{const r=ms.map(m=>re[m.id]).filter(Boolean);if(r.length)return[n===1?RLAB[r[0]]:`Answered ${r.length}/${n}`,"ok"];}
  const seen=ms.filter(m=>se[m.id]).length,late=i.kind!=="meeting"&&(i.due?dDiff(i.due)<0:Date.now()-i.t>864e5);
  if(seen===n)return[late?"Seen, no answer":"Seen",late?"warn":"seen"];if(seen)return[`Seen ${seen}/${n}`,"seen"];return[late?"Not seen yet":"Sent",late?"warn":"sent"];}
function msgHTML(i,th,as){
  const mine=i.from==="owner",m=mine?null:member(i.from),ps=thPeople(th),K={note:["Note","note"],todo:["To-do","check"],meeting:["Meeting","calendar"]}[i.kind],RE=i.kind==="meeting"?meetRe(i):(i.react||{});let right="",extra="";
  if(mine){const [lab,cls]=itemStatus(i,th);
    right=`<span class="ist s-${cls}">${cls==="ok"?ic("tick",13):""}${esc(lab)}</span>${cls==="warn"&&!as?`<button type="button" class="btn g sm" data-rem="${i.id}">Remind</button>`:""}`;
    const chips=[];
    if(i.kind==="meeting"&&i.meet)chips.push(i.ev&&!i.cancel?`<a class="tdue" href="#calendar/${i.ev}" title="Open in the calendar">${ic("calendar",13)}${dNice(i.meet.date)}${i.meet.time?" · "+esc(i.meet.time):""}</a>`:`<span class="tdue">${ic("calendar",13)}${dNice(i.meet.date)}${i.meet.time?" · "+esc(i.meet.time):""}</span>`);
    if(i.due&&i.kind!=="meeting")chips.push(`<span class="tdue${dDiff(i.due)<0&&cls!=="ok"?" late":""}">${ic("clock",13)}${i.kind==="todo"?"Due":"Answer by"} ${dNice(i.due)}</span>`);
    if(ps.length>1)ps.forEach(p=>{const r=RE[p.id],td=i.kind==="todo"&&todosNow().find(x=>x.id===(i.todo||{})[p.id]);const l=td&&td.done?"Done":r?RLAB[r]:"";if(l)chips.push(`<span class="badge">${esc(p.name.split(" ")[0])} · ${l}</span>`);});
    if(i.reminded)chips.push(`<span class="tdue">${ic("bell",13)}Reminded ${ago(i.reminded).toLowerCase()}</span>`);
    if(chips.length)extra+=`<div class="tdm">${chips.join("")}</div>`;
    if(as&&!i.cancel){const r=RE[as.id],B=(k,l)=>`<button type="button" class="btn g sm${r===k?" on":""}" data-re="${i.id}:${k}">${l}</button>`;
      if(i.kind==="todo"){const td=todosNow().find(x=>x.id===(i.todo||{})[as.id]);extra+=td?`<div class="iact"><button type="button" class="btn g sm${td.done?" on":""}" data-itd="${td.id}">${td.done?"Done ✓ (undo)":"Mark as done"}</button></div>`:"";}
      else extra+=`<div class="iact">${i.kind==="meeting"?B("accept","Accept")+B("decline","Decline"):B("noted","Noted")+B("up","👍")+B("ok","✅ Done")}</div>`;}}
  return `<div class="msg">${mine?`<span class="av" style="width:32px;height:32px" title="You">KN</span>`:(m?mav(m,32):`<span class="ltile">${ic("users",16)}</span>`)}<div class="mb"><div class="mh"><b>${mine?"You":esc(m?m.name:"Removed user")}</b>${mine&&K?`<span class="badge">${ic(K[1],12)}${K[0]}</span>`:""}<span class="meta">${ago(i.t)}</span><span class="mr">${right}${mine&&!as?`<button type="button" class="ib sm" data-im="${i.id}" aria-label="Message actions">${ic("dots")}</button>`:""}</span></div><div class="mtx">${esc(i.text)}</div>${extra}</div></div>`;}
function sendItem(th,kind,text,date,time){
  const it={id:uid(),th:th.id,from:"owner",kind,text,t:Date.now(),seen:{},react:{}};
  if(kind==="meeting"){if(!date){toast("Pick the date of the meeting");return false;}it.meet={date,time:time||""};const e=newEv({kind:"meeting",title:text,start:date,t1:time||"",who:th.members.slice(),inb:it.id});calNow().events.push(e);it.ev=e.id;caSave();}
  else if(date)it.due=date;
  if(kind==="todo"){it.todo={};thPeople(th).forEach(m=>{const bz=(m.biz||[]).filter(id=>M().biz.some(b=>b.id===id));const t={id:uid(),text,who:m.id,biz:bz.length===1?bz[0]:null,pid:null,due:date||null,pri:"normal",rep:null,note:"",done:false,created:Date.now()};todosNow().push(t);it.todo[m.id]=t.id;});tdSave();}
  inboxNow().items.push(it);inSave();return true;}
function newThreadDlg(){
  if(!members().length){go("team");toast("Create your users first");return;}
  dialog({title:"New message",sub:"Pick one person, or several for a group conversation.",ok:"Start",
    body:`<div class="clist">${members().map(m=>`<label class="crow"><input type="checkbox" name="m" value="${m.id}">${mav(m,28)}<span>${esc(m.name)}<small>${esc(m.title||m.email)}</small></span></label>`).join("")}</div>
      <label class="field"><span>Group name</span><input class="in" name="g" maxlength="50" placeholder="Only for groups — e.g. Store managers"></label>`,
    onOk:s=>{const ids=$$("[name=m]:checked",s).map(x=>x.value);if(!ids.length){toast("Tick at least one person");return false;}const D=inboxNow();
      let th=ids.length===1?D.threads.find(t=>t.members.length===1&&t.members[0]===ids[0]):null;
      if(!th){th={id:uid(),members:ids,name:ids.length>1?$("[name=g]",s).value.trim():"",created:Date.now(),readAt:Date.now()};D.threads.push(th);inSave();}
      go("inbox/"+th.id);}});
}
async function pInbox(P){
  topBar(crumb("inbox","Inbox"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Inbox</h1><p>Your line to the team. Send a note, a to-do or a meeting, and see who saw it and who answered.</p></div></div><button type="button" class="btn p" id="nm">${ic("plus",15)}New message</button></div><div id="ibody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#nm").onclick=()=>newThreadDlg();
  await Promise.all([inboxDoc(),todoDoc(),calDoc()]);const box=$("#ibody");if(view.a!=="inbox"||!box)return;
  const D=inboxNow(),lastT=th=>{const its=thItems(th);return its.length?its[its.length-1].t:th.created;},ths=D.threads.filter(th=>thPeople(th).length).sort((a,b)=>lastT(b)-lastT(a));
  if(!members().length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("users")}</span><h2>No users to write to yet</h2><p>Create your managers in Team. Then you can message them from here.</p><a class="btn p" href="#team">Open Team</a></div></section>`;return;}
  if(!ths.length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("inbox")}</span><h2>No conversations yet</h2><p>Start one with a manager, or with several people as a group.</p><button type="button" class="btn p" id="nm2">${ic("plus",15)}New message</button></div></section>`;$("#nm2").onclick=()=>newThreadDlg();return;}
  const picked=ths.find(t=>t.id===view.b),th=picked||ths[0],ps=thPeople(th),as=INAS[th.id]&&ps.find(m=>m.id===INAS[th.id])||null;
  if(as){let ch=0;thItems(th).forEach(i=>{if(i.from==="owner"){i.seen=i.seen||{};if(!i.seen[as.id]){i.seen[as.id]=Date.now();ch++;}}});if(ch)inSave();}
  else if((picked||innerWidth>900)&&thUnread(th)){th.readAt=Date.now();inSave();}
  const its=thItems(th),first=ps[0].name.split(" ")[0];
  box.innerHTML=`<div class="inbox${picked?" has-th":""}">
    <section class="card ilist" aria-label="Conversations"><div class="ch"><h2>Conversations</h2><span class="count">${ths.length}</span></div>
      ${ths.map(t=>{const p=thPeople(t),l=thItems(t),last=l[l.length-1],un=t===th&&!as?0:thUnread(t);return `<a class="row irow${t===th?" on":""}" href="#inbox/${t.id}"${t===th?' aria-current="true"':""}>${p.length>1?`<span class="ltile">${ic("users",16)}</span>`:mav(p[0],32)}<span class="tx"><b>${esc(thName(t))}</b><span class="meta">${last?esc((last.from==="owner"?"You: ":"")+last.text):"No messages yet"}</span></span><span class="iright"><span class="meta">${last?ago(last.t):""}</span>${un?`<span class="hotn">${un}</span>`:""}</span></a>`;}).join("")}</section>
    <section class="card ithread" aria-label="Conversation with ${esc(thName(th))}"><div class="ch"><a class="ib sm iback" href="#inbox" aria-label="Back to conversations">${ic("left")}</a>${ps.length>1?`<span class="ltile">${ic("users",16)}</span>`:mav(ps[0],32)}
        <div style="min-width:0"><h2>${esc(thName(th))}</h2><div class="muted" style="font-size:12.5px">${ps.length>1?esc(ps.map(m=>m.name.split(" ")[0]).join(", ")):esc(ps[0].title||ps[0].email)}</div></div>
        <div class="r"><select class="in sm" id="asSel" aria-label="Preview: act as" style="width:auto"><option value="">You</option>${ps.map(m=>`<option value="${m.id}"${as&&as.id===m.id?" selected":""}>Preview as ${esc(m.name.split(" ")[0])}</option>`).join("")}</select><button type="button" class="ib sm" id="thM" aria-label="Conversation actions">${ic("dots")}</button></div></div>
      ${as?`<div class="note-b" style="margin:14px 18px">${ic("info",16)}<span><b>Preview.</b> You are acting as ${esc(as.name)} to test replies and reactions. On your server ${esc(first)} does this from their own account.</span></div>`:""}
      <div class="imsgs" id="imsgs">${its.length?its.map(i=>msgHTML(i,th,as)).join(""):`<div class="empty-box" style="padding:40px 24px"><p>No messages yet. Write the first one below.</p></div>`}</div>
      <form class="comp" id="comp">${as?"":`<div class="seg" role="group" aria-label="What to send" style="align-self:flex-start">${[["note","Note"],["todo","To-do"],["meeting","Meeting"]].map(([k,l])=>`<button type="button" data-ck="${k}" class="${COMPK===k?"on":""}">${l}</button>`).join("")}</div>`}
        <textarea class="in" id="ctx" maxlength="2000" aria-label="Message"></textarea>
        <div class="comp-f">${as?"":`<label id="cdl"><span></span><input class="in sm" type="date" id="cdate"></label><label id="ctl">At<input class="in sm" type="time" id="ctime"></label>`}<button type="submit" class="btn p">${ic("send",15)}Send</button></div></form></section></div>`;
  const ms=$("#imsgs");ms.scrollTop=ms.scrollHeight;
  $("#asSel").onchange=e=>{INAS[th.id]=e.target.value||null;renderPage();};
  $("#thM").onclick=e=>menu(e.currentTarget,[...(ps.length>1?[{label:"Rename group",icon:"edit",run:()=>dialog({title:"Rename group",ok:"Save",body:`<label class="field"><span>Group name</span><input class="in" name="g" maxlength="50" value="${esc(th.name||"")}"></label>`,onOk:s=>{th.name=$("[name=g]",s).value.trim();inSave();renderPage();}})}]:[]),
    {label:"Delete conversation",icon:"trash",danger:true,run:()=>confirmDlg("Delete this conversation?","All its messages are deleted. To-dos you sent stay in To-dos.","Delete",()=>{D.threads=D.threads.filter(x=>x!==th);D.items=D.items.filter(i=>i.th!==th.id);inSave();go("inbox");})}]);
  const tx=$("#ctx"),setK=()=>{if(as){tx.placeholder="Reply as "+first+"…";return;}
    tx.placeholder=COMPK==="note"?"Write a note to "+esc(thName(th))+"…":COMPK==="todo"?"What should "+(ps.length>1?"they":first)+" do?":"What is the meeting about?";
    $("#cdl span").textContent=COMPK==="note"?"Answer by":COMPK==="todo"?"Due":"Date";$("#ctl").hidden=COMPK!=="meeting";$$("[data-ck]").forEach(b=>b.classList.toggle("on",b.dataset.ck===COMPK));};
  setK();$$("[data-ck]",box).forEach(b=>b.onclick=()=>{COMPK=b.dataset.ck;setK();tx.focus();});
  tx.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();$("#comp").requestSubmit();}};
  $("#comp").onsubmit=e=>{e.preventDefault();const v=tx.value.trim();if(!v){tx.focus();return;}
    if(as){D.items.push({id:uid(),th:th.id,from:as.id,kind:"reply",text:v,t:Date.now()});inSave();}
    else if(!sendItem(th,COMPK,v,$("#cdate").value,$("#ctime").value))return;
    renderPage();const n=$("#ctx");if(n)n.focus();};
  $$("[data-rem]",box).forEach(x=>x.onclick=()=>{const i=D.items.find(y=>y.id===x.dataset.rem);i.reminded=Date.now();inSave();renderPage();toast("Reminder noted. Real e-mail reminders start on your server.");});
  $$("[data-re]",box).forEach(x=>x.onclick=()=>{const [id,k]=x.dataset.re.split(":"),i=D.items.find(y=>y.id===id);const re=i.kind==="meeting"?meetRe(i):(i.react=i.react||{});if(re[as.id]===k)delete re[as.id];else re[as.id]=k;inSave();if(i.ev)caSave();renderPage();});
  $$("[data-itd]",box).forEach(x=>x.onclick=()=>{const t=todosNow().find(y=>y.id===x.dataset.itd);if(!t)return;t.done=!t.done;if(t.done)t.doneAt=Date.now();else delete t.doneAt;tdSave();renderPage();});
  $$("[data-im]",box).forEach(x=>x.onclick=()=>{const i=D.items.find(y=>y.id===x.dataset.im),k=D.items.indexOf(i);menu(x,[{label:"Copy text",icon:"copy",run:()=>copyText(i.text,"Text")},"-",
    {label:"Delete",icon:"trash",danger:true,run:()=>{D.items.splice(k,1);inSave();renderPage();toast("Message deleted",{label:"Undo",run:()=>{D.items.splice(k,0,i);inSave();renderPage();}});}}]);});
}
/* ---------- Drawing: free sheets outside any project (index wsd/main, sheet content wsd/<id> = the same doc as a project Drawing sheet page) ---------- */
let _dwP=null;const DWP=id=>"wsd/"+id;
const dwNow=()=>{const d=DS.docs[DW];if(!d||typeof d!=="object")return{sheets:[]};if(!Array.isArray(d.sheets))d.sheets=[];return d;};
function dwDoc(){return _dwP||(_dwP=getDoc(DW).then(d=>{if(!d||typeof d!=="object")DS.docs[DW]={sheets:[]};return dwNow();}));}
const dwSave=delay=>saveDoc(DW,delay);
async function cpDoc(from,to,blank){const d=await getDoc(from);DS.docs[to]=d?clone(d):blank();saveDoc(to);}
function dwNew(){const L=dwNow().sheets,used=new Set(L.map(x=>x.title));let t="Sheet",n=1;while(used.has(t)){n++;t="Sheet "+n;}const sh={id:uid(),title:t,created:Date.now(),updated:Date.now()};L.unshift(sh);DS.docs[DWP(sh.id)]=LEG.blank.sheet();saveDoc(DWP(sh.id));dwSave();go("drawing/"+sh.id);}
function dwDelete(sh){const L=dwNow().sheets,k=L.indexOf(sh);if(k<0)return;L.splice(k,1);dwSave();let back=false;if(view.b===sh.id)go("drawing");renderPage();
  toast("Sheet deleted",{label:"Undo",run:()=>{back=true;dwNow().sheets.splice(Math.min(k,dwNow().sheets.length),0,sh);dwSave();renderPage();}});setTimeout(()=>{if(!back)delDoc(DWP(sh.id));},15000);}
function dwMenu(sh,anchor){menu(anchor,[{label:"Open",icon:"pen",run:()=>go("drawing/"+sh.id)},{label:"Rename",icon:"edit",run:()=>dialog({title:"Rename sheet",ok:"Rename",body:`<label class="field"><span>Sheet name</span><input class="in" name="n" maxlength="80" value="${esc(sh.title)}"></label>`,onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v)return false;sh.title=v;dwSave();renderPage();}})},
  {label:"Duplicate",icon:"copy",run:async()=>{const n={id:uid(),title:sh.title+" (copy)",created:Date.now(),updated:Date.now()};await cpDoc(DWP(sh.id),DWP(n.id),LEG.blank.sheet);const L=dwNow().sheets;L.splice(L.indexOf(sh)+1,0,n);dwSave();renderPage();toast("Copy made");}},
  {label:ptlOn("sheet",sh.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("sheet",sh.id,sh.title)},
  {label:"Copy to a project",icon:"folder",run:()=>pickProjectDlg("Copy to a project","A copy of this sheet is added to the project as a Drawing sheet page.",async pid=>{const p=proj(pid);if(!p)return;const pg={id:uid(),kind:"sheet",title:sh.title,created:Date.now()};await cpDoc(DWP(sh.id),PG(pg.id),LEG.blank.sheet);p.pages.push(pg);p.updated=Date.now();save();hlog(p.id,"page+","added the page “"+pg.title+"” from Drawing",{pg:pg.id});renderSide();toast("Copied to "+p.name,{label:"Open",run:()=>go("p/"+p.id+"/"+pg.id)});})},"-",
  {label:"Delete",icon:"trash",danger:true,run:()=>dwDelete(sh)}]);}
async function pDrawing(P){
  await dwDoc();if(view.a!=="drawing")return;const L=dwNow().sheets,cur=view.b&&L.find(x=>x.id===view.b);LEGCUR=null;
  if(cur){const path=DWP(cur.id);
    topBar(`<a href="#drawing" style="display:inline-flex;align-items:center;gap:6px">${ic("pen",15)}Drawing</a><span class="sep">/</span><b>${esc(cur.title)}</b>`);
    P.innerHTML=`<div class="dwhead"><a class="ib" href="#drawing" aria-label="Back to the sheets">${ic("left")}</a><input class="nbt" id="nbt" maxlength="80" value="${esc(cur.title)}" aria-label="Sheet name" placeholder="Untitled"><span class="count" id="nbe">${cur.updated?"Edited "+ago(cur.updated).toLowerCase():""}</span>${ptlOn("sheet",cur.id)?`<button type="button" class="badge ptlb" id="dwptl">${ic("eye",12)}Portal on</button>`:""}<button type="button" class="ib" id="dwm" aria-label="Sheet actions">${ic("dots")}</button></div><div id="pbody" class="leg lwrap board"></div>`;
    const pb=$("#pbody"),tok=pb._tok=uid();pb.innerHTML=`<div class="empty-box"><p>Opening…</p></div>`;
    LEGCUR={p:{id:"_dw"},pg:{id:cur.id,path,title:cur.title,kind:"sheet"},touch:()=>{cur.updated=Date.now();dwSave(1500);const e=$("#nbe");if(e)e.textContent="Edited just now";}};
    getDoc(path).then(d=>{if(pb._tok!==tok||!document.contains(pb))return;if(!d){d=LEG.blank.sheet();DS.docs[path]=d;saveDoc(path);}LEG.renderSketch(LEGCUR.p,LEGCUR.pg,DS.docs[path]);});
    const t=$("#nbt");t.oninput=()=>{cur.title=t.value.trim()||"Untitled";cur.updated=Date.now();LEGCUR.pg.title=cur.title;dwSave(800);};t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();t.blur();}};
    $("#dwm").onclick=e=>dwMenu(cur,e.currentTarget);const pb2=$("#dwptl");if(pb2)pb2.onclick=()=>portalDlg("sheet",cur.id,cur.title);return;}
  topBar(crumb("pen","Drawing"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Drawing</h1><p>Free sheets to sketch an idea, a layout or a plan, outside any project.</p></div></div><button type="button" class="btn p" id="dwnew">${ic("plus",15)}New sheet</button></div>
    ${L.length?`<section class="card"><div class="ch"><h2>Sheets</h2><span class="count">${L.length}</span></div>${L.map(sh=>`<div class="row"><span class="ltile">${ic("pen",16)}</span><span class="tx"><a class="lgname" href="#drawing/${sh.id}">${esc(sh.title)}</a><span class="meta">${sh.updated?"Edited "+ago(sh.updated).toLowerCase():""}</span></span>${ptlOn("sheet",sh.id)?`<span class="badge ptlb">${ic("eye",12)}Portal</span>`:""}<a class="btn g sm" href="#drawing/${sh.id}">Open</a><button type="button" class="ib sm" data-dwm="${sh.id}" aria-label="Actions for ${esc(sh.title)}">${ic("dots")}</button></div>`).join("")}<button type="button" class="row addrow" id="dwnew2">${ic("plus",15)}New sheet</button></section>`
      :`<section class="card"><div class="empty-box"><span class="tile">${ic("pen")}</span><h2>No sheets yet</h2><p>Open a blank sheet and draw: pen, shapes, text, eraser and a pointer to present.</p><button type="button" class="btn p" id="dwnew2">${ic("plus",15)}New sheet</button></div></section>`}`;
  $("#dwnew").onclick=dwNew;$("#dwnew2").onclick=dwNew;$$("[data-dwm]",P).forEach(x=>x.onclick=()=>dwMenu(L.find(s=>s.id===x.dataset.dwm),x));
}
/* ---------- Templates: a saved project structure (index wsm/main, page content wsm/<pageId>) + three built-in starters ---------- */
const TPSTART=[{id:"st_store",name:"Shopify store build",desc:"From the brief to the launch of a store",start:true,pages:[["note","Brief"],["phases","Build phases"],["table","Sections list"],["diagram","Site map"],["images","Product photos"]]},
  {id:"st_client",name:"Client website",desc:"A site for an agency client",start:true,pages:[["note","Client brief"],["phases","Phases"],["diagram","Site map"],["images","Moodboard"],["note","Feedback"]]},
  {id:"st_ads",name:"Ad campaign",desc:"Plan, offers and creatives for a campaign",start:true,pages:[["note","Plan"],["table","Offers"],["images","Creatives"],["videos","Clips"]]}].map(t=>({...t,pages:t.pages.map(([kind,title])=>({kind,title}))}));
let _tpP=null;const TPP=id=>"wsm/"+id;
const tpNow=()=>{const d=DS.docs[TP];if(!d||typeof d!=="object")return{templates:[]};if(!Array.isArray(d.templates))d.templates=[];return d;};
function tpDoc(){return _tpP||(_tpP=getDoc(TP).then(d=>{if(!d||typeof d!=="object")DS.docs[TP]={templates:[]};return tpNow();}));}
const tpSave=()=>saveDoc(TP);
const tplAll=()=>[...tpNow().templates,...TPSTART];
/* give a new project the pages of a template (content is copied when the template kept it) */
function tplFill(p,t){t.pages.forEach(x=>{const pg={id:uid(),kind:x.kind,title:x.title,created:Date.now()};p.pages.push(pg);if(x.id)getDoc(TPP(x.id)).then(d=>{if(d){DS.docs[PG(pg.id)]=clone(d);saveDoc(PG(pg.id));}});});}
function tplSaveDlg(p){if(!p.pages.length){toast("This project has no pages to save");return;}
  dialog({title:"Save as a template",sub:"New projects can start with the same pages as “"+p.name+"”.",ok:"Save template",
    body:`<label class="field"><span>Template name</span><input class="in" name="n" maxlength="80" value="${esc(p.name)}"></label>
      <label class="field"><span>Short description</span><input class="in" name="d" maxlength="140" placeholder="What it is for"></label>
      <label class="crow"><input type="checkbox" name="c" checked><span>Keep what is written in the pages<small>Untick to keep only the page names</small></span></label>`,
    onOk:s=>{const name=$("[name=n]",s).value.trim();if(!name){$("[name=n]",s).focus();return false;}const keep=$("[name=c]",s).checked;
      const t={id:uid(),name,desc:$("[name=d]",s).value.trim(),from:p.name,created:Date.now(),pages:p.pages.map(pg=>{const x={kind:pg.kind,title:pg.title};if(keep){x.id=uid();cpDoc(PG(pg.id),TPP(x.id),()=>null).catch(()=>{});}return x;})};
      tpDoc().then(()=>{tpNow().templates.unshift(t);tpSave();toast("Template saved",{label:"Open",run:()=>go("templates")});if(view.a==="templates")renderPage();});}});}
function tplRow(t){const kinds=[...new Set(t.pages.map(x=>(KINDS[x.kind]||{}).label||x.kind))];
  return `<div class="row tplr"><span class="ltile">${ic("template",16)}</span><span class="tx"><b>${esc(t.name)}</b><span class="meta">${t.pages.length} page${t.pages.length===1?"":"s"} · ${esc(t.desc||kinds.join(", "))}</span></span><span class="tplk">${t.pages.some(x=>x.id)?`<span class="badge">With content</span>`:""}</span><button type="button" class="btn g sm" data-tpu="${t.id}">Use</button>${t.start?"":`<button type="button" class="ib sm" data-tpm="${t.id}" aria-label="Actions for ${esc(t.name)}">${ic("dots")}</button>`}</div>`;}
async function pTemplates(P){
  topBar(crumb("template","Templates"));await tpDoc();if(view.a!=="templates")return;const L=tpNow().templates;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Templates</h1><p>Start a project with its pages already there. Save any project as a template from its ••• menu.</p></div></div></div>
    <section class="card"><div class="ch"><h2>Your templates</h2><span class="count">${L.length||""}</span></div>${L.length?L.map(tplRow).join(""):`<div class="row"><span class="ltile">${ic("template",16)}</span><span class="tx"><b>None yet</b><span class="meta">Open a project, click ••• and choose “Save as a template…”</span></span></div>`}</section>
    <section class="card" style="margin-top:20px"><div class="ch"><h2>Starters</h2><span class="count">${TPSTART.length}</span></div>${TPSTART.map(tplRow).join("")}</section>`;
  $$("[data-tpu]",P).forEach(x=>x.onclick=()=>projectDialog(undefined,x.dataset.tpu));
  $$("[data-tpm]",P).forEach(x=>x.onclick=()=>{const t=L.find(y=>y.id===x.dataset.tpm),k=L.indexOf(t);menu(x,[{label:"Rename",icon:"edit",run:()=>dialog({title:"Rename template",ok:"Save",body:`<label class="field"><span>Template name</span><input class="in" name="n" maxlength="80" value="${esc(t.name)}"></label><label class="field"><span>Short description</span><input class="in" name="d" maxlength="140" value="${esc(t.desc||"")}"></label>`,onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v)return false;t.name=v;t.desc=$("[name=d]",s).value.trim();tpSave();renderPage();}})},"-",
    {label:"Delete",icon:"trash",danger:true,run:()=>{L.splice(k,1);tpSave();renderPage();let back=false;toast("Template deleted",{label:"Undo",run:()=>{back=true;tpNow().templates.splice(Math.min(k,tpNow().templates.length),0,t);tpSave();renderPage();}});setTimeout(()=>{if(!back)t.pages.forEach(pg=>{if(pg.id)delDoc(TPP(pg.id));});},15000);}}]);});
}
/* ---------- Clients: a simple tracker from first contact to finished work (doc wsr/main) ---------- */
const CRST=[["lead","Lead"],["talk","In discussion"],["offer","Offer sent"],["active","Active"],["done","Done"],["lost","Lost"]],CRSRC=["","Instagram","Facebook","WhatsApp","Referral","Website","Portfolio","Other"];
let _crP=null,CRF={tab:"all",biz:"",q:""};
const crNow=()=>{const d=DS.docs[CR];if(!d||typeof d!=="object")return{clients:[]};if(!Array.isArray(d.clients))d.clients=[];return d;};
function crDoc(){return _crP||(_crP=getDoc(CR).then(d=>{if(!d||typeof d!=="object")DS.docs[CR]={clients:[]};return crNow();}));}
const crSave=()=>{saveDoc(CR);renderSide();};
const crLabel=k=>(CRST.find(x=>x[0]===k)||CRST[0])[1],crOpen=c=>c.stage!=="done"&&c.stage!=="lost";
/* open clients whose next step is due today or late */
const crDue=()=>crNow().clients.filter(c=>crOpen(c)&&c.nextDate&&dDiff(c.nextDate)<=0);
const crNext=c=>{if(!crOpen(c)||(!c.next&&!c.nextDate))return"";const n=c.nextDate?dDiff(c.nextDate):null,cls=n===null?"":n<0?" late":n===0?" today":"";
  return `<span class="tdue${cls}">${ic("clock",13)}${esc(c.next||"Follow up")}${c.nextDate?" · "+(n<0?"late, ":"")+dNice(c.nextDate):""}</span>`;};
function crSet(c,st){c.stage=st;c.updated=Date.now();(c.log=c.log||[]).unshift({id:uid(),t:Date.now(),text:"Moved to “"+crLabel(st)+"”",auto:true});crSave();renderPage();toast(c.name+" → "+crLabel(st));}
function crDelete(c){const L=crNow().clients,k=L.indexOf(c);if(k<0)return;L.splice(k,1);crSave();renderPage();toast("Client deleted",{label:"Undo",run:()=>{crNow().clients.splice(Math.min(k,crNow().clients.length),0,c);crSave();renderPage();}});}
function crMenu(c,anchor){menu(anchor,[{label:"Open",icon:"handshake",run:()=>clientView(c)},{label:"Edit",icon:"edit",run:()=>clientDlg(c)},...(c.next||c.nextDate?[{label:"Add the next step to my to-dos",icon:"check",run:()=>{todosNow().push({id:uid(),text:(c.next||"Follow up")+" — "+c.name,who:null,biz:c.biz||null,pid:null,due:c.nextDate||null,pri:"normal",rep:null,note:"",done:false,created:Date.now()});tdSave();toast("Added to your to-dos",{label:"Open",run:()=>go("todos")});}}]:[]),"-",
  {label:"Move to",head:true},...CRST.filter(x=>x[0]!==c.stage).map(([k,l])=>({label:l,icon:k==="lost"?"x":k==="done"?"tick":"right",run:()=>crSet(c,k)})),"-",{label:"Delete client",icon:"trash",danger:true,run:()=>crDelete(c)}]);}
function clientDlg(c,pre={}){
  const v=c||{name:"",contact:"",phone:"",email:"",site:"",city:"",source:"",biz:null,stage:"lead",value:"",next:"",nextDate:"",projects:[],notes:"",...pre},isNew=!c,ps=M().projects.filter(live);
  dialog({title:isNew?"New client":"Edit client",ok:isNew?"Add client":"Save",cls:"wide",
    body:`<div class="frow"><label class="field"><span>Client or company</span><input class="in" name="x" maxlength="80" autocomplete="off" value="${esc(v.name)}"></label>
        <label class="field"><span>Contact person</span><input class="in" name="co" maxlength="80" autocomplete="off" value="${esc(v.contact||"")}"></label></div>
      <div class="frow"><label class="field"><span>Stage</span><select class="in" name="st">${CRST.map(([k,l])=>`<option value="${k}"${v.stage===k?" selected":""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Business</span><select class="in" name="b"><option value="">No business</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label></div>
      <div class="frow"><label class="field"><span>Phone</span><input class="in" name="ph" maxlength="30" autocomplete="off" inputmode="tel" value="${esc(v.phone||"")}"></label>
        <label class="field"><span>E-mail</span><input class="in" name="em" maxlength="120" autocomplete="off" inputmode="email" value="${esc(v.email||"")}"></label></div>
      <div class="frow"><label class="field"><span>Website or store</span><input class="in" name="si" maxlength="200" autocomplete="off" placeholder="store.com" value="${esc(v.site||"")}"></label>
        <label class="field"><span>City or country</span><input class="in" name="ci" maxlength="60" autocomplete="off" value="${esc(v.city||"")}"></label></div>
      <div class="frow"><label class="field"><span>Came from</span><select class="in" name="so">${CRSRC.map(x=>`<option value="${x}"${(v.source||"")===x?" selected":""}>${x||"Not set"}</option>`).join("")}</select></label>
        <label class="field"><span>Deal value</span><input class="in" name="va" maxlength="40" autocomplete="off" placeholder="e.g. 8 000 DH" value="${esc(v.value||"")}"></label></div>
      <div class="frow"><label class="field"><span>Next step</span><input class="in" name="nx" maxlength="120" autocomplete="off" placeholder="e.g. Send the offer, Call back" value="${esc(v.next||"")}"></label>
        <label class="field"><span>On</span><input class="in" type="date" name="nd" value="${esc(v.nextDate||"")}"><small>You see it as due on that day</small></label></div>
      ${ps.length?`<label class="field"><span>Projects for this client</span><select class="in" name="pr" multiple size="${Math.min(5,ps.length)}" style="height:auto;padding:6px">${ps.map(p=>`<option value="${p.id}"${(v.projects||[]).includes(p.id)?" selected":""}>${esc(p.name)}</option>`).join("")}</select><small>Hold Ctrl (or ⌘) to pick more than one</small></label>`:""}
      <label class="field"><span>Notes</span><textarea class="in" name="n" maxlength="3000" placeholder="What they want, budget, how they like to work…">${esc(v.notes||"")}</textarea></label>`,
    onOk:s=>{const name=$("[name=x]",s).value.trim();if(!name){$("[name=x]",s).focus();toast("Write the client's name");return false;}const g=n=>$("[name="+n+"]",s).value.trim(),pr=$("[name=pr]",s);
      const nv={name,contact:g("co"),stage:g("st"),biz:g("b")||null,phone:g("ph"),email:g("em"),site:g("si"),city:g("ci"),source:g("so"),value:g("va"),next:g("nx"),nextDate:g("nd"),projects:pr?[...pr.selectedOptions].map(o=>o.value):(v.projects||[]),notes:g("n"),updated:Date.now()};
      if(isNew)crNow().clients.unshift({id:uid(),c:crNow().clients.length%MTINT.length,log:[],created:Date.now(),...nv});
      else{if(c.stage!==nv.stage)(c.log=c.log||[]).unshift({id:uid(),t:Date.now(),text:"Moved to “"+crLabel(nv.stage)+"”",auto:true});Object.assign(c,nv);}
      crSave();renderPage();toast(isNew?"Client added":"Saved");}});
}
function clientView(c){
  const dl=dialog({title:c.name,sub:[c.contact,c.city].filter(Boolean).join(" · "),ok:null,cls:"wide",body:`<div id="crb" style="display:flex;flex-direction:column;gap:20px"></div>`});
  const paint=()=>{const box=$("#crb",dl),b=c.biz&&M().biz.find(x=>x.id===c.biz),wa=waLink(c.phone),site=c.site&&normUrl(c.site),ps=(c.projects||[]).map(proj).filter(Boolean);c.log=c.log||[];
    const D=(l,v)=>v?`<div><dt>${l}</dt><dd>${v}</dd></div>`:"";
    box.innerHTML=`<div class="sfhead">${mav(c,48)}<div style="display:flex;gap:6px;flex-wrap:wrap;flex:1"><span class="badge cs-${c.stage}">${crLabel(c.stage)}</span>${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${c.value?`<span class="badge">${esc(c.value)}</span>`:""}${crNext(c)}</div></div>
      ${c.phone||c.email||site?`<div class="sfacts">${c.phone?`<a class="btn g sm" href="tel:${esc(c.phone.replace(/\s/g,""))}">${ic("phone",14)}Call</a>`:""}${wa?`<a class="btn g sm" href="${wa}" target="_blank" rel="noopener">${ic("send",14)}WhatsApp</a>`:""}${c.email?`<a class="btn g sm" href="mailto:${esc(c.email)}">${ic("mail",14)}E-mail</a>`:""}${site?`<a class="btn g sm" href="${esc(site)}" target="_blank" rel="noopener">${ic("ext",14)}${esc(lgHost(c.site))}</a>`:""}</div>`:""}
      <dl class="dgrid" style="margin:0">${D("Contact",esc(c.contact||""))}${D("Phone",esc(c.phone||""))}${D("E-mail",esc(c.email||""))}${D("City or country",esc(c.city||""))}${D("Came from",esc(c.source||""))}${D("Client since",c.created?dAt(dS(new Date(c.created))).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"")}</dl>
      ${c.notes?`<div class="field"><span>Notes</span><p class="mnote">${esc(c.notes)}</p></div>`:""}
      ${ps.length?`<div class="field"><span>Projects</span><div>${ps.map(p=>`<a class="srow" href="#p/${p.id}" data-go><span class="ltile">${ic("folder",16)}</span><span class="tx"><b>${esc(p.name)}</b><span>${p.archived?"Archived":p.status==="done"?"Done":p.status==="paused"?"Paused":"Active"}</span></span><span style="color:var(--icon);display:grid">${ic("right",16)}</span></a>`).join("")}</div></div>`:""}
      <div class="field"><span>Journal</span><div class="dadd" style="margin:0 0 4px"><input class="in" id="crj" maxlength="300" placeholder="What happened? e.g. Called, wants the offer by Friday" aria-label="New journal line"><button type="button" class="btn g" id="crja">Add</button></div>
        <div class="crlog">${c.log.map(l=>`<div class="srow"><span class="tx"><b class="wrap">${esc(l.text)}</b><span>${Date.now()-l.t<864e5?ago(l.t):dAt(dS(new Date(l.t))).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</span></span>${l.auto?"":`<button type="button" class="ib sm" data-jx="${l.id}" aria-label="Remove this line">${ic("x")}</button>`}</div>`).join("")}</div></div>
      <div class="mfoot"><button type="button" class="btn g" data-del style="color:var(--danger)">${ic("trash",14)}Delete</button><span style="flex:1"></span><button type="button" class="btn g" data-ed>${ic("edit",14)}Edit</button><button type="button" class="btn p" data-cl>Done</button></div>`;
    const add=()=>{const i=$("#crj",box),t=i.value.trim();if(!t){i.focus();return;}c.log.unshift({id:uid(),t:Date.now(),text:t});c.updated=Date.now();saveDoc(CR);paint();$("#crj",dl).focus();};
    $("#crja",box).onclick=add;$("#crj",box).onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();add();}};
    $$("[data-jx]",box).forEach(x=>x.onclick=()=>{c.log=c.log.filter(l=>l.id!==x.dataset.jx);saveDoc(CR);paint();});$$("[data-go]",box).forEach(x=>x.onclick=()=>dl._close());
    $("[data-del]",box).onclick=()=>{dl._close();crDelete(c);};$("[data-ed]",box).onclick=()=>{dl._close();clientDlg(c);};$("[data-cl]",box).onclick=()=>{dl._close();renderPage();};};
  paint();setTimeout(()=>{const a=document.activeElement;if(a&&a.id==="crj"&&innerWidth<=900)a.blur();},90);
}
function crRow(c){const b=c.biz&&M().biz.find(x=>x.id===c.biz),n=(c.projects||[]).map(proj).filter(Boolean).length;
  return `<div class="row crr">${mav(c,32)}<span class="tx"><button type="button" class="lgname" data-cro="${c.id}">${esc(c.name)}</button><span class="meta">${esc([c.contact,c.city,c.source].filter(Boolean).join(" · ")||"No details yet")}</span></span>
    <span class="chips">${crNext(c)}${n?`<span class="tdue">${ic("folder",13)}${n}</span>`:""}${c.value?`<span class="badge">${esc(c.value)}</span>`:""}${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}<span class="badge cs-${c.stage}">${crLabel(c.stage)}</span></span><button type="button" class="ib sm" data-crm="${c.id}" aria-label="Actions for ${esc(c.name)}">${ic("dots")}</button></div>`;}
function bizClientsCard(b){const L=crNow().clients.filter(c=>c.biz===b.id&&crOpen(c));
  return `<section class="card"><div class="ch"><h2>Clients</h2><span class="count">${L.length||""}</span><div class="r"><a class="slink" href="#clients">All clients${ic("right",14)}</a></div></div>
    ${L.slice(0,6).map(c=>`<div class="row">${mav(c,32)}<span class="tx"><button type="button" class="lgname" data-cro="${c.id}">${esc(c.name)}</button><span class="meta">${esc(c.next||c.contact||"")}</span></span><span class="badge cs-${c.stage}">${crLabel(c.stage)}</span></div>`).join("")}<button type="button" class="row addrow" id="addCr">${ic("plus",15)}Add a client</button></section>`;}
async function pClients(P){
  topBar(crumb("handshake","Clients"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Clients</h1><p>Every client from the first message to the finished work, with the next step for each one.</p></div></div><button type="button" class="btn p" id="crnew">${ic("plus",15)}New client</button></div><div id="crbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#crnew").onclick=()=>clientDlg(null,{biz:CRF.biz||null,stage:CRF.tab!=="all"?CRF.tab:"lead"});
  await Promise.all([crDoc(),todoDoc()]);const box=$("#crbody");if(view.a!=="clients"||!box)return;
  const L=crNow().clients,bz=bizList(),n=k=>L.filter(c=>c.stage===k).length,due=crDue();if(CRF.biz&&!bz.some(b=>b.id===CRF.biz))CRF.biz="";
  if(!L.length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("handshake")}</span><h2>No clients yet</h2><p>Add a client when someone writes to you. You will see where each one stands and what to do next.</p><button type="button" class="btn p" id="crnew2">${ic("plus",15)}New client</button></div></section>`;$("#crnew2").onclick=()=>clientDlg();return;}
  box.innerHTML=`<div class="grid sfstats">${[["Leads",n("lead")+n("talk"),"spark","new or in discussion","#E5EFFD","#0A4FB8"],["Offers waiting",n("offer"),"send","sent, no answer yet","#FFF1E5","#C2410C"],["Active clients",n("active"),"tick","work in progress","#E3F7EC","#15803D"],["Follow-ups due",due.length,"bell",due.length?"today or late":"nothing to chase","#FDECEB","#C2302A"]].map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
    <div class="ptabs crtabs" role="tablist" aria-label="Clients by stage" style="margin-top:28px">${[["all","All",L.length],...CRST.map(([k,l])=>[k,l,n(k)])].map(([k,l,c])=>`<span class="ptw${CRF.tab===k?" on":""}"><button type="button" class="ptab" role="tab" aria-selected="${CRF.tab===k}" data-crt="${k}">${l}<span class="n">${c}</span></button></span>`).join("")}<span class="sp"></span></div>
    <div class="lbbar"><input class="in sm" id="crq" placeholder="Search clients" aria-label="Search clients" style="width:240px" value="${esc(CRF.q)}">${bz.length?`<select class="in sm" id="crbz" aria-label="Show one business" style="width:auto"><option value="">All businesses</option>${bz.map(b=>`<option value="${b.id}"${CRF.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select>`:""}</div>
    <section class="card"><div class="ch"><h2 id="crh"></h2><span class="count" id="crc"></span></div><div id="crlist"></div></section>`;
  const rank={offer:0,talk:1,lead:2,active:3,done:4,lost:5};
  const paint=()=>{const q=CRF.q.trim().toLowerCase(),F=L.filter(c=>(CRF.tab==="all"||c.stage===CRF.tab)&&(!CRF.biz||c.biz===CRF.biz)&&(!q||[c.name,c.contact,c.city,c.phone,c.email,c.notes].some(x=>(x||"").toLowerCase().includes(q))))
      .sort((a,b)=>{const da=crOpen(a)&&a.nextDate&&dDiff(a.nextDate)<=0?0:1,db=crOpen(b)&&b.nextDate&&dDiff(b.nextDate)<=0?0:1;return da-db||rank[a.stage]-rank[b.stage]||(b.updated||0)-(a.updated||0);}),el=$("#crlist");
    $("#crh").textContent=CRF.tab==="all"?"All clients":crLabel(CRF.tab);$("#crc").textContent=F.length;
    el.innerHTML=F.length?F.map(crRow).join(""):`<div class="empty-box" style="padding:40px 24px"><p>${q||CRF.biz?"No client matches.":"Nobody at this stage."}</p></div>`;
    $$("[data-cro]",el).forEach(x=>x.onclick=()=>clientView(L.find(c=>c.id===x.dataset.cro)));$$("[data-crm]",el).forEach(x=>x.onclick=()=>crMenu(L.find(c=>c.id===x.dataset.crm),x));};
  paint();
  $$("[data-crt]",box).forEach(x=>x.onclick=()=>{CRF.tab=x.dataset.crt;$$("[data-crt]",box).forEach(y=>{y.parentNode.classList.toggle("on",y===x);y.setAttribute("aria-selected",y===x);});paint();});
  $("#crq").oninput=e=>{CRF.q=e.target.value;paint();};const sb=$("#crbz");if(sb)sb.onchange=()=>{CRF.biz=sb.value;paint();};
  if(view.b){const c=L.find(x=>x.id===view.b);history.replaceState(null,"","#clients");view.b=null;if(c)clientView(c);}
}
/* ---------- Finances: businesses with projects inside, income and charges entered by hand, in DH or $ (index wsg/main; entries of one year in wsg/y<year>). Totals are always in DH. ---------- */
const FNY=y=>"wsg/y"+y;
let _fnP=null,FNV={mode:"month",date:null,from:null,to:null},FNF={k:"all",q:"",n:60,who:""},FNKEEP=false;
const fnNow=()=>{const d=DS.docs[FN];if(!d||typeof d!=="object")return{rate:10,spaces:[],years:[]};if(!Array.isArray(d.spaces))d.spaces=[];if(!Array.isArray(d.years))d.years=[];if(!(d.rate>0))d.rate=10;if(!Array.isArray(d.cats))d.cats=[];if(!Array.isArray(d.debts))d.debts=[];d.spaces.forEach(s=>{if(!Array.isArray(s.projects))s.projects=[];});return d;};
const fnYr=y=>{const k=FNY(y);let d=DS.docs[k];if(!d||typeof d!=="object")d=DS.docs[k]={entries:[]};if(!Array.isArray(d.entries))d.entries=[];return d;};
function fnDoc(){return _fnP||(_fnP=getDoc(FN).then(async d=>{if(!d||typeof d!=="object")DS.docs[FN]={rate:10,spaces:[],years:[]};const D=fnNow();await Promise.all(D.years.map(y=>getDoc(FNY(y))));return D;}));}
const fnSave=()=>saveDoc(FN);
const fnAll=()=>fnNow().years.flatMap(y=>fnYr(y).entries);
const fnDH=e=>e.c==="USD"?e.a*(e.r>0?e.r:fnNow().rate):e.a;
const fnN=(n,dec)=>{let v=Math.round(n*100)/100;if(dec===0)v=Math.round(v);if(!v)v=0;return v.toLocaleString("en-US",{maximumFractionDigits:2});};
const fnM=n=>fnN(n)+" DH";
const fnBig=n=>`${fnN(n,0)}<span class="fncur">DH</span>`;
const fnSum=L=>{let inc=0,out=0;L.forEach(e=>{const v=fnDH(e);if(e.k==="in")inc+=v;else out+=v;});const net=inc-out;return{inc,out,net,mg:inc>0?net/inc*100:null,n:L.length};};
const fnPctT=m=>m==null?"—":(Math.round(m*10)/10).toLocaleString("en-US")+"%";
const fnPct=m=>m==null?'<span class="muted">—</span>':`<span class="badge ${m>=0?"fn-pos":"fn-neg"}">${fnPctT(m)}</span>`;
const fnCell=(v,n,cls)=>`<td class="fnnum${cls?" "+cls:""}">${n?fnM(v):'<span class="muted">—</span>'}</td>`;
const fnNet=(t,cls)=>`<td class="fnnum${cls?" "+cls:""}">${t.n?`<span class="${t.net<0?"fnneg":t.net>0?"fnpos":""}">${fnM(t.net)}</span>`:'<span class="muted">—</span>'}</td>`;
function fnAmt(x){let t=String(x||"").replace(/[\s ]/g,"").replace(/(dh|mad|\$)/ig,"");if(t.includes(",")&&t.includes("."))t=t.replace(/,/g,"");else if(/^\d{1,3}(,\d{3})+$/.test(t))t=t.replace(/,/g,"");else t=t.replace(",",".");const v=parseFloat(t);return isFinite(v)&&/^\d*\.?\d+$/.test(t)?Math.round(v*100)/100:NaN;}
/* the period on screen */
function fnRange(){const d=FNV.date,m=FNV.mode;if(m==="custom")return[FNV.from,FNV.to];return m==="day"?[d,d]:m==="month"?[d.slice(0,7)+"-01",d.slice(0,7)+"-31"]:m==="year"?[d.slice(0,4)+"-01-01",d.slice(0,4)+"-12-31"]:["0000-00-00","9999-99-99"];}
function fnLabel(){const d=dAt(FNV.date),m=FNV.mode;if(m==="custom"){const a=dAt(FNV.from),b=dAt(FNV.to),y=a.getFullYear()!==b.getFullYear();return a.toLocaleDateString("en-GB",{day:"numeric",month:"short",...(y?{year:"numeric"}:{})})+" – "+b.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});}return m==="day"?d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):m==="month"?MONTHS[d.getMonth()]+" "+d.getFullYear():m==="year"?String(d.getFullYear()):"All time";}
function fnStep(n){const d=dAt(FNV.date),m=FNV.mode;if(m==="custom"){const k=(dDiff(FNV.to)-dDiff(FNV.from)+1)*n;FNV.from=addD(FNV.from,k);FNV.to=addD(FNV.to,k);return;}if(m==="day")d.setDate(d.getDate()+n);else if(m==="month"){d.setDate(1);d.setMonth(d.getMonth()+n);}else if(m==="year"){d.setDate(1);d.setFullYear(d.getFullYear()+n);}FNV.date=dS(d);}
const fnIsNow=()=>{const t=todayS(),m=FNV.mode;return m==="all"||m==="custom"||(m==="day"?FNV.date===t:m==="month"?FNV.date.slice(0,7)===t.slice(0,7):FNV.date.slice(0,4)===t.slice(0,4));};
function fnMode(m){if(m==="custom"){if(!FNV.from){const[a,b]=fnRange();FNV.from=a;FNV.to=b>todayS()?todayS():b;if(FNV.mode==="all"){FNV.from=todayS().slice(0,7)+"-01";FNV.to=todayS();}}FNV.mode=m;return;}if(fnIsNow())FNV.date=todayS();FNV.mode=m;}
/* what is on screen: everything, one business, one project, or the personal charges */
function fnScope(){const r=parse(),D=fnNow();if(r.b==="personal")return{t:"personal"};if(r.b==="debt")return{t:"debt"};if(r.b==="businesses")return{t:"bizall"};if(r.b==="compare")return{t:"compare"};if(r.b==="calculator")return{t:"calc"};if(r.b==="c"){if(r.c==="none")return{t:"none"};const c=fnCats().find(x=>x.id===r.c);return c?{t:"cat",c}:{t:"all"};}const s=r.b&&D.spaces.find(x=>x.id===r.b);if(!s)return{t:"all"};const pr=r.c&&s.projects.find(x=>x.id===r.c);return pr?{t:"project",s,p:pr}:{t:"space",s};}
function fnPut(e,old){const y=+e.d.slice(0,4),D=fnNow();
  if(old){const oy=+old.d.slice(0,4);if(oy!==y){const L=fnYr(oy).entries,k=L.indexOf(old);if(k>=0)L.splice(k,1);saveDoc(FNY(oy));fnYr(y).entries.push(old);}Object.keys(old).forEach(k=>{if(!(k in e)&&k!=="id"&&k!=="t"&&k!=="sample"&&k!=="by"&&k!=="for")delete old[k];});if(e.for===null){delete e.for;delete old.for;}Object.assign(old,e);}
  else{if(MGR&&ME.mid&&!e.by)e.by=ME.mid;if(PTNR||e.for==null)delete e.for;fnYr(y).entries.push(e);}
  if(!D.years.includes(y)){D.years.push(y);D.years.sort();fnSave();}saveDoc(FNY(y));}
function fnDel(e){const y=+e.d.slice(0,4),L=fnYr(y).entries,k=L.indexOf(e);if(k<0)return;L.splice(k,1);saveDoc(FNY(y));renderPage();
  toast((e.k==="in"?"Income":"Charge")+" deleted",{label:"Undo",run:()=>{const M2=fnYr(y).entries;M2.splice(Math.min(k,M2.length),0,e);saveDoc(FNY(y));renderPage();}});}
function fnEntryDlg(e,pre={}){if(PTNR)return;
  const D=fnNow(),isNew=!e,v=e?{...e}:{k:"out",a:"",c:"MAD",d:FNV.mode==="day"&&FNV.date?FNV.date:todayS(),s:D.spaces[0]?D.spaces[0].id:"personal",p:null,l:"",n:"",...pre};let k=v.s==="personal"?"out":v.k;
  const dl=dialog({title:isNew?"New entry":"Edit entry",ok:isNew?"Add":"Save",
    body:`<div class="field"><span>Type</span><div class="seg" data-seg role="group" aria-label="Type"><button type="button" data-v="in">Income</button><button type="button" data-v="out">Charge</button></div></div>
      <div class="frow"><label class="field"><span>Amount</span><input class="in" name="a" inputmode="decimal" autocomplete="off" placeholder="0" value="${v.a===""?"":esc(String(v.a))}"></label>
        <label class="field"><span>Entered in</span><select class="in" name="c"><option value="MAD"${v.c!=="USD"?" selected":""}>Dirham (DH)</option><option value="USD"${v.c==="USD"?" selected":""}>Dollar ($)</option></select></label></div>
      <label class="field" data-usd><span>Dollar rate: 1 $ in dirhams</span><input class="in" name="r" inputmode="decimal" autocomplete="off" value="${esc(String(v.r>0?v.r:D.rate))}"><small id="fnconv"></small></label>
      <div class="frow"><label class="field"><span>Date</span><input class="in" type="date" name="d" value="${esc(v.d)}"></label>
        <label class="field"><span>Business</span><select class="in" name="s">${fnSpaceOpts(v.s)}${MGR&&!FNPER/* SERVER */?"":`<option value="personal"${v.s==="personal"?" selected":""}>Personal expenses</option>`}</select></label></div>
      <label class="field" data-prj><span>Project</span><select class="in" name="p"></select></label>${FNMG||!MGR?`
      <label class="field" data-for><span>For</span><select class="in" name="fo"></select><small>Who this entry belongs to: ${esc(OWNER)} or a partner of this business.</small></label>`:""}
      <label class="field"><span>What is it</span><input class="in" name="l" maxlength="80" list="fnlabels" autocomplete="off" value="${esc(v.l||"")}"><datalist id="fnlabels"></datalist></label>
      <label class="field"><span>Note</span><input class="in" name="n" maxlength="200" autocomplete="off" placeholder="Optional" value="${esc(v.n||"")}"></label>
      ${isNew?`<div class="clist"><label class="crow"><input type="checkbox" name="keep"${FNKEEP?" checked":""}><span>Keep this window open to add another</span></label></div>`:`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Delete</button>`}`,
    onOk:s=>{const a=fnAmt($("[name=a]",s).value),c=$("[name=c]",s).value,r=fnAmt($("[name=r]",s).value),d=$("[name=d]",s).value,sp=$("[name=s]",s).value;
      if(!(a>0)){$("[name=a]",s).focus();toast("Write the amount, numbers only");return false;}
      if(c==="USD"&&!(r>0)){$("[name=r]",s).focus();toast("Write the dollar rate");return false;}
      if(!/^\d{4}-\d{2}-\d{2}$/.test(d)){$("[name=d]",s).focus();toast("Choose the date");return false;}
      const nv={k:sp==="personal"?"out":k,a,c,d,s:sp,p:sp==="personal"?null:($("[name=p]",s).value||null),l:$("[name=l]",s).value.trim()};const n=$("[name=n]",s).value.trim();if(n)nv.n=n;if(c==="USD")nv.r=r;
      if(FNMG){const fo=$("[name=fo]",s);if(fo&&(isNew||e.for||fo.value!==fnByKey(e)))nv.for=fo.value||"owner";}
      else if(!MGR){const fo=$("[name=fo]",s),fv=fo&&$("[data-for]",s).style.display!=="none"?fo.value:"owner";
        if(isNew){if(fv!=="owner")nv.for=fv;}                                 /* Karim's own entry: no "for", never "by" */
        else if(fo&&fv!==fo.dataset.init)nv.for=fv!=="owner"?fv:e.by?"owner":null;} /* changed only if he changed the list; null = remove */
      if(isNew)fnPut({id:uid(),...nv,t:Date.now()});else fnPut(nv,e);
      const keep=isNew&&$("[name=keep]",s).checked;FNKEEP=!!keep;renderPage();toast(isNew?(nv.k==="in"?"Income added":"Charge added"):"Saved");
      if(keep){$("[name=a]",s).value="";$("[name=l]",s).value="";$("[name=n]",s).value="";lab();conv();$("[name=a]",s).focus();return false;}}});
  const setK=()=>{const per=$("[name=s]",dl).value==="personal";if(per)k="out";$$("[data-seg] button",dl).forEach(b=>{b.classList.toggle("on",b.dataset.v===k);b.disabled=per&&b.dataset.v==="in";});$("[name=l]",dl).placeholder=k==="in"?"e.g. Sales of the day":"e.g. usdt, payment of Maria, subscription";lab();};
  const lab=()=>{$("#fnlabels",dl).innerHTML=[...new Set(fnAll().filter(x=>x.k===k&&x.l).map(x=>x.l))].slice(-150).map(x=>`<option value="${esc(x)}">`).join("");};
  const forO=()=>{const f=$("[data-for]",dl);if(!f)return;const sel=$("[name=fo]",dl),was=sel.value||fnByKey(v),L=fnPartnersOf($("[name=s]",dl).value);
    sel.innerHTML=`<option value="owner">${esc(OWNER)}</option>`+L.map(x=>`<option value="${esc(x.id)}">${esc(x.name)} · partner</option>`).join("");sel.value=L.some(x=>x.id===was)?was:"owner";if(sel.dataset.init==null)sel.dataset.init=sel.value;f.style.display=L.length?"":"none";};
  const prj=first=>{const sp=$("[name=s]",dl).value,s=D.spaces.find(x=>x.id===sp),box=$("[data-prj]",dl);box.style.display=s?"":"none";if(s)$("[name=p]",dl).innerHTML=`<option value="">No project (the whole business)</option>`+s.projects.map(x=>`<option value="${x.id}"${first&&v.p===x.id?" selected":""}>${esc(x.name)}</option>`).join("");};
  const conv=()=>{const usd=$("[name=c]",dl).value==="USD",a=fnAmt($("[name=a]",dl).value),r=fnAmt($("[name=r]",dl).value);$("[data-usd]",dl).style.display=usd?"":"none";$("#fnconv",dl).textContent=usd&&a>0&&r>0?"$"+fnN(a)+" = "+fnM(a*r):"Counted in dirhams with this rate. You can change it for this entry.";};
  $$("[data-seg] button",dl).forEach(b=>b.onclick=()=>{k=b.dataset.v;setK();});$("[name=s]",dl).onchange=()=>{prj();setK();forO();};$("[name=c]",dl).onchange=conv;$("[name=a]",dl).oninput=conv;$("[name=r]",dl).oninput=conv;
  prj(true);setK();conv();forO();const del=$("[data-del]",dl);if(del)del.onclick=()=>{dl._close();fnDel(e);};
}
function fnRateDlg(){const D=fnNow();dialog({title:"Dollar rate",sub:"Used when you enter an amount in dollars. Entries already saved keep the rate they were saved with.",ok:"Save",
  body:`<label class="field"><span>1 $ in dirhams</span><input class="in" name="r" inputmode="decimal" autocomplete="off" value="${esc(String(D.rate))}"></label>`,
  onOk:s=>{const r=fnAmt($("[name=r]",s).value);if(!(r>0)){$("[name=r]",s).focus();toast("Write the rate, for example 10");return false;}D.rate=r;fnSave();renderPage();toast("Rate saved: 1 $ = "+fnN(r)+" DH");}});}
function fnSpaceDlg(sp,preCat){const wb=sp&&fnBizOf(sp);if(!sp||wb)return bizDialog(wb||null,wb?null:(preCat||""),{stay:true});return fnSpaceDlgOld(sp);}
function fnSpaceDlgOld(sp,preCat){const D=fnNow(),isNew=!sp,cur=sp?(fnCats().some(c=>c.id===sp.cat)?sp.cat:""):(preCat||""),used=D.spaces.map(x=>x.color),free=Object.keys(COLORS).find(c=>!used.includes(c))||"blue";
  const dl=dialog({title:isNew?"New business":"Edit business",sub:isNew?"A business holds its projects. For example “Cash on delivery”, with one project for each brand.":"",ok:isNew?"Create business":"Save",
    body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="60" autocomplete="off" placeholder="e.g. Cash on delivery" value="${esc(sp?sp.name:"")}"></label>
      <label class="field"><span>Category</span><select class="in" name="cat"><option value="">No category</option>${fnCats().map(c=>`<option value="${c.id}"${c.id===cur?" selected":""}>${esc(c.name)}</option>`).join("")}</select>${fnCats().length?"":`<small>Make categories with “New category” on the Finances home.</small>`}</label><div class="field"><span>Color</span>${swatchesHTML(sp?sp.color:free)}</div>`,
    onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the business a name");return false;}
      const ct=$("[name=cat]",s).value||null;if(isNew){const o={id:uid(),name:n,color:pickedColor(s),cat:ct,created:Date.now(),projects:[]};D.spaces.push(o);fnSave();go("finances/"+o.id);toast("Business created");}else{sp.name=n;sp.color=pickedColor(s);sp.cat=ct;fnSave();renderPage();toast("Saved");}}});wireSwatches(dl);}
function fnProjDlg(sp,pr){const isNew=!pr;dialog({title:isNew?"New project":"Rename project",sub:isNew?"A project inside “"+sp.name+"”: a brand, a store, a client… Each one gets its own numbers.":"",ok:isNew?"Create project":"Save",
  body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="60" autocomplete="off" placeholder="e.g. the name of the brand" value="${esc(pr?pr.name:"")}"></label>`,
  onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the project a name");return false;}if(isNew){sp.projects.push({id:uid(),name:n,created:Date.now()});toast("Project created");}else{pr.name=n;toast("Saved");}fnSave();renderPage();}});}
function fnSpaceDel(sp){const D=fnNow(),n=fnAll().filter(e=>e.s===sp.id).length;
  confirmDlg(`Delete "${sp.name}"?`,n?`Its ${n} entr${n>1?"ies are":"y is"} deleted with it. You can undo right after.`:"This business has no entries.","Delete business",()=>{
    const k=D.spaces.indexOf(sp),gone=[];D.years.forEach(y=>{const d=fnYr(y),rm=d.entries.filter(e=>e.s===sp.id);if(rm.length){gone.push([y,rm]);d.entries=d.entries.filter(e=>e.s!==sp.id);saveDoc(FNY(y));}});
    D.spaces.splice(k,1);fnSave();go("finances");renderPage();toast("Business deleted",{label:"Undo",run:()=>{D.spaces.splice(Math.min(k,D.spaces.length),0,sp);gone.forEach(([y,rm])=>{fnYr(y).entries.push(...rm);saveDoc(FNY(y));});fnSave();renderPage();}});});}
function fnProjDel(sp,pr){const k=sp.projects.indexOf(pr),mv=fnAll().filter(e=>e.s===sp.id&&e.p===pr.id);mv.forEach(e=>{e.p=null;});sp.projects.splice(k,1);fnSave();[...new Set(mv.map(e=>+e.d.slice(0,4)))].forEach(y=>saveDoc(FNY(y)));
  if(parse().c===pr.id)go("finances/"+sp.id);renderPage();toast(mv.length?"Project deleted · its entries stay in the business":"Project deleted",{label:"Undo",run:()=>{sp.projects.splice(Math.min(k,sp.projects.length),0,pr);mv.forEach(e=>{e.p=pr.id;});fnSave();[...new Set(mv.map(e=>+e.d.slice(0,4)))].forEach(y=>saveDoc(FNY(y)));renderPage();}});}
function fnBreak(L){const m=FNV.mode,rows=[],grp=f=>{const g={};L.forEach(e=>{const k=f(e);(g[k]=g[k]||[]).push(e);});return g;};
  if(m==="month"){const g=grp(e=>e.d);Object.keys(g).sort().forEach(d=>rows.push({label:dAt(d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}),to:"day|"+d,...fnSum(g[d])}));}
  else if(m==="year"){const y=FNV.date.slice(0,4),g=grp(e=>e.d.slice(0,7));for(let i=0;i<12;i++){const k=y+"-"+String(i+1).padStart(2,"0");rows.push({label:MONTHS[i],to:"month|"+k+"-01",...fnSum(g[k]||[])});}}
  else if(m==="all"){const g=grp(e=>e.d.slice(0,4));Object.keys(g).sort().reverse().forEach(y=>rows.push({label:y,to:"year|"+y+"-01-01",...fnSum(g[y])}));}
  return rows;}
/* who added an entry: e.by = the team member id the server stamps when a team user adds it; no by = Karim */
/* v128 roles: a manager adds entries FOR Karim or for a partner of that business (e.for = "owner" or the partner's member id, e.by = the manager);
   a partner's or Karim's own entries carry their own name (no "for"). The person of an entry = for || by || Karim. */
const FNMG=MGR&&!PTNR;
const fnPeople=()=>MGR?(fnNow().people||[]):members().map(m=>({id:m.id,name:m.name,role:memRole(m),spaces:m.fin&&m.fin.all?fnNow().spaces.map(x=>x.id):finIds(m)}));
const fnPartnersOf=sid=>fnPeople().filter(x=>x.role==="partner"&&(x.spaces||[]).includes(sid));
const fnPName=id=>{if(!id||id==="owner")return OWNER;if(MGR&&ME.mid&&id===ME.mid)return"You";const m=member(id)||fnPeople().find(x=>x.id===id);return m?m.name:"A team user";};
const fnBy=e=>fnPName(e.by);
const fnByKey=e=>e.for||e.by||"owner";
const fnCanEd=e=>!PTNR; /* v129: a partner can only look */
function fnByTag(e){const P=fnPName(fnByKey(e)),B=fnPName(e.by),ini=P==="You"?"":`<span class="fnbyi">${esc(initials(P))}</span>`;
  if(e.for&&e.for!==(e.by||"owner"))return `<span class="fnby" title="${esc(P)} · added by ${esc(B)}">${ini}${esc(P)}<small> · added by ${esc(B==="You"?"you":B)}</small></span>`;
  return `<span class="fnby" title="Added by ${esc(P)}">${ini}by ${esc(P)}</span>`;}
function fnRow(e,sc){const D=fnNow(),s=e.s==="personal"?null:D.spaces.find(x=>x.id===e.s),pr=s&&e.p&&s.projects.find(x=>x.id===e.p),usd=e.c==="USD",name=e.l||(e.k==="in"?"Income":"Charge");
  const meta=[dAt(e.d).toLocaleDateString("en-GB",{day:"numeric",month:"short",...(e.d.slice(0,4)!==todayS().slice(0,4)?{year:"numeric"}:{})}),sc.t==="all"||sc.t==="space"?(pr?pr.name:s?"No project":""):"",e.n].filter(Boolean).join(" · "),by=sc.t==="personal"?"":fnByTag(e),ed=fnCanEd(e);
  return `<div class="row fnrow"><span class="fnsign ${e.k}" aria-hidden="true">${e.k==="in"?"+":"−"}</span><span class="tx">${ed?`<button type="button" class="lgname" data-fne="${e.id}">${esc(name)}</button>`:`<span class="fnlro">${esc(name)}</span>`}<span class="meta">${esc(meta)}${by}</span></span>
    ${s&&sc.t==="all"?`<span class="badge b fnbz" style="${bvars(s.color)}">${esc(s.name)}</span>`:""}<span class="fnamt ${e.k==="in"?"fnpos":"fnneg"}">${e.k==="in"?"+":"−"}${fnM(fnDH(e))}${usd?`<small>$${fnN(e.a)} × ${fnN(e.r>0?e.r:D.rate)}</small>`:""}</span>${ed?`<button type="button" class="ib sm" data-fnm="${e.id}" aria-label="Actions for ${esc(name)}">${ic("dots")}</button>`:`<span class="ib sm" aria-hidden="true"></span>`}</div>`;}
/* ---------- Finances v101: home (all finances + Personal + Debt, then categories → businesses), category, business (stats + entries in two columns), personal, debt ---------- */
function fnSpaceOpts(sel){const D={...fnNow(),spaces:fnNow().spaces.filter(s=>!FNRO(s.id))},o=s=>`<option value="${s.id}"${sel===s.id?" selected":""}>${esc(s.name)}</option>`,loose=D.spaces.filter(s=>!fnCatOf(s));
  return fnCats().map(c=>{const L=D.spaces.filter(s=>fnCid(s)===c.id);return L.length?`<optgroup label="${esc(c.name)}">${L.map(o).join("")}</optgroup>`:"";}).join("")+(loose.length?(fnCats().length?`<optgroup label="No category">${loose.map(o).join("")}</optgroup>`:loose.map(o).join("")):"");}
function fnCatDlg(c){return catDialog(c,{stay:true});}
function fnCatDlgOld(c){const D=fnNow(),isNew=!c;dialog({title:isNew?"New category":"Rename category",sub:isNew?"A category groups businesses in Finances, e.g. E-commerce or Services.":"",ok:isNew?"Create category":"Save",
  body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="40" autocomplete="off" placeholder="e.g. E-commerce" value="${esc(c?c.name:"")}"></label>
    <div class="field"><span>Icon</span><div class="cicg" role="group" aria-label="Icon">${CATIC.map(k=>`<button type="button" class="cic" data-cic="${k}" aria-pressed="${k===catIc(c)}" aria-label="${k}" title="${k}">${ic(k,18)}</button>`).join("")}</div></div>`,
  onOk:s=>{const n=$("[name=n]",s).value.trim(),icn=($("[data-cic][aria-pressed=true]",s)||{dataset:{cic:"layers"}}).dataset.cic;if(!n){$("[name=n]",s).focus();toast("Give the category a name");return false;}if(isNew){const o={id:uid(),name:n,icon:icn,created:Date.now()};fnCats().push(o);fnSave();go("finances/c/"+o.id);toast("Category created");}else{c.name=n;c.icon=icn;fnSave();renderPage();toast("Saved");}}});
  const dl=$$(".scrim").pop();$$("[data-cic]",dl).forEach(x=>x.onclick=()=>$$("[data-cic]",dl).forEach(y=>y.setAttribute("aria-pressed",y===x)));}
function fnCatMenu(c,anchor){return catMenu(c,anchor,{stay:true});}
function fnCatMenuOld(c,anchor){const D=fnNow(),L=D.spaces.filter(s=>fnCid(s)===c.id);
  menu(anchor,[{label:"New business here",icon:"plus",run:()=>fnSpaceDlg(null,c.id)},{label:"Edit category",icon:"edit",run:()=>fnCatDlg(c)},"-",{label:"Delete category",icon:"trash",danger:true,run:()=>confirmDlg(`Delete the category "${c.name}"?`,L.length?`Its ${L.length} business${L.length>1?"es":""} and all the entries stay, just without a category.`:"There is no business in it.","Delete category",()=>{
    const k=fnCats().indexOf(c);L.forEach(s=>s.cat=null);fnCats().splice(k,1);fnSave();if(parse().b==="c")go("finances");else renderPage();
    toast("Category deleted",{label:"Undo",run:()=>{fnCats().splice(Math.min(k,fnCats().length),0,c);L.forEach(s=>{if(!s.cat)s.cat=c.id;});fnSave();renderPage();}});})}]);}
/* debts: D.debts=[{id,l,a,c,r?,d,s (business id or null),n?,pays:[{id,a,d,t}],t}] — amounts in the debt's own currency; shown in DH */
const fnDebtDH=(d,v)=>d.c==="USD"?v*(d.r>0?d.r:fnNow().rate):v,fnPaid=d=>(d.pays||[]).reduce((x,p)=>x+p.a,0),fnLeft=d=>Math.max(0,Math.round((d.a-fnPaid(d))*100)/100);
function fnDebtTot(L){let b=0,p=0;L.forEach(d=>{b+=fnDebtDH(d,d.a);p+=fnDebtDH(d,Math.min(d.a,fnPaid(d)));});return{b,p,l:b-p};}
function fnDebtDlg(d,pre={}){const D=fnNow(),isNew=!d,v=d?{...d}:{a:"",c:"MAD",d:todayS(),s:null,l:"",n:"",...pre};
  const dl=dialog({title:isNew?"New debt":"Edit debt",sub:isNew?"Money you owe. Link it to a business if you used it to finance that business.":"",ok:isNew?"Add debt":"Save",
    body:`<label class="field"><span>Who or what</span><input class="in" name="l" maxlength="80" autocomplete="off" placeholder="e.g. Loan from Ahmed, bank credit" value="${esc(v.l||"")}"></label>
      <div class="frow"><label class="field"><span>Amount</span><input class="in" name="a" inputmode="decimal" autocomplete="off" placeholder="0" value="${v.a===""?"":esc(String(v.a))}"></label>
        <label class="field"><span>In</span><select class="in" name="c"><option value="MAD"${v.c!=="USD"?" selected":""}>Dirham (DH)</option><option value="USD"${v.c==="USD"?" selected":""}>Dollar ($)</option></select></label></div>
      <label class="field" data-usd><span>Dollar rate: 1 $ in dirhams</span><input class="in" name="r" inputmode="decimal" autocomplete="off" value="${esc(String(v.r>0?v.r:D.rate))}"></label>
      <div class="frow"><label class="field"><span>Date</span><input class="in" type="date" name="d" value="${esc(v.d)}"></label>
        <label class="field"><span>Used to finance</span><select class="in" name="s"><option value="">No business</option>${fnSpaceOpts(v.s)}</select></label></div>
      <label class="field"><span>Note</span><input class="in" name="n" maxlength="200" autocomplete="off" placeholder="Optional" value="${esc(v.n||"")}"></label>
      ${d&&(d.pays||[]).length?`<div class="field"><span>Paid back</span><div class="fndp">${d.pays.slice().sort((x,y)=>x.d<y.d?1:-1).map(p=>`<div class="row"><span class="tx"><b>${d.c==="USD"?"$"+fnN(p.a):fnM(p.a)}</b><span class="meta">${esc(dShort(p.d))}</span></span><button type="button" class="ib sm" data-pdel="${p.id}" aria-label="Remove this payment">${ic("x",14)}</button></div>`).join("")}</div></div>`:""}
      ${isNew?"":`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Delete this debt</button>`}`,
    onOk:s=>{const a=fnAmt($("[name=a]",s).value),c=$("[name=c]",s).value,r=fnAmt($("[name=r]",s).value),dd=$("[name=d]",s).value,l=$("[name=l]",s).value.trim();
      if(!l){$("[name=l]",s).focus();toast("Write who or what the debt is");return false;}
      if(!(a>0)){$("[name=a]",s).focus();toast("Write the amount, numbers only");return false;}
      if(c==="USD"&&!(r>0)){$("[name=r]",s).focus();toast("Write the dollar rate");return false;}
      if(!/^\d{4}-\d{2}-\d{2}$/.test(dd)){$("[name=d]",s).focus();toast("Choose the date");return false;}
      if(d&&a<fnPaid(d)){$("[name=a]",s).focus();toast("The amount is less than what you already paid back");return false;}
      const nv={l,a,c,d:dd,s:$("[name=s]",s).value||null};const n=$("[name=n]",s).value.trim();if(n)nv.n=n;if(c==="USD")nv.r=r;
      if(isNew)D.debts.push({id:uid(),...nv,pays:[],t:Date.now()});else{delete d.n;delete d.r;Object.assign(d,nv);}fnSave();renderPage();toast(isNew?"Debt added":"Saved");}});
  const conv=()=>{$("[data-usd]",dl).style.display=$("[name=c]",dl).value==="USD"?"":"none";};$("[name=c]",dl).onchange=conv;conv();
  $$("[data-pdel]",dl).forEach(x=>x.onclick=()=>{const k=d.pays.findIndex(p=>p.id===x.dataset.pdel);if(k<0)return;const p=d.pays.splice(k,1)[0];fnSave();x.closest(".row").remove();renderPage();toast("Payment removed",{label:"Undo",run:()=>{d.pays.splice(k,0,p);fnSave();renderPage();}});});
  const del=$("[data-del]",dl);if(del)del.onclick=()=>{dl._close();const k=D.debts.indexOf(d);D.debts.splice(k,1);fnSave();renderPage();toast("Debt deleted",{label:"Undo",run:()=>{D.debts.splice(Math.min(k,D.debts.length),0,d);fnSave();renderPage();}});};}
function fnPayDlg(d){const left=fnLeft(d),cur=d.c==="USD"?"$":"DH";
  dialog({title:"Pay back",sub:`${d.l} · left to pay: ${d.c==="USD"?"$"+fnN(left):fnM(left)}`,ok:"Pay back",
    body:`<div class="frow"><label class="field"><span>Amount paid (${cur})</span><input class="in" name="a" inputmode="decimal" autocomplete="off" value="${esc(String(left))}"></label><label class="field"><span>Date</span><input class="in" type="date" name="d" value="${todayS()}"></label></div><small class="muted">It is taken off what you still owe.</small>`,
    onOk:s=>{const a=fnAmt($("[name=a]",s).value),dd=$("[name=d]",s).value;if(!(a>0)){$("[name=a]",s).focus();toast("Write the amount, numbers only");return false;}
      if(a>left+0.001){$("[name=a]",s).focus();toast("That is more than what is left to pay");return false;}if(!/^\d{4}-\d{2}-\d{2}$/.test(dd)){toast("Choose the date");return false;}
      if(!Array.isArray(d.pays))d.pays=[];const p={id:uid(),a,d:dd,t:Date.now()};d.pays.push(p);fnSave();renderPage();
      toast(fnLeft(d)?"Paid back: "+(d.c==="USD"?"$"+fnN(a):fnM(a)):"This debt is fully paid",{label:"Undo",run:()=>{d.pays=d.pays.filter(x=>x!==p);fnSave();renderPage();}});}});}
/* where Karim stands (v102): position(t) = business profit up to t − personal expenses up to t − debt still owed at t */
function fnPosEvents(){const D=fnNow(),ids=new Set(D.spaces.map(x=>x.id)),ev=[];
  fnAll().forEach(e=>{if(e.s==="personal")ev.push([e.d,-fnDH(e)]);else if(ids.has(e.s))ev.push([e.d,e.k==="in"?fnDH(e):-fnDH(e)]);});
  D.debts.forEach(d=>{ev.push([d.d,-fnDebtDH(d,d.a)]);(d.pays||[]).forEach(p=>ev.push([p.d,fnDebtDH(d,Math.min(p.a,d.a))]));});
  return ev.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);}
/* the time window of a chart for the period on screen */
function fnWin(first){const T=todayS(),[a0,b0]=fnRange(),m=FNV.mode,end=b0>T?T:b0,start=m==="day"?addD(end,-14):m==="all"?(first&&first<end?first:end):a0;return{start,end,byMonth:m==="year"||((m==="all"||m==="custom")&&dDiff(start)-dDiff(end)<-120)};}
/* running total of dated values [[date,v]] (sorted) at each day or month end of a window; withBefore = start from what came before */
function fnRun(ev,start,end,byMonth,withBefore){let ci=0,cv=0;const at=d=>{while(ci<ev.length&&ev[ci][0]<=d){cv+=ev[ci][1];ci++;}return cv;};
  const pre=addD(start,-1),base=at(pre);if(!withBefore){cv=0;}const before=withBefore?base:0,pts=[];
  if(start<=end){if(byMonth){let d=start.slice(0,7)+"-01",g=0;while(d<=end&&g++<240){const me=mEnd(d.slice(0,7)),e2=me>end?end:me;pts.push([e2,at(e2)]);d=addD(me,1);}}
    else{let d=start,g=0;while(d<=end&&g++<400){pts.push([d,at(d)]);d=addD(d,1);}}}
  const now=pts.length?pts[pts.length-1][1]:before;return{pts,byMonth,now,change:now-before,before};}
function fnPosition(){const ev=fnPosEvents(),w=fnWin(ev.length?ev[0][0]:null);return{...fnRun(ev,w.start,w.end,w.byMonth,true),start:w.start,end:w.end};}
/* profit of some businesses over the period, from 0 */
function fnProfitRun(ids){const ev=fnAll().filter(e=>ids.has(e.s)).map(e=>[e.d,e.k==="in"?fnDH(e):-fnDH(e)]).sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0),w=fnWin(ev.length?ev[0][0]:null);return fnRun(ev,w.start,w.end,w.byMonth,false);}
function fnDebtOf(ids){return fnNow().debts.filter(d=>d.s&&ids.has(d.s));}
function fnPosChart(box,P){const W=600,H=150,pad=6,pts=P.pts;if(!pts.length){box.innerHTML="";return;}
  const vs=pts.map(p=>p[1]),mn=Math.min(...vs),mx=Math.max(...vs),sp=(mx-mn)||Math.max(1,Math.abs(mx)*.1),lo=mn-sp*.2,hi=mx+sp*.2,rg=hi-lo,x=i=>pts.length===1?W/2:i/(pts.length-1)*W,y=v=>pad+(hi-v)/rg*(H-2*pad);
  const line=pts.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(p[1]).toFixed(1)).join(""),up=P.change>=0;
  const z=lo<0&&hi>0?`<line x1="0" x2="${W}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" class="fnpz" vector-effect="non-scaling-stroke"/>`:"",lab0=d=>P.byMonth?MONTHS[+d.slice(5,7)-1].slice(0,3)+" "+d.slice(2,4):dShort(d);
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="fnpc${up?"":" down"}" role="img" aria-label="${esc(P.label||"Your position")} over ${esc(fnLabel())}">${z}<path d="${line}L${x(pts.length-1).toFixed(1)} ${H}L${x(0).toFixed(1)} ${H}Z" class="fnpa"/><path d="${line}" class="fnpl" vector-effect="non-scaling-stroke"/></svg><span class="fnpdot" hidden></span><div class="fnptip" hidden></div><div class="fnpax"><span>${esc(lab0(pts[0][0]))}</span><span>${esc(lab0(pts[pts.length-1][0]))}</span></div>`;
  const sv=$("svg",box),dot=$(".fnpdot",box),tip=$(".fnptip",box),lab=d=>P.byMonth?MONTHS[+d.slice(5,7)-1]+" "+d.slice(0,4):dShort(d);
  const show=cx=>{const r=sv.getBoundingClientRect(),i=Math.max(0,Math.min(pts.length-1,Math.round((cx-r.left)/r.width*(pts.length-1)))),px=x(i)/W*r.width,py=y(pts[i][1])/H*r.height;
    dot.hidden=tip.hidden=false;dot.style.left=px+"px";dot.style.top=py+"px";tip.textContent="";const a=document.createElement("span");a.textContent=lab(pts[i][0]);const b=document.createElement("b");b.textContent=fnM(pts[i][1]);tip.append(a,b);
    tip.style.left=Math.max(60,Math.min(r.width-60,px))+"px";};
  sv.onpointermove=e=>show(e.clientX);sv.onpointerleave=()=>{dot.hidden=tip.hidden=true;};}
/* ---------- Compare & analyse (v103): one subject, two periods side by side ---------- */
let FNC=null;
function fnCmpInit(){const T=todayS(),m0=T.slice(0,7)+"-01",pm=addD(m0,-1).slice(0,7)+"-01",day=+T.slice(8,10),pe=mEnd(pm.slice(0,7));
  FNC={w:"all",a:[m0,T],b:[pm,(pm.slice(0,8)+String(day).padStart(2,"0"))>pe?pe:pm.slice(0,8)+String(day).padStart(2,"0")]};}
function fnCmpSubj(w){const D=fnNow();if(w==="all")return{t:"Everything",ids:new Set(D.spaces.map(x=>x.id)),per:true,debts:D.debts,kind:"all"};
  if(w==="fin")return{t:"All finances (all businesses)",ids:new Set(D.spaces.map(x=>x.id)),debts:D.debts.filter(d=>d.s),kind:"biz",multi:true};
  if(w==="personal")return{t:"Personal",ids:new Set(),per:true,debts:[],kind:"personal"};if(w==="debt")return{t:"Debt",ids:new Set(),debts:D.debts,kind:"debt"};
  if(w.startsWith("c:")){const c=fnCats().find(x=>x.id===w.slice(2));if(c){const ids=new Set(D.spaces.filter(s=>fnCid(s)===c.id).map(s=>s.id));return{t:c.name,ids,debts:D.debts.filter(d=>ids.has(d.s)),kind:"biz",multi:true};}}
  if(w.startsWith("s:")){const sp=D.spaces.find(x=>x.id===w.slice(2));if(sp){const ids=new Set([sp.id]);return{t:sp.name,ids,debts:D.debts.filter(d=>d.s===sp.id),kind:"biz"};}}
  return fnCmpSubj("all");}
function fnCmpCalc(S,[a,b]){const E=fnAll().filter(e=>e.d>=a&&e.d<=b),B=E.filter(e=>S.ids.has(e.s)),T=fnSum(B),PE=S.per?E.filter(e=>e.s==="personal"):[],per=fnSum(PE).out;
  let bor=0,paid=0,left=0;S.debts.forEach(d=>{if(d.d>=a&&d.d<=b)bor+=fnDebtDH(d,d.a);let pu=0;(d.pays||[]).forEach(p=>{if(p.d<=b)pu+=p.a;if(p.d>=a&&p.d<=b)paid+=fnDebtDH(d,p.a);});if(d.d<=b)left+=fnDebtDH(d,Math.max(0,d.a-pu));});
  const days=Math.max(1,dDiff(b)-dDiff(a)+1);return{...T,per,perN:PE.length,bor,paid,left,res:T.net-per-bor+paid,days,B,PE};}
function fnCmpEvents(S){const ev=[];if(S.kind!=="debt")fnAll().forEach(e=>{if(S.ids.has(e.s))ev.push([e.d,e.k==="in"?fnDH(e):-fnDH(e)]);else if(S.per&&e.s==="personal")ev.push([e.d,S.kind==="personal"?fnDH(e):-fnDH(e)]);});
  if(S.kind==="all"||S.kind==="debt")S.debts.forEach(d=>{const sg=S.kind==="debt"?1:-1;ev.push([d.d,sg*fnDebtDH(d,d.a)]);(d.pays||[]).forEach(p=>ev.push([p.d,-sg*fnDebtDH(d,p.a)]));});
  return ev.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);}
function fnCompare(box){if(!FNC)fnCmpInit();const D=fnNow(),S=fnCmpSubj(FNC.w),A=fnCmpCalc(S,FNC.a),B=fnCmpCalc(S,FNC.b);
  const fmtR=r=>{const x=dAt(r[0]),y=dAt(r[1]);return x.toLocaleDateString("en-GB",{day:"numeric",month:"short",...(x.getFullYear()!==y.getFullYear()?{year:"numeric"}:{})})+" – "+y.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});};
  const M=(l,k,good,fmt)=>({l,k,good,fmt:fmt||fnM});
  const rows=S.kind==="all"?[M("Income","inc",1),M("Charges","out",-1),M("Profit","net",1),M("Margin","mg",1,v=>v==null?"—":fnPctT(v)),M("Personal expenses","per",-1),M("Borrowed","bor",-1),M("Paid back","paid",1),M("Net result","res",1),M("Debt left at the end","left",-1)]
    :S.kind==="biz"?[M("Income","inc",1),M("Charges","out",-1),M("Profit","net",1),M("Margin","mg",1,v=>v==null?"—":fnPctT(v)),M("Entries","n",0,v=>String(v)),M("Borrowed","bor",-1),M("Paid back","paid",1),M("Debt left at the end","left",-1)]
    :S.kind==="personal"?[M("Personal expenses","per",-1),M("Entries","perN",0,v=>String(v)),M("Per day","pd",-1)]:[M("Borrowed","bor",-1),M("Paid back","paid",1),M("Debt left at the end","left",-1)];
  A.pd=A.per/A.days;B.pd=B.per/B.days;
  const diff=r=>{const a=A[r.k],b=B[r.k];if(a==null||b==null)return'<td class="fnnum"><span class="muted">—</span></td><td class="fnnum"><span class="muted">—</span></td>';const d=a-b,pc=b?d/Math.abs(b)*100:null,cl=!d||!r.good?"":(d>0)===(r.good>0)?"fnpos":"fnneg";
    return `<td class="fnnum"><span class="${cl}">${d>0?"+":d<0?"−":""}${r.k==="mg"?(Math.round(Math.abs(d)*10)/10)+" pts":r.k==="n"||r.k==="perN"?Math.abs(d):fnM(Math.abs(d))}</span></td><td class="fnnum">${pc==null||r.k==="mg"?'<span class="muted">—</span>':`<span class="hmdl ${!d?"":(d>0)===(r.good>0||r.good===0)?"up":"down"}">${d>=0?"+":"−"}${Math.abs(Math.round(pc*10)/10)}%</span>`}</td>`;};
  const opt=(v,l)=>`<option value="${v}"${FNC.w===v?" selected":""}>${esc(l)}</option>`;
  const main=S.kind==="all"?"Net result":S.kind==="biz"?"Profit":S.kind==="personal"?"Personal expenses":"Debt left";
  /* break down */
  let brk="";
  if(S.multi||S.kind==="all"){const L=D.spaces.filter(s=>S.ids.has(s.id));brk+=`<section class="card" aria-label="By business"><div class="ch"><h2>By business</h2><span class="count">profit</span></div>${L.length?`<div class="tw"><table class="t fnt"><thead><tr><th scope="col">Business</th><th scope="col" class="fnnum">Period A</th><th scope="col" class="fnnum">Period B</th><th scope="col" class="fnnum">Difference</th></tr></thead><tbody>${L.map(s=>{const a=fnSum(A.B.filter(e=>e.s===s.id)).net,b=fnSum(B.B.filter(e=>e.s===s.id)).net,d=a-b;return `<tr data-go="finances/${s.id}"><td class="name"><span class="pn"><span class="pi" style="${bvars(s.color)}">${esc(initials(s.name))}</span>${esc(s.name)}</span></td><td class="fnnum">${fnM(a)}</td><td class="fnnum">${fnM(b)}</td><td class="fnnum"><span class="${d>0?"fnpos":d<0?"fnneg":""}">${d>0?"+":d<0?"−":""}${fnM(Math.abs(d))}</span></td></tr>`;}).join("")}</tbody></table></div>`:`<div class="empty-box" style="padding:32px"><p>No business here.</p></div>`}</section>`;}
  if(S.kind!=="debt"){const g=(L,map)=>{L.forEach(e=>{const k=e.k+"|"+(e.l||(e.k==="in"?"Income":"Charge"));map[k]=(map[k]||0)+fnDH(e);});return map;},ga=g([...A.B,...A.PE],{}),gb=g([...B.B,...B.PE],{});
    const K=[...new Set([...Object.keys(ga),...Object.keys(gb)])].sort((x,y)=>Math.max(ga[y]||0,gb[y]||0)-Math.max(ga[x]||0,gb[x]||0)).slice(0,12);
    brk+=`<section class="card" aria-label="By what"><div class="ch"><h2>Break down: what it was</h2><span class="count">the 12 biggest</span></div>${K.length?`<div class="tw"><table class="t fnt"><thead><tr><th scope="col">What</th><th scope="col" class="fnnum">Period A</th><th scope="col" class="fnnum">Period B</th><th scope="col" class="fnnum">Difference</th></tr></thead><tbody>${K.map(k=>{const [t,l]=[k.slice(0,k.indexOf("|")),k.slice(k.indexOf("|")+1)],a=ga[k]||0,b=gb[k]||0,d=a-b,gd=t==="in"?1:-1;return `<tr><td class="name"><span class="pn"><span class="fnsign ${t}" aria-hidden="true">${t==="in"?"+":"−"}</span>${esc(l)}</span></td><td class="fnnum">${fnM(a)}</td><td class="fnnum">${fnM(b)}</td><td class="fnnum"><span class="${!d?"":(d>0)===(gd>0)?"fnpos":"fnneg"}">${d>0?"+":d<0?"−":""}${fnM(Math.abs(d))}</span></td></tr>`;}).join("")}</tbody></table></div>`:`<div class="empty-box" style="padding:32px"><p>Nothing entered in these periods.</p></div>`}</section>`;}
  else{const L=D.debts;brk+=`<section class="card" aria-label="By debt"><div class="ch"><h2>By debt</h2><span class="count">paid back</span></div>${L.length?`<div class="tw"><table class="t fnt"><thead><tr><th scope="col">Debt</th><th scope="col" class="fnnum">Period A</th><th scope="col" class="fnnum">Period B</th><th scope="col" class="fnnum">Left now</th></tr></thead><tbody>${L.map(d=>{const pa=(d.pays||[]).filter(p=>p.d>=FNC.a[0]&&p.d<=FNC.a[1]).reduce((x,p)=>x+fnDebtDH(d,p.a),0),pb=(d.pays||[]).filter(p=>p.d>=FNC.b[0]&&p.d<=FNC.b[1]).reduce((x,p)=>x+fnDebtDH(d,p.a),0);return `<tr><td class="name">${esc(d.l)}</td><td class="fnnum">${fnM(pa)}</td><td class="fnnum">${fnM(pb)}</td><td class="fnnum">${fnM(fnDebtDH(d,fnLeft(d)))}</td></tr>`;}).join("")}</tbody></table></div>`:`<div class="empty-box" style="padding:32px"><p>No debt.</p></div>`}</section>`;}
  box.innerHTML=`<section class="card fncc" aria-label="What to compare"><div class="fncg">
      <label class="field"><span>What</span><select class="in" id="fcw"><optgroup label="General">${opt("all","Everything (businesses, personal, debt)")}${opt("fin","All finances (all businesses)")}${opt("personal","Personal")}${opt("debt","Debt")}</optgroup>${fnCats().length?`<optgroup label="Categories">${fnCats().map(c=>opt("c:"+c.id,c.name)).join("")}</optgroup>`:""}${D.spaces.length?`<optgroup label="Businesses">${D.spaces.map(x=>opt("s:"+x.id,x.name)).join("")}</optgroup>`:""}</select></label>
      <div class="field"><span><i class="fnka"></i>Period A</span><div class="fnrg"><input class="in" type="date" id="fca0" value="${esc(FNC.a[0])}" aria-label="Period A from"><span>to</span><input class="in" type="date" id="fca1" value="${esc(FNC.a[1])}" aria-label="Period A to"></div></div>
      <div class="field"><span><i class="fnkb"></i>Period B</span><div class="fnrg"><input class="in" type="date" id="fcb0" value="${esc(FNC.b[0])}" aria-label="Period B from"><span>to</span><input class="in" type="date" id="fcb1" value="${esc(FNC.b[1])}" aria-label="Period B to"></div></div></div>
      <div class="fncp"><span class="muted">Quick choice:</span>${[["m","This month vs last month"],["w","This week vs last week"],["d30","Last 30 days vs the 30 before"],["y","This year vs last year"],["sw","Swap A and B"]].map(([k,l])=>`<button type="button" class="btn g sm" data-fcp="${k}">${l}</button>`).join("")}</div></section>
    <section class="card" style="margin-top:20px" aria-label="Side by side"><div class="ch"><h2>${esc(S.t)}</h2><span class="count">side by side</span></div><div class="tw"><table class="t fnt fncmp"><thead><tr><th scope="col"></th><th scope="col" class="fnnum"><i class="fnka"></i>Period A<small>${esc(fmtR(FNC.a))}</small></th><th scope="col" class="fnnum"><i class="fnkb"></i>Period B<small>${esc(fmtR(FNC.b))}</small></th><th scope="col" class="fnnum">Difference</th><th scope="col" class="fnnum">Change</th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td class="name">${esc(r.l)}</td><td class="fnnum"><b>${r.fmt(A[r.k])}</b></td><td class="fnnum">${r.fmt(B[r.k])}</td>${diff(r)}</tr>`).join("")}</tbody></table></div></section>
    <section class="card fnchc" aria-label="${esc(main)} day by day"><div class="ch"><h2>${esc(main)}, day by day</h2><span class="fnlg"><span><i class="fnka"></i>A</span><span><i class="fnkb dash"></i>B</span></span></div><div class="fnchb"><div class="fnpch" id="fccht"></div></div></section>
    <div class="fncb">${brk}</div>`;
  /* chart: running value from the start of each period, by day number */
  const ev=fnCmpEvents(S),abs=S.kind==="debt",ser=r=>{const e2=r[1]>todayS()?todayS():r[1],run=fnRun(ev,r[0],e2<r[0]?r[0]:e2,false,abs);return run.pts.map(p=>p[1]);};
  fnCmpChart($("#fccht",box),ser(FNC.a),ser(FNC.b));
  const set=()=>{const v=id=>$(id,box).value,ok=x=>/^\d{4}-\d{2}-\d{2}$/.test(x);const a=[v("#fca0"),v("#fca1")],b=[v("#fcb0"),v("#fcb1")];if(![...a,...b].every(ok))return;if(a[0]>a[1]||b[0]>b[1]){toast("Each period must start before it ends");return;}FNC.a=a;FNC.b=b;fnCompare(box);};
  $("#fcw",box).onchange=e=>{FNC.w=e.target.value;fnCompare(box);};["#fca0","#fca1","#fcb0","#fcb1"].forEach(k=>$(k,box).onchange=set);
  $$("[data-fcp]",box).forEach(x=>x.onclick=()=>{const T=todayS(),k=x.dataset.fcp;
    if(k==="m"){const w=FNC.w;fnCmpInit();FNC.w=w;}
    else if(k==="w"){const d=dAt(T),wd=(d.getDay()+6)%7,m0=addD(T,-wd);FNC.a=[m0,T];FNC.b=[addD(m0,-7),addD(T,-7)];}
    else if(k==="d30"){FNC.a=[addD(T,-29),T];FNC.b=[addD(T,-59),addD(T,-30)];}
    else if(k==="y"){const y=T.slice(0,4),py=String(+y-1);FNC.a=[y+"-01-01",T];FNC.b=[py+"-01-01",(py+T.slice(4)).slice(0,10)];}
    else if(k==="sw"){const t=FNC.a;FNC.a=FNC.b;FNC.b=t;}fnCompare(box);});
  $$("tr[data-go]",box).forEach(x=>x.onclick=()=>go(x.dataset.go));}
function fnCmpChart(box,a,b){const W=600,H=170,pad=8,n=Math.max(a.length,b.length);if(!n){box.innerHTML=`<div class="fn2e">Nothing to draw.</div>`;return;}
  const vs=[...a,...b],mn=Math.min(0,...vs),mx=Math.max(0,...vs),sp=(mx-mn)||1,lo=mn-sp*.08,hi=mx+sp*.08,x=i=>n===1?W/2:i/(n-1)*W,y=v=>pad+(hi-v)/(hi-lo)*(H-2*pad),pth=L=>L.map((v,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(v).toFixed(1)).join("");
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="fncc2" role="img" aria-label="Period A and period B, day by day"><line x1="0" x2="${W}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" class="fnpz" vector-effect="non-scaling-stroke"/>${b.length?`<path d="${pth(b)}" class="fnlb" vector-effect="non-scaling-stroke"/>`:""}${a.length?`<path d="${pth(a)}" class="fnla" vector-effect="non-scaling-stroke"/>`:""}</svg><div class="fnptip" hidden></div><div class="fnpax"><span>Day 1</span><span>Day ${n}</span></div>`;
  const sv=$("svg",box),tip=$(".fnptip",box);sv.onpointermove=e=>{const r=sv.getBoundingClientRect(),i=Math.max(0,Math.min(n-1,Math.round((e.clientX-r.left)/r.width*(n-1))));tip.hidden=false;tip.style.left=Math.max(70,Math.min(r.width-70,x(i)/W*r.width))+"px";tip.textContent="";
    const t=document.createElement("span");t.textContent="Day "+(i+1);const ba=document.createElement("b");ba.textContent="A "+(i<a.length?fnM(a[i]):"—");const bb=document.createElement("b");bb.textContent="B "+(i<b.length?fnM(b[i]):"—");tip.append(t,ba,bb);};sv.onpointerleave=()=>{tip.hidden=true;};}
/* one business as a data card */
function fnBizCard(sp,t){return `<a class="card fnbc" href="#finances/${sp.id}"><div class="fnbch"><span class="bi md" style="${bvars(sp.color)}">${esc(initials(sp.name))}</span><b>${esc(sp.name)}</b>${fnPct(t.mg)}</div>
  <div class="fnbcn${t.net<0?" fnneg":""}"><span class="fnbcl0">Profit</span><div>${t.n?fnBig(t.net):'<span class="muted">—</span>'}</div></div><div class="fnbcl"><span>Income<b class="fnpos">${fnM(t.inc)}</b></span><span>Charges<b class="fnneg">${fnM(t.out)}</b></span></div></a>`;}
/* the entries as two columns: income | charges (personal: expenses only) */
/* manager mode: businesses where this user is only a partner (can only look) */
const FNRO=sid=>MGR&&(ME.ro||[]).includes(sid);
const FNRW=()=>fnNow().spaces.filter(s=>!FNRO(s.id));
function fnTwo(P,L,sc,pre){const per=sc.t==="personal",D=fnNow(),ALL=fnAll(),find=id=>ALL.find(e=>e.id===id),ro=PTNR||MGR&&(per?!FNPER:sc.s?FNRO(sc.s.id):!FNRW().length);/* SERVER: PTNR = view only; FNPER edits Personal */
  const box=$("#fn2",P),paint=()=>{const q=FNF.q.trim().toLowerCase(),nm=x=>D.spaces.flatMap(s=>s.id===x.s?[s.name,...s.projects.filter(y=>y.id===x.p).map(y=>y.name)]:[]).join(" ");
    const F=L.filter(e=>(!FNF.who||fnByKey(e)===FNF.who)&&(!q||[e.l,e.n,nm(e),String(e.a)].some(x=>(x||"").toLowerCase().includes(q)))).sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:(y.t||0)-(x.t||0));
    const side=(k,title)=>{const S=F.filter(e=>e.k===k),tot=S.reduce((x,e)=>x+fnDH(e),0),n=FNF["n"+k]||40;
      return `<div class="fn2c ${k==="in"?"fnci":"fnco"}"><div class="fn2h"><span>${title}<small>${S.length} entr${S.length===1?"y":"ies"}</small></span><b class="${k==="in"?"fnpos":"fnneg"}">${k==="in"?"+":"−"}${fnM(tot)}</b></div>
        ${S.length?S.slice(0,n).map(e=>fnRow(e,sc)).join(""):`<div class="fn2e">${q?"No entry matches.":"Nothing in "+esc(fnLabel())+"."}</div>`}${S.length>n?`<button type="button" class="row addrow" data-more="${k}">Show ${Math.min(40,S.length-n)} more</button>`:""}
        ${ro?"":`<button type="button" class="row addrow" data-add="${k}">${ic("plus",15)}${k==="in"?"Add income":per?"Add an expense":"Add a charge"}</button>`}</div>`;};
    $("#fnc",P).textContent=F.length;const nt=$("#fnnet",P);if(nt){const net=F.reduce((x,e)=>x+(e.k==="in"?fnDH(e):-fnDH(e)),0),up=net>=0;nt.className="hmdl "+(up?"up":"down");nt.title="Income − charges of the entries shown";nt.innerHTML=`${ic(up?"up":"down",13)}${up?"+":"−"}${fnM(Math.abs(net))}`;}box.classList.toggle("fnro",!!ro);box.innerHTML=per?side("out","Expenses"):side("in","Income")+side("out","Charges");
    if(ro)$$("[data-fnm]",box).forEach(x=>x.remove());
    $$("[data-fne]",box).forEach(x=>x.onclick=()=>{const e=find(x.dataset.fne);if(e&&!FNRO(e.s)&&fnCanEd(e))fnEntryDlg(e);});
    $$("[data-fnm]",box).forEach(x=>x.onclick=()=>{const e=find(x.dataset.fnm);menu(x,[{label:"Edit",icon:"edit",run:()=>fnEntryDlg(e)},{label:"Duplicate for today",icon:"copy",run:()=>{const c={...e};delete c.id;delete c.t;delete c.sample;fnEntryDlg(null,{...c,d:todayS()});}},"-",{label:"Delete",icon:"trash",danger:true,run:()=>fnDel(e)}]);});
    $$("[data-more]",box).forEach(x=>x.onclick=()=>{const k="n"+x.dataset.more;FNF[k]=(FNF[k]||40)+40;paint();});
    $$("[data-add]",box).forEach(x=>x.onclick=()=>fnEntryDlg(null,{...pre,k:x.dataset.add}));};
  const ws=$("#fnwho",P);if(ws){const keys=[...new Set(L.map(fnByKey))],cnt=k=>L.filter(e=>fnByKey(e)===k).length,nameOf=k=>fnPName(k);
    if(FNF.who&&!keys.includes(FNF.who))keys.push(FNF.who);keys.sort((a,b)=>a==="owner"?-1:b==="owner"?1:nameOf(a).localeCompare(nameOf(b)));
    ws.innerHTML=`<option value="">Everyone</option>`+keys.map(k=>`<option value="${esc(k)}"${FNF.who===k?" selected":""}>${esc(nameOf(k))} (${cnt(k)})</option>`).join("");
    ws.hidden=keys.length<2&&!FNF.who;ws.onchange=()=>{FNF.who=ws.value;FNF.nin=FNF.nout=40;paint();};}
  FNF.nin=FNF.nout=40;paint();$("#fnq",P).oninput=e=>{FNF.q=e.target.value;FNF.nin=FNF.nout=40;paint();};}
/* partners / team users who can see this finance business */
const fnSharedLine=s0=>{const L=members().filter(m=>finMode(m,s0.id));return L.length?`<span class="fnshl">${ic("users",13)}Shared with ${L.map(m=>`<b>${esc(m.name)}</b> <small>(${memRole(m)}${finMode(m,s0.id)==="all"?", all finances":""})</small>`).join(", ")}</span>`:"";};
function fnShareDlg(s0){
  const L=members(),body=()=>L.length?`<div class="fnshr">${L.map(m=>{const md=finMode(m,s0.id);return `<div class="srow">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span>${esc(m.email)}${m.title?" · "+esc(m.title):""}</span></span>
      ${md==="all"?`<span class="badge fnall" title="Change it in Team">${ic("wallet",12)}All finances</span>`:`<select class="in sm" data-m="${m.id}" aria-label="Access for ${esc(m.name)}"><option value="">No access</option><option value="in"${md==="in"?" selected":""}>${ROLEL[memRole(m)]}</option></select>`}</div>`;}).join("")}</div>`
    :`<p class="muted" style="margin:0">Nobody to share with yet. Create the person first: they sign in with their e-mail and the password you set.</p>`;
  const dl=dialog({title:"Share “"+s0.name+"”",cls:"wide",sub:"Partners see all the entries of this business and add their own. Managers add entries for you or for a partner. Nobody sees your other businesses, your personal expenses or your debt.",ok:L.length?"Save":null,
    body:body()+`<button type="button" class="btn g sm" id="fnshu" style="align-self:flex-start;margin-top:12px">${ic("plus",14)}New user</button>`,
    onOk:s=>{let ch=0;$$("[data-m]",s).forEach(x=>{const m=member(x.dataset.m);if(m&&finMode(m,s0.id)!==x.value){finSet(m,s0.id,x.value==="in");if(!m.role)m.role=memRole(m);ch++;}});if(ch){save();renderPage();toast("Sharing saved");}}});
  $("#fnshu",dl).onclick=()=>{dl._close();userDlg(null);};}
/* ===== v130 Profit calculator (from the EasyFlow doc): goal-driven COD funnel, solved backwards from the delivered goal.
   Nothing is saved: the values stay while the app is open (PCV). */
const PCV={goal:"100",cr:"50",dr:"50",price:"",cost:"",ad:"",com:"",trig:"confirmed",fee:"",ret:"",pack:"",spoil:"",other:[{l:"",a:""}]};
function pcCalc(v){
  const num=x=>{const n=parseFloat(String(x==null?"":x).replace(/[\s\u00a0]/g,"").replace(",","."));return isFinite(n)?n:0;},amt=x=>Math.max(0,num(x)),rt=x=>Math.min(100,Math.max(0,num(x)))/100;
  const G=amt(v.goal),c=rt(v.cr),r=rt(v.dr),price=amt(v.price),pc=amt(v.cost),ad=amt(v.ad),com=amt(v.com),fee=amt(v.fee),rf=amt(v.ret),pk=amt(v.pack),sp=rt(v.spoil),onDel=v.trig==="delivered";
  const extra=(v.other||[]).reduce((x,o)=>x+amt(o.a),0),unreach=G>0&&(c===0||r===0);
  let delivered=0,shipped=0,confirmed=0,leads=0,returned=0;
  if(G>0&&!unreach){delivered=G;shipped=delivered/r;confirmed=shipped;leads=confirmed/c;returned=shipped-delivered;}
  const gross=delivered*price,feeW=delivered*fee,remit=gross-feeW;
  const adS=leads*ad,comS=(onDel?delivered:confirmed)*com,prodS=shipped*pc,rec=returned*(1-sp)*pc,packS=shipped*pk,retS=returned*rf;
  const inv=adS+comS+packS+prodS-rec+retS,profit=remit-inv,clean=profit-extra,pct=(a,b)=>b>0?a/b*100:0;
  let be=null;if(G>0&&c>0){const A=G*(price-fee+rf-(1-sp)*pc-(onDel?com:0)),B=G*(ad/c+(onDel?0:com)+pk+rf+sp*pc);if(A>0&&B>0&&B/A<=1)be=B/A*100;}
  return{G,c,r,unreach,delivered,shipped,confirmed,leads,returned,gross,feeW,remit,adS,comS,prodS,rec,packS,retS,inv,profit,extra,clean,
    margin:pct(profit,remit),cmargin:pct(clean,remit),roi:pct(profit,inv),croi:pct(clean,inv),ppd:delivered>0?profit/delivered:0,cpd:delivered>0?inv/delivered:0,be,has:inv>0||remit>0};}
const pcM=n=>(n<0?"−":"")+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" DH";
const pcN=n=>Math.ceil(n-1e-9).toLocaleString("en-US");
const pcP=n=>(n<0?"−":"")+Math.abs(n).toFixed(1)+"%";
function fnCalc(box){
  const v=PCV,fld=(k,l,u,h,ph)=>`<label class="field"><span>${l}</span><div class="pcu"><input class="in" inputmode="decimal" autocomplete="off" data-pc="${k}" value="${esc(v[k])}" placeholder="${ph||"0"}">${u?`<i>${u}</i>`:""}</div>${h?`<small>${h}</small>`:""}</label>`;
  const card=(t,i,tb,tf,body,extra="")=>`<section class="card pcc" aria-label="${esc(t)}"><div class="ch"><span class="tile" style="background:${tb};color:${tf}">${ic(i)}</span><h2>${esc(t)}</h2>${extra}</div>${body}</section>`;
  const oth=()=>`<div class="pco">${v.other.map((o,i)=>`<div class="pcor"><input class="in" data-ol="${i}" value="${esc(o.l)}" placeholder="e.g. Rent, internet" aria-label="Charge name"><div class="pcu"><input class="in" inputmode="decimal" data-oa="${i}" value="${esc(o.a)}" placeholder="0" aria-label="Amount"><i>DH</i></div><button type="button" class="ib sm" data-orm="${i}" aria-label="Remove this charge">${ic("x")}</button></div>`).join("")}<button type="button" class="btn g sm" id="pcadd" style="margin-top:12px">${ic("plus",14)}Add a charge</button></div>`;
  box.innerHTML=`<div class="pcg"><div class="pcl">
    ${card("Goal","rocket","var(--accent)","#fff",`<div class="pcf c3">${fld("goal","Delivered orders","","The goal: everything is worked out from it.","100")}${fld("cr","Confirmation rate","%","Confirmed ÷ leads.","50")}${fld("dr","Delivery rate","%","Delivered ÷ shipped.","50")}</div>`)}
    ${card("Price and product","bag","#F2F4F7","#5F5F6B",`<div class="pcf">${fld("price","Selling price","DH","What the customer pays the courier at the door.")}${fld("cost","Product cost","DH","Paid on every parcel shipped.")}</div>`)}
    ${card("Costs","download","#F2F4F7","#5F5F6B",`<div class="pcf">${fld("ad","Ad cost per lead","DH","Paid on every lead, confirmed or not.")}
      <label class="field"><span>Agent commission</span><div class="pccm"><div class="pcu"><input class="in" inputmode="decimal" autocomplete="off" data-pc="com" value="${esc(v.com)}" placeholder="0"><i>DH</i></div><select class="in" data-pc="trig" aria-label="Commission is paid"><option value="confirmed"${v.trig!=="delivered"?" selected":""}>per confirmed order</option><option value="delivered"${v.trig==="delivered"?" selected":""}>per delivered order</option></select></div><small>Paid per confirmed order, or only per delivered order.</small></label>
      ${fld("fee","Delivery fee","DH","Kept by the courier on each delivered parcel.")}${fld("ret","Return fee","DH","Billed for each returned parcel.")}${fld("pack","Packaging cost","DH","Box and label, on every parcel shipped.")}${fld("spoil","Unsellable returns","%","Returned units that can't be sold again.")}</div>`)}
    ${card("Other charges","layers","#F2F4F7","#5F5F6B",`<div id="pco">${oth()}</div>`,`<span class="count" id="pcot"></span>`)}
  </div><div class="pcr" id="pcr" aria-live="polite"></div></div>`;
  const res=()=>{const R0=pcCalc(v),h=R0.has,d=x=>h?x:"—",sg=n=>!h?"":n>=0?"pcpos":"pcneg",S=n=>(n>=0?"+":"")+pcM(n);
    $("#pcot",box).textContent=R0.extra?pcM(R0.extra):"";
    const sum=R0.unreach?`<section class="card pcsum" aria-label="Summary"><div class="lb">Investment needed</div><div class="big">—</div><p>A rate of 0% makes this goal unreachable. Enter a confirmation rate and a delivery rate above 0.</p></section>`
      :`<section class="card pcsum" aria-label="Summary"><div class="lb">Investment needed</div><div class="big">${d(pcM(R0.inv))}</div><div class="two"><div><span class="lb">Leads needed</span><b>${pcN(R0.leads)}</b></div><div><span class="lb">Profit margin</span><b>${d(pcP(R0.margin))}</b></div></div></section>`;
    const row=(l,x,c)=>`<div class="pcfr ${c||""}"><i></i><span>${l}</span><b>${pcN(x)}</b></div>`,ln=(l,x,sign)=>`<div><span>${l}</span><b>${sign}${pcM(Math.abs(x))}</b></div>`;
    const brk=`<section class="card" aria-label="Breakdown"><div class="ch"><h2>Breakdown</h2><span class="count">${pcN(R0.shipped)} parcels shipped</span></div>
      <div class="pcfun">${row("Leads",R0.leads)}${row("Confirmed",R0.confirmed)}${row("Delivered",R0.delivered,"g")}${row("Returned",R0.returned,"r")}</div>
      <details class="pcx"><summary><span>Courier sends you</span><b>${d(pcM(R0.remit))}</b>${ic("right",14)}</summary><div class="pcl2">${ln("Collected at the door",R0.gross,"+")}${ln("Courier keeps (delivery fees)",R0.feeW,"−")}</div></details>
      <details class="pcx"><summary><span>Money to put in</span><b>${d(pcM(R0.inv))}</b>${ic("right",14)}</summary><div class="pcl2">${ln("Ads",R0.adS,"")}${ln("Agent commission",R0.comS,"")}${ln("Product",R0.prodS,"")}${ln("Stock recovered (credit)",R0.rec,"−")}${ln("Packaging",R0.packS,"")}${ln("Return fees",R0.retS,"")}</div></details>
      <div class="pcpf"><span>Profit</span><b class="${sg(R0.profit)}">${d(S(R0.profit))}</b></div>
      <div class="pctl"><div><small>Margin</small><b class="${sg(R0.margin)}">${d(pcP(R0.margin))}</b></div><div><small>ROI</small><b class="${sg(R0.roi)}">${d(pcP(R0.roi))}</b></div><div><small>Profit per delivered</small><b class="${sg(R0.ppd)}">${d(S(R0.ppd))}</b></div><div><small>Cost per delivered</small><b>${d(pcM(R0.cpd))}</b></div></div></section>`;
    const U=R0.delivered>0?1/R0.delivered:0,q=n=>{const x=n*U;return(Math.round(x*100)/100).toLocaleString("en-US",{maximumFractionDigits:2});},h1=h&&U>0,
      l1=(l,hint,x,sign,cls)=>`<div><span>${l}${hint?`<small>${hint}</small>`:""}</span><b class="${cls||""}">${h1?(x===0?"":sign+" ")+pcM(Math.abs(x)):"—"}</b></div>`,
      tot=(x,c)=>`<b class="${h1?c:""}">${h1?(x<0?"− ":"")+pcM(Math.abs(x)):"—"}</b>`;
    const one=`<section class="card pc1" aria-label="For 1 piece"><div class="ch"><h2>For 1 piece</h2><span class="count">one delivered order</span></div>
      <details class="pcx" open><summary>${ic("right",14)}<span>Courier sends you</span>${tot(R0.remit*U,"pcpos")}</summary><div class="pcl2">${l1("Collected at the door","× 1",R0.gross*U,"")}${l1("Courier keeps","delivery fee",R0.feeW*U,"−")}</div></details>
      <details class="pcx" open><summary>${ic("right",14)}<span>Total invested</span>${tot(-R0.inv*U,"pcneg")}</summary><div class="pcl2 out">${l1("Ads",`× ${q(R0.leads)} leads`,R0.adS*U,"−")}${l1("Agent commission",`× ${q(PCV.trig==="delivered"?R0.delivered:R0.confirmed)} ${PCV.trig==="delivered"?"delivered":"confirmed"}`,R0.comS*U,"−")}${l1("Product",`× ${q(R0.shipped)} shipped`,R0.prodS*U,"−")}${l1("Stock recovered","resellable returns",R0.rec*U,"+",R0.rec>0&&h1?"pcpos":"")}${l1("Packaging",`× ${q(R0.shipped)}`,R0.packS*U,"−")}${l1("Return fees",`× ${q(R0.returned)}`,R0.retS*U,"−")}</div></details>
      <div class="pc1band${h1&&R0.profit<0?" neg":""}"><span>Profit</span><b class="${sg(R0.ppd)}">${h1?S(R0.ppd):"—"}</b></div></section>`;
    const cln=`<section class="card" aria-label="Clean profit"><div class="ch"><h2>Clean profit</h2><span class="count">after other charges</span></div>
      <div class="pcband"><b class="${sg(R0.profit)}">${d(S(R0.profit))}</b> − <b>${pcM(R0.extra)}</b> = <b class="${sg(R0.clean)}">${d(S(R0.clean))}</b></div>
      <div class="pctl"><div><small>Clean margin</small><b class="${sg(R0.cmargin)}">${d(pcP(R0.cmargin))}</b></div><div><small>Clean ROI</small><b class="${sg(R0.croi)}">${d(pcP(R0.croi))}</b></div></div></section>`;
    const cur=R0.r*100,be=R0.be,lo=be!=null&&cur<be-1e-9;
    const bev=`<section class="card" aria-label="Break-even"><div class="ch"><h2>Break-even</h2><span class="count">delivery rate</span></div><div class="pcbe">${!h||R0.unreach?`<div class="big">—</div><p>The delivery rate where the profit is exactly 0, with the same goal and costs.</p>`
      :be==null?`<div class="big">—</div><p>No delivery rate makes this goal profitable. Change the price or the costs.</p>`
      :`<div class="big">${be.toFixed(1)}%</div><p>The delivery rate where the profit is exactly 0, with the same goal and costs.</p><div class="pcbar${lo?" lo":""}" role="img" aria-label="Your delivery rate ${cur.toFixed(1)}%, break-even ${be.toFixed(1)}%"><i style="width:${Math.min(100,cur)}%"></i><em style="left:calc(${Math.min(100,be)}% - 1px)"></em></div><div class="pcbl"><span>Yours: ${cur.toFixed(1)}%</span><span>Break-even: ${be.toFixed(1)}%</span></div>
        <p class="${lo?"pclo":"pcok"}">${lo?`Below break-even: deliver ${(be-cur).toFixed(1)} points more to stop losing money.`:`Above break-even by ${(cur-be).toFixed(1)} points.`}</p>`}</div></section>`;
    const op=$$("#pcr details",box).map(x=>x.open);$("#pcr",box).innerHTML=sum+brk+one+cln+bev;$$("#pcr details",box).forEach((x,i)=>{if(op.length)x.open=!!op[i];});};
  const wireO=()=>{$$("[data-ol]",box).forEach(x=>x.oninput=()=>{v.other[+x.dataset.ol].l=x.value;});$$("[data-oa]",box).forEach(x=>x.oninput=()=>{v.other[+x.dataset.oa].a=x.value;res();});
    $$("[data-orm]",box).forEach(x=>x.onclick=()=>{v.other.splice(+x.dataset.orm,1);if(!v.other.length)v.other.push({l:"",a:""});$("#pco",box).innerHTML=oth();wireO();res();});
    $("#pcadd",box).onclick=()=>{v.other.push({l:"",a:""});$("#pco",box).innerHTML=oth();wireO();const L=$$("[data-ol]",box);L[L.length-1].focus();};};
  $$("[data-pc]",box).forEach(x=>{x.oninput=x.onchange=()=>{v[x.dataset.pc]=x.value;res();};});wireO();res();
  const g=$('[data-pc="goal"]',box);if(g&&!matchMedia("(max-width:760px)").matches)g.focus();}
async function pFinances(P){
  await fnDoc();if(view.a!=="finances")return;if(!FNV.date)FNV.date=todayS();
  const D=fnNow(),sc=fnScope(),[a,b]=fnRange(),ALL=fnAll(),ids=new Set(D.spaces.map(x=>x.id)),inP=e=>e.d>=a&&e.d<=b,PER=ALL.filter(inP),sum=f=>fnSum(PER.filter(f));
  const home=`<a href="#finances" style="display:inline-flex;align-items:center;gap:6px">${ic("wallet",15)}Finances</a><span class="sep">/</span>`,cat=sc.s?fnCatOf(sc.s):null;
  topBar(sc.t==="all"?crumb("wallet","Finances"):sc.t==="personal"?home+"<b>Personal expenses</b>":sc.t==="debt"?home+"<b>Debt</b>":sc.t==="bizall"?home+"<b>Businesses</b>":sc.t==="compare"?home+"<b>Compare &amp; analyse</b>":sc.t==="calc"?home+"<b>COD profit calculator</b>"/* SERVER: renamed */:sc.t==="cat"?home+`<b>${esc(sc.c.name)}</b>`:sc.t==="none"?home+"<b>No category</b>"
    :home+(cat?`<a href="#finances/c/${cat.id}">${esc(cat.name)}</a><span class="sep">/</span>`:"")+(sc.t==="space"?`<b>${esc(sc.s.name)}</b>`:`<a href="#finances/${sc.s.id}">${esc(sc.s.name)}</a><span class="sep">/</span><b>${esc(sc.p.name)}</b>`));
  const stat=(l,v,i,h,tb,tf)=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${h}</div></div></div>`;
  const cnt=n=>n+(n===1?" entry":" entries"),four=(T,L)=>[stat("Income",fnBig(T.inc),"plus",cnt(L.filter(e=>e.k==="in").length),"#E3F7EC","#15803D"),stat("Charges",fnBig(T.out),"download",cnt(L.filter(e=>e.k==="out").length),"#FDECEB","#C2302A"),stat("Profit",fnBig(T.net),"wallet","income − charges","#E5EFFD","#0A4FB8"),stat("Margin",T.mg==null?"—":fnPctT(T.mg),"spark","of the income is kept","#EDE9FE","#5B21B6")].join("");
  const now=fnIsNow(),nowL=FNV.mode==="day"?"Today":FNV.mode==="month"?"This month":"This year";
  const five=(T,L,DB)=>{const DT=fnDebtTot(DB);return [stat("Income",fnBig(T.inc),"plus",cnt(L.filter(e=>e.k==="in").length),"#E3F7EC","#15803D"),stat("Charges",fnBig(T.out),"download",cnt(L.filter(e=>e.k==="out").length),"#FDECEB","#C2302A"),stat("Profit",fnBig(T.net),"wallet","income − charges","#E5EFFD","#0A4FB8"),stat("Margin",T.mg==null?"—":fnPctT(T.mg),"spark","of the income is kept","#EDE9FE","#5B21B6"),stat("Debt",fnBig(DT.l),"card",DB.length?"left to pay · borrowed "+fnM(DT.b):"no debt linked","#FFF1E5","#C2410C")].join("");};
  const chart=(R0,t)=>`<section class="card fnchc" aria-label="${esc(t)}"><div class="ch"><h2>${esc(t)}</h2><span class="hmdl ${R0.change>=0?"up":"down"}">${ic(R0.change>=0?"up":"down",13)}${R0.change>=0?"+":"−"}${fnM(Math.abs(R0.change))}</span><span class="count">${esc(fnLabel())}</span></div><div class="fnchb"><div class="fnpch" id="fnsch"></div></div></section>`;
  const lab=(h,lead,l,sub)=>`<a class="card fnsp" href="${h}">${lead}<b>${esc(l)}${sub?`<small>${esc(sub)}</small>`:""}</b>${ic("right",15)}</a>`,bizLab=s=>lab("#finances/"+s.id,`<span class="bi md" style="${bvars(s.color)}">${esc(initials(s.name))}</span>`,s.name,"");
  let SCH=null;
  const bar=`<div class="ckbar fnbar" style="margin-top:24px"><button type="button" class="ib sm" id="fnprev" aria-label="Before"${FNV.mode==="all"?" disabled":""}>${ic("left")}</button><button type="button" class="ib sm" id="fnnext" aria-label="After"${FNV.mode==="all"?" disabled":""}>${ic("right")}</button><h2>${esc(fnLabel())}</h2>${now?"":`<button type="button" class="btn g sm" id="fnnow">${nowL}</button>`}${FNV.mode==="custom"?`<span class="fnrg"><input class="in sm" type="date" id="fnfrom" aria-label="From" value="${esc(FNV.from)}"><span>to</span><input class="in sm" type="date" id="fnto" aria-label="To" value="${esc(FNV.to)}"></span>`:""}
        <div class="seg" role="group" aria-label="Period">${[["day","Day"],["month","Month"],["year","Year"],["all","All"],["custom","Custom"]].map(([k,l])=>`<button type="button" data-fnmode="${k}" class="${FNV.mode===k?"on":""}">${l}</button>`).join("")}</div></div>`;
  const entries=`<section class="card fn2" style="margin-top:20px" aria-label="Entries"><div class="ch"><h2>${sc.t==="personal"?"Expenses":"Entries"}</h2><span class="count" id="fnc"></span>${sc.t==="personal"?"":`<span class="hmdl" id="fnnet"></span>`}<div class="r">${sc.t==="personal"?"":`<select class="in sm" id="fnwho" aria-label="Added by" style="width:auto;max-width:200px"></select>`}<input class="in sm" id="fnq" placeholder="Search" aria-label="Search the entries" style="width:170px" value="${esc(FNF.q)}"></div></div><div class="fn2g${sc.t==="personal"?" one":""}" id="fn2"></div></section>`;
  const head=(lead,title,sub,more,btn)=>`<div class="ph"><div class="grow">${lead}<div style="min-width:0"><h1 class="pt">${esc(title)}</h1><p>${sub}</p></div></div>${more&&!MGR?`<button type="button" class="ib" id="fnmore" aria-label="More">${ic("dots",17)}</button>`:""}${MGR?btn.replace(/<button type="button" class="btn g" id="fnnew">[\s\S]*?<\/button>/,""):btn}</div>`;
  const addB=`<button type="button" class="btn p" id="fnadd">${ic("plus",15)}New entry</button>`;
  let html="",pre={},more=null,L=[];
  const grp=(c,list)=>{const T=fnSum(PER.filter(e=>list.some(s=>s.id===e.s)));
      return `<section class="fncat"><div class="fncath">${c?`<a href="#finances/c/${c.id}" class="fncatt">${ic("layers",16)}${esc(c.name)}</a>`:`<span class="fncatt">${ic("folder",16)}${fnCats().length?"No category":"Businesses"}</span>`}<span class="fncats">${list.length} business${list.length===1?"":"es"} · profit <b class="${T.net<0?"fnneg":""}">${fnM(T.net)}</b></span>${c?`<button type="button" class="ib sm" data-fncm="${c.id}" aria-label="Actions for ${esc(c.name)}">${ic("dots")}</button>`:""}</div>
        <div class="fnbg">${list.map(s=>fnBizCard(s,fnSum(PER.filter(e=>e.s===s.id)))).join("")}<button type="button" class="card fnbadd" data-fnnb="${c?c.id:""}">${ic("plus",16)}New business</button></div></section>`;};
  const newB=`<button type="button" class="btn g" id="fnnew">${ic("plus",15)}New</button>`;
  if(sc.t==="all"){const BS=sum(e=>ids.has(e.s)),PS=sum(e=>e.s==="personal"),DT=fnDebtTot(D.debts),POS=fnPosition(),plus=POS.now>=0,up=POS.change>=0,pl=FNV.mode==="day"?"in the last 15 days":FNV.mode==="month"?"this month":FNV.mode==="year"?"this year":"since the start";
    const sp=(h,i,l,tb,tf)=>`<a class="card fnsp" href="${h}"><span class="fnspi" style="background:${tb};color:${tf}">${ic(i,18)}</span><b>${esc(l)}</b>${ic("right",15)}</a>`;
    html=head(`<span class="ctile">${ic("wallet",22)}</span>`,"Finances","How you are doing: your businesses, your personal expenses and your debt together. Totals are in dirhams.",true,newB+addB)
      +bar+`<section class="card hmsc fnpos0" aria-label="How you are doing"><div class="hmscx"><h2>Where you stand, Karim</h2><span class="hmpill">${esc(fnLabel())}</span>
          <div class="hmscv"><span class="hmscn${plus?"":" fnneg"}">${plus?"":"−"}${fnN(Math.abs(POS.now),0)}<small>DH</small></span><span class="hmsct ${plus?"good":"low"}">${plus?"In plus":"In minus"}</span><span class="hmdl ${up?"up":"down"}">${ic(up?"up":"down",13)}${up?"+":"−"}${fnM(Math.abs(POS.change))} ${pl}</span></div>
          <p class="fnposx">Business profit − personal expenses − debt you still owe.</p><div class="fnpch" id="fnpch"></div></div><div class="hmart">${HMART}</div></section>
        <div class="fnhg4"><a class="card fnhc" href="#finances/businesses"><div class="fnhct">${ic("wallet",16)}All finances${ic("right",14)}</div><div class="fnhcl"><span>Income<b class="fnpos">${fnM(BS.inc)}</b></span><span>Charges<b class="fnneg">${fnM(BS.out)}</b></span></div></a>
          <a class="card fnhc" href="#finances/businesses"><div class="fnhct">${ic("spark",16)}All finances${ic("right",14)}</div><div class="fnhcl"><span>Profit<b class="${BS.net<0?"fnneg":""}">${fnM(BS.net)}</b></span><span>Margin<b>${BS.mg==null?"—":fnPctT(BS.mg)}</b></span></div></a>
          <a class="card fnhc" href="#finances/personal"><div class="fnhct">${ic("user",16)}Personal${ic("right",14)}</div><div class="fnhcl"><span>Spent<b class="fnneg">${fnM(PS.out)}</b></span></div></a>
          <a class="card fnhc" href="#finances/debt"><div class="fnhct">${ic("card",16)}Debt${ic("right",14)}</div><div class="fnhcl"><span>Left to pay<b class="${DT.l>0?"fnneg":""}">${fnM(DT.l)}</b></span></div></a></div>
        <h2 class="fnsph">Spaces</h2><div class="fnsps">${fnCats().map(c=>sp("#finances/c/"+c.id,catIc(c),c.name,"#EDE9FE","#6D28D9")).join("")}${sp("#finances/businesses","folder","Businesses","#E5EFFD","#0A4FB8")}${sp("#finances/personal","user","Personal","#E2E8F0","#334155")}${sp("#finances/debt","card","Debt","#FDECEB","#C2302A")}${sp("#finances/compare","chart","Compare & analyse","#E0F2FE","#0369A1")}${MGR?"":sp("#finances/calculator","calc","COD profit calculator","#E5EFFD","#0A4FB8")/* SERVER: renamed */}</div>`;
    more=[{label:"Dollar rate (1 $ = "+fnN(D.rate)+" DH)",icon:"edit",run:fnRateDlg}];}
  else if(sc.t==="bizall"){const L2=PER.filter(e=>ids.has(e.s));L=L2;const T=fnSum(L2),loose=D.spaces.filter(s=>!fnCatOf(s));SCH=[fnProfitRun(ids),"How your businesses are doing"];
    const g=(c,list)=>list.length?`<h3 class="fnsph3">${c?`<a href="#finances/c/${c.id}">${ic(catIc(c),15)}${esc(c.name)}</a>`:`<span>${ic("folder",15)}${fnCats().length?"No category":"Businesses"}</span>`}</h3><div class="fnsps">${list.map(bizLab).join("")}</div>`:"";
    html=head(`<span class="ctile" style="background:#E5EFFD;color:#0A4FB8">${ic("folder",22)}</span>`,"Businesses","All your businesses together.",false,newB+addB)
      +bar+`<div class="grid fn5">${five(T,L2,fnDebtOf(ids))}</div>${chart(SCH[0],SCH[1])}<div><h2 class="fnsph">Your businesses</h2>${D.spaces.length?fnCats().map(c=>g(c,D.spaces.filter(s=>fnCid(s)===c.id))).join("")+g(null,loose):`<p class="muted">No business yet. Use “New” to make one.</p>`}</div>`;}
  else if(sc.t==="cat"||sc.t==="none"){const list=sc.t==="cat"?D.spaces.filter(s=>fnCid(s)===sc.c.id):D.spaces.filter(s=>!fnCatOf(s)),set=new Set(list.map(s=>s.id));L=PER.filter(e=>set.has(e.s));const T=fnSum(L);SCH=[fnProfitRun(set),"How "+(sc.t==="cat"?sc.c.name:"these businesses")+" is doing"];
    html=head(`<span class="ctile">${ic(sc.t==="cat"?catIc(sc.c):"folder",22)}</span>`,sc.t==="cat"?sc.c.name:"No category",`${list.length} business${list.length===1?"":"es"} · how ${sc.t==="cat"?"this category":"the businesses without a category"} is doing`,sc.t==="cat",addB)
      +bar+`<div class="grid fn5">${five(T,L,fnDebtOf(set))}</div>${chart(SCH[0],SCH[1])}<h2 class="fnsph">Businesses</h2><div class="fnsps">${list.map(bizLab).join("")}${sc.t==="cat"?`<button type="button" class="card fnsp fnspn" data-fnnb="${sc.c.id}"><span class="fnspi">${ic("plus",18)}</span><b>New business</b></button>`:""}</div>`;
    if(sc.t==="cat")more=[{label:"New business here",icon:"plus",run:()=>fnSpaceDlg(null,sc.c.id)},{label:"Edit category",icon:"edit",run:()=>fnCatDlg(sc.c)},"-",{label:"Delete category",icon:"trash",danger:true,run:()=>fnCatMenu(sc.c,$("#fnmore"))}];}
  else if(sc.t==="space"||sc.t==="project"){const s0=sc.s;L=PER.filter(e=>e.s===s0.id&&(sc.t==="space"||e.p===sc.p.id));const T=fnSum(L);pre=sc.t==="space"?{s:s0.id}:{s:s0.id,p:sc.p.id};
    const DB=D.debts.filter(d=>d.s===s0.id);SCH=sc.t==="space"?[fnProfitRun(new Set([s0.id])),"How "+s0.name+" is doing"]:null;
    html=head(`<span class="bi lg" style="${bvars(s0.color)}">${esc(initials(sc.t==="space"?s0.name:sc.p.name))}</span>`,sc.t==="space"?s0.name:sc.p.name,(sc.t==="space"?(cat?esc(cat.name)+" · ":"")+"income, charges and profit of this business":"A project of "+esc(s0.name))+(MGR?"":fnSharedLine(s0)),true,(sc.t==="space"&&!MGR?`<button type="button" class="btn g" id="fnshare">${ic("users",15)}Share</button>`:"")+addB)
      +bar+(sc.t==="space"?`<div class="grid fn5">${five(T,L,DB)}</div>${chart(SCH[0],SCH[1])}`:`<div class="grid sfstats">${four(T,L)}</div>`)
      +(sc.t==="space"&&s0.projects.length?`<section class="card" style="margin-top:20px" aria-label="Projects"><div class="ch"><h2>Projects</h2><span class="count">${s0.projects.length}</span></div><div class="tw"><table class="t fnt"><thead><tr><th scope="col">Project</th><th scope="col" class="fnnum hp">Income</th><th scope="col" class="fnnum hp">Charges</th><th scope="col" class="fnnum">Profit</th><th scope="col" class="fnnum">Margin</th><th scope="col"><span class="sr" style="position:absolute;left:-9999px">Actions</span></th></tr></thead><tbody>
        ${s0.projects.map(x=>{const t=fnSum(L.filter(e=>e.p===x.id));return `<tr data-go="finances/${s0.id}/${x.id}"><td class="name"><span class="pn"><span class="pi" style="${bvars(s0.color)}">${esc(initials(x.name))}</span>${esc(x.name)}</span></td>${fnCell(t.inc,t.n,"hp")}${fnCell(t.out,t.n,"hp")}${fnNet(t)}<td class="fnnum">${fnPct(t.mg)}</td><td><button type="button" class="ib sm" data-fnpm="${x.id}" aria-label="Actions for ${esc(x.name)}">${ic("dots")}</button></td></tr>`;}).join("")}</tbody></table></div></section>`:"")
      +entries;
    more=sc.t==="space"?[{label:"Share with a partner…",icon:"users",run:()=>fnShareDlg(s0)},{label:"Edit business",icon:"edit",run:()=>fnSpaceDlg(s0)},{label:"New project",icon:"plus",run:()=>fnProjDlg(s0)},{label:"New debt for this business",icon:"card",run:()=>fnDebtDlg(null,{s:s0.id})},"-",{label:"Delete business",icon:"trash",danger:true,run:()=>fnSpaceDel(s0)}]
      :[{label:"Rename project",icon:"edit",run:()=>fnProjDlg(s0,sc.p)},"-",{label:"Delete project",icon:"trash",danger:true,run:()=>fnProjDel(s0,sc.p)}];}
  else if(sc.t==="calc"){html=head(`<span class="ctile" style="background:#E5EFFD;color:#0A4FB8">${ic("calc",22)}</span>`,"COD profit calculator"/* SERVER: renamed */,"Say how many delivered orders you want. It works backwards: leads, confirmed and shipped orders, the money to put in and the profit.",false,"")+`<div id="fncalc"></div>`;}
  else if(sc.t==="compare"){html=head(`<span class="ctile" style="background:#E0F2FE;color:#0369A1">${ic("chart",22)}</span>`,"Compare & analyse","Choose what to look at and two periods. Everything is put side by side.",false,"")+`<div id="fncmp"></div>`;}
  else if(sc.t==="personal"){L=PER.filter(e=>e.s==="personal");const T=fnSum(L),BS=sum(e=>ids.has(e.s));pre={s:"personal",k:"out"};
    html=head(`<span class="ctile" style="background:#E2E8F0;color:#334155">${ic("user",22)}</span>`,"Personal expenses",MGR?"Karim’s personal expenses, shared with you. They are not counted in the profit of the businesses.":"What you spend for yourself. It is not counted in the profit of your businesses.",false,addB)
      +bar+`<div class="grid sfstats">${[stat("Personal expenses",fnBig(T.out),"user",cnt(T.n),"#E2E8F0","#334155"),...(MGR?[]:[stat("Profit of your businesses",fnBig(BS.net),"wallet","same period","#E5EFFD","#0A4FB8"),stat("Left after personal",fnBig(BS.net-T.out),"tick","profit − personal expenses","#E3F7EC","#15803D")])].join("")/* SERVER: a manager sees only the Personal card */}</div>`+entries;}
  else if(sc.t==="debt"){const DL=D.debts.slice().sort((x,y)=>(fnLeft(x)>0?0:1)-(fnLeft(y)>0?0:1)||(x.d<y.d?1:-1)),DT=fnDebtTot(D.debts);
    html=head(`<span class="ctile" style="background:#FDECEB;color:#C2302A">${ic("card",22)}</span>`,"Debt","The money you owe. Pay back part of it whenever you can: it is taken off what is left.",false,`<button type="button" class="btn p" id="fnnd">${ic("plus",15)}New debt</button>`)
      +`<div class="grid sfstats" style="margin-top:24px">${[stat("Left to pay",fnBig(DT.l),"card",D.debts.filter(d=>fnLeft(d)>0).length+" open","#FDECEB","#C2302A"),stat("Paid back",fnBig(DT.p),"tick","so far","#E3F7EC","#15803D"),stat("Borrowed",fnBig(DT.b),"wallet",D.debts.length+" debt"+(D.debts.length===1?"":"s"),"#E5EFFD","#0A4FB8")].join("")}</div>
      <section class="card" style="margin-top:20px" aria-label="Debts"><div class="ch"><h2>Debts</h2><span class="count">${D.debts.length}</span></div>${DL.length?`<div class="tw"><table class="t fnt fndt"><thead><tr><th scope="col">Debt</th><th scope="col" class="hp">Financed</th><th scope="col" class="fnnum hp">Borrowed</th><th scope="col" class="fnnum hp">Paid back</th><th scope="col" class="fnnum">Left</th><th scope="col"><span class="sr" style="position:absolute;left:-9999px">Actions</span></th></tr></thead><tbody>
        ${DL.map(d=>{const left=fnLeft(d),sp=d.s&&D.spaces.find(x=>x.id===d.s),pc=d.a>0?Math.min(100,Math.round(fnPaid(d)/d.a*100)):0,mon=v=>d.c==="USD"?"$"+fnN(v):fnM(v);
          return `<tr class="${left?"":"fndone"}"><td class="name"><button type="button" class="lgname" data-fnde="${d.id}">${esc(d.l)}</button><small class="fnsub">${esc(dShort(d.d))}${d.n?" · "+esc(d.n):""}</small><span class="fndbar" role="progressbar" aria-label="Paid back" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><span style="width:${pc}%"></span></span></td>
            <td class="hp">${sp?`<a class="badge b" style="${bvars(sp.color)}" href="#finances/${sp.id}">${esc(sp.name)}</a>`:'<span class="muted">—</span>'}</td><td class="fnnum hp">${mon(d.a)}</td><td class="fnnum hp">${mon(fnPaid(d))}</td><td class="fnnum">${left?`<b class="fnneg">${mon(left)}</b>`:`<span class="badge fn-pos">Paid</span>`}</td>
            <td><span class="fndact">${left?`<button type="button" class="btn g sm" data-fnpay="${d.id}">${ic("check",14)}Pay back</button>`:""}<button type="button" class="ib sm" data-fndm="${d.id}" aria-label="Actions for ${esc(d.l)}">${ic("dots")}</button></span></td></tr>`;}).join("")}</tbody></table></div>`:`<div class="empty-box" style="padding:40px 24px"><p>No debt. Add one when you borrow money.</p></div>`}<button type="button" class="row addrow" id="fnnd2">${ic("plus",15)}New debt</button></section>`;}
  P.innerHTML=html;
  const re=()=>renderPage(),q=x=>$(x,P);
  if(q("#fnadd"))q("#fnadd").onclick=()=>fnEntryDlg(null,pre);
  if(q("#fnnew"))q("#fnnew").onclick=e=>menu(e.currentTarget,[{label:"New category",icon:"layers",run:()=>fnCatDlg()},{label:"New business",icon:"folder",run:()=>fnSpaceDlg()}]);
  if(q("#fnshare"))q("#fnshare").onclick=()=>fnShareDlg(sc.s);
  if(PTNR||MGR&&(((sc.t==="space"||sc.t==="project")&&FNRO(sc.s.id))||(sc.t==="personal"?!FNPER:!FNRW().length))){/* SERVER: PTNR = view only; FNPER adds on Personal */const a=q("#fnadd");if(a)a.remove();$$("[data-fnpm]",P).forEach(x=>x.remove());}
  if(q("#fnpch"))fnPosChart(q("#fnpch"),fnPosition());if(SCH&&q("#fnsch"))fnPosChart(q("#fnsch"),{...SCH[0],label:"Profit"});
  const ff=q("#fnfrom"),ft=q("#fnto");if(ff){const ch=()=>{const a=ff.value,b=ft.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(a)||!/^\d{4}-\d{2}-\d{2}$/.test(b))return;if(a>b){toast("The start must be before the end");return;}FNV.from=a;FNV.to=b;re();};ff.onchange=ft.onchange=ch;}
  if(more&&q("#fnmore"))q("#fnmore").onclick=e=>menu(e.currentTarget,more);
  if(q("#fnprev")){q("#fnprev").onclick=()=>{fnStep(-1);re();};q("#fnnext").onclick=()=>{fnStep(1);re();};}const nb=q("#fnnow");if(nb)nb.onclick=()=>{FNV.date=todayS();re();};
  $$("[data-fnmode]",P).forEach(x=>x.onclick=()=>{fnMode(x.dataset.fnmode);re();});
  ["#fnnc","#fnnc0"].forEach(k=>{const x=q(k);if(x)x.onclick=()=>fnCatDlg();});const nb0=q("#fnnb0");if(nb0)nb0.onclick=()=>fnSpaceDlg();
  $$("[data-fnnb]",P).forEach(x=>x.onclick=()=>fnSpaceDlg(null,x.dataset.fnnb||""));
  $$("[data-fncm]",P).forEach(x=>x.onclick=()=>fnCatMenu(fnCats().find(c=>c.id===x.dataset.fncm),x));
  $$("tr[data-go]",P).forEach(x=>x.onclick=e=>{if(e.target.closest("button"))return;go(x.dataset.go);});
  $$("[data-fnpm]",P).forEach(x=>x.onclick=()=>{const pr=sc.s.projects.find(y=>y.id===x.dataset.fnpm);menu(x,[{label:"Open",icon:"wallet",run:()=>go("finances/"+sc.s.id+"/"+pr.id)},{label:"Rename project",icon:"edit",run:()=>fnProjDlg(sc.s,pr)},"-",{label:"Delete project",icon:"trash",danger:true,run:()=>fnProjDel(sc.s,pr)}]);});
  ["#fnnd","#fnnd2"].forEach(k=>{const x=q(k);if(x)x.onclick=()=>fnDebtDlg();});
  const dbt=id=>D.debts.find(d=>d.id===id);
  $$("[data-fnde]",P).forEach(x=>x.onclick=()=>fnDebtDlg(dbt(x.dataset.fnde)));$$("[data-fnpay]",P).forEach(x=>x.onclick=()=>fnPayDlg(dbt(x.dataset.fnpay)));
  $$("[data-fndm]",P).forEach(x=>x.onclick=()=>{const d=dbt(x.dataset.fndm);menu(x,[...(fnLeft(d)?[{label:"Pay back…",icon:"check",run:()=>fnPayDlg(d)}]:[]),{label:"Edit",icon:"edit",run:()=>fnDebtDlg(d)},"-",{label:"Delete",icon:"trash",danger:true,run:()=>{const k=D.debts.indexOf(d);D.debts.splice(k,1);fnSave();re();toast("Debt deleted",{label:"Undo",run:()=>{D.debts.splice(Math.min(k,D.debts.length),0,d);fnSave();re();}});}}]);});
  if(q("#fn2"))fnTwo(P,L,sc,pre);
  if(q("#fncmp"))fnCompare(q("#fncmp"));
  if(q("#fncalc"))fnCalc(q("#fncalc"));
}
/* ---------- Vision board: named boards to dream and plan on (index wsv/main, one diagram doc per board at wsv/<id>). Uses the Diagram tool. Boards keep the order they were made in. ---------- */
let _vbP=null;const VBP=id=>"wsv/"+id;
const vbNow=()=>{const d=DS.docs[VB];if(!d||typeof d!=="object")return{boards:[]};if(!Array.isArray(d.boards))d.boards=[];return d;};
function vbDoc(){return _vbP||(_vbP=getDoc(VB).then(d=>{if(!d||typeof d!=="object")DS.docs[VB]={boards:[]};return vbNow();}));}
const vbSave=delay=>saveDoc(VB,delay);
const VBC={black:["#FFFFFF","#3F3F46","#FFFFFF","#18181B"],gray:["#F4F4F5","#D4D4D8","#E4E4E7","#52525B"],red:["#FEE2E2","#FCA5A5","#FECACA","#DC2626"],orange:["#FFEDD5","#FDBA74","#FED7AA","#EA580C"],yellow:["#FEF9C3","#FDE047","#FEF08A","#FACC15"],green:["#DCFCE7","#86EFAC","#BBF7D0","#16A34A"],teal:["#CCFBF1","#5EEAD4","#99F6E4","#0D9488"],blue:["#DBEAFE","#93C5FD","#BFDBFE","#2563EB"],purple:["#EDE9FE","#C4B5FD","#DDD6FE","#7C3AED"],pink:["#FCE7F3","#F9A8D4","#FBCFE8","#DB2777"],brown:["#F5EBE0","#D6BFA6","#E7D3BE","#8B5E34"]};
/* a small picture of a board for its card */
function vbThumb(d){const N=(d&&Array.isArray(d.nodes)?d.nodes:[]).filter(n=>n&&isFinite(n.x)&&isFinite(n.y));if(!N.length)return"";
  const w=n=>n.w>0?n.w:140,h=n=>n.h>0?n.h:70;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;N.forEach(n=>{x0=Math.min(x0,n.x);y0=Math.min(y0,n.y);x1=Math.max(x1,n.x+w(n));y1=Math.max(y1,n.y+h(n));});
  const pad=24,W=x1-x0+pad*2,H=y1-y0+pad*2,by=Object.fromEntries(N.map(n=>[n.id,n])),sw=Math.max(W/300,H/180,1)*1.4,r1=v=>Math.round(v*10)/10;
  return `<svg viewBox="${r1(x0-pad)} ${r1(y0-pad)} ${r1(W)} ${r1(H)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${(Array.isArray(d.edges)?d.edges:[]).map(e=>{const a=by[e.a],b=by[e.b];return a&&b?`<line x1="${r1(a.x+w(a)/2)}" y1="${r1(a.y+h(a)/2)}" x2="${r1(b.x+w(b)/2)}" y2="${r1(b.y+h(b)/2)}" stroke="#A1A8B3" stroke-width="${r1(sw)}"/>`:"";}).join("")}${N.map(n=>{const c=VBC[n.tone]||VBC.gray,a=`x="${r1(n.x)}" y="${r1(n.y)}" width="${r1(w(n))}" height="${r1(h(n))}"`,st=n.type==="sticky"?`fill="${c[2]}"`:n.bold?`fill="${c[3]}"`:`fill="${c[0]}" stroke="${c[1]}" stroke-width="${r1(sw)}"`;
    return n.type==="label"?`<rect x="${r1(n.x)}" y="${r1(n.y+h(n)*.3)}" width="${r1(w(n)*.8)}" height="${r1(h(n)*.4)}" rx="${r1(h(n)*.2)}" fill="#C4C9D1"/>`:n.type==="image"?`<rect ${a} rx="${r1(6*sw)}" fill="#E5E7EB" stroke="#D1D5DB" stroke-width="${r1(sw)}"/>`:n.shape==="circle"?`<ellipse cx="${r1(n.x+w(n)/2)}" cy="${r1(n.y+h(n)/2)}" rx="${r1(w(n)/2)}" ry="${r1(h(n)/2)}" ${st}/>`:`<rect ${a} rx="${r1(n.shape==="pill"?h(n)/2:Math.min(h(n)*(n.type==="sticky"?.05:.16),8*sw))}" ${st}/>`;}).join("")}</svg>`;}
const VBST=[["dream","Dream"],["plan","Planning"],["doing","In progress"],["done","Done"]],vbStage=b=>VBST.some(x=>x[0]===b.stage)?b.stage:"dream",vbStageL=k=>VBST.find(x=>x[0]===k)[1];
let VBF="all";
/* v95: a board belongs to the general Vision board (no biz) or to one business (biz = business id). General boards can be linked to a category (cat). */
const vbHref=b=>b.biz?`b/${b.biz}/vision/${b.id}`:"vision/"+b.id,vbBack=b=>b.biz?`b/${b.biz}/vision`:"vision",vbOpenId=()=>view.a==="vision"?view.b:view.a==="b"?view.vb:null;
const vbScope=biz=>vbNow().boards.filter(x=>(x.biz||null)===(biz||null));
function vbCatDlg(b){dialog({title:"Link to a category",sub:"The to-dos of this board count in the progress of the category.",ok:"Save",
  body:`<label class="field"><span>Category</span><select class="in" name="c"><option value="">No category</option>${catList().map(c=>`<option value="${c.id}"${b.cat===c.id?" selected":""}>${esc(c.name)}</option>`).join("")}</select></label>`,
  onOk:s=>{const v=$("[name=c]",s).value;if(v)b.cat=v;else delete b.cat;vbSave();renderPage();toast(v?"Linked to "+catOf(v).name:"Not linked to a category");}});}
/* the target date of a board as a chip: [class, text] */
function vbDue(b){if(!b.due)return null;const d=dAt(b.due).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),n=dDiff(b.due);if(vbStage(b)==="done")return["",d];
  return n<0?["late",d+" · "+(-n)+" day"+(n===-1?"":"s")+" late"]:n===0?["today",d+" · today"]:["",d+" · "+n+" day"+(n===1?"":"s")+" left"];}
const vbChips=(b,btn)=>{const st=vbStage(b),du=vbDue(b),home=false;
  return (btn?`<button type="button" class="badge vs-${st} vbsb" data-vbs="${b.id}" title="Change the stage">${vbStageL(st)}${ic("chev",12)}</button>`:`<span class="badge vs-${st}">${vbStageL(st)}</span>`)
    +(du?(btn?`<button type="button" class="tdue ${du[0]}" data-vbd="${b.id}" title="Change the target date">${ic("clock",13)}${esc(du[1])}</button>`:`<span class="tdue ${du[0]}">${ic("clock",13)}${esc(du[1])}</span>`):btn==="all"?`<button type="button" class="tdue vbset" data-vbd="${b.id}">${ic("clock",13)}Target date</button>`:"")
    +(home&&btn?`<span class="tdue" title="This board is shown on your Home page">${ic("home",13)}On Home</span>`:"");};
function vbStageMenu(b,anchor,after){const cur=vbStage(b);menu(anchor,[{label:"Stage",head:true},...VBST.map(([k,l])=>({label:l+(cur===k?"  ✓":""),run:()=>{b.stage=k;vbSave();(after||renderPage)();}}))]);}
function vbDueDlg(b,after){const dl=dialog({title:"Target date",sub:"The day you want “"+b.title+"” to be real. You see the days left on the board.",ok:"Save",
  body:`<label class="field"><span>Date</span><input class="in" type="date" name="d" value="${esc(b.due||"")}"></label>${b.due?`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Remove the date</button>`:""}`,
  onOk:s=>{const v=$("[name=d]",s).value;if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){$("[name=d]",s).focus();toast("Choose a date");return false;}b.due=v;vbSave();(after||renderPage)();toast("Target date saved");}});
  const del=$("[data-del]",dl);if(del)del.onclick=()=>{delete b.due;vbSave();dl._close();(after||renderPage)();};}
function vbHome(b,after){const D=vbNow();if(D.home===b.id){delete D.home;toast("Removed from Home");}else{D.home=b.id;toast("“"+b.title+"” is now on your Home page",{label:"Open Home",run:()=>go("home")});}vbSave();(after||renderPage)();}
function vbNew(biz){dialog({title:"New board",sub:"Give it the name of what you want to build. You can change the name later.",ok:"Create board",
  body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="80" autocomplete="off" placeholder="e.g. New brand, 2027 goals, Agency structure"></label>`,
  onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v){$("[name=n]",s).focus();toast("Give the board a name");return false;}const b={id:uid(),title:v,stage:VBF!=="all"?VBF:"dream",...(biz?{biz}:{}),created:Date.now(),updated:Date.now()};vbNow().boards.push(b);DS.docs[VBP(b.id)]=LEG.blank.diagram();saveDoc(VBP(b.id));vbSave();go(vbHref(b));}});}
async function vbDelete(b){const L=vbNow().boards,k=L.indexOf(b);if(k<0)return;if(vbNow().home===b.id)delete vbNow().home;L.splice(k,1);vbSave();if(vbOpenId()===b.id)go(vbBack(b));renderPage();
  const o=await txPut("board",b,b.title,b.biz?((M().biz.find(x=>x.id===b.biz)||{}).name||""):"General",{pos:k});toast("Board moved to Trash",{label:"Undo",run:()=>txRestore(o)});}
function vbMenu(b,anchor,after){const L=vbNow().boards,S=vbScope(b.biz),k=S.indexOf(b),mv=n=>{const o=S[k+n],i=L.indexOf(b),j=L.indexOf(o);L[i]=o;L[j]=b;vbSave();renderPage();};
  menu(anchor,[{label:"Open",icon:"spark",run:()=>go(vbHref(b))},pinItem("board",b.id),{label:"Rename",icon:"edit",run:()=>dialog({title:"Rename board",ok:"Rename",body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="80" value="${esc(b.title)}"></label>`,onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v)return false;b.title=v;vbSave();renderPage();}})},
    {label:b.due?"Change the target date…":"Set a target date…",icon:"clock",run:()=>vbDueDlg(b,after)},
    {label:"Duplicate",icon:"copy",run:async()=>{const n={id:uid(),title:b.title+" (copy)",stage:vbStage(b),...(b.due?{due:b.due}:{}),...(b.biz?{biz:b.biz}:{}),...(b.cat?{cat:b.cat}:{}),...(b.sheets?{sheets:clone(b.sheets)}:{}),created:Date.now(),updated:Date.now()};await cpDoc(VBP(b.id),VBP(n.id),LEG.blank.diagram);for(const x of vbSheets(b))if(x.id)await cpDoc(vbSheetPath(b,x.id),vbSheetPath(n,x.id),LEG.blank.diagram);L.splice(L.indexOf(b)+1,0,n);vbSave();renderPage();toast("Copy made");}},
    ...(b.biz?[]:[{label:catOf(b.cat)?"Change the category…":"Link to a category…",icon:"layers",run:()=>vbCatDlg(b)},{label:ptlOn("board",b.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("board",b.id,b.title)}]),
    ...(S.length>1&&vbOpenId()!==b.id?["-",...(k>0?[{label:"Move earlier",icon:"left",run:()=>mv(-1)}]:[]),...(k<S.length-1?[{label:"Move later",icon:"right",run:()=>mv(1)}]:[])]:[]),"-",{label:"Delete board",icon:"trash",danger:true,run:()=>vbDelete(b)}]);}
/* notes under a board: colored notes like the sticky notes of the board, each with its own badges (kept in the board doc as notes:[{id,text,tone,tags:[{x,c}]}]) */
const VBNT={yellow:["#FEF08A","#713F12","Yellow"],pink:["#FBCFE8","#831843","Pink"],green:["#BBF7D0","#14532D","Green"],blue:["#BFDBFE","#1E3A8A","Blue"],purple:["#DDD6FE","#4C1D95","Purple"],orange:["#FED7AA","#7C2D12","Orange"],teal:["#99F6E4","#134E4A","Teal"],gray:["#E4E4E7","#27272A","Grey"]};
let VBNLAST="yellow";
function vbTagDlg(n,i,done,plain){const t=i==null?null:n.tags[i];const dl=dialog({title:t?"Edit badge":"New badge",ok:t?"Save":"Add badge",
    body:`<label class="field"><span>Text on the badge</span><input class="in" name="x" maxlength="24" autocomplete="off" placeholder="e.g. Urgent, Idea, 2027, To test" value="${esc(t?t.x:"")}"></label>${plain?"":`<div class="field"><span>Color</span>${swatchesHTML(t?t.c:"blue")}</div>`}${t?`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Remove this badge</button>`:""}`,
    onOk:s=>{const x=$("[name=x]",s).value.trim();if(!x){$("[name=x]",s).focus();toast("Write the text of the badge");return false;}const o={x,c:plain?"gray":pickedColor(s)};if(t)n.tags[i]=o;else n.tags.push(o);done();}});
  if(!plain)wireSwatches(dl);const del=$("[data-del]",dl);if(del)del.onclick=()=>{n.tags.splice(i,1);dl._close();done();};}
/* to-dos under a board (v88, grey rows v89): rows with a tick box, a date and badges — kept in the board doc as todos:[{id,text,due,tags,done,t}] */
function vbTodos(cur,path){
  const box=$("#vbtodos"),d=DS.docs[path];if(!box||!d)return;if(!Array.isArray(d.todos))d.todos=[];const N=d.todos;
  const sv=delay=>{saveDoc(path,delay);cur.updated=Date.now();vbSave(1500);const e=$("#nbe");if(e)e.textContent="Edited just now";};
  const grow=t=>{t.style.height="auto";t.style.height=Math.max(22,t.scrollHeight)+"px";};
  const dateDlg=n=>{const dl=dialog({title:n.due?"Change the date":"Set a date",ok:"Save",
      body:`<label class="field"><span>Date</span><input class="in" type="date" name="d" value="${esc(n.due||"")}"></label>${n.due?`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("x",14)}Remove the date</button>`:""}`,
      onOk:s=>{const v=$("[name=d]",s).value;if(!v){$("[name=d]",s).focus();toast("Pick a date");return false;}n.due=v;sv();paint();}});
    const del=$("[data-del]",dl);if(del)del.onclick=()=>{delete n.due;sv();dl._close();paint();};};
  const paint=focusId=>{const open=N.filter(n=>!n.done).length;
    box.innerHTML=`<div class="vbnh"><h2>To-dos</h2><span class="count">${N.length?open+" open"+(N.length-open?" · "+(N.length-open)+" done":""):""}</span><button type="button" class="btn g sm" id="vbtadd">${ic("plus",14)}Add to-do</button></div>
      ${N.length?`<div class="vbtg">${N.map(n=>{const tg=Array.isArray(n.tags)?n.tags:(n.tags=[]),du=vbDue({due:n.due,stage:n.done?"done":"doing"});
        return `<div class="vbo${n.done?" on":""}" data-vbo="${n.id}"><div class="vbor"><input type="checkbox" class="vbok" data-vbok${n.done?" checked":""} aria-label="Done: ${esc(n.text||"to-do")}"><textarea class="vbox" rows="1" maxlength="300" placeholder="What needs to be done?" aria-label="To-do">${esc(n.text||"")}</textarea><button type="button" class="ib sm" data-vbom aria-label="To-do actions">${ic("dots")}</button></div>
          <div class="vbot">${tg.map((t,i)=>`<button type="button" class="badge b vbob" style="${bvars(t.c)}" data-vbt="${i}" title="Edit this badge">${esc(t.x)}</button>`).join("")}<button type="button" class="tdue vbodt${du?" "+du[0]:" vbset"}" data-vbod>${ic(du?"clock":"calendar",14)}${du?du[1]:"Date"}</button>${tg.length<4?`<button type="button" class="vbnp vbtp" data-vbta>${ic("plus",12)}Badge</button>`:""}</div></div>`;}).join("")}</div>`
      :`<p class="vbne">The steps to make this board real. Each to-do can have a date and its own badges.</p>`}`;
    $("#vbtadd").onclick=()=>{const n={id:uid(),text:"",tags:[],done:false,t:Date.now()};N.unshift(n);sv();paint(n.id);};
    $$(".vbo",box).forEach(el=>{const n=N.find(x=>x.id===el.dataset.vbo),tx=$(".vbox",el);grow(tx);
      tx.oninput=()=>{n.text=tx.value.replace(/\n/g," ");if(tx.value!==n.text)tx.value=n.text;grow(tx);sv(900);};
      tx.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const k=N.indexOf(n),m={id:uid(),text:"",tags:[],done:false,t:Date.now()};N.splice(k+1,0,m);sv();paint(m.id);}};
      $("[data-vbok]",el).onchange=e=>{n.done=e.target.checked;if(n.done)n.doneAt=Date.now();else delete n.doneAt;sv();paint();};
      $("[data-vbod]",el).onclick=()=>dateDlg(n);
      $$("[data-vbt]",el).forEach(b=>b.onclick=()=>vbTagDlg(n,+b.dataset.vbt,()=>{sv();paint();}));const ta=$("[data-vbta]",el);if(ta)ta.onclick=()=>vbTagDlg(n,null,()=>{sv();paint();});
      $("[data-vbom]",el).onclick=e=>{const k=N.indexOf(n),mv=x=>{N.splice(k,1);N.splice(k+x,0,n);sv();paint();};
        menu(e.currentTarget,[...(k>0?[{label:"Move earlier",icon:"left",run:()=>mv(-1)}]:[]),...(k<N.length-1?[{label:"Move later",icon:"right",run:()=>mv(1)}]:[]),{label:n.due?"Change the date":"Set a date",icon:"calendar",run:()=>dateDlg(n)},{label:"Duplicate",icon:"copy",run:()=>{N.splice(k+1,0,{...clone(n),id:uid(),done:false,t:Date.now()});delete N[k+1].doneAt;sv();paint();}},"-",
          {label:"Delete to-do",icon:"trash",danger:true,run:()=>{N.splice(k,1);sv();paint();toast("To-do deleted",{label:"Undo",run:()=>{if(DS.docs[path]!==d||!document.contains(box)){d.todos.splice(Math.min(k,d.todos.length),0,n);saveDoc(path);return;}N.splice(Math.min(k,N.length),0,n);sv();paint();}});}}]);};});
    if(focusId){const el=$(`.vbo[data-vbo="${focusId}"]`,box),t=el&&$(".vbox",el);if(t){t.focus();t.scrollIntoView({block:"nearest"});}}
  };
  paint();
}
function vbNotes(cur,path){
  const box=$("#vbnotes"),d=DS.docs[path];if(!box||!d)return;if(!Array.isArray(d.notes))d.notes=[];const N=d.notes;
  const sv=delay=>{saveDoc(path,delay);cur.updated=Date.now();vbSave(1500);const e=$("#nbe");if(e)e.textContent="Edited just now";};
  const grow=t=>{t.style.height="auto";t.style.height=Math.max(t.dataset.min?+t.dataset.min:64,t.scrollHeight)+"px";};
  const tagDlg=(n,i)=>vbTagDlg(n,i,()=>{sv();paint();});
  const paint=(focusId,line)=>{
    box.innerHTML=`<div class="vbnh"><h2>Notes</h2><span class="count">${N.length||""}</span><button type="button" class="btn g sm" id="vbnadd">${ic("plus",14)}Add note</button></div>
      ${N.length?`<div class="vbng">${N.map(n=>{const c=VBNT[n.tone]||VBNT.yellow,tg=Array.isArray(n.tags)?n.tags:(n.tags=[]);
        return `<div class="vbn" data-vbn="${n.id}" style="--nb:${c[0]};--nt:${c[1]}"><div class="vbnt">${tg.map((t,i)=>`<button type="button" class="badge b" style="${bvars(t.c)}" data-vbt="${i}" title="Edit this badge">${esc(t.x)}</button>`).join("")}${tg.length<4?`<button type="button" class="vbnp" data-vbta>${ic("plus",12)}Badge</button>`:""}<button type="button" class="ib sm" data-vbm aria-label="Note actions">${ic("dots")}</button></div>
          <textarea class="vbnx" rows="${Array.isArray(n.list)?1:2}"${Array.isArray(n.list)?' data-min="24" style="min-height:24px"':""} maxlength="3000" placeholder="${Array.isArray(n.list)?"Title of the list…":"Write here…"}" aria-label="Note">${esc(n.text||"")}</textarea>
          ${Array.isArray(n.list)?`<div class="vbnl">${n.list.map((it,i)=>`<div class="vbnli${it.d?" on":""}"><input type="checkbox" class="vbnk" data-vbk="${i}"${it.d?" checked":""} aria-label="Done: ${esc(it.x||"line "+(i+1))}"><input class="vbni" data-vbi="${i}" maxlength="200" autocomplete="off" value="${esc(it.x||"")}" placeholder="To do…" aria-label="Line ${i+1}"></div>`).join("")}<button type="button" class="vbnp" data-vbla>${ic("plus",12)}Line</button></div>`:""}
          <div class="vbnc" role="group" aria-label="Note color">${Object.entries(VBNT).map(([k,v])=>`<button type="button" class="vbnd${(n.tone||"yellow")===k?" on":""}" style="background:${v[0]}" data-vbc="${k}" aria-label="${v[2]}" title="${v[2]}"></button>`).join("")}</div></div>`;}).join("")}</div>`
      :`<p class="vbne">Write here what the board does not say: the why, the numbers, the next step. Each note has its own color and can carry badges.</p>`}`;
    $("#vbnadd").onclick=()=>{const n={id:uid(),text:"",tone:VBNLAST,tags:[],t:Date.now()};N.push(n);sv();paint(n.id);};
    $$(".vbn",box).forEach(el=>{const n=N.find(x=>x.id===el.dataset.vbn),tx=$(".vbnx",el);grow(tx);
      tx.oninput=()=>{n.text=tx.value;grow(tx);sv(900);};
      $$("[data-vbt]",el).forEach(b=>b.onclick=()=>tagDlg(n,+b.dataset.vbt));const ta=$("[data-vbta]",el);if(ta)ta.onclick=()=>tagDlg(n,null);
      $$("[data-vbc]",el).forEach(b=>b.onclick=()=>{n.tone=VBNLAST=b.dataset.vbc;sv();paint();});
      $$("[data-vbk]",el).forEach(c=>c.onchange=()=>{const it=n.list[+c.dataset.vbk];it.d=c.checked;c.parentNode.classList.toggle("on",it.d);sv();});
      $$("[data-vbi]",el).forEach(inp=>{const i=+inp.dataset.vbi;inp.oninput=()=>{n.list[i].x=inp.value;sv(900);};
        inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();n.list.splice(i+1,0,{id:uid(),x:"",d:false});sv();paint(n.id,i+1);}else if(e.key==="Backspace"&&!inp.value&&n.list.length>1){e.preventDefault();n.list.splice(i,1);sv();paint(n.id,Math.max(0,i-1));}};});
      const la=$("[data-vbla]",el);if(la)la.onclick=()=>{n.list.push({id:uid(),x:"",d:false});sv();paint(n.id,n.list.length-1);};
      $("[data-vbm]",el).onclick=e=>{const k=N.indexOf(n),mv=x=>{N.splice(k,1);N.splice(k+x,0,n);sv();paint();};
        menu(e.currentTarget,[...(k>0?[{label:"Move earlier",icon:"left",run:()=>mv(-1)}]:[]),...(k<N.length-1?[{label:"Move later",icon:"right",run:()=>mv(1)}]:[]),{label:Array.isArray(n.list)?"Remove the tick boxes":"Add tick boxes",icon:"check",run:()=>{if(Array.isArray(n.list)){delete n.list;sv();paint();}else{n.list=[{id:uid(),x:"",d:false}];sv();paint(n.id,0);}}},{label:"Duplicate",icon:"copy",run:()=>{N.splice(k+1,0,{...clone(n),id:uid(),t:Date.now()});sv();paint();}},"-",
          {label:"Delete note",icon:"trash",danger:true,run:()=>{N.splice(k,1);sv();paint();toast("Note deleted",{label:"Undo",run:()=>{if(DS.docs[path]!==d||!document.contains(box)){d.notes.splice(Math.min(k,d.notes.length),0,n);saveDoc(path);return;}N.splice(Math.min(k,N.length),0,n);sv();paint();}});}}]);};});
    if(focusId){const el=$(`.vbn[data-vbn="${focusId}"]`,box),t=el&&(line!=null?$(`[data-vbi="${line}"]`,el):$(".vbnx",el));if(t){t.focus();t.scrollIntoView({block:"nearest"});}}
  };
  paint();
}
async function pVision(P){
  await vbDoc();if(view.a!=="vision")return;const cur=view.b&&vbNow().boards.find(x=>x.id===view.b);LEGCUR=null;
  if(cur&&cur.biz)return go(vbHref(cur));
  if(cur){topBar(`<a href="#vision" style="display:inline-flex;align-items:center;gap:6px">${ic("spark",15)}Vision board</a><span class="sep">/</span><b>${esc(cur.title)}</b>`);return vbBoardView(P,cur);}
  topBar(crumb("spark","Vision board"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Vision board</h1><p>Your place to dream and plan: what you want to build, your strategies, the schema of a new business. Each board keeps its name and its place.</p></div></div><button type="button" class="btn p" id="vbnew">${ic("plus",15)}New board</button></div><div id="vbbody" style="margin-top:24px"></div>`;
  $("#vbnew").onclick=()=>vbNew();vbListView($("#vbbody"),null);
}
/* one board: the diagram, its notes and its to-dos (general or inside a business) */
/* a board can hold several diagram sheets: cur.sheets=[{id:"",name},{id,name}…]; sheet "" is the board doc itself (it also keeps the notes and to-dos), the others are wsv/<boardId>-<sheetId> */
const VBSH={};
const vbSheets=b=>b.sheets&&b.sheets.length?b.sheets:[{id:"",name:"Sheet 1"}];
const vbSheetPath=(b,sid)=>sid?VBP(b.id+"-"+sid):VBP(b.id);
function vbBoardView(P,cur){const path=VBP(cur.id);LEGCUR=null;
  P.innerHTML=`<div class="dwhead vbhd"><a class="ib" href="#${vbBack(cur)}" aria-label="Back to the boards">${ic("left")}</a><input class="nbt" id="nbt" maxlength="80" value="${esc(cur.title)}" aria-label="Board name" placeholder="Untitled"><span class="vbhm" id="vbhm"></span><span class="count" id="nbe">${cur.updated?"Edited "+ago(cur.updated).toLowerCase():""}</span><button type="button" class="ib" id="vbmm" aria-label="Board actions">${ic("dots")}</button></div><div class="vbsh" id="vbsh" role="tablist" aria-label="Sheets of this board"></div><div id="pbody"></div><section class="vbns" id="vbnotes" aria-label="Notes"></section>${cur.biz?"":`<section class="vbns" id="vbtodos" aria-label="To-dos"></section>`}`;
  const pb=$("#pbody"),tok=pb._tok=uid();pb.className="leg lwrap board vbh";pb.innerHTML=`<div class="empty-box"><p>Opening…</p></div>`;
  LEGCUR={p:{id:"_vb"},pg:{id:cur.id,path,title:cur.title,kind:"diagram"},touch:()=>{cur.updated=Date.now();vbSave(1500);const e=$("#nbe");if(e)e.textContent="Edited just now";}};
  let sid=VBSH[cur.id]||"";if(!vbSheets(cur).some(x=>x.id===sid))sid="";
  const load=()=>{const sp=vbSheetPath(cur,sid),t2=pb._tok=uid();LEGCUR.pg.path=sp;
    getDoc(sp).then(d=>{if(pb._tok!==t2||!document.contains(pb))return;if(!d||typeof d!=="object"){d=LEG.blank.diagram();DS.docs[sp]=d;saveDoc(sp);}LEG.renderBoard(LEGCUR.p,LEGCUR.pg,DS.docs[sp]);});};
  const tabs=()=>{const box=$("#vbsh");if(!box)return;const L=vbSheets(cur);
    box.innerHTML=L.map(x=>`<span class="vbsw${x.id===sid?" on":""}"><button type="button" class="vbst" role="tab" aria-selected="${x.id===sid}" data-vbsh="${x.id}">${esc(x.name)}</button>${x.id===sid?`<button type="button" class="ib sm vbsm" id="vbsm" aria-label="Sheet actions">${ic("dots",15)}</button>`:""}</span>`).join("")+`<button type="button" class="vbsadd" id="vbsadd">${ic("plus",14)}New sheet</button>`;
    $$("[data-vbsh]",box).forEach(x=>{x.onclick=()=>{if(x.dataset.vbsh===sid)return;sid=VBSH[cur.id]=x.dataset.vbsh;tabs();load();};x.ondblclick=()=>rename(L.find(y=>y.id===x.dataset.vbsh));});
    $("#vbsadd",box).onclick=()=>{if(!cur.sheets)cur.sheets=[{id:"",name:"Sheet 1"}];const ns={id:uid(),name:"Sheet "+(cur.sheets.length+1)};cur.sheets.push(ns);
      const sp=vbSheetPath(cur,ns.id);DS.docs[sp]=LEG.blank.diagram();saveDoc(sp);cur.updated=Date.now();vbSave();sid=VBSH[cur.id]=ns.id;tabs();load();toast("New sheet added");};
    const sm=$("#vbsm",box);if(sm)sm.onclick=e=>{const x=L.find(y=>y.id===sid),k=L.indexOf(x);
      menu(e.currentTarget,[{label:"Rename",icon:"edit",run:()=>rename(x)},
        ...(k>1?[{label:"Move left",icon:"left",run:()=>{L.splice(k,1);L.splice(k-1,0,x);vbSave();tabs();}}]:[]),...(k>0&&k<L.length-1?[{label:"Move right",icon:"right",run:()=>{L.splice(k,1);L.splice(k+1,0,x);vbSave();tabs();}}]:[]),
        ...(x.id?["-",{label:"Delete this sheet",icon:"trash",danger:true,run:()=>{let back=false;L.splice(k,1);if(L.length===1)delete cur.sheets;vbSave();sid=VBSH[cur.id]="";tabs();load();
          toast("Sheet deleted",{label:"Undo",run:()=>{back=true;if(!cur.sheets)cur.sheets=[{id:"",name:L[0]?L[0].name:"Sheet 1"}];cur.sheets.splice(k,0,x);vbSave();sid=VBSH[cur.id]=x.id;tabs();load();}});setTimeout(()=>{if(!back)delDoc(vbSheetPath(cur,x.id));},15000);}}]:[])]);};};
  const rename=x=>{if(!x)return;dialog({title:"Rename sheet",ok:"Rename",body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="40" value="${esc(x.name)}"></label>`,onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v)return false;if(!cur.sheets)cur.sheets=[x];x.name=v;vbSave();tabs();}});};
  tabs();
  getDoc(path).then(d=>{if(!document.contains(pb))return;if(!d||typeof d!=="object"){d=LEG.blank.diagram();DS.docs[path]=d;saveDoc(path);}load();vbNotes(cur,path);vbTodos(cur,path);});
  const t=$("#nbt");t.oninput=()=>{cur.title=t.value.trim()||"Untitled";cur.updated=Date.now();LEGCUR.pg.title=cur.title;vbSave(800);};t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();t.blur();}};
  const meta=()=>{const h=$("#vbhm");if(!h)return;h.innerHTML=vbChips(cur,"all");const sb=$("[data-vbs]",h);sb.onclick=()=>vbStageMenu(cur,sb,meta);const db=$("[data-vbd]",h);db.onclick=()=>vbDueDlg(cur,meta);};meta();
  $("#vbmm").onclick=e=>vbMenu(cur,e.currentTarget,meta);}
/* the list of boards with the stage tabs (general: biz null; a business: its id) */
async function vbListView(box,biz){const L=vbScope(biz),here=()=>document.contains(box);
  if(!L.length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("spark")}</span><h2>${biz?"No board for "+esc(bizOf(biz).name)+" yet":"Nothing on your vision board yet"}</h2><p>Open a board for one idea: ${biz?"a new product, a strategy, the goals of this business":"a new business, a strategy, your goals"}. Put boxes, notes, arrows and pictures on it, then build it piece by piece.</p><button type="button" class="btn p" id="vbnew2">${ic("plus",15)}New board</button></div></section>`;$("#vbnew2",box).onclick=()=>vbNew(biz);return;}
  const docs=await Promise.all(L.map(b=>getDoc(VBP(b.id))));if(!here())return;
  const cnt=k=>L.filter(b=>vbStage(b)===k).length,F=L.filter(b=>VBF==="all"||vbStage(b)===VBF);
  box.innerHTML=`<div class="ptabs" role="tablist" aria-label="Boards by stage" style="margin-bottom:20px">${[["all","All",L.length],...VBST.map(([k,l])=>[k,l,cnt(k)])].map(([k,l,c])=>`<span class="ptw${VBF===k?" on":""}"><button type="button" class="ptab" role="tab" aria-selected="${VBF===k}" data-vbtab="${k}">${l}<span class="n">${c}</span></button></span>`).join("")}<span class="sp"></span></div>
    ${F.length?"":`<section class="card"><div class="empty-box" style="padding:40px 24px"><p>No board at this stage.</p></div></section>`}<div class="vbg">${F.map(b=>{const i=L.indexOf(b),d=DS.docs[VBP(b.id)]||docs[i],n=d&&Array.isArray(d.nodes)?d.nodes.length:0,nn=d&&Array.isArray(d.notes)?d.notes.length:0,nt=d&&Array.isArray(d.todos)?d.todos.length:0,th=vbThumb(d),bc=!b.biz&&catOf(b.cat);
    return `<article class="card vbc"><a class="vbt" href="#${vbHref(b)}" aria-label="Open ${esc(b.title)}">${th||`<span class="vbe">Empty board</span>`}</a><div class="vbf"><span class="tx"><a class="lgname" href="#${vbHref(b)}">${esc(b.title)}</a><span class="meta">${n} piece${n===1?"":"s"}${nn?" · "+nn+" note"+(nn===1?"":"s"):""}${nt?" · "+nt+" to-do"+(nt===1?"":"s"):""}${b.updated?" · edited "+ago(b.updated).toLowerCase():""}</span><span class="vbch">${vbChips(b,true)}${bc?`<a class="badge vbcat" href="#c/${bc.id}">${ic(catIc(bc),12)}${esc(bc.name)}</a>`:""}${!b.biz&&ptlOn("board",b.id)?`<span class="badge ptlb">${ic("eye",12)}Portal</span>`:""}</span></span><button type="button" class="ib sm" data-vbm="${b.id}" aria-label="Actions for ${esc(b.title)}">${ic("dots")}</button></div></article>`;}).join("")}</div>`;
  const A=vbNow().boards;
  $$("[data-vbm]",box).forEach(x=>x.onclick=()=>vbMenu(A.find(b=>b.id===x.dataset.vbm),x));
  $$("[data-vbs]",box).forEach(x=>x.onclick=()=>vbStageMenu(A.find(b=>b.id===x.dataset.vbs),x));$$("[data-vbd]",box).forEach(x=>x.onclick=()=>vbDueDlg(A.find(b=>b.id===x.dataset.vbd)));
  $$("[data-vbtab]",box).forEach(x=>x.onclick=()=>{VBF=x.dataset.vbtab;renderPage();});
}
/* ---------- Library: SOPs, prompts, templates, guides, links and files (index wsy/main; SOP and guide content = block note at wsy/<id>) ---------- */
/* ---------- Library (v104): 14 kinds, a page for every item, blueprints ---------- */
const LIBK={sop:["SOP","A procedure, step by step","clipboard","#E5EFFD","#0A4FB8"],checklist:["Checklist","Tick boxes you go through again and again","check","#DCFCE7","#166534"],guide:["Guide","A longer explanation","book","#FEF3C7","#92400E"],
  prompt:["Prompt","Text you paste into an AI tool","spark","#EDE9FE","#5B21B6"],template:["Template","A text you reuse","copy","#CCFBF1","#115E59"],code:["Code snippet","Code you reuse, ready to copy","code","#E0E7FF","#3730A3"],
  link:["Link","Web pages to keep","link","#E2E8F0","#334155"],file:["File","Images, PDFs and documents","file","#FFE4E6","#9F1239"],video:["Video","A video file or a video link","video","#FEE2E2","#B91C1C"],
  insp:["Inspiration","Ads, designs and pages you like","image","#FCE7F3","#9D174D"],tool:["Tool","An app or service you use, with its price","wrench","#FFEDD5","#C2410C"],learning:["Learning","Notes on a book, course or video","grad","#ECFCCB","#3F6212"],
  canvas:["Canvas","One page to write down a business model","grid4","#F3E8FF","#7E22CE"],table:["Table","A small table to keep","table","#E0F2FE","#0369A1"]},
  LIBP={sop:"SOPs",checklist:"Checklists",guide:"Guides",prompt:"Prompts",template:"Templates",code:"Code",link:"Links",file:"Files",video:"Videos",insp:"Inspiration",tool:"Tools",learning:"Learning",canvas:"Canvases",table:"Tables"};
let _lbP=null,LBF={tab:"all",biz:"",q:""},LBS=null;const LBP=id=>"wsy/"+id,libRich=k=>k==="sop"||k==="guide"||k==="table";
const lbArr=(it,k)=>Array.isArray(it[k])?it[k]:(it[k]=[]);
const lbLinks=it=>Array.isArray(it.links)?it.links:(it.url?[{id:"k0",n:"",u:it.url}]:[]);
const lbFiles=it=>Array.isArray(it.files)?it.files:(it.file?[{id:"f0",...it.file}]:[]);
const lbIsImg=f=>/^image\//.test(f.type||"")||/\.(png|jpe?g|gif|webp|svg)$/i.test(f.name||"");
const lbExt=f=>{const m=/\.([a-z0-9]{1,5})$/i.exec(f.name||"");return m?m[1].toUpperCase():"FILE";};
const lbBps=()=>{const d=lbNow();return Array.isArray(d.bps)?d.bps:(d.bps=[]);};
const lbBpItems=b=>(b.rows||[]).filter(r=>r.t==="it").map(r=>lbNow().items.find(i=>i.id===r.ref)).filter(Boolean);
const LBCUR={MAD:"DH",USD:"$",EUR:"€"},LBPER={month:"Every month",year:"Every year",once:"One time"},LBST={to:"To read",doing:"Reading",done:"Done"},LBLANG=["Liquid","HTML","CSS","JavaScript","JSON","PHP","Python","SQL","Shell","Other"];
const LBCV=[["problem","Problem","What problem do you solve, and for whom is it painful?"],["customers","Customers","Who buys, who uses it"],["offer","Offer","What you sell and why it is better"],["channels","Channels","How people find you and buy"],["money","Money in","Prices and the ways you earn"],["costs","Costs","The big costs"],["numbers","Numbers to watch","The few numbers that tell you it works"]];
const lbGrow=t=>{t.style.height="auto";t.style.height=Math.max(+(t.dataset.min||24),t.scrollHeight)+"px";};
const lbTxt=s=>`<div class="lbtxt">${esc(s||"")}</div>`;
function lbRenew(it){if(!it.renew)return null;const n=dDiff(it.renew),d=dAt(it.renew).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  return n<0?["late","Renewal was on "+d+" · "+(-n)+" day"+(n===-1?"":"s")+" ago","Renewal late"]:n===0?["today","Renews today","Renews today"]:n<=7?["soon","Renews "+d+" · in "+n+" day"+(n===1?"":"s"),"Renews in "+n+" day"+(n===1?"":"s")]:["","Renews "+d+" · in "+n+" days",""];}
function lbPrice(it){const p=String(it.price||"").trim();if(!p)return "";const c=it.cur||"MAD",per=it.per||"month";return (c==="MAD"?p+" DH":LBCUR[c]+p)+(per==="month"?" a month":per==="year"?" a year":" one time");}
function lbSub(it){const m=LIBK[it.kind]||LIBK.file;if(it.desc)return it.desc;
  switch(it.kind){case"link":{const L=lbLinks(it).filter(l=>l.u);return L.length===1?lgHost(L[0].u):L.length?L.length+" links":m[1];}
    case"file":case"insp":{const F=lbFiles(it);return F.length?F.length+" "+(it.kind==="insp"?"picture":"file")+(F.length>1?"s":"")+" · "+fmtSize(F.reduce((a,f)=>a+(f.size||0),0)):m[1];}
    case"checklist":{const C=(it.checks||[]).filter(c=>c.x);return C.length?C.filter(c=>c.done).length+" of "+C.length+" ticked":m[1];}
    case"tool":return lbPrice(it)||(it.url?lgHost(it.url):m[1]);
    case"learning":return LBST[it.st||"to"]+(it.author?" · "+it.author:"");
    case"code":return (it.lang||"Code")+" · "+String(it.text||"").split("\n").length+" lines";
    case"video":return it.vfile?it.vfile.name:it.vurl?lgHost(it.vurl):m[1];
    case"sop":return it.n?it.n+" step"+(it.n>1?"s":""):m[1];
    case"table":return it.n?it.n+" rows":m[1];
    case"prompt":case"template":return String(it.text||"").trim().split("\n")[0]||m[1];
    default:return m[1];}}
function lbHay(it){return [it.title,it.desc,it.text,it.url,it.author,it.use,it.lang,it.vurl,it.srcu,(it.tags||[]).join(" "),lbLinks(it).map(l=>(l.n||"")+" "+l.u).join(" "),lbFiles(it).map(f=>f.name).join(" "),(it.checks||[]).map(c=>c.x).join(" "),(it.ideas||[]).map(c=>c.x).join(" "),Object.values(it.cv||{}).join(" ")].join(" ").toLowerCase();}
const lbNow=()=>{const d=DS.docs[LB];if(!d||typeof d!=="object")return{items:[]};if(!Array.isArray(d.items))d.items=[];return d;};
function lbDoc(){return _lbP||(_lbP=getDoc(LB).then(d=>{if(!d||typeof d!=="object")DS.docs[LB]={items:[]};return lbNow();}));}
const lbSave=delay=>saveDoc(LB,delay);
const libVars=t=>[...new Set([...String(t||"").matchAll(/\{\{\s*([^{}\n]{1,40}?)\s*\}\}/g)].map(m=>m[1]))];
function libCopy(it){if(it.kind==="code"){copyText(it.text||"","Code");return;}const vs=libVars(it.text);if(!vs.length){copyText(it.text||"",LIBK[it.kind][0]);return;}
  dialog({title:"Fill and copy",sub:"“"+it.title+"” has "+vs.length+" part"+(vs.length>1?"s":"")+" to fill. Empty ones stay as they are.",ok:"Copy",body:vs.map((v,i)=>`<label class="field"><span>${esc(v)}</span><input class="in" name="v${i}" maxlength="400" autocomplete="off"></label>`).join(""),
    onOk:s=>{let t=it.text;vs.forEach((v,i)=>{const x=$("[name=v"+i+"]",s).value;if(x)t=t.replace(new RegExp("\\{\\{\\s*"+v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*\\}\\}","g"),()=>x);});copyText(t,LIBK[it.kind][0]);}});}
/* new item: only the type and the details; what goes inside is written on the item's page */
function libDlg(it,pre={}){
  const v=it||{kind:"sop",title:"",desc:"",tags:[],biz:null,...pre},isNew=!it;let kind=LIBK[v.kind]?v.kind:"sop";
  const dl=dialog({title:isNew?"New library item":(LIBK[v.kind]||LIBK.file)[0]+" details",ok:isNew?"Create":"Save",cls:"wide",
    body:`${isNew?`<div class="field"><span>Type</span><div class="clist lbkind">${Object.entries(LIBK).map(([k,m])=>`<label class="crow"><input type="radio" name="kind" value="${k}"${kind===k?" checked":""}><span class="lbt" style="background:${m[3]};color:${m[4]}">${ic(m[2],16)}</span><span>${m[0]}<small>${m[1]}</small></span></label>`).join("")}</div></div>`:""}
      <label class="field"><span>Title</span><input class="in" name="x" maxlength="120" autocomplete="off" value="${esc(v.title)}"></label>
      <label class="field"><span>Short description</span><input class="in" name="de" maxlength="160" autocomplete="off" placeholder="What it is for, in one line" value="${esc(v.desc||"")}"></label>
      <div class="frow"><label class="field"><span>Tags</span><input class="in" name="tg" maxlength="120" autocomplete="off" placeholder="cod, onboarding, ads" value="${esc((v.tags||[]).join(", "))}"><small>Separate with commas</small></label>
        <label class="field"><span>Business</span><select class="in" name="b"><option value="">All businesses</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label></div>
      ${isNew?"":`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Delete</button>`}`,
    onOk:s=>{const title=$("[name=x]",s).value.trim();if(!title){$("[name=x]",s).focus();toast("Give it a title");return false;}
      const nv={title,desc:$("[name=de]",s).value.trim(),tags:[...new Set($("[name=tg]",s).value.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean))].slice(0,8),biz:$("[name=b]",s).value||null,updated:Date.now()};
      if(!isNew){Object.assign(it,nv);lbSave();renderPage();toast("Saved");return;}
      const o={id:uid(),kind,created:Date.now(),share:[],...nv};lbInit(o);lbNow().items.unshift(o);lbSave();go("library/"+o.id);toast("Added to the library");
      setTimeout(()=>{const f=$("#lbb input:not([type=checkbox]):not([type=file]),#lbb textarea,#pbody .tx");if(f)f.focus();},300);}});
  $$("[name=kind]",dl).forEach(x=>x.onchange=()=>{kind=x.value;});
  const del=$("[data-del]",dl);if(del)del.onclick=()=>{dl._close();libDelete(it);};}
function lbInit(o){const k=o.kind,P=LBP(o.id);
  if(k==="sop"){DS.docs[P]={steps:[{id:uid(),t:"",x:""}]};saveDoc(P);o.n=1;}
  else if(k==="guide"){DS.docs[P]={blocks:[]};saveDoc(P);}
  else if(k==="table"){DS.docs[P]={head:true,rows:[["","",""],["","",""],["","",""]]};saveDoc(P);o.n=3;}
  else if(k==="checklist")o.checks=[{id:uid(),x:"",done:false}];
  else if(k==="learning"){o.st="to";o.ideas=[{id:uid(),x:""}];}
  else if(k==="tool"){o.cur="MAD";o.per="month";}
  else if(k==="link")o.links=[{id:uid(),n:"",u:""}];
  else if(k==="code"){o.lang="Liquid";o.text="";}
  else if(k==="prompt"||k==="template")o.text="";
  else if(k==="canvas")o.cv={};
  else if(k==="file"||k==="insp")o.files=[];}
async function libDelete(it){const L=lbNow().items,k=L.indexOf(it);if(k<0)return;L.splice(k,1);lbSave();if(view.b===it.id)go("library");renderPage();
  const o=await txPut("lib",it,it.title,(LIBK[it.kind]||LIBK.file)[0],{pos:k});toast((LIBK[it.kind]||LIBK.file)[0]+" moved to Trash",{label:"Undo",run:()=>txRestore(o)});}
async function libDup(it){const o={...clone(it),id:uid(),title:it.title+" (copy)",fav:false,created:Date.now(),updated:Date.now()};
  if(libRich(it.kind)){const d=await getDoc(LBP(it.id)),c=d?clone(d):{};if(Array.isArray(c.blocks))c.blocks=reId(c.blocks);if(Array.isArray(c.steps))c.steps.forEach(s=>s.id=uid());DS.docs[LBP(o.id)]=c;saveDoc(LBP(o.id));}
  const L=lbNow().items;L.splice(L.indexOf(it)+1,0,o);lbSave();renderPage();toast("Copy made");}
function libMenu(it,anchor){menu(anchor,[{label:"Open",icon:(LIBK[it.kind]||LIBK.file)[2],run:()=>go("library/"+it.id)},{label:"Details",icon:"edit",run:()=>libDlg(it)},{label:it.fav?"Remove from favourites":"Add to favourites",icon:"star",run:()=>{it.fav=!it.fav;lbSave();renderPage();}},{label:"Duplicate",icon:"copy",run:()=>libDup(it)},{label:"Add to a blueprint…",icon:"map",run:()=>lbAddToBpDlg([it.id])},pinItem("lib",it.id),{label:ptlOn("lib",it.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("lib",it.id,it.title)},"-",{label:"Delete",icon:"trash",danger:true,run:()=>libDelete(it)}]);}
function libRow(it,sel){const m=LIBK[it.kind]||LIBK.file,b=it.biz&&M().biz.find(x=>x.id===it.biz),L1=it.kind==="link"?lbLinks(it).filter(l=>l.u):[],rn=it.kind==="tool"?lbRenew(it):null,on=sel&&sel.has(it.id);
  const act=it.kind==="prompt"||it.kind==="template"||it.kind==="code"?`<button type="button" class="btn g sm" data-lbc="${it.id}">${ic("copy",14)}Copy</button>`:L1.length===1?`<a class="btn g sm" href="${esc(L1[0].u)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Open</a>`:it.kind==="tool"&&it.url?`<a class="btn g sm" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Open</a>`:`<a class="btn g sm" href="#library/${it.id}">Open</a>`;
  return `<div class="row lbr${on?" lbon":""}">${sel?`<input type="checkbox" class="lbsx2" data-sel="${it.id}"${on?" checked":""} aria-label="Select ${esc(it.title)}">`:""}<span class="lbt" style="background:${m[3]};color:${m[4]}" title="${m[0]}">${ic(m[2],16)}</span><span class="tx"><button type="button" class="lgname" data-lbo="${it.id}">${esc(it.title)}</button><span class="meta">${m[0]} · ${esc(lbSub(it))}</span></span>
    <span class="tags">${(it.tags||[]).slice(0,2).map(t=>`<button type="button" class="lbtag" data-lbt="${esc(t)}">${esc(t)}</button>`).join("")}${rn&&rn[2]?`<span class="badge lbrn ${rn[0]}">${esc(rn[2])}</span>`:""}${it.kind==="learning"?`<span class="badge lbls-${it.st||"to"}">${LBST[it.st||"to"]}</span>`:""}${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${ptlOn("lib",it.id)?`<span class="badge ptlb">${ic("eye",12)}Portal</span>`:""}</span>
    ${sel?"":`<button type="button" class="ib sm fav${it.fav?" on":""}" data-lbf="${it.id}" aria-label="${it.fav?"Remove from favourites":"Add to favourites"}" aria-pressed="${!!it.fav}">${ic("star")}</button>${act}<button type="button" class="ib sm" data-lbm="${it.id}" aria-label="Actions for ${esc(it.title)}">${ic("dots")}</button>`}</div>`;}
/* ---- what is inside each kind: ro = read-only (portals) ---- */
function libBody(box,it,ro,touch){touch=touch||(()=>{});
  const f={sop:lbSop,checklist:lbChecklist,prompt:lbText,template:lbText,code:lbCode,link:lbLink,file:lbFilesUI,insp:lbFilesUI,video:lbVideo,tool:lbTool,learning:lbLearn,canvas:lbCanvas,table:lbTable,guide:lbGuideRO}[it.kind];
  return f?f(box,it,ro,touch):null;}
function lbFromBlocks(B){const L=(Array.isArray(B)?B:[]).map(b=>b.type==="table"?(b.rows||[]).map(r=>r.join(" · ")).join("\n"):b.type==="divider"||b.type==="image"?"":String(b.text||"").trim()).filter(Boolean);
  return L.length?[{id:uid(),t:L[0].slice(0,200),x:L.slice(1).join("\n")}]:[];}
async function lbSop(box,it,ro,touch){const path=LBP(it.id);box.innerHTML=`<p class="muted lbpad">Opening…</p>`;let d=await getDoc(path);if(!document.contains(box))return;
  if(!d||typeof d!=="object"){d={};DS.docs[path]=d;}
  if(!Array.isArray(d.steps)){d.steps=lbFromBlocks(d.blocks);if(!ro){saveDoc(path);it.n=d.steps.length;lbSave();}}
  const S=d.steps;
  if(ro){box.innerHTML=S.length?`<ol class="lbst">${S.map((s,i)=>`<li class="lbs"><span class="lbsn">${i+1}</span><div class="lbsb"><b class="lbstt">${esc(s.t||"Step "+(i+1))}</b>${s.x?lbTxt(s.x):""}</div></li>`).join("")}</ol>`:`<p class="muted lbpad">No steps yet.</p>`;return;}
  const sv=()=>{it.n=S.length;saveDoc(path,600);touch();};
  const paint=f=>{box.innerHTML=`<ol class="lbst">${S.map((s,i)=>`<li class="lbs" data-i="${i}"><span class="lbsn">${i+1}</span><div class="lbsb"><input class="lbsi" data-f="t" maxlength="200" autocomplete="off" placeholder="Step ${i+1}: what to do" aria-label="Step ${i+1} title" value="${esc(s.t||"")}"><textarea class="lbsx" data-f="x" rows="1" maxlength="8000" placeholder="Details: how to do it, what to check (optional)" aria-label="Step ${i+1} details">${esc(s.x||"")}</textarea></div>
      <div class="lbsa"><button type="button" class="ib sm" data-mv="-1" aria-label="Move step ${i+1} up"${i?"":" disabled"}>${ic("up")}</button><button type="button" class="ib sm" data-mv="1" aria-label="Move step ${i+1} down"${i<S.length-1?"":" disabled"}>${ic("down")}</button><button type="button" class="ib sm" data-del aria-label="Delete step ${i+1}">${ic("trash")}</button></div></li>`).join("")}</ol>
      ${S.length?"":`<p class="muted lbpad">No steps yet.</p>`}<button type="button" class="btn g sm lbadd" data-add>${ic("plus",14)}Add a step</button>`;
    $$(".lbsx",box).forEach(lbGrow);
    $$(".lbs",box).forEach(li=>{const i=+li.dataset.i,s=S[i];
      $$("[data-f]",li).forEach(x=>{x.oninput=()=>{s[x.dataset.f]=x.value;if(x.tagName==="TEXTAREA")lbGrow(x);sv();};});
      $(".lbsi",li).onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$(".lbsx",li).focus();}};
      $$("[data-mv]",li).forEach(b=>b.onclick=()=>{const j=i+(+b.dataset.mv);if(j<0||j>=S.length)return;[S[i],S[j]]=[S[j],S[i]];sv();paint([j,".lbsi"]);});
      $("[data-del]",li).onclick=()=>{const [x]=S.splice(i,1);sv();paint();toast("Step deleted",{label:"Undo",run:()=>{S.splice(i,0,x);sv();paint();}});};});
    $("[data-add]",box).onclick=()=>{S.push({id:uid(),t:"",x:""});sv();paint([S.length-1,".lbsi"]);};
    if(f){const li=$$(".lbs",box)[f[0]],t=li&&$(f[1],li);if(t)t.focus();}};
  paint();}
function lbChecklist(box,it,ro,touch){const C=ro?(it.checks||[]).filter(c=>c.x):lbArr(it,"checks");
  const head=()=>{const d=C.filter(c=>c.done).length;return `<div class="lbckh"><b>${d} of ${C.length} ticked</b><span class="lbpb" aria-hidden="true"><i style="width:${C.length?Math.round(d/C.length*100):0}%"></i></span>${ro?"":`<button type="button" class="btn g sm" data-reset${d?"":" disabled"}>${ic("restore",14)}Untick all</button>`}</div>`;};
  if(ro){box.innerHTML=C.length?head()+`<ul class="lbck">${C.map(c=>`<li class="lbci${c.done?" done":""}"><span class="lbcb" aria-label="${c.done?"Ticked":"Not ticked"}">${c.done?ic("tick",12):""}</span><span class="lbct">${esc(c.x)}</span></li>`).join("")}</ul>`:`<p class="muted lbpad">No tick boxes yet.</p>`;return;}
  const sv=()=>{lbSave(600);touch();};
  const paint=f=>{box.innerHTML=head()+`<ul class="lbck">${C.map((c,i)=>`<li class="lbci${c.done?" done":""}" data-i="${i}"><input type="checkbox" class="lbcx"${c.done?" checked":""} aria-label="Tick line ${i+1}"><input class="lbcin" maxlength="300" autocomplete="off" placeholder="Something to check" aria-label="Line ${i+1}" value="${esc(c.x)}"><button type="button" class="ib sm" data-del aria-label="Remove line ${i+1}">${ic("x")}</button></li>`).join("")}</ul><button type="button" class="btn g sm lbadd" data-add>${ic("plus",14)}Add a line</button>`;
    $$(".lbci",box).forEach(li=>{const i=+li.dataset.i,c=C[i],t=$(".lbcin",li);
      $(".lbcx",li).onchange=e=>{c.done=e.target.checked;sv();paint();};
      t.oninput=()=>{c.x=t.value;sv();};
      t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();C.splice(i+1,0,{id:uid(),x:"",done:false});sv();paint([i+1]);}else if(e.key==="Backspace"&&!t.value&&C.length>1){e.preventDefault();C.splice(i,1);sv();paint([Math.max(0,i-1)]);}};
      $("[data-del]",li).onclick=()=>{const [x]=C.splice(i,1);sv();paint();toast("Line removed",{label:"Undo",run:()=>{C.splice(i,0,x);sv();paint();}});};});
    $("[data-add]",box).onclick=()=>{C.push({id:uid(),x:"",done:false});sv();paint([C.length-1]);};
    const r=$("[data-reset]",box);if(r)r.onclick=()=>{const was=C.map(c=>c.done);C.forEach(c=>c.done=false);sv();paint();toast("All unticked",{label:"Undo",run:()=>{C.forEach((c,i)=>c.done=!!was[i]);sv();paint();}});};
    if(f){const t=$$(".lbcin",box)[f[0]];if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length);}}};
  paint();}
function lbText(box,it,ro,touch){const lab=it.kind==="prompt"?"Prompt":"Template text";
  if(ro){box.innerHTML=`<div class="lbtb"><span class="count">${lab}</span><button type="button" class="btn g sm lbml" data-cp>${ic("copy",14)}Copy the text</button></div><pre class="lbpre lbwrap"></pre>`;$("pre",box).textContent=it.text||"";$("[data-cp]",box).onclick=()=>copyText(it.text||"","Text");return;}
  box.innerHTML=`<div class="lbtb"><span class="count">${lab}</span><button type="button" class="btn g sm lbml" data-cp>${ic("copy",14)}<span></span></button></div><textarea class="in lbtext" data-tx spellcheck="false" maxlength="20000" aria-label="${lab}" placeholder="${it.kind==="prompt"?"Write the prompt…":"Write the text you reuse…"}"></textarea><p class="lbtip">Tip: write {{product name}} for a part you fill each time you copy.</p>`;
  const t=$("[data-tx]",box),b=$("[data-cp]",box),l=()=>{$("span",b).textContent=libVars(t.value).length?"Fill and copy":"Copy";};t.value=it.text||"";l();
  t.oninput=()=>{it.text=t.value;l();lbSave(600);touch();};b.onclick=()=>libCopy(it);}
function lbCode(box,it,ro,touch){
  if(ro){box.innerHTML=`<div class="lbtb"><span class="badge lbcl">${esc(it.lang||"Code")}</span><button type="button" class="btn g sm lbml" data-cp>${ic("copy",14)}Copy the code</button></div><pre class="lbpre"></pre>`;$("pre",box).textContent=it.text||"";$("[data-cp]",box).onclick=()=>copyText(it.text||"","Code");return;}
  box.innerHTML=`<div class="lbtb"><label class="lbinl"><span>Language</span><select class="in sm" data-lang aria-label="Language">${LBLANG.map(l=>`<option${(it.lang||"Other")===l?" selected":""}>${l}</option>`).join("")}</select></label><button type="button" class="btn g sm lbml" data-cp>${ic("copy",14)}Copy the code</button></div><textarea class="in lbtext lbcode" data-code spellcheck="false" wrap="off" maxlength="200000" aria-label="Code" placeholder="Paste or write your code…"></textarea>`;
  const t=$("[data-code]",box);t.value=it.text||"";
  t.oninput=()=>{it.text=t.value;lbSave(600);touch();};
  t.onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();t.setRangeText("  ",t.selectionStart,t.selectionEnd,"end");t.oninput();}};
  $("[data-lang]",box).onchange=e=>{it.lang=e.target.value;lbSave();touch();};$("[data-cp]",box).onclick=()=>copyText(t.value,"Code");}
function lbLink(box,it,ro,touch){
  const view=l=>`<div class="lbvl"><span class="ltile">${ic("link",16)}</span><span class="lbvlt"><b>${esc(l.n||lgHost(l.u))}</b><small>${esc(l.u)}</small></span><a class="btn g sm" href="${esc(l.u)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Open</a></div>`;
  if(ro){const L=lbLinks(it).filter(l=>l.u);box.innerHTML=L.length?`<div class="lbls">${L.map(view).join("")}</div>`:`<p class="muted lbpad">No links yet.</p>`;return;}
  if(!Array.isArray(it.links))it.links=lbLinks(it).map(l=>({...l,id:uid()}));const L=it.links;
  const sv=()=>{const f=L.find(l=>l.u);it.url=f?f.u:"";lbSave(600);touch();};
  const paint=f=>{box.innerHTML=`<div class="lbls">${L.map((l,i)=>`<div class="lbln" data-i="${i}"><span class="ltile">${ic("link",16)}</span><input class="in sm" data-f="n" maxlength="120" autocomplete="off" placeholder="Name (optional)" aria-label="Link ${i+1} name" value="${esc(l.n||"")}"><input class="in sm" data-f="u" inputmode="url" maxlength="600" autocomplete="off" placeholder="https://…" aria-label="Link ${i+1}" value="${esc(l.u||"")}"><a class="btn g sm" data-open href="${esc(l.u||"#")}" target="_blank" rel="noopener noreferrer"${l.u?"":" hidden"}>${ic("ext",14)}Open</a><button type="button" class="ib sm" data-del aria-label="Remove link ${i+1}">${ic("trash")}</button></div>`).join("")}</div>${L.length?"":`<p class="muted lbpad">No links yet.</p>`}<button type="button" class="btn g sm lbadd" data-add>${ic("plus",14)}Add a link</button>`;
    $$(".lbln",box).forEach(r=>{const i=+r.dataset.i,l=L[i],n=$("[data-f=n]",r),u=$("[data-f=u]",r);
      n.oninput=()=>{l.n=n.value;sv();};
      const setU=()=>{const v=u.value.trim(),x=v?normUrl(v):"";if(v&&!x){toast("That link is not valid");return false;}l.u=x||"";u.value=l.u;const o=$("[data-open]",r);o.hidden=!l.u;o.href=l.u||"#";sv();return true;};
      u.onchange=setU;u.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(setU()&&l.u){L.splice(i+1,0,{id:uid(),n:"",u:""});sv();paint([i+1,"n"]);}}};
      $("[data-del]",r).onclick=()=>{const [x]=L.splice(i,1);sv();paint();toast("Link removed",{label:"Undo",run:()=>{L.splice(i,0,x);sv();paint();}});};});
    $("[data-add]",box).onclick=()=>{L.push({id:uid(),n:"",u:""});sv();paint([L.length-1,"n"]);};
    if(f){const r=$$(".lbln",box)[f[0]];if(r)$("[data-f="+f[1]+"]",r).focus();}};
  paint();}
async function lbUpload(fs,F,insp){const a=await LEG.assetsNS();let ok=0,bad=0,local=0;
  for(const f of fs){if(insp&&!/^image\//.test(f.type)){bad++;continue;}if(f.size>20*1048576){bad++;continue;}
    try{if(a){const up=await a.upload(f);F.push({id:uid(),aid:up.id,name:f.name,size:f.size,type:f.type||""});ok++;}
      else if(/^image\//.test(f.type)){const r=await LEG.storeImage(f);if(r&&r.src){F.push({id:uid(),src:r.src,name:f.name,size:f.size,type:f.type});ok++;}else bad++;}
      else{bad++;local++;}}catch(e){bad++;}}
  return {ok,bad,local};}
function lbViewer(F,i){const I=F.filter(lbIsImg);let k=Math.max(0,I.indexOf(F[i]));if(!I.length)return;
  const dl=dialog({title:I[k].name,ok:null,cls:"wide lbvw",body:`<div class="lbvb"><img alt=""></div>${I.length>1?`<div class="lbvn"><button type="button" class="ib" data-p aria-label="Previous picture">${ic("left")}</button><span class="count" data-c></span><button type="button" class="ib" data-n aria-label="Next picture">${ic("right")}</button></div>`:""}<div class="lbvn"><button type="button" class="btn g sm" data-d>${ic("download",14)}Download</button></div>`});
  const show=()=>{const f=I[k],im=$("img",dl);im.src=asrc(f);im.alt=f.name;$(".dlg-h h2",dl).textContent=f.name;const c=$("[data-c]",dl);if(c){c.textContent=(k+1)+" of "+I.length;$("[data-p]",dl).disabled=k===0;$("[data-n]",dl).disabled=k===I.length-1;}};
  const p=$("[data-p]",dl),n=$("[data-n]",dl);if(p){p.onclick=()=>{if(k>0){k--;show();}};n.onclick=()=>{if(k<I.length-1){k++;show();}};}
  $("[data-d]",dl).onclick=()=>downloadAsset(I[k],I[k].name,"File");
  const kd=e=>{if(!document.contains(dl)){document.removeEventListener("keydown",kd);return;}if(!p)return;if(e.key==="ArrowLeft")p.click();if(e.key==="ArrowRight")n.click();};document.addEventListener("keydown",kd);show();}
function lbFilesUI(box,it,ro,touch){const insp=it.kind==="insp",w=insp?"picture":"file";let F;
  if(ro)F=lbFiles(it);else{if(!Array.isArray(it.files)){it.files=lbFiles(it).map(f=>({...f,id:uid()}));delete it.file;lbSave();}F=it.files;}
  const sv=()=>{lbSave(600);touch();};
  const tile=(f,i)=>{const img=lbIsImg(f);return `<div class="lbf">${img?`<button type="button" class="lbfp" data-view="${i}" aria-label="See ${esc(f.name)}"><img src="${esc(asrc(f))}" alt="${esc(f.name)}" loading="lazy"></button>`:`<div class="lbfp lbfx"><span>${esc(lbExt(f))}</span></div>`}<div class="lbfm"><span class="lbfn" title="${esc(f.name)}">${esc(f.name)}</span><span class="lbfs">${fmtSize(f.size)}</span></div><div class="lbfa"><button type="button" class="ib sm" data-dl="${i}" aria-label="Download ${esc(f.name)}">${ic("download")}</button>${ro?"":`<button type="button" class="ib sm" data-del="${i}" aria-label="Remove ${esc(f.name)}">${ic("trash")}</button>`}</div></div>`;};
  const extra=()=>insp?(ro?((it.srcu?`<div class="lbfl"><span>Where it's from</span><div class="lbvl"><span class="ltile">${ic("link",16)}</span><span class="lbvlt"><b>${esc(lgHost(it.srcu))}</b><small>${esc(it.srcu)}</small></span><a class="btn g sm" href="${esc(it.srcu)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Open</a></div></div>`:"")+(it.text?`<div class="lbfl"><span>Why you like it</span>${lbTxt(it.text)}</div>`:""))
    :`<div class="lbg2"><div class="lbfl"><span>Where it's from</span><div class="lbrw"><input class="in" data-su inputmode="url" maxlength="600" autocomplete="off" placeholder="Link to the ad, page or post" aria-label="Where it's from" value="${esc(it.srcu||"")}"><a class="btn g sm" data-so href="${esc(it.srcu||"#")}" target="_blank" rel="noopener noreferrer"${it.srcu?"":" hidden"}>${ic("ext",14)}Open</a></div></div><label class="lbfl"><span>Why you like it</span><textarea class="in" data-wn rows="2" data-min="64" maxlength="4000" placeholder="The idea to take from it">${esc(it.text||"")}</textarea></label></div>`):"";
  const paint=()=>{const sz=F.reduce((a,f)=>a+(f.size||0),0);
    box.innerHTML=`<div class="lbtb"><span class="count">${F.length} ${w}${F.length===1?"":"s"}${F.length?" · "+fmtSize(sz):""}</span>${ro?"":`<button type="button" class="btn g sm lbml" data-up>${ic("upload",14)}<span>Add ${w}s</span></button><input type="file" multiple hidden data-fi${insp?' accept="image/*"':""}>`}</div>
      ${F.length?`<div class="lbfg${insp?" insp":""}">${F.map(tile).join("")}</div>`:`<div class="lbdrop">${ro?"Nothing here yet.":`${ic("upload",18)}<span>Drop ${insp?"pictures":"images, PDFs or documents"} here, or use “Add ${w}s”. Up to 20 MB each.</span>`}</div>`}${extra()}`;
    $$("[data-view]",box).forEach(x=>x.onclick=()=>lbViewer(F,+x.dataset.view));
    $$("[data-dl]",box).forEach(x=>x.onclick=()=>{const f=F[+x.dataset.dl];downloadAsset(f,f.name,"File");});
    if(ro)return;
    $$("[data-del]",box).forEach(x=>x.onclick=()=>{const i=+x.dataset.del,[f]=F.splice(i,1);sv();paint();toast(f.name+" removed",{label:"Undo",run:()=>{F.splice(i,0,f);sv();paint();}});});
    const fi=$("[data-fi]",box);$("[data-up]",box).onclick=()=>fi.click();fi.onchange=()=>{const fs=[...fi.files];fi.value="";add(fs);};
    if(insp){const su=$("[data-su]",box),wn=$("[data-wn]",box);lbGrow(wn);
      su.onchange=()=>{const v=su.value.trim(),x=v?normUrl(v):"";if(v&&!x){toast("That link is not valid");return;}it.srcu=x||"";su.value=it.srcu;const o=$("[data-so]",box);o.hidden=!it.srcu;o.href=it.srcu||"#";sv();};
      wn.oninput=()=>{it.text=wn.value;lbGrow(wn);sv();};}};
  const add=async fs=>{if(!fs.length)return;const b=$("[data-up]",box);if(b){b.disabled=true;$("span",b).textContent="Adding…";}
    const r=await lbUpload(fs,F,insp);if(!document.contains(box))return;sv();paint();
    toast(r.ok?r.ok+" "+w+(r.ok>1?"s":"")+" added"+(r.bad?" · "+r.bad+" could not be added":""):r.local?"Files save only when the workspace is opened from your Claude account":insp?"Only pictures can go here (up to 20 MB each)":"That file could not be added. Up to 20 MB each.");};
  if(!ro){box.ondragover=e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files")){e.preventDefault();box.classList.add("lbdrag");}};box.ondragleave=e=>{if(!box.contains(e.relatedTarget))box.classList.remove("lbdrag");};box.ondrop=e=>{if(!e.dataTransfer||!e.dataTransfer.files.length)return;e.preventDefault();box.classList.remove("lbdrag");add([...e.dataTransfer.files]);};}
  paint();}
function lbVideo(box,it,ro,touch){
  const player=f=>`<video class="lbvid" controls preload="metadata" src="${esc(asrc(f))}"></video>`,
    lrow=u=>`<div class="lbvl"><span class="ltile">${ic("video",16)}</span><span class="lbvlt"><b>${esc(lgHost(u))}</b><small>${esc(u)}</small></span><a class="btn p sm" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Watch</a></div>`;
  if(ro){box.innerHTML=((it.vfile?player(it.vfile):"")+(it.vurl?lrow(it.vurl):"")+(it.text?`<div class="lbfl"><span>Notes</span>${lbTxt(it.text)}</div>`:""))||`<p class="muted lbpad">No video yet.</p>`;return;}
  const sv=()=>{lbSave(600);touch();};
  const paint=()=>{box.innerHTML=`<div class="lbfl"><span>Video file</span>${it.vfile?player(it.vfile)+`<div class="lbrw"><span class="muted lbvn2">${esc(it.vfile.name)} · ${fmtSize(it.vfile.size)}</span><button type="button" class="btn g sm lbml" data-vdl>${ic("download",14)}Download</button><button type="button" class="btn g sm" data-vrm>${ic("trash",14)}Remove</button></div>`:`<div class="lbdrop"><button type="button" class="btn g sm" data-vup>${ic("upload",14)}<span>Upload a video</span></button><span>MP4 or WebM, up to 20 MB.</span></div>`}<input type="file" hidden data-vfi accept="video/*"></div>
      <div class="lbfl"><span>Or a video link</span><input class="in" data-vu inputmode="url" maxlength="600" autocomplete="off" placeholder="YouTube, Loom, Google Drive…" aria-label="Video link" value="${esc(it.vurl||"")}"><small class="lbtip">Links open in a new tab.</small>${it.vurl?lrow(it.vurl):""}</div>
      <label class="lbfl"><span>Notes</span><textarea class="in" data-vn rows="3" data-min="80" maxlength="10000" placeholder="What to remember from it">${esc(it.text||"")}</textarea></label>`;
    const vn=$("[data-vn]",box);lbGrow(vn);vn.oninput=()=>{it.text=vn.value;lbGrow(vn);sv();};
    const vu=$("[data-vu]",box);vu.onchange=()=>{const v=vu.value.trim(),x=v?normUrl(v):"";if(v&&!x){toast("That link is not valid");return;}it.vurl=x||"";sv();paint();};
    const fi=$("[data-vfi]",box),up=$("[data-vup]",box);if(up)up.onclick=()=>fi.click();
    fi.onchange=async()=>{const f=fi.files[0];fi.value="";if(!f)return;if(!/^video\//.test(f.type)){toast("Choose a video file");return;}if(f.size>20*1048576){toast("That video is over 20 MB. Put it on YouTube or Loom and paste the link.");return;}
      const a=await LEG.assetsNS();if(!a){toast("Videos save only when the workspace is opened from your Claude account");return;}if(up){up.disabled=true;$("span",up).textContent="Uploading…";}
      try{const r=await a.upload(f);it.vfile={aid:r.id,name:f.name,size:f.size,type:f.type};sv();toast("Video added");}catch(e){toast("That video could not be stored. Try MP4.");}if(document.contains(box))paint();};
    const dl=$("[data-vdl]",box);if(dl)dl.onclick=()=>downloadAsset(it.vfile,it.vfile.name,"Video");
    const rm=$("[data-vrm]",box);if(rm)rm.onclick=()=>{const o=it.vfile;delete it.vfile;sv();paint();toast("Video removed",{label:"Undo",run:()=>{it.vfile=o;sv();paint();}});};};
  paint();}
function lbTool(box,it,ro,touch){
  if(ro){const r=lbRenew(it),kv=[["Website",it.url?`<a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(lgHost(it.url))}</a>`:""],["What it is for",it.use?esc(it.use):""],["Price",esc(lbPrice(it))],["Renewal",r?`<span class="badge lbrn ${r[0]}">${esc(r[1])}</span>`:""]].filter(x=>x[1]);
    box.innerHTML=kv.length?`<dl class="lbkv">${kv.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`:`<p class="muted lbpad">Nothing written yet.</p>`;return;}
  if(!it.cur)it.cur="MAD";if(!it.per)it.per="month";
  box.innerHTML=`<div class="lbfl"><span>Website</span><div class="lbrw"><input class="in" data-f="url" inputmode="url" maxlength="600" autocomplete="off" placeholder="https://…" aria-label="Website" value="${esc(it.url||"")}"><a class="btn g sm" data-open href="${esc(it.url||"#")}" target="_blank" rel="noopener noreferrer"${it.url?"":" hidden"}>${ic("ext",14)}Open</a></div></div>
    <label class="lbfl"><span>What it is for</span><textarea class="in" data-f="use" rows="2" data-min="64" maxlength="2000" placeholder="What you use it for, which business, who has the account">${esc(it.use||"")}</textarea></label>
    <div class="lbg2"><div class="lbfl"><span>Price</span><div class="lbrw"><input class="in lbpr" data-f="price" inputmode="decimal" maxlength="20" autocomplete="off" placeholder="0" aria-label="Price" value="${esc(it.price||"")}"><select class="in lbsel2" data-f="cur" aria-label="Currency">${Object.entries(LBCUR).map(([k,v])=>`<option value="${k}"${it.cur===k?" selected":""}>${v}</option>`).join("")}</select><select class="in lbsel2" data-f="per" aria-label="How often">${Object.entries(LBPER).map(([k,v])=>`<option value="${k}"${it.per===k?" selected":""}>${v}</option>`).join("")}</select></div></div>
      <div class="lbfl"><span>Next renewal</span><div class="lbrw"><input class="in lbdt" type="date" data-f="renew" aria-label="Next renewal" value="${esc(it.renew||"")}"><span data-rn></span></div></div></div>`;
  const rp=()=>{const r=lbRenew(it);$("[data-rn]",box).innerHTML=r?`<span class="badge lbrn ${r[0]}">${esc(r[1])}</span>`:"";};rp();
  $$("[data-f]",box).forEach(x=>{const f=x.dataset.f;if(x.tagName==="TEXTAREA")lbGrow(x);
    const h=()=>{if(f==="url"){const v=x.value.trim(),u=v?normUrl(v):"";if(v&&!u){toast("That link is not valid");return;}it.url=u||"";x.value=it.url;const o=$("[data-open]",box);o.hidden=!it.url;o.href=it.url||"#";}
      else if(f==="price"){const v=x.value.trim();if(v&&!/^[0-9][0-9 .,]*$/.test(v)){toast("Write the price as a number");return;}it.price=v;}else it[f]=x.value;if(f==="renew")rp();lbSave(600);touch();};
    if(x.tagName==="TEXTAREA")x.oninput=()=>{lbGrow(x);h();};else x.onchange=h;});}
function lbLearn(box,it,ro,touch){const st=it.st||"to";
  if(ro){const I=(it.ideas||[]).filter(x=>x.x);box.innerHTML=`<div class="lbrw"><span class="badge lbls-${st}">${LBST[st]}</span>${it.author?`<span class="muted">by ${esc(it.author)}</span>`:""}${it.url?`<a class="btn g sm lbml" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${ic("ext",14)}Open the source</a>`:""}</div>${I.length?`<div class="lbfl"><span>Key ideas</span><ul class="lbid">${I.map(x=>`<li><span>${esc(x.x)}</span></li>`).join("")}</ul></div>`:""}`;return;}
  const I=lbArr(it,"ideas"),sv=()=>{lbSave(600);touch();};
  box.innerHTML=`<div class="lbg2"><label class="lbfl"><span>Author or teacher</span><input class="in" data-au maxlength="120" autocomplete="off" value="${esc(it.author||"")}"></label><div class="lbfl"><span>Link</span><div class="lbrw"><input class="in" data-u inputmode="url" maxlength="600" autocomplete="off" placeholder="Where to find it" aria-label="Link" value="${esc(it.url||"")}"><a class="btn g sm" data-open href="${esc(it.url||"#")}" target="_blank" rel="noopener noreferrer"${it.url?"":" hidden"}>${ic("ext",14)}Open</a></div></div></div>
    <div class="lbfl"><span>Status</span><div class="seg lbseg" role="group" aria-label="Status">${Object.entries(LBST).map(([k,l])=>`<button type="button" data-st="${k}" class="${st===k?"on":""}" aria-pressed="${st===k}">${l}</button>`).join("")}</div></div>
    <div class="lbfl"><span>Key ideas</span><ul class="lbid" data-list></ul><button type="button" class="btn g sm lbadd" data-add>${ic("plus",14)}Add an idea</button></div>`;
  $("[data-au]",box).oninput=e=>{it.author=e.target.value;sv();};
  const u=$("[data-u]",box);u.onchange=()=>{const v=u.value.trim(),x=v?normUrl(v):"";if(v&&!x){toast("That link is not valid");return;}it.url=x||"";u.value=it.url;const o=$("[data-open]",box);o.hidden=!it.url;o.href=it.url||"#";sv();};
  $$("[data-st]",box).forEach(b=>b.onclick=()=>{it.st=b.dataset.st;$$("[data-st]",box).forEach(y=>{y.classList.toggle("on",y===b);y.setAttribute("aria-pressed",y===b);});sv();});
  const ul=$("[data-list]",box),paint=f=>{ul.innerHTML=I.map((x,i)=>`<li data-i="${i}"><input maxlength="400" autocomplete="off" placeholder="An idea to keep" aria-label="Idea ${i+1}" value="${esc(x.x)}"><button type="button" class="ib sm" data-del aria-label="Remove idea ${i+1}">${ic("x")}</button></li>`).join("");
    $$("li",ul).forEach(li=>{const i=+li.dataset.i,x=I[i],t=$("input",li);t.oninput=()=>{x.x=t.value;sv();};
      t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();I.splice(i+1,0,{id:uid(),x:""});sv();paint(i+1);}else if(e.key==="Backspace"&&!t.value&&I.length>1){e.preventDefault();I.splice(i,1);sv();paint(Math.max(0,i-1));}};
      $("[data-del]",li).onclick=()=>{const [o]=I.splice(i,1);sv();paint();toast("Idea removed",{label:"Undo",run:()=>{I.splice(i,0,o);sv();paint();}});};});
    if(f!=null){const t=$$("input",ul)[f];if(t)t.focus();}};
  $("[data-add]",box).onclick=()=>{I.push({id:uid(),x:""});sv();paint(I.length-1);};paint();}
function lbCanvas(box,it,ro,touch){const C=ro?(it.cv||{}):(it.cv=it.cv||{});
  box.innerHTML=`<div class="lbcv">${LBCV.map(([k,l,h])=>`<div class="lbcvb${k==="numbers"?" lbwd":""}"><b>${l}</b>${ro?(C[k]?lbTxt(C[k]):`<small>Not written.</small>`):`<small>${h}</small><textarea data-k="${k}" rows="3" data-min="72" maxlength="4000" aria-label="${l}">${esc(C[k]||"")}</textarea>`}</div>`).join("")}</div>`;
  if(!ro)$$("textarea",box).forEach(t=>{lbGrow(t);t.oninput=()=>{C[t.dataset.k]=t.value;lbGrow(t);lbSave(600);touch();};});}
async function lbTable(box,it,ro,touch){const path=LBP(it.id);box.innerHTML=`<p class="muted lbpad">Opening…</p>`;let d=await getDoc(path);if(!document.contains(box))return;
  if(!d||!Array.isArray(d.rows)||!d.rows.length){d={head:true,rows:[["","",""],["","",""],["","",""]]};DS.docs[path]=d;if(!ro)saveDoc(path);}
  const R=d.rows;
  if(ro){const body=R.slice(d.head?1:0);box.innerHTML=`<div class="tw lbtw"><table class="t lbtbl">${d.head?`<thead><tr>${R[0].map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>`:""}<tbody>${body.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;return;}
  const sv=()=>{it.n=R.length;saveDoc(path,600);touch();};
  const paint=f=>{const nc=R[0].length;box.innerHTML=`<div class="lbtb"><button type="button" class="btn g sm" data-ar${R.length>=300?" disabled":""}>${ic("plus",14)}Row</button><button type="button" class="btn g sm" data-ac${nc>=12?" disabled":""}>${ic("plus",14)}Column</button><label class="lbinl"><input type="checkbox" data-hd${d.head?" checked":""}><span>Header row</span></label><span class="count lbml">${R.length} row${R.length===1?"":"s"} · ${nc} column${nc===1?"":"s"}</span></div>
    <div class="lbtw"><table class="lbte"><tbody>${R.map((r,i)=>`<tr${i===0&&d.head?' class="lbhr"':""}>${r.map((c,j)=>`<td><input data-r="${i}" data-c="${j}" maxlength="500" autocomplete="off" aria-label="Row ${i+1}, column ${j+1}" value="${esc(c)}"></td>`).join("")}<td class="lbx">${R.length>1?`<button type="button" class="ib sm" data-dr="${i}" aria-label="Delete row ${i+1}">${ic("x")}</button>`:""}</td></tr>`).join("")}
      <tr class="lbcxr">${R[0].map((_,j)=>`<td>${nc>1?`<button type="button" class="ib sm" data-dc="${j}" aria-label="Delete column ${j+1}">${ic("x")}</button>`:""}</td>`).join("")}<td class="lbx"></td></tr></tbody></table></div>`;
    $$("[data-r]",box).forEach(x=>{const i=+x.dataset.r,j=+x.dataset.c;x.oninput=()=>{R[i][j]=x.value;sv();};
      x.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();if(i===R.length-1){if(R.length>=300)return;R.push(R[0].map(()=>""));sv();paint([i+1,j]);}else $(`[data-r="${i+1}"][data-c="${j}"]`,box).focus();}};});
    $("[data-ar]",box).onclick=()=>{R.push(R[0].map(()=>""));sv();paint([R.length-1,0]);};
    $("[data-ac]",box).onclick=()=>{R.forEach(r=>r.push(""));sv();paint([0,R[0].length-1]);};
    $("[data-hd]",box).onchange=e=>{d.head=e.target.checked;sv();paint();};
    $$("[data-dr]",box).forEach(b=>b.onclick=()=>{const i=+b.dataset.dr,[o]=R.splice(i,1);sv();paint();toast("Row deleted",{label:"Undo",run:()=>{R.splice(i,0,o);sv();paint();}});});
    $$("[data-dc]",box).forEach(b=>b.onclick=()=>{const j=+b.dataset.dc,col=R.map(r=>r.splice(j,1)[0]);sv();paint();toast("Column deleted",{label:"Undo",run:()=>{R.forEach((r,i)=>r.splice(j,0,col[i]));sv();paint();}});});
    if(f){const x=$(`[data-r="${f[0]}"][data-c="${f[1]}"]`,box);if(x)x.focus();}};
  paint();}
/* a guide shown read-only outside the editor (inside a blueprint portal) */
async function lbGuideRO(box,it){box.innerHTML=`<p class="muted lbpad">Opening…</p>`;const d=await getDoc(LBP(it.id));if(!document.contains(box))return;const B=d&&Array.isArray(d.blocks)?d.blocks:[];
  let h="",list=null;const close=()=>{if(list){h+=`</${list}>`;list=null;}};
  B.forEach(b=>{const t=esc(b.text||"");if(b.type==="bullet"||b.type==="num"){const tag=b.type==="bullet"?"ul":"ol";if(list!==tag){close();h+=`<${tag}>`;list=tag;}h+=`<li>${t}</li>`;return;}close();
    switch(b.type){case"h1":h+=`<h2>${t}</h2>`;break;case"h2":h+=`<h3>${t}</h3>`;break;case"h3":h+=`<h4>${t}</h4>`;break;
      case"todo":h+=`<p class="lbgt"><span class="lbcb${b.done?" on":""}" aria-hidden="true">${b.done?ic("tick",12):""}</span>${t}</p>`;break;
      case"quote":h+=`<blockquote>${t}</blockquote>`;break;case"callout":h+=`<div class="lbgc">${t}</div>`;break;case"code":h+=`<pre class="lbpre">${t}</pre>`;break;case"divider":h+="<hr>";break;
      case"table":h+=`<div class="tw lbtw"><table class="t lbtbl">${(b.rows||[]).map((r,i)=>`<tr>${r.map(c=>i===0&&b.head?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;break;
      case"image":{const s=b.aid||b.src?asrc(b):"";if(s)h+=`<img class="lbgi" src="${esc(s)}" alt="">`;break;}
      default:if(t)h+=`<p>${t}</p>`;}});close();
  box.innerHTML=h?`<div class="lbgd">${h}</div>`:`<p class="muted lbpad">Nothing written yet.</p>`;}
/* ---- the page of one item ---- */
function libPage(P,cur){const m=LIBK[cur.kind]||LIBK.file,b=cur.biz&&M().biz.find(x=>x.id===cur.biz);
  topBar(`<a href="#library" style="display:inline-flex;align-items:center;gap:6px">${ic("library",15)}Library</a><span class="sep">/</span><b>${esc(cur.title)}</b>`);
  P.innerHTML=`<section class="card lbpg" aria-label="${esc(cur.title)}"><div class="ch"><a class="ib sm" href="#library" aria-label="Back to the library">${ic("left")}</a><span class="lbt" style="background:${m[3]};color:${m[4]}">${ic(m[2],16)}</span><input class="nbt" id="nbt" maxlength="120" value="${esc(cur.title)}" aria-label="Title" placeholder="Untitled">
      <div class="r"><span class="count" id="nbe">${m[0]}${cur.updated?" · edited "+ago(cur.updated).toLowerCase():""}</span>${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${ptlOn("lib",cur.id)?`<button type="button" class="badge ptlb" id="lbptl">${ic("eye",12)}Portal on</button>`:""}<button type="button" class="btn g sm" id="lbdet">${ic("info",14)}Details</button><button type="button" class="ib sm" id="lbmm" aria-label="Actions">${ic("dots")}</button></div></div>
    ${cur.desc?`<p class="lbdesc">${esc(cur.desc)}</p>`:""}${cur.kind==="guide"?`<div id="pbody" class="leg nbed"></div>`:`<div class="lbb" id="lbb"></div>`}</section>`;
  const touch=()=>{cur.updated=Date.now();lbSave(800);const e=$("#nbe");if(e)e.textContent=m[0]+" · edited just now";};
  if(cur.kind==="guide"){const path=LBP(cur.id),pb=$("#pbody"),tok=pb._tok=uid();pb.innerHTML=`<div class="empty-box"><p>Opening…</p></div>`;
    LEGCUR={p:{id:"_lib"},pg:{id:cur.id,path,title:cur.title},touch};
    getDoc(path).then(d=>{if(pb._tok!==tok||!document.contains(pb))return;if(!d||!Array.isArray(d.blocks)){d=LEG.blank.note();DS.docs[path]=d;saveDoc(path);}LEG.renderNote(LEGCUR.p,LEGCUR.pg,DS.docs[path]);});}
  else libBody($("#lbb"),cur,false,touch);
  const t=$("#nbt");t.oninput=()=>{cur.title=t.value.trim()||"Untitled";cur.updated=Date.now();if(LEGCUR)LEGCUR.pg.title=cur.title;lbSave(800);};
  t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const x=$("#pbody .tx,#lbb input:not([type=checkbox]):not([type=file]),#lbb textarea");if(x)x.focus();}};
  $("#lbdet").onclick=()=>libDlg(cur);$("#lbmm").onclick=e=>libMenu(cur,e.currentTarget);const pt=$("#lbptl");if(pt)pt.onclick=()=>portalDlg("lib",cur.id,cur.title);}
/* ---- blueprints: library items gathered under one name, with sections ---- */
function lbBpDlg(bp,ids){const isNew=!bp;
  dialog({title:isNew?"New blueprint":"Rename blueprint",sub:isNew?(ids&&ids.length?ids.length+" item"+(ids.length>1?"s":"")+" will go inside.":"Gather library items under one name, for example everything needed to launch a store."):"",ok:isNew?"Create":"Save",
    body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="100" autocomplete="off" placeholder="e.g. Launch a new COD store" value="${esc(bp?bp.name:"")}"></label>${isNew?`<label class="field"><span>Intro (optional)</span><textarea class="in" name="i" rows="3" maxlength="4000" placeholder="What this blueprint is for and how to use it"></textarea></label>`:""}`,
    onOk:s=>{const n=$("[name=n]",s).value.trim();if(!n){$("[name=n]",s).focus();toast("Give the blueprint a name");return false;}
      if(!isNew){bp.name=n;bp.updated=Date.now();lbSave();renderPage();toast("Saved");return;}
      const o={id:uid(),name:n,intro:$("[name=i]",s).value.trim(),rows:(ids||[]).map(r=>({id:uid(),t:"it",ref:r})),created:Date.now(),updated:Date.now()};lbBps().unshift(o);lbSave();LBS=null;go("library/bp/"+o.id);toast("Blueprint made");}});}
function lbAddToBpDlg(ids){const B=lbBps();if(!B.length){lbBpDlg(null,ids);return;}
  dialog({title:"Add to a blueprint",sub:ids.length+" item"+(ids.length>1?"s":"")+" to add.",ok:"Add",body:`<label class="field"><span>Blueprint</span><select class="in" name="b">${B.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join("")}<option value="_new">+ New blueprint…</option></select></label>`,
    onOk:s=>{const v=$("[name=b]",s).value;if(v==="_new"){setTimeout(()=>lbBpDlg(null,ids),0);return;}const bp=B.find(b=>b.id===v);if(!bp)return;const have=new Set(bp.rows.filter(r=>r.t==="it").map(r=>r.ref));let n=0;
      ids.forEach(r=>{if(!have.has(r)){bp.rows.push({id:uid(),t:"it",ref:r});n++;}});bp.updated=Date.now();lbSave();LBS=null;renderPage();toast(n?"Added to “"+bp.name+"”":"Already in “"+bp.name+"”",{label:"Open",run:()=>go("library/bp/"+bp.id)});}});}
function lbBpMenu(b,anchor){menu(anchor,[{label:"Open",icon:"map",run:()=>go("library/bp/"+b.id)},pinItem("bp",b.id),{label:"Rename",icon:"edit",run:()=>lbBpDlg(b)},{label:ptlOn("bp",b.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("bp",b.id,b.name)},"-",{label:"Delete blueprint",icon:"trash",danger:true,run:()=>lbBpDel(b)}]);}
async function lbBpDel(b){const B=lbBps(),k=B.indexOf(b);if(k<0)return;B.splice(k,1);lbSave();if(view.b==="bp"&&view.c===b.id)go("library/bp");else renderPage();
  const o=await txPut("bp",b,b.name,"Blueprint",{pos:k});toast("Blueprint moved to Trash. Its items stay in the library.",{label:"Undo",run:()=>txRestore(o)});}
function lbHead(P,mode){const L=lbNow().items,B=lbBps();
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Library</h1><p>What you reuse: procedures, checklists, prompts, code, links, files, tools and more. Gather items into blueprints.</p></div></div><button type="button" class="btn g" id="lbnb">${ic("map",15)}New blueprint</button><button type="button" class="btn p" id="lbnew">${ic("plus",15)}New item</button></div>
    <div class="seg lbmode" role="group" aria-label="Library view"><button type="button" data-lbv="items" class="${mode==="items"?"on":""}" aria-pressed="${mode==="items"}">Items<b>${L.length}</b></button><button type="button" data-lbv="bp" class="${mode==="bp"?"on":""}" aria-pressed="${mode==="bp"}">Blueprints<b>${B.length}</b></button></div><div id="lbbody"></div>`;
  $("#lbnb").onclick=()=>lbBpDlg(null,[]);$("#lbnew").onclick=()=>libDlg(null,{kind:LIBK[LBF.tab]?LBF.tab:"sop",biz:LBF.biz||null});
  $$("[data-lbv]",P).forEach(x=>x.onclick=()=>{LBS=null;go(x.dataset.lbv==="bp"?"library/bp":"library");});}
function lbBpList(P){const B=lbBps();topBar(`<a href="#library" style="display:inline-flex;align-items:center;gap:6px">${ic("library",15)}Library</a><span class="sep">/</span><b>Blueprints</b>`);lbHead(P,"bp");const box=$("#lbbody");
  if(!B.length){box.innerHTML=`<section class="card" style="margin-top:16px"><div class="empty-box"><span class="tile">${ic("map")}</span><h2>No blueprint yet</h2><p>A blueprint gathers library items under one name, with sections and an intro. For example “Launch a new COD store”: the SOPs, checklists, links and files you need, in order. Each blueprint can have a private portal link.</p><button type="button" class="btn p" id="lbnb2">${ic("plus",15)}New blueprint</button></div></section>`;$("#lbnb2").onclick=()=>lbBpDlg(null,[]);return;}
  box.innerHTML=`<section class="card" style="margin-top:16px"><div class="ch"><h2>Blueprints</h2><span class="count">${B.length}</span></div>${B.map(b=>{const n=lbBpItems(b).length,s=(b.rows||[]).filter(r=>r.t==="sec").length;
      return `<div class="row lbbr"><span class="lbt lbbt">${ic("map",16)}</span><span class="tx"><a class="lgname" href="#library/bp/${b.id}">${esc(b.name)}</a><span class="meta">${n} item${n===1?"":"s"}${s?" · "+s+" section"+(s>1?"s":""):""}${b.intro?" · "+esc(b.intro.split("\n")[0]):""}</span></span>${ptlOn("bp",b.id)?`<span class="badge ptlb">${ic("eye",12)}Portal</span>`:""}<a class="btn g sm" href="#library/bp/${b.id}">Open</a><button type="button" class="ib sm" data-bpm="${b.id}" aria-label="Actions for ${esc(b.name)}">${ic("dots")}</button></div>`;}).join("")}
    <button type="button" class="row addrow" id="lbnb2">${ic("plus",16)}New blueprint</button></section>`;
  $("#lbnb2").onclick=()=>lbBpDlg(null,[]);$$("[data-bpm]",box).forEach(x=>x.onclick=()=>lbBpMenu(B.find(b=>b.id===x.dataset.bpm),x));}
function lbPickItems(b){const have=new Set(b.rows.filter(r=>r.t==="it").map(r=>r.ref)),A=lbNow().items.filter(i=>!have.has(i.id));if(!A.length){toast(lbNow().items.length?"Every library item is already in this blueprint":"Your library is empty");return;}
  const dl=dialog({title:"Add items",sub:"Tick the library items to put in “"+b.name+"”.",ok:"Add",cls:"wide",body:`<input class="in" data-q placeholder="Search" aria-label="Search the items" autocomplete="off"><div class="clist lbpk">${A.map(i=>{const m=LIBK[i.kind]||LIBK.file;return `<label class="crow lbpkr" data-h="${esc(lbHay(i).slice(0,600))}"><input type="checkbox" value="${i.id}"><span class="lbt" style="background:${m[3]};color:${m[4]}">${ic(m[2],16)}</span><span>${esc(i.title)}<small>${m[0]} · ${esc(lbSub(i))}</small></span></label>`;}).join("")}</div>`,
    onOk:s=>{const ids=$$("input[type=checkbox]:checked",s).map(x=>x.value);if(!ids.length){toast("Tick at least one item");return false;}ids.forEach(r=>b.rows.push({id:uid(),t:"it",ref:r}));b.updated=Date.now();lbSave();renderPage();toast(ids.length+" item"+(ids.length>1?"s":"")+" added");}});
  $("[data-q]",dl).oninput=e=>{const q=e.target.value.trim().toLowerCase();$$(".lbpkr",dl).forEach(r=>r.hidden=!!q&&!r.dataset.h.includes(q));};}
function lbBpPage(P,id){const b=lbBps().find(x=>x.id===id);if(!b){go("library/bp");return;}if(!Array.isArray(b.rows))b.rows=[];
  topBar(`<a href="#library" style="display:inline-flex;align-items:center;gap:6px">${ic("library",15)}Library</a><span class="sep">/</span><a href="#library/bp">Blueprints</a><span class="sep">/</span><b>${esc(b.name)}</b>`);
  P.innerHTML=`<section class="card lbpg" aria-label="${esc(b.name)}"><div class="ch"><a class="ib sm" href="#library/bp" aria-label="Back to the blueprints">${ic("left")}</a><span class="lbt lbbt">${ic("map",16)}</span><input class="nbt" id="nbt" maxlength="100" value="${esc(b.name)}" aria-label="Blueprint name" placeholder="Untitled blueprint">
      <div class="r"><span class="count" id="nbe"></span>${ptlOn("bp",b.id)?`<span class="badge ptlb">${ic("eye",12)}Portal on</span>`:""}<button type="button" class="btn g sm" id="bpptl">${ic("eye",14)}Portal</button><button type="button" class="ib sm" id="bpm" aria-label="Actions">${ic("dots")}</button></div></div>
    <div class="lbb"><label class="lbfl"><span>Intro</span><textarea class="in lbintro" id="bpi" rows="2" data-min="64" maxlength="4000" placeholder="Write a short intro: what this blueprint is for and how to use it."></textarea></label></div></section>
    <section class="card" style="margin-top:20px" aria-label="Contents"><div class="ch"><h2>Contents</h2><span class="count" id="bpc"></span><div class="r"><button type="button" class="btn g sm" id="bpsec">${ic("plus",14)}Add a section</button><button type="button" class="btn p sm" id="bpadd">${ic("plus",14)}Add items</button></div></div><div id="bprows"></div></section>`;
  const sv=()=>{b.updated=Date.now();lbSave(600);},nb=$("#nbt"),it=$("#bpi");it.value=b.intro||"";lbGrow(it);
  nb.oninput=()=>{b.name=nb.value.trim()||"Untitled blueprint";sv();};it.oninput=()=>{b.intro=it.value;lbGrow(it);sv();};
  $("#bpptl").onclick=()=>portalDlg("bp",b.id,b.name);$("#bpm").onclick=e=>lbBpMenu(b,e.currentTarget);$("#bpadd").onclick=()=>lbPickItems(b);
  $("#bpsec").onclick=()=>{b.rows.push({id:uid(),t:"sec",x:""});sv();paint(b.rows.length-1);};
  const box=$("#bprows"),find=r=>lbNow().items.find(i=>i.id===r.ref);
  const paint=f=>{const vis=b.rows.map((r,k)=>k).filter(k=>b.rows[k].t==="sec"||find(b.rows[k])),n=lbBpItems(b).length;$("#bpc").textContent=n+" item"+(n===1?"":"s");$("#nbe").textContent="Blueprint · "+n+" item"+(n===1?"":"s");
    const mv=(p)=>`<span class="lbmv"><button type="button" class="ib sm" data-mv="-1" aria-label="Move up"${p?"":" disabled"}>${ic("up")}</button><button type="button" class="ib sm" data-mv="1" aria-label="Move down"${p<vis.length-1?"":" disabled"}>${ic("down")}</button></span>`;
    box.innerHTML=vis.length?vis.map((k,p)=>{const r=b.rows[k];if(r.t==="sec")return `<div class="lbbs" data-k="${k}" data-p="${p}"><input class="lbbsi" maxlength="100" autocomplete="off" placeholder="Section name, e.g. 1. Setup" aria-label="Section name" value="${esc(r.x||"")}">${mv(p)}<button type="button" class="ib sm" data-rm aria-label="Delete the section">${ic("trash")}</button></div>`;
        const i=find(r),m=LIBK[i.kind]||LIBK.file;return `<div class="row lbbi" data-k="${k}" data-p="${p}"><span class="lbt" style="background:${m[3]};color:${m[4]}">${ic(m[2],16)}</span><span class="tx"><a class="lgname" href="#library/${i.id}">${esc(i.title)}</a><span class="meta">${m[0]} · ${esc(lbSub(i))}</span></span>${mv(p)}<button type="button" class="ib sm" data-rm aria-label="Take ${esc(i.title)} out of the blueprint">${ic("x")}</button></div>`;}).join("")
      :`<div class="empty-box" style="padding:36px 24px"><p>Nothing inside yet. Add items from your library, and sections to group them.</p></div>`;
    $$("[data-k]",box).forEach(el=>{const k=+el.dataset.k,p=+el.dataset.p,r=b.rows[k];
      const s=$(".lbbsi",el);if(s)s.oninput=()=>{r.x=s.value;sv();};
      $$("[data-mv]",el).forEach(x=>x.onclick=()=>{const q=p+(+x.dataset.mv);if(q<0||q>=vis.length)return;const k2=vis[q];[b.rows[k],b.rows[k2]]=[b.rows[k2],b.rows[k]];sv();paint();});
      $("[data-rm]",el).onclick=()=>{const [o]=b.rows.splice(k,1);sv();paint();toast(r.t==="sec"?"Section deleted":"Taken out of the blueprint",{label:"Undo",run:()=>{b.rows.splice(k,0,o);sv();paint();}});};});
    if(f!=null){const el=$(`[data-k="${f}"] .lbbsi`,box);if(el)el.focus();}};
  paint();}
/* the blueprint as the visitor of its portal sees it */
function lbBpPortal(W,b,head){const rows=(b.rows||[]).filter(r=>r.t==="sec"||lbNow().items.some(i=>i.id===r.ref)),find=r=>lbNow().items.find(i=>i.id===r.ref),n=lbBpItems(b).length;
  let toc="",body="";rows.forEach(r=>{if(r.t==="sec"){if(r.x){toc+=`<h3>${esc(r.x)}</h3>`;body+=`<h2 class="lbbph">${esc(r.x)}</h2>`;}return;}const i=find(r),m=LIBK[i.kind]||LIBK.file;
    toc+=`<button type="button" data-to="${r.id}">${esc(i.title)}</button>`;
    body+=`<section class="card lbpc" id="bpi-${r.id}" aria-label="${esc(i.title)}"><div class="ch"><span class="lbt" style="background:${m[3]};color:${m[4]}">${ic(m[2],16)}</span><h2>${esc(i.title)}</h2><span class="count">${m[0]}</span></div>${i.desc?`<p class="lbdesc">${esc(i.desc)}</p>`:""}<div class="lbb" data-b="${i.id}"></div></section>`;});
  W.innerHTML=head(`<span class="ctile lbbt">${ic("map",22)}</span>`,b.name,"Blueprint · "+n+" item"+(n===1?"":"s"))+(b.intro?`<section class="card lbpc"><div class="lbb">${lbTxt(b.intro)}</div></section>`:"")
    +(n?`<nav class="card lbpc lbtoc" aria-label="Contents"><div class="ch"><h2>Contents</h2></div><div class="lbtocb">${toc}</div></nav>${body}`:`<section class="card lbpc"><div class="empty-box"><p>Nothing in this blueprint yet.</p></div></section>`);
  $$("[data-b]",W).forEach(x=>{const i=lbNow().items.find(y=>y.id===x.dataset.b);if(i)libBody(x,i,true);});
  $$("[data-to]",W).forEach(x=>x.onclick=()=>{const t=document.getElementById("bpi-"+x.dataset.to);if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});}
/* ---- the library page ---- */
async function pLibrary(P){
  await lbDoc();if(view.a!=="library")return;LEGCUR=null;const L=lbNow().items;
  if(view.b==="bp")return view.c?lbBpPage(P,view.c):lbBpList(P);
  const cur=view.b&&L.find(i=>i.id===view.b);if(cur)return libPage(P,cur);
  if(view.b){history.replaceState(null,"","#library");view.b=null;}
  topBar(crumb("library","Library"));lbHead(P,"items");const box=$("#lbbody"),bz=bizList();if(LBF.biz&&!bz.some(b=>b.id===LBF.biz))LBF.biz="";
  if(!L.length){box.innerHTML=`<section class="card" style="margin-top:16px"><div class="empty-box"><span class="tile">${ic("library")}</span><h2>Your library is empty</h2><p>Keep here what you explain or paste again and again: how to confirm an order, your best prompts, the tools you pay for, code you reuse…</p><button type="button" class="btn p" id="lbnew2">${ic("plus",15)}New item</button></div></section>`;$("#lbnew2").onclick=()=>libDlg();return;}
  const n=k=>L.filter(i=>i.kind===k).length,tabs=Object.keys(LIBK).filter(k=>n(k)||LBF.tab===k);if(LBF.tab!=="all"&&!LIBK[LBF.tab])LBF.tab="all";
  box.innerHTML=`<div class="ptabs lbtabs" role="tablist" aria-label="Library by type" style="margin-top:12px">${[["all","All",L.length],...tabs.map(k=>[k,LIBP[k],n(k)])].map(([k,l,c])=>`<span class="ptw${LBF.tab===k?" on":""}"><button type="button" class="ptab" role="tab" aria-selected="${LBF.tab===k}" data-lbtab="${k}">${l}<span class="n">${c}</span></button></span>`).join("")}<span class="sp"></span></div>
    <div class="lbbar"><input class="in sm" id="lbq" placeholder="Search by title, tag or text" aria-label="Search the library" style="width:280px" value="${esc(LBF.q)}">${bz.length?`<select class="in sm" id="lbbz" aria-label="Show one business" style="width:auto"><option value="">All businesses</option>${bz.map(b=>`<option value="${b.id}"${LBF.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select>`:""}<button type="button" class="btn g sm lbml" id="lbselb">${ic("check",14)}Select</button></div>
    <div class="lbselbar" id="lbsb" hidden></div>
    <section class="card"><div class="ch"><h2 id="lbh"></h2><span class="count" id="lbc"></span></div><div id="lblist"></div></section>`;
  let SHOWN=[];const f=id=>L.find(i=>i.id===id);
  const paintSel=()=>{const sb=$("#lbsb"),btn=$("#lbselb");sb.hidden=!LBS;btn.hidden=!!LBS;if(!LBS)return;const k=LBS.size;
    sb.innerHTML=`<b>${k} selected</b><button type="button" class="btn g sm lbml" data-sa>Select all shown</button><button type="button" class="btn p sm" data-mk${k?"":" disabled"}>${ic("map",14)}Make a blueprint</button><button type="button" class="btn g sm" data-ad${k?"":" disabled"}>Add to a blueprint</button><button type="button" class="btn g sm" data-cn>Cancel</button>`;
    const ids=()=>[...SHOWN.filter(i=>LBS.has(i.id)).map(i=>i.id),...L.filter(i=>LBS.has(i.id)&&!SHOWN.includes(i)).map(i=>i.id)];
    $("[data-sa]",sb).onclick=()=>{SHOWN.forEach(i=>LBS.add(i.id));paint();};$("[data-cn]",sb).onclick=()=>{LBS=null;paint();};
    $("[data-mk]",sb).onclick=()=>lbBpDlg(null,ids());$("[data-ad]",sb).onclick=()=>lbAddToBpDlg(ids());};
  const paint=()=>{const q=LBF.q.trim().toLowerCase(),F=L.filter(i=>(LBF.tab==="all"||i.kind===LBF.tab)&&(!LBF.biz||i.biz===LBF.biz||!i.biz)&&(!q||lbHay(i).includes(q))).sort((a,b)=>(!!b.fav)-(!!a.fav)||(b.updated||0)-(a.updated||0)),el=$("#lblist");SHOWN=F;
    $("#lbh").textContent=LBF.tab==="all"?"Everything":LIBP[LBF.tab];$("#lbc").textContent=F.length;
    el.innerHTML=F.length?F.map(i=>libRow(i,LBS)).join(""):`<div class="empty-box" style="padding:40px 24px"><p>${q||LBF.biz?"Nothing matches.":"No "+LIBP[LBF.tab].toLowerCase()+" yet."}</p></div>`;
    $$("[data-lbo]",el).forEach(x=>x.onclick=()=>{const i=f(x.dataset.lbo);if(LBS){LBS.has(i.id)?LBS.delete(i.id):LBS.add(i.id);paint();}else go("library/"+i.id);});
    $$("[data-sel]",el).forEach(x=>x.onchange=()=>{x.checked?LBS.add(x.dataset.sel):LBS.delete(x.dataset.sel);paint();});
    $$("[data-lbc]",el).forEach(x=>x.onclick=()=>libCopy(f(x.dataset.lbc)));
    $$("[data-lbf]",el).forEach(x=>x.onclick=()=>{const i=f(x.dataset.lbf);i.fav=!i.fav;lbSave();paint();});$$("[data-lbm]",el).forEach(x=>x.onclick=()=>libMenu(f(x.dataset.lbm),x));
    $$("[data-lbt]",el).forEach(x=>x.onclick=()=>{LBF.q=x.dataset.lbt;$("#lbq").value=LBF.q;paint();});paintSel();};
  paint();
  $("#lbselb").onclick=()=>{LBS=new Set();paint();};
  $$("[data-lbtab]",box).forEach(x=>x.onclick=()=>{LBF.tab=x.dataset.lbtab;$$("[data-lbtab]",box).forEach(y=>{y.parentNode.classList.toggle("on",y===x);y.setAttribute("aria-selected",y===x);});paint();});
  $("#lbq").oninput=e=>{LBF.q=e.target.value;paint();};const sb=$("#lbbz");if(sb)sb.onchange=()=>{LBF.biz=sb.value;paint();};
}
/* ---------- Check-ins: one short report per user per week (doc wsk/main). The team's side is simulated in the preview ("Fill as …"). ---------- */
const CKQ=["What did you finish this week?","What is blocked or late?","What is the plan for next week?","What do you need from me?"],CKMOOD=[["good","Good week"],["ok","OK"],["hard","Hard week"]],CKDAYS=[[3,"Thursday"],[4,"Friday"],[5,"Saturday"],[6,"Sunday"]];
let _ckP=null,CKW=null;
const ckNow=()=>{const d=DS.docs[CK];if(!d||typeof d!=="object")return{questions:CKQ.slice(),day:4,items:[]};if(!Array.isArray(d.items))d.items=[];if(!Array.isArray(d.questions)||!d.questions.length)d.questions=CKQ.slice();if(typeof d.day!=="number")d.day=4;return d;};
function ckDoc(){return _ckP||(_ckP=getDoc(CK).then(d=>{if(!d||typeof d!=="object")DS.docs[CK]={questions:CKQ.slice(),day:4,items:[]};return ckNow();}));}
const ckSave=()=>{saveDoc(CK);renderSide();};
const ckUnseen=()=>ckNow().items.filter(c=>!c.seenAt&&member(c.who)).length;
const ckWeekLabel=w=>{const a=dAt(w),b=dAt(addD(w,6));return a.getDate()+(a.getMonth()!==b.getMonth()?" "+MONTHS[a.getMonth()].slice(0,3):"")+" – "+b.getDate()+" "+MONTHS[b.getMonth()].slice(0,3)+(b.getFullYear()!==new Date().getFullYear()?" "+b.getFullYear():"");};
const ckText=c=>(c.answers||[]).map(x=>x.q+"\n"+(x.a||"—")).join("\n\n");
function ckSetup(){const D=ckNow();let qs=D.questions.slice();
  const dl=dialog({title:"Check-in questions",sub:"Every user answers these once a week. Keep it short: 3 or 4 questions get better answers.",ok:"Save",
    body:`<div class="field"><span>Questions</span><div id="qlist" style="display:flex;flex-direction:column;gap:8px"></div><div><button type="button" class="btn g sm" id="qadd">${ic("plus",14)}Add a question</button></div></div>
      <label class="field"><span>To send before the end of</span><select class="in" name="day">${CKDAYS.map(([k,l])=>`<option value="${k}"${D.day===k?" selected":""}>${l}</option>`).join("")}</select><small>After that day, a missing check-in shows as late</small></label>`,
    onOk:s=>{const v=$$("#qlist input",s).map(x=>x.value.trim()).filter(Boolean);if(!v.length){toast("Keep at least one question");return false;}D.questions=v;D.day=+$("[name=day]",s).value;ckSave();renderPage();toast("Questions saved");}});
  const paint=()=>{const box=$("#qlist",dl);box.innerHTML=qs.map((q,i)=>`<div class="qedit"><input class="in" maxlength="120" value="${esc(q)}" aria-label="Question ${i+1}" data-qi="${i}"><button type="button" class="ib sm" data-qx="${i}" aria-label="Remove question ${i+1}">${ic("x")}</button></div>`).join("");
    $$("[data-qi]",box).forEach(x=>x.oninput=()=>{qs[+x.dataset.qi]=x.value;});$$("[data-qx]",box).forEach(x=>x.onclick=()=>{if(qs.length<2){toast("Keep at least one question");return;}qs.splice(+x.dataset.qx,1);paint();});$("#qadd",dl).hidden=qs.length>=6;};
  paint();$("#qadd",dl).onclick=()=>{qs.push("");paint();const all=$$("#qlist input",dl);all[all.length-1].focus();};
}
function ckFill(m,week,c){const D=ckNow(),qs=c?c.answers.map(x=>x.q):D.questions;let mood=c?c.mood:"ok";
  const dl=dialog({title:"Check-in · week of "+ckWeekLabel(week),sub:"",ok:c?"Save":"Send check-in",cls:"wide",
    body:`<div class="note-b">${ic("info",16)}<span><b>Preview.</b> You are filling this as ${esc(m.name)}. On your server ${esc(m.name.split(" ")[0])} gets this form every week from their own account.</span></div>
      <div class="field"><span>How was the week?</span><div class="seg" data-seg role="group" aria-label="How was the week">${CKMOOD.map(([k,l])=>`<button type="button" data-v="${k}" class="${mood===k?"on":""}">${l}</button>`).join("")}</div></div>
      ${qs.map((q,i)=>`<label class="field"><span>${esc(q)}</span><textarea class="in" name="a${i}" maxlength="1500" style="min-height:72px">${esc(c?c.answers[i].a:"")}</textarea></label>`).join("")}`,
    onOk:s=>{const ans=qs.map((q,i)=>({q,a:$("[name=a"+i+"]",s).value.trim()}));if(!ans.some(x=>x.a)){toast("Answer at least one question");return false;}
      if(c){c.answers=ans;c.mood=mood;c.edited=Date.now();}else D.items.push({id:uid(),who:m.id,week,mood,answers:ans,at:Date.now()});ckSave();renderPage();toast(c?"Saved":"Check-in sent");}});
  $$("[data-seg] button",dl).forEach(x=>x.onclick=()=>{mood=x.dataset.v;$$("[data-seg] button",dl).forEach(y=>y.classList.toggle("on",y===x));});
}
async function pCheckins(P){
  topBar(crumb("clipboard","Check-ins"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Check-ins</h1><p>A short report from each of your users, once a week. You see who sent it, who is late, and you can answer.</p></div></div><button type="button" class="btn g" id="ckset">${ic("edit",15)}Questions</button></div><div id="ckbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#ckset").onclick=()=>ckSetup();
  await Promise.all([ckDoc(),todoDoc()]);const box=$("#ckbody");if(view.a!=="checkins"||!box)return;
  const D=ckNow(),L=members(),T=todayS(),now=wkStart(T);if(!CKW)CKW=now;const w=CKW;
  if(!L.length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("users")}</span><h2>No users yet</h2><p>Check-ins come from your users. Create your managers in Team first.</p><a class="btn p" href="#team">Open Team</a></div></section>`;return;}
  const of=m=>D.items.find(c=>c.who===m.id&&c.week===w),sent=L.filter(of),miss=L.filter(m=>!of(m)),due=addD(w,D.day),late=w<now||T>due,past=w<now,dayName=CKDAYS.find(x=>x[0]===D.day)[1];
  const hist=m=>{const ws=[0,1,2,3].map(i=>addD(now,-7*i)),n=ws.filter(x=>D.items.some(c=>c.who===m.id&&c.week===x)).length;return "Sent "+n+" of the last 4 weeks";};
  let ch=0;sent.forEach(m=>{const c=of(m);if(!c.seenAt){c.seenAt=Date.now();ch++;}});if(ch)ckSave();
  box.innerHTML=`<div class="ckbar"><button type="button" class="ib sm" id="ckp" aria-label="Previous week">${ic("left")}</button><button type="button" class="ib sm" id="ckn" aria-label="Next week"${w>=now?" disabled":""}>${ic("right")}</button><h2>${w===now?"This week":w===addD(now,-7)?"Last week":"Week"} · ${ckWeekLabel(w)}</h2>${w!==now?`<button type="button" class="btn g sm" id="ckt">This week</button>`:""}
      <span class="badge${sent.length===L.length?" ck-good":""}" style="margin-left:auto">${sent.length} of ${L.length} sent</span></div>
    <div class="cklist">${sent.map(m=>{const c=of(m),md=CKMOOD.find(x=>x[0]===c.mood)||CKMOOD[1];
      return `<section class="card" aria-label="Check-in of ${esc(m.name)}"><div class="ch ckhead">${mav(m,36)}<div class="who"><b>${esc(m.name)}</b><span>${esc(m.title||m.email)} · sent ${ago(c.at).toLowerCase()}</span></div><div class="r"><span class="badge ck-${md[0]}">${md[1]}</span><button type="button" class="ib sm" data-ckm="${c.id}" aria-label="Actions for the check-in of ${esc(m.name)}">${ic("dots")}</button></div></div>
        <dl class="ckq" style="margin:0;border-top:0">${c.answers.map(x=>`<div><dt>${esc(x.q)}</dt><dd${x.a?"":' class="none"'}>${x.a?esc(x.a):"No answer"}</dd></div>`).join("")}</dl>
        ${c.reply?`<div class="msg"><span class="av" style="width:32px;height:32px" title="You">KN</span><div class="mb"><div class="mh"><b>You</b><span class="meta">${ago(c.reply.at)}</span><span class="mr"><button type="button" class="ib sm" data-ckrx="${c.id}" aria-label="Remove your reply">${ic("x")}</button></span></div><div class="mtx">${esc(c.reply.text)}</div></div></div>`
          :`<form class="ckrep" data-ckr="${c.id}"><input class="in" maxlength="600" placeholder="Reply to ${esc(m.name.split(" ")[0])}…" aria-label="Reply to ${esc(m.name)}"><button type="submit" class="btn g">${ic("send",14)}Reply</button></form>`}</section>`;}).join("")}
      ${miss.length?`<section class="card"><div class="ch"><h2>${past?"Did not send":late?"Late":"Not sent yet"}</h2><span class="count">${miss.length}</span>${!past&&!late?`<div class="r"><span class="count">to send before ${dayName} evening</span></div>`:""}</div>
        ${miss.map(m=>`<div class="row">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span class="meta">${hist(m)}</span></span>${late&&!past?`<span class="ist s-warn">Late</span>`:""}${past?"":`<button type="button" class="btn g sm" data-ckrem="${m.id}">${(D.reminded||{})[m.id+w]?"Reminded":"Remind"}</button>`}<button type="button" class="btn g sm" data-ckf="${m.id}">Fill as ${esc(m.name.split(" ")[0])}</button></div>`).join("")}</section>`:""}</div>`;
  const go2=k=>{CKW=addD(w,7*k);renderPage();};$("#ckp").onclick=()=>go2(-1);$("#ckn").onclick=()=>go2(1);const t=$("#ckt");if(t)t.onclick=()=>{CKW=now;renderPage();};
  $$("[data-ckf]",box).forEach(x=>x.onclick=()=>ckFill(member(x.dataset.ckf),w));
  $$("[data-ckrem]",box).forEach(x=>x.onclick=()=>{D.reminded=D.reminded||{};D.reminded[x.dataset.ckrem+w]=Date.now();ckSave();x.textContent="Reminded";toast("Reminder noted. Real reminders start on your server.");});
  $$("[data-ckr]",box).forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=f.querySelector("input").value.trim();if(!v)return;const c=D.items.find(y=>y.id===f.dataset.ckr);c.reply={text:v,at:Date.now()};ckSave();renderPage();});
  $$("[data-ckrx]",box).forEach(x=>x.onclick=()=>{const c=D.items.find(y=>y.id===x.dataset.ckrx);delete c.reply;ckSave();renderPage();});
  $$("[data-ckm]",box).forEach(x=>x.onclick=()=>{const c=D.items.find(y=>y.id===x.dataset.ckm),m=member(c.who),k=D.items.indexOf(c);menu(x,[{label:"Make a to-do for "+m.name.split(" ")[0],icon:"check",run:()=>todoDlg(null,{who:m.id})},{label:"Copy the text",icon:"copy",run:()=>copyText(ckText(c),"Check-in")},{label:"Edit as "+m.name.split(" ")[0]+" (preview)",icon:"edit",run:()=>ckFill(m,c.week,c)},"-",
    {label:"Delete",icon:"trash",danger:true,run:()=>{D.items.splice(k,1);ckSave();renderPage();toast("Check-in deleted",{label:"Undo",run:()=>{ckNow().items.splice(k,0,c);ckSave();renderPage();}});}}]);});
}
/* ---------- Staff: one card per employee (doc wsf/main). A record for Karim only — a staff card is not a login. ---------- */
const SFST=[["active","Active"],["test","On test"],["paused","Paused"],["left","Left"]],SFKIND=[["full","Full time"],["part","Part time"],["free","Freelance"],["intern","Intern"]];
let _sfP=null,SFF={tab:"all",biz:"",q:""};
const sfNow=()=>{const d=DS.docs[SF];if(!d||typeof d!=="object")return{people:[]};if(!Array.isArray(d.people))d.people=[];return d;};
function sfDoc(){return _sfP||(_sfP=getDoc(SF).then(d=>{if(!d||typeof d!=="object")DS.docs[SF]={people:[]};return sfNow();}));}
const sfSave=()=>{saveDoc(SF);renderSide();};
const sfLabel=k=>(SFST.find(x=>x[0]===k)||SFST[0])[1];
/* people on test whose test period ends within 7 days, or is already over */
const sfDue=()=>sfNow().people.filter(p=>p.status==="test"&&p.testEnd&&dDiff(p.testEnd)<=7);
function sfSince(d){if(!d)return"";const a=dAt(d),n=new Date();let m=(n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth();if(n.getDate()<a.getDate())m--;if(dDiff(d)>0)return"Starts "+dNice(d);
  const y=Math.floor(m/12),r=m%12;return"Since "+a.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+(m<1?"":" · "+(y?y+" yr"+(y>1?"s":""):"")+(y&&r?" ":"")+(r?r+" mo":""));}
function sfTest(p){if(p.status!=="test"||!p.testEnd)return null;const n=dDiff(p.testEnd);return n<0?["late","Test ended "+(n===-1?"yesterday":-n+" days ago")+" — decide"]:n<=7?["warn","Test ends "+(n===0?"today":n===1?"tomorrow":"in "+n+" days")]:["","Test until "+dAt(p.testEnd).toLocaleDateString("en-GB",{day:"numeric",month:"short"})];}
const waLink=ph=>{const d=String(ph||"").replace(/[^\d+]/g,"").replace(/^\+/,"").replace(/^00/,"");return d.length>=8?"https://wa.me/"+(d[0]==="0"?"212"+d.slice(1):d):null;};
function sfSet(p,st){p.status=st;p.updated=Date.now();if(st==="left"&&!p.end)p.end=todayS();if(st!=="left")delete p.end;sfSave();renderPage();toast(p.name+" is now "+sfLabel(st).toLowerCase());}
async function sfDelete(p){const L=sfNow().people,k=L.indexOf(p);if(k<0)return;L.splice(k,1);sfSave();renderPage();const o=await txPut("staff",p,p.name,p.role||"",{pos:k});toast("Card moved to Trash",{label:"Undo",run:()=>txRestore(o)});}
function sfMenu(p,anchor){menu(anchor,[{label:"Open",icon:"idcard",run:()=>staffView(p)},{label:"Edit",icon:"edit",run:()=>staffDlg(p)},"-",...SFST.filter(x=>x[0]!==p.status).map(([k,l])=>({label:"Mark as "+l.toLowerCase(),icon:k==="active"?"tick":k==="test"?"clock":k==="paused"?"clock":"x",run:()=>sfSet(p,k)})),"-",{label:"Delete card",icon:"trash",danger:true,run:()=>sfDelete(p)}]);}
function staffDlg(p,pre={}){
  const v=p||{name:"",role:"",status:"test",kind:"full",biz:[],phone:"",email:"",city:"",pay:"",start:todayS(),testEnd:"",user:null,notes:"",docs:[],...pre},isNew=!p;let st=v.status,photo=v.photo||null,ps=v.paySch||null;
  const dl=dialog({title:isNew?"New staff card":"Edit card",ok:isNew?"Create card":"Save",cls:"wide",
    body:`<div class="field"><span>Profile photo</span><div class="sfpu"><span id="sfpv">${sfAv({...v,photo:v.photo},56)}</span><button type="button" class="btn g sm" id="sfpb">${ic("upload",14)}${v.photo?"Change the photo":"Upload a photo"}</button><button type="button" class="btn g sm" id="sfpx"${v.photo?"":" hidden"} style="color:var(--danger)">${ic("trash",14)}Remove</button><input type="file" id="sfpf" accept="image/*" hidden></div></div>
      <div class="frow"><label class="field"><span>Full name</span><input class="in" name="x" maxlength="80" autocomplete="off" value="${esc(v.name)}"></label>
        <label class="field"><span>Job</span><input class="in" name="ro" maxlength="80" autocomplete="off" placeholder="e.g. Confirmation agent, Designer" value="${esc(v.role||"")}"></label></div>
      <div class="field"><span>Status</span><div class="seg" data-seg role="group" aria-label="Status">${SFST.map(([k,l])=>`<button type="button" data-v="${k}" class="${st===k?"on":""}">${l}</button>`).join("")}</div></div>
      <div class="frow"><label class="field"><span>Start date</span><input class="in" type="date" name="d" value="${esc(v.start||"")}"></label>
        <label class="field" data-te><span>Test period ends</span><input class="in" type="date" name="te" value="${esc(v.testEnd||"")}"><small>You get a reminder 7 days before</small></label></div>
      <div class="frow"><label class="field"><span>Contract</span><select class="in" name="k">${SFKIND.map(([k,l])=>`<option value="${k}"${v.kind===k?" selected":""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Pay</span><input class="in" name="pay" maxlength="60" autocomplete="off" placeholder="e.g. 4 000 DH / month" value="${esc(v.pay||"")}"></label></div>
      <div class="frow"><label class="field"><span>Paid</span><select class="in" name="pe"><option value="">No pay reminder</option>${SFPAY.map(([k,l])=>`<option value="${k}"${ps&&ps.ev===k?" selected":""}>${l}</option>`).join("")}</select><span class="sfpn" data-pn${ps&&ps.ev==="n"?"":" hidden"}><input class="in" name="pn" type="number" min="1" max="365" inputmode="numeric" value="${esc(ps&&ps.n||"")}" aria-label="Number of days"><span>days</span></span></label>
        <label class="field" data-pf${ps?"":" hidden"}><span>Next pay day</span><input class="in" type="date" name="pf" value="${esc(ps?payDue({...v,status:"active"})||ps.from:"")}"><small>Home reminds you before each pay day.</small></label></div>
      <div class="frow"><label class="field"><span>Phone</span><input class="in" name="ph" maxlength="30" autocomplete="off" inputmode="tel" placeholder="06 00 00 00 00" value="${esc(v.phone||"")}"></label>
        <label class="field"><span>E-mail</span><input class="in" name="em" maxlength="120" autocomplete="off" inputmode="email" value="${esc(v.email||"")}"></label></div>
      <div class="frow"><label class="field"><span>City</span><input class="in" name="ci" maxlength="60" autocomplete="off" value="${esc(v.city||"")}"></label>
</div>
      ${bizList().length?`<div class="field"><span>Works for</span><div class="clist">${bizList().map(b=>`<label class="crow"><input type="checkbox" name="b" value="${b.id}"${(v.biz||[]).includes(b.id)?" checked":""}><span class="bi" style="${bvars(b.color)};width:28px;height:28px;border-radius:8px;font-size:12px">${esc(b.name.charAt(0).toUpperCase())}</span><span>${esc(b.name)}</span></label>`).join("")}</div></div>`:""}
      <label class="field"><span>Notes</span><textarea class="in" name="n" maxlength="3000" placeholder="Strong points, things to follow, agreements…">${esc(v.notes||"")}</textarea></label>`,
    onOk:s=>{const name=$("[name=x]",s).value.trim();if(!name){$("[name=x]",s).focus();toast("Write the name");return false;}
      const nv={name,role:$("[name=ro]",s).value.trim(),status:st,kind:$("[name=k]",s).value,biz:$$("[name=b]:checked",s).map(x=>x.value),phone:$("[name=ph]",s).value.trim(),email:$("[name=em]",s).value.trim(),city:$("[name=ci]",s).value.trim(),pay:$("[name=pay]",s).value.trim(),
        start:$("[name=d]",s).value||"",testEnd:st==="test"?$("[name=te]",s).value||"":"",user:p?p.user||null:null,notes:$("[name=n]",s).value.trim(),updated:Date.now()};if(photo)nv.photo=photo;
      const pe=$("[name=pe]",s).value,pf=$("[name=pf]",s).value,pn=+$("[name=pn]",s).value;
      if(pe){if(!pf){$("[name=pf]",s).focus();toast("Choose the next pay day");return false;}if(pe==="n"&&!(pn>=1&&pn<=365)){$("[name=pn]",s).focus();toast("Write how many days, from 1 to 365");return false;}
        const old=p&&p.paySch,cur=old&&payDue(p);nv.paySch={ev:pe,...(pe==="n"?{n:pn}:{}),from:pf};if(old&&old.ev===pe&&(pe!=="n"||old.n===pn)&&cur===pf)nv.paySch=old;else nv.paid={};}
      if(st==="left"){nv.end=(p&&p.end)||todayS();}
      if(isNew)sfNow().people.push({id:uid(),c:sfNow().people.length%MTINT.length,docs:[],created:Date.now(),...nv});else{if(st!=="left")delete p.end;if(!photo)delete p.photo;if(!nv.paySch){delete p.paySch;delete p.paid;}Object.assign(p,nv);}
      sfSave();renderPage();toast(isNew?"Card created":"Saved");}});
  const te=$("[data-te]",dl),setS=()=>{te.style.visibility=st==="test"?"visible":"hidden";$$("[data-seg] button",dl).forEach(y=>y.classList.toggle("on",y.dataset.v===st));};setS();
  $$("[data-seg] button",dl).forEach(x=>x.onclick=()=>{st=x.dataset.v;setS();});
  const pv=()=>{$("#sfpv",dl).innerHTML=sfAv({...v,name:$("[name=x]",dl).value||v.name,photo},56);$("#sfpb",dl).lastChild.textContent=photo?"Change the photo":"Upload a photo";$("#sfpx",dl).hidden=!photo;};
  $("#sfpb",dl).onclick=()=>$("#sfpf",dl).click();
  $("#sfpf",dl).onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(!/^image\//.test(f.type)){toast("Choose an image");return;}$("#sfpb",dl).disabled=true;const r=await LEG.storeImage(f);$("#sfpb",dl).disabled=false;if(!r)return;photo=r;pv();};
  $("#sfpx",dl).onclick=()=>{photo=null;pv();};
  const pe=$("[name=pe]",dl),pfx=()=>{$("[data-pf]",dl).hidden=!pe.value;$("[data-pn]",dl).hidden=pe.value!=="n";if(pe.value&&!$("[name=pf]",dl).value){const T=todayS();$("[name=pf]",dl).value=pe.value==="month"?mEnd(T.slice(0,7)):addD(T,pe.value==="n"?(+$("[name=pn]",dl).value||7):payDays({ev:pe.value}));}};pe.onchange=pfx;
}
function staffView(p){
  const dl=dialog({title:p.name,sub:p.role||"",ok:null,cls:"wide",body:`<div id="sfb" style="display:flex;flex-direction:column;gap:20px"></div>`});
  const paint=()=>{const box=$("#sfb",dl),bz=(p.biz||[]).map(id=>M().biz.find(b=>b.id===id)).filter(Boolean),t=sfTest(p),u=p.user&&member(p.user),wa=waLink(p.phone);p.docs=p.docs||[];
    const D=(l,v)=>v?`<div><dt>${l}</dt><dd>${v}</dd></div>`:"";
    box.innerHTML=`<div class="sfhead">${sfAv(p,48)}<div class="chips" style="display:flex;gap:6px;flex-wrap:wrap;flex:1"><span class="badge sf-${p.status}">${sfLabel(p.status)}</span>${(p.tags||[]).map(t=>`<span class="badge b" style="${bvars(t.c)}">${esc(t.x)}</span>`).join("")}${bz.map(b=>`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`).join("")}${u?`<span class="badge">${ic("users",12)}Has an account</span>`:""}${t&&t[0]?`<span class="badge ${t[0]==="late"?"sf-left":"sf-test"}">${ic("clock",12)}${t[1]}</span>`:""}</div></div>
      ${p.phone||p.email?`<div class="sfacts">${p.phone?`<a class="btn g sm" href="tel:${esc(p.phone.replace(/\s/g,""))}">${ic("phone",14)}Call</a>`:""}${wa?`<a class="btn g sm" href="${wa}" target="_blank" rel="noopener">${ic("send",14)}WhatsApp</a>`:""}${p.email?`<a class="btn g sm" href="mailto:${esc(p.email)}">${ic("mail",14)}E-mail</a>`:""}</div>`:""}
      <dl class="dgrid" style="margin:0">${D("Phone",esc(p.phone||""))}${D("E-mail",esc(p.email||""))}${D("Start",p.start?esc(sfSince(p.start)):"")}${D("Test period",p.status==="test"&&p.testEnd?esc("Until "+dAt(p.testEnd).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})):"")}${D("Left on",p.status==="left"&&p.end?esc(dAt(p.end).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})):"")}${D("Contract",esc((SFKIND.find(x=>x[0]===p.kind)||["",""])[1]))}${D("Pay",esc(p.pay||""))}${D("Paid",payOk(p)?esc(payLabel(p.paySch))+(payDue(p)?" · next "+esc(dShort(payDue(p))):""):"")}${D("City",esc(p.city||""))}</dl>
      <label class="field"><span>Notes</span><textarea class="in" id="sfn" style="min-height:96px" maxlength="3000" placeholder="Strong points, things to follow, agreements…">${esc(p.notes||"")}</textarea></label>
      <div class="field"><span>Documents</span><div>${p.docs.map(f=>`<div class="srow"><span class="ltile ext-b">${esc(extOf(f.name))}</span><span class="tx"><b>${esc(f.name)}</b><span>${fmtSize(f.size)} · added ${ago(f.added)}</span></span><button type="button" class="ib sm" data-dd="${f.id}" aria-label="Download ${esc(f.name)}" title="Download">${ic("download")}</button><button type="button" class="ib sm" data-dx="${f.id}" aria-label="Remove ${esc(f.name)}">${ic("x")}</button></div>`).join("")}</div>
        <div><button type="button" class="btn g sm" id="sfup">${ic("plus",14)}Add a document</button><input type="file" id="sffile" multiple hidden></div><small>Contract, ID copy, CV… PDF or images, up to 20 MB each.</small></div>
      <div class="mfoot"><button type="button" class="btn g" data-del style="color:var(--danger)">${ic("trash",14)}Delete</button><span style="flex:1"></span><button type="button" class="btn g" data-ed>${ic("edit",14)}Edit</button><button type="button" class="btn p" data-cl>Done</button></div>`;
    $("#sfn",box).oninput=e=>{p.notes=e.target.value;saveDoc(SF);};
    $("#sfup",box).onclick=()=>$("#sffile",box).click();
    $("#sffile",box).onchange=async e=>{const files=[...e.target.files];if(!files.length)return;const a=await LEG.assetsNS();if(!a){toast("Files save only when the workspace is opened from your Claude account");return;}let ok=0,bad=0;
      for(const f of files){if(f.size>20*1048576){toast("“"+f.name+"” is over 20 MB");bad++;continue;}try{const up=await a.upload(f);p.docs.push({id:uid(),aid:up.id,name:f.name,size:f.size,type:f.type||"",added:Date.now()});ok++;saveDoc(SF);}catch(err){bad++;}}
      paint();toast(ok?(ok===1?"Document added":ok+" documents added")+(bad?" · "+bad+" not accepted":""):"That kind of file can't be stored here. Use PDF or images.");};
    $$("[data-dd]",box).forEach(x=>x.onclick=()=>{const f=p.docs.find(y=>y.id===x.dataset.dd);if(f)downloadAsset(f,f.name,"Document");});
    $$("[data-dx]",box).forEach(x=>x.onclick=()=>{p.docs=p.docs.filter(y=>y.id!==x.dataset.dx);saveDoc(SF);paint();});
    $("[data-del]",box).onclick=()=>{dl._close();sfDelete(p);};$("[data-ed]",box).onclick=()=>{dl._close();staffDlg(p);};$("[data-cl]",box).onclick=()=>{dl._close();renderPage();};};
  paint();setTimeout(()=>{const a=document.activeElement;if(a&&a.id==="sfn")a.blur();},90);
}
/* pay schedule (v100): p.paySch={ev:"month"|"15"|"10"|"week"|"n",n?,from:"YYYY-MM-DD" (first pay day)}, p.paid={"YYYY-MM-DD":ts}.
   Home shows "Pay <name>" before each pay day (month: 10 days before, 15 days: 5, 10 days: 3, week: 2) until "I paid". */
const SFPAY=[["month","Every month"],["15","Every 15 days"],["10","Every 10 days"],["week","Every week"],["n","Every … days"]];
const payDays=s=>s.ev==="15"?15:s.ev==="10"?10:s.ev==="week"?7:s.ev==="n"?Math.max(1,Math.min(365,+s.n||1)):0;
const payLabel=s=>s.ev==="n"?"Every "+payDays(s)+" days":(SFPAY.find(x=>x[0]===s.ev)||["",""])[1];
const payLead=s=>s.ev==="month"?10:s.ev==="15"?5:s.ev==="10"?3:s.ev==="week"?2:Math.max(1,Math.min(10,Math.round(payDays(s)/3)));
function payNth(s,i){if(s.ev==="month"){const d=dAt(s.from),day=d.getDate(),y=d.getFullYear(),m=d.getMonth()+i,last=new Date(y,m+1,0).getDate();return dS(new Date(y,m,Math.min(day,last),12));}return addD(s.from,i*payDays(s));}
const payOk=p=>!!(p&&p.status!=="left"&&p.paySch&&p.paySch.from&&(p.paySch.ev==="month"||payDays(p.paySch)>0));
function payDue(p){if(!payOk(p))return null;const paid=p.paid||{};for(let i=0;i<1200;i++){const d=payNth(p.paySch,i);if(!paid[d])return d;}return null;}
function payAlerts(){return sfNow().people.filter(payOk).map(p=>{const d=payDue(p);if(!d)return null;const n=dDiff(d);return n<=payLead(p.paySch)?{p,d,n}:null;}).filter(Boolean).sort((a,b)=>a.d.localeCompare(b.d)||a.p.name.localeCompare(b.p.name));}
function payNext(){const L=sfNow().people.filter(payOk).map(p=>{const d=payDue(p);return d?{p,d,show:addD(d,-payLead(p.paySch))}:null;}).filter(Boolean).sort((a,b)=>a.show.localeCompare(b.show));return L[0]||null;}
/* staff photo + custom badges (v98): p.photo = stored image ({aid} or {src}), p.tags=[{x,c}] */
const sfAv=(p,n)=>p.photo&&asrc(p.photo)?`<span class="sfph" style="width:${n}px;height:${n}px"><img src="${esc(asrc(p.photo))}" alt=""></span>`:mav(p,n);
function sfTop(p){const tg=Array.isArray(p.tags)?p.tags:[];
  return `<div class="sftop"><span class="badge sf-${p.status}">${sfLabel(p.status)}</span>${tg.map((t,i)=>`<button type="button" class="badge b" style="${bvars(t.c)}" data-sfg="${p.id}" data-i="${i}" title="Edit this badge">${esc(t.x)}</button>`).join("")}${tg.length<4?`<button type="button" class="vbnp sfga" data-sfga="${p.id}">${ic("plus",12)}Badge</button>`:""}</div>`;}
function sfCard(p){const bz=(p.biz||[]).map(id=>M().biz.find(b=>b.id===id)).filter(Boolean),t=sfTest(p);
  return `<article class="card sfc">${sfTop(p)}<div class="sft">${sfAv(p,40)}<div class="who"><button type="button" class="sfname" data-sfo="${p.id}">${esc(p.name)}</button><span class="role">${esc(p.role||"No job written")}</span></div><button type="button" class="ib sm" data-sfm="${p.id}" aria-label="Actions for ${esc(p.name)}">${ic("dots")}</button></div>
    ${bz.length?`<div class="chips">${bz.map(b=>`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`).join("")}</div>`:""}
    <div class="facts">${t?`<div class="fact ${t[0]}">${ic("clock",14)}<span>${t[1]}</span></div>`:""}${p.start?`<div class="fact">${ic("calendar",14)}<span>${esc(sfSince(p.start))}</span></div>`:""}${payOk(p)?(()=>{const d=payDue(p),n=d?dDiff(d):null;return d?`<div class="fact${n<0?" late":n<=payLead(p.paySch)?" warn":""}">${ic("wallet",14)}<span>${esc(payLabel(p.paySch))} · ${n<0?"late since "+dShort(d):n===0?"pay today":"next "+dShort(d)}</span></div>`:"";})():""}${p.phone?`<div class="fact">${ic("phone",14)}<span>${esc(p.phone)}</span></div>`:""}${!t&&!p.start&&!p.phone&&!payOk(p)?`<div class="fact"><span>No details yet</span></div>`:""}</div></article>`;}
function bizStaffCard(b){const L=sfNow().people.filter(p=>(p.biz||[]).includes(b.id)&&p.status!=="left");
  return `<section class="card"><div class="ch"><h2>Staff</h2><span class="count">${L.length||""}</span><div class="r"><a class="slink" href="#staff">All staff${ic("right",14)}</a></div></div>
    ${L.map(p=>`<div class="row">${sfAv(p,32)}<span class="tx"><button type="button" class="lgname" data-sfo="${p.id}">${esc(p.name)}</button><span class="meta">${esc(p.role||"")}</span></span><span class="badge sf-${p.status}">${sfLabel(p.status)}</span></div>`).join("")}<button type="button" class="row addrow" id="addSf">${ic("plus",15)}Add a staff card</button></section>`;}
async function pStaff(P){
  topBar(crumb("idcard","Staff"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Staff</h1><p>A card for every person who works with you. It is your own record: a staff card is not a login.</p></div></div><button type="button" class="btn p" id="sfnew">${ic("plus",15)}New card</button></div><div id="sfbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#sfnew").onclick=()=>staffDlg(null,{biz:SFF.biz?[SFF.biz]:[]});
  await sfDoc();const box=$("#sfbody");if(view.a!=="staff"||!box)return;
  const L=sfNow().people,bz=bizList(),n=k=>L.filter(p=>p.status===k).length,due=sfDue();if(SFF.biz&&!bz.some(b=>b.id===SFF.biz))SFF.biz="";
  if(!L.length){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("idcard")}</span><h2>No staff cards yet</h2><p>Create a card for each employee: job, status, start date, test period, phone, documents and your notes.</p><button type="button" class="btn p" id="sfnew2">${ic("plus",15)}New card</button></div></section>`;$("#sfnew2").onclick=()=>staffDlg();return;}
  box.innerHTML=`<div class="grid sfstats">${[["On the team",n("active")+n("test"),"users","active or on test","#E5EFFD","#0A4FB8"],["Active",n("active"),"tick","confirmed","#E3F7EC","#15803D"],["On test",n("test"),"clock","in their test period","#FFF1E5","#C2410C"],["Test ends soon",due.length,"bell",due.length?"decide: keep or stop":"nothing to decide","#FDECEB","#C2302A"]].map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
    <div class="ptabs sftabs" role="tablist" aria-label="Staff by status" style="margin-top:28px">${[["all","All",L.length],...SFST.map(([k,l])=>[k,l,n(k)])].map(([k,l,c])=>`<span class="ptw${SFF.tab===k?" on":""}"><button type="button" class="ptab" role="tab" aria-selected="${SFF.tab===k}" data-sft="${k}">${l}<span class="n">${c}</span></button></span>`).join("")}<span class="sp"></span>
      <div class="sfbar"><input class="in sm" id="sfq" placeholder="Search staff" aria-label="Search staff" style="width:180px" value="${esc(SFF.q)}">${bz.length?`<select class="in sm" id="sfbz" aria-label="Show one business"><option value="">All businesses</option>${bz.map(b=>`<option value="${b.id}"${SFF.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select>`:""}</div></div>
    <div id="sflist" style="margin-top:20px"></div>`;
  const paint=()=>{const q=SFF.q.trim().toLowerCase(),rank={test:0,active:1,paused:2,left:3},F=L.filter(p=>(SFF.tab==="all"||p.status===SFF.tab)&&(!SFF.biz||(p.biz||[]).includes(SFF.biz))&&(!q||[p.name,p.role,p.city,p.phone].some(x=>(x||"").toLowerCase().includes(q))))
      .sort((a,b)=>{const ta=sfTest(a),tb=sfTest(b),ua=ta&&ta[0]?0:1,ub=tb&&tb[0]?0:1;return ua-ub||rank[a.status]-rank[b.status]||a.name.localeCompare(b.name);}),el=$("#sflist");
    el.innerHTML=F.length?`<div class="sfg">${F.map(sfCard).join("")}</div>`:`<section class="card"><div class="empty-box" style="padding:40px 24px"><p>No card matches.</p></div></section>`;
    $$("[data-sfo]",el).forEach(x=>x.onclick=()=>staffView(L.find(p=>p.id===x.dataset.sfo)));$$("[data-sfm]",el).forEach(x=>x.onclick=()=>sfMenu(L.find(p=>p.id===x.dataset.sfm),x));
    const tg=p=>{if(!Array.isArray(p.tags))p.tags=[];return p;},done=()=>{sfSave();paint();};
    $$("[data-sfg]",el).forEach(x=>x.onclick=()=>vbTagDlg(tg(L.find(p=>p.id===x.dataset.sfg)),+x.dataset.i,done));$$("[data-sfga]",el).forEach(x=>x.onclick=()=>vbTagDlg(tg(L.find(p=>p.id===x.dataset.sfga)),null,done));};
  paint();
  $$("[data-sft]",box).forEach(x=>x.onclick=()=>{SFF.tab=x.dataset.sft;$$("[data-sft]",box).forEach(y=>{y.parentNode.classList.toggle("on",y===x);y.setAttribute("aria-selected",y===x);});paint();});
  $("#sfq").oninput=e=>{SFF.q=e.target.value;paint();};const sb=$("#sfbz");if(sb)sb.onchange=()=>{SFF.biz=sb.value;paint();};
  if(view.b){const p=L.find(x=>x.id===view.b);history.replaceState(null,"","#staff");view.b=null;if(p)staffView(p);}
}
/* ---------- Logins: a vault encrypted in the browser (doc wsl/main = {v,salt,iter,iv,ct}).
   AES-GCM 256; the key comes from the master password with PBKDF2-SHA256 (310 000 rounds). The master password and the key only ever live in memory:
   nothing readable is saved, and a reload or 10 minutes without activity locks the vault again. ---------- */
const VIT=310000,VIDLE=6e5;
const LKINDS2=[["web","Website"],["shop","Shopify / store"],["host","Hosting / server"],["domain","Domain"],["mail","E-mail"],["social","Social media"],["ads","Ads account"],["pay","Payment"],["api","API key"],["other","Other"]];
const b64=u=>{let x="";new Uint8Array(u).forEach(c=>x+=String.fromCharCode(c));return btoa(x);},ub64=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
let VK=null,VD=null,VLAST=0,VQ=Promise.resolve(),LGF={q:"",biz:""};
const vHas=()=>{const d=DS.docs[VA];return !!(d&&d.ct&&d.iv&&d.salt);};
async function vKey(pw,salt,iter){const m=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);}
async function vSeal(){const d=DS.docs[VA];if(!d||!VK||!VD)return;const iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},VK,new TextEncoder().encode(JSON.stringify(VD)));
  d.iv=b64(iv);d.ct=b64(ct);d.updated=Date.now();saveDoc(VA,0);}
const vSave=()=>(VQ=VQ.then(vSeal).catch(()=>toast("Couldn't save the vault. Try again.")));
async function vOpen(pw,d){try{const k=await vKey(pw,ub64(d.salt),d.iter||VIT),pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:ub64(d.iv)},k,ub64(d.ct)),v=JSON.parse(new TextDecoder().decode(pt));if(!Array.isArray(v.items))v.items=[];return{k,v};}catch(e){return null;}}
async function vUnlock(pw){const r=await vOpen(pw,DS.docs[VA]);if(!r)return false;VK=r.k;VD=r.v;VLAST=Date.now();return true;}
async function vCreate(pw){const salt=crypto.getRandomValues(new Uint8Array(16));VK=await vKey(pw,salt,VIT);VD={items:[]};DS.docs[VA]={v:1,salt:b64(salt),iter:VIT,created:Date.now()};VLAST=Date.now();await vSave();}
async function vRekey(pw){const salt=crypto.getRandomValues(new Uint8Array(16)),k=await vKey(pw,salt,VIT),d=DS.docs[VA];VK=k;d.salt=b64(salt);d.iter=VIT;await vSave();}
function vLock(say){if(!VK)return;VK=null;VD=null;$$(".scrim").forEach(x=>{if(x.querySelector("[data-vault]")&&x._close)x._close();});if(say)toast("Logins locked");if(view.a==="logins"||view.a==="b")renderPage();renderSide();}
async function vRemote(){/* the vault changed on another device */const d=DS.docs[VA];
  if(VK){let ok=false;if(d&&d.ct){try{const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:ub64(d.iv)},VK,ub64(d.ct));VD=JSON.parse(new TextDecoder().decode(pt));if(!Array.isArray(VD.items))VD.items=[];ok=true;}catch(e){}}if(!ok){VK=null;VD=null;}}
  if((view.a==="logins"||view.a==="b")&&!$(".scrim")&&!$("#page").contains(document.activeElement))renderPage();}
["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{if(VK)VLAST=Date.now();},true));
setInterval(()=>{if(VK&&Date.now()-VLAST>VIDLE)vLock(true);},15000);
const pwScore=p=>{if(p.length<8)return["Too short — use 8 characters or more","bad"];const k=[/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].filter(r=>r.test(p)).length;return p.length>=14||(p.length>=11&&k>=3)?["Strong","ok"]:["OK — a longer one is safer",""];};
const genPass=()=>{const A="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?-_",u=crypto.getRandomValues(new Uint32Array(20));return [...u].map(x=>A[x%A.length]).join("");};
const lgHost=u=>{try{return new URL(normUrl(u)).hostname.replace(/^www\./,"");}catch(e){return u||"";}};
function masterDlg(change){
  const dl=dialog({title:change?"Change master password":"Create your master password",sub:change?"Your logins are encrypted again with the new password.":"One password opens all your logins. Choose one you will remember: it is not saved anywhere, so nobody can send it back to you.",ok:change?"Change it":"Create the vault",
    body:`<span data-vault hidden></span>${change?`<label class="field"><span>Current master password</span><input class="in" type="password" name="p0" autocomplete="current-password"></label>`:""}
      <label class="field"><span>${change?"New master password":"Master password"}</span><input class="in" type="password" name="p1" autocomplete="new-password"><small class="pwst" id="pwst">8 characters or more</small></label>
      <label class="field"><span>Type it again</span><input class="in" type="password" name="p2" autocomplete="new-password"></label>
      ${change?"":`<label class="crow"><input type="checkbox" name="ok"><span>I understand<small>If I forget this password, my logins cannot be recovered</small></span></label>`}`,
    onOk:s=>{const p1=$("[name=p1]",s).value,p2=$("[name=p2]",s).value;
      if(p1.length<8){toast("Use 8 characters or more");$("[name=p1]",s).focus();return false;}if(p1!==p2){toast("The two passwords are not the same");$("[name=p2]",s).focus();return false;}
      if(!change&&!$("[name=ok]",s).checked){toast("Tick “I understand” first");return false;}
      (async()=>{if(change){const r=await vOpen($("[name=p0]",s).value,DS.docs[VA]);if(!r){toast("The current master password is wrong");$("[name=p0]",s).focus();return;}await vRekey(p1);toast("Master password changed");}
        else{await vCreate(p1);toast("Vault created");}s._close();renderPage();})();return false;}});
  const st=$("#pwst",dl);$("[name=p1]",dl).oninput=e=>{const [l,c]=pwScore(e.target.value);st.textContent=l;st.className="pwst "+c;};
}
function loginDlg(e,pre={}){
  if(!VK){go("logins");return;}
  const v=e||{name:"",kind:"web",url:"",user:"",pass:"",note:"",biz:null,share:[],...pre},isNew=!e;
  const dl=dialog({title:isNew?"New login":"Edit login",ok:isNew?"Save login":"Save",
    body:`<span data-vault hidden></span><label class="field"><span>Name</span><input class="in" name="x" maxlength="80" autocomplete="off" placeholder="e.g. Shopify — Eclat, o2switch, Meta Ads" value="${esc(v.name)}"></label>
      <div class="frow"><label class="field"><span>Type</span><select class="in" name="k">${LKINDS2.map(([k,l])=>`<option value="${k}"${v.kind===k?" selected":""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Business</span><select class="in" name="b"><option value="">No business</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label></div>
      <label class="field"><span>Link</span><input class="in" name="u" maxlength="300" autocomplete="off" placeholder="admin.shopify.com/store/…" value="${esc(v.url||"")}"></label>
      <label class="field"><span>Username or e-mail</span><input class="in" name="us" maxlength="160" autocomplete="off" value="${esc(v.user||"")}"></label>
      <div class="field"><span>Password</span><div class="pwrow"><input class="in" name="pw" type="password" maxlength="400" autocomplete="new-password" aria-label="Password" value="${esc(v.pass||"")}"><button type="button" class="btn g" data-show>${ic("eye",15)}Show</button><button type="button" class="btn g" data-gen>Generate</button></div></div>
      <label class="field"><span>Notes</span><textarea class="in" name="n" maxlength="3000" placeholder="Backup codes, PIN, security answers… also encrypted">${esc(v.note||"")}</textarea></label>
      ${isNew?"":`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Delete</button>`}`,
    onOk:s=>{if(!VK){toast("Logins are locked. Unlock them and try again.");return;}const name=$("[name=x]",s).value.trim();if(!name){$("[name=x]",s).focus();toast("Give it a name");return false;}
      const nv={name,kind:$("[name=k]",s).value,biz:$("[name=b]",s).value||null,url:$("[name=u]",s).value.trim(),user:$("[name=us]",s).value.trim(),pass:$("[name=pw]",s).value,note:$("[name=n]",s).value.trim(),share:v.share||[],updated:Date.now()};
      if(isNew)VD.items.push({id:uid(),created:Date.now(),...nv});else Object.assign(e,nv);vSave();renderPage();toast(isNew?"Login saved":"Saved");}});
  const pw=$("[name=pw]",dl),sh=$("[data-show]",dl);sh.onclick=()=>{const on=pw.type==="password";pw.type=on?"text":"password";sh.lastChild.textContent=on?"Hide":"Show";};
  $("[data-gen]",dl).onclick=()=>{pw.value=genPass();pw.type="text";sh.lastChild.textContent="Hide";};
  const del=$("[data-del]",dl);if(del)del.onclick=()=>{dl._close();loginDelete(e);};
}
function loginDelete(e){if(!VD)return;const k=VD.items.indexOf(e);if(k<0)return;VD.items.splice(k,1);vSave();renderPage();toast("Login deleted",{label:"Undo",run:()=>{if(!VD)return;VD.items.splice(Math.min(k,VD.items.length),0,e);vSave();renderPage();}});}
function loginRow(e,mini){const b=e.biz&&M().biz.find(x=>x.id===e.biz),sh=(e.share||[]).map(member).filter(Boolean);
  return `<div class="row lgr"><span class="ltile lt"${b?` style="${bvars(b.color)}"`:""} aria-hidden="true">${esc((e.name||"?").trim().charAt(0).toUpperCase())}</span>
    <span class="tx"><button type="button" class="lgname" data-le="${e.id}">${esc(e.name)}</button><span class="meta">${esc([e.user,e.url&&lgHost(e.url)].filter(Boolean).join(" · ")||(LKINDS2.find(x=>x[0]===e.kind)||["","Login"])[1])}</span></span>
    ${sh.length&&!mini?mstack(sh,24,3):""}${e.user?`<button type="button" class="ib sm" data-cu="${e.id}" aria-label="Copy the username of ${esc(e.name)}" title="Copy username">${ic("user")}</button>`:""}${e.pass?`<button type="button" class="ib sm" data-cp="${e.id}" aria-label="Copy the password of ${esc(e.name)}" title="Copy password">${ic("key")}</button>`:""}${e.url&&normUrl(e.url)?`<a class="ib sm" href="${esc(normUrl(e.url))}" target="_blank" rel="noopener" aria-label="Open ${esc(e.name)}" title="Open the link">${ic("ext")}</a>`:""}${mini?"":`<button type="button" class="ib sm" data-lm="${e.id}" aria-label="Actions for ${esc(e.name)}">${ic("dots")}</button>`}</div>`;}
function wireLogins(root){const f=id=>VD&&VD.items.find(x=>x.id===id);
  $$("[data-le]",root).forEach(x=>x.onclick=()=>{const e=f(x.dataset.le);if(e)loginDlg(e);});
  $$("[data-cu]",root).forEach(x=>x.onclick=()=>{const e=f(x.dataset.cu);if(e)copyText(e.user,"Username");});
  $$("[data-cp]",root).forEach(x=>x.onclick=()=>{const e=f(x.dataset.cp);if(e)copyText(e.pass,"Password");});
  $$("[data-lm]",root).forEach(x=>x.onclick=()=>{const e=f(x.dataset.lm);if(!e)return;menu(x,[{label:"Edit",icon:"edit",run:()=>loginDlg(e)},{label:"Copy username",icon:"user",run:()=>copyText(e.user||"","Username")},{label:"Copy password",icon:"key",run:()=>copyText(e.pass||"","Password")},
    {label:"Duplicate",icon:"copy",run:()=>{VD.items.push({...clone(e),id:uid(),name:e.name+" (copy)",created:Date.now(),updated:Date.now()});vSave();renderPage();}},"-",{label:"Delete",icon:"trash",danger:true,run:()=>loginDelete(e)}]);});}
function bizLoginsCard(b){const head=`<div class="ch"><h2>Logins</h2>`;
  if(!VK)return `<section class="card">${head}</div><a class="row" href="#logins"><span class="ltile">${ic("lock",16)}</span><span class="tx"><b>${vHas()?"Locked":"Not set up yet"}</b><span class="meta">${vHas()?"Unlock Logins to see the access details of this business":"Create your vault in Logins to keep access details here"}</span></span><span style="color:var(--icon);display:grid">${ic("right",16)}</span></a></section>`;
  const L=VD.items.filter(e=>e.biz===b.id);
  return `<section class="card">${head}<span class="count">${L.length||""}</span><div class="r"><a class="slink" href="#logins">All logins${ic("right",14)}</a></div></div>${L.map(e=>loginRow(e,true)).join("")}<button type="button" class="row addrow" id="addLg">${ic("plus",15)}Add a login</button></section>`;}
async function pLogins(P){
  topBar(crumb("key","Logins"));
  P.innerHTML=`<div class="card"><div class="empty-box"><p>Opening…</p></div></div>`;
  await getDoc(VA);if(view.a!=="logins")return;
  const head=(desc,btns="")=>`<div class="ph"><div class="grow"><div><h1 class="pt">Logins</h1><p>${desc}</p></div></div>${btns}</div>`;
  if(!window.crypto||!crypto.subtle){P.innerHTML=head("All your access details in one locked place.")+`<section class="card"><div class="empty-box"><span class="tile">${ic("lock")}</span><h2>This browser can't lock the vault</h2><p>Logins need a secure (https) page and a recent browser to encrypt your data.</p></div></section>`;return;}
  if(!vHas()){P.innerHTML=head("All your access details in one locked place.")+`<section class="card"><div class="empty-box"><span class="tile">${ic("key")}</span><h2>Create your vault</h2><p>Choose one master password. Everything you save here is encrypted with it inside your browser, so it cannot be read without that password.</p><button type="button" class="btn p" id="vnew">Create master password</button></div></section>`;
    $("#vnew").onclick=()=>masterDlg(false);return;}
  if(!VK){P.innerHTML=head("All your access details in one locked place.")+`<section class="card"><form class="empty-box" id="vform"><span class="tile">${ic("lock")}</span><h2>Logins are locked</h2><p>Type your master password to open them.</p>
      <div class="vrow"><input class="in" type="password" id="vpw" autocomplete="current-password" placeholder="Master password" aria-label="Master password"><button type="submit" class="btn p">Unlock</button></div><p class="verr" id="verr" role="alert"></p>
      <button type="button" class="slink" id="vreset">Forgot it? Reset the vault</button></form></section>`;
    const i=$("#vpw");if(innerWidth>900)i.focus();
    $("#vform").onsubmit=async ev=>{ev.preventDefault();if(!i.value)return;const bt=$("#vform button[type=submit]");bt.disabled=true;const ok=await vUnlock(i.value);if(view.a!=="logins")return;if(ok){renderSide();renderPage();}else{bt.disabled=false;$("#verr").textContent="That is not the master password.";i.select();}};
    $("#vreset").onclick=()=>confirmDlg("Reset the vault?","All saved logins are deleted for good. A forgotten master password cannot be recovered, so this is the only way to start again.","Delete everything",()=>{delDoc(VA);VK=null;VD=null;renderPage();});return;}
  const bz=bizList();if(LGF.biz&&LGF.biz!=="none"&&!bz.some(b=>b.id===LGF.biz))LGF.biz="";
  P.innerHTML=head("Unlocked on this device. They lock again after 10 minutes without activity, or when you close the page.",`<button type="button" class="ib" id="vmore" aria-label="Vault options">${ic("dots")}</button><button type="button" class="btn g" id="vlock">${ic("lock",15)}Lock</button><button type="button" class="btn p" id="vadd">${ic("plus",15)}New login</button>`)+
    `<section class="card lgcard"><div class="ch"><h2>All logins</h2><span class="count" id="lgc"></span><div class="r"><input class="in sm" id="lgq" placeholder="Search logins" aria-label="Search logins" style="width:200px" value="${esc(LGF.q)}">${bz.length?`<select class="in sm" id="lgb" aria-label="Show one business" style="width:auto"><option value="">All businesses</option>${bz.map(b=>`<option value="${b.id}"${LGF.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}<option value="none"${LGF.biz==="none"?" selected":""}>No business</option></select>`:""}</div></div><div id="lglist"></div></section>`;
  const paint=()=>{const q=LGF.q.trim().toLowerCase(),L=VD.items.filter(e=>(!q||[e.name,e.user,e.url].some(x=>(x||"").toLowerCase().includes(q)))&&(!LGF.biz||(LGF.biz==="none"?!e.biz||!bz.some(b=>b.id===e.biz):e.biz===LGF.biz))),box=$("#lglist");
    $("#lgc").textContent=VD.items.length?(L.length===VD.items.length?L.length:L.length+" of "+VD.items.length):"";
    if(!VD.items.length){box.innerHTML=`<div class="empty-box"><span class="tile">${ic("key")}</span><h2>No logins yet</h2><p>Add the access of a store, a hosting, an ads account… You copy the username and the password with one click.</p><button type="button" class="btn p" id="vadd2">${ic("plus",15)}New login</button></div>`;$("#vadd2").onclick=()=>loginDlg();return;}
    if(!L.length){box.innerHTML=`<div class="empty-box" style="padding:36px 24px"><p>No login matches.</p></div>`;return;}
    const by=x=>x.slice().sort((a,b)=>a.name.localeCompare(b.name)),groups=[...bz.map(b=>[b.name,by(L.filter(e=>e.biz===b.id))]),["No business",by(L.filter(e=>!e.biz||!bz.some(b=>b.id===e.biz)))]].filter(g=>g[1].length);
    box.innerHTML=groups.map(([n,l])=>`<div class="tgrp">${esc(n)} · ${l.length}</div>`+l.map(e=>loginRow(e)).join("")).join("");wireLogins(box);};
  paint();
  $("#lgq").oninput=e=>{LGF.q=e.target.value;paint();};const lb=$("#lgb");if(lb)lb.onchange=()=>{LGF.biz=lb.value;paint();};
  $("#vadd").onclick=()=>loginDlg(null,{biz:LGF.biz&&LGF.biz!=="none"?LGF.biz:null});$("#vlock").onclick=()=>vLock(true);
  $("#vmore").onclick=e=>menu(e.currentTarget,[{label:"Change master password",icon:"key",run:()=>masterDlg(true)}]);
  if(view.b){const e=VD.items.find(x=>x.id===view.b);history.replaceState(null,"","#logins");view.b=null;if(e)loginDlg(e);}
}
/* ---------- Notebook: notebooks with pages (index wsn/main, page content wsn/<pageId> = block note) + quick notes ---------- */
let _nbP=null;const NBP=id=>"wsn/"+id;
const nbNow=()=>{const d=DS.docs[NBK];if(!d||typeof d!=="object")return{books:[],quick:[]};if(!Array.isArray(d.books))d.books=[];if(!Array.isArray(d.quick))d.quick=[];d.books.forEach(b=>{if(!Array.isArray(b.pages))b.pages=[];});return d;};
function nbDoc(){return _nbP||(_nbP=getDoc(NBK).then(d=>{if(!d||typeof d!=="object")DS.docs[NBK]={books:[],quick:[]};return nbNow();}));}
const nbSave=delay=>saveDoc(NBK,delay);
const nbFind=id=>{for(const b of nbNow().books){const p=b.pages.find(x=>x.id===id);if(p)return{b,p};}return null;};
const lineBlocks=t=>String(t||"").split("\n").map(l=>({id:uid(),type:"text",text:l,html:esc(l)}));
const reId=bl=>clone(bl||[]).map(x=>({...x,id:uid()}));
function nbBookDlg(b){dialog({title:b?"Rename notebook":"New notebook",ok:b?"Save":"Create",body:`<label class="field"><span>Name</span><input class="in" name="x" maxlength="50" placeholder="e.g. Ideas, Devlops, Personal" value="${esc(b?b.name:"")}"></label>`,
  onOk:s=>{const v=$("[name=x]",s).value.trim();if(!v){$("[name=x]",s).focus();return false;}if(b)b.name=v;else nbNow().books.push({id:uid(),name:v,pages:[]});nbSave();renderPage();}});}
function nbNewPage(bid,seed){const D=nbNow();let b=D.books.find(x=>x.id===bid)||D.books[0];if(!b){b={id:uid(),name:"My notebook",pages:[]};D.books.push(b);}
  const p={id:uid(),title:(seed&&seed.title)||"Untitled",created:Date.now(),updated:Date.now()},path=NBP(p.id);b.pages.unshift(p);
  DS.docs[path]={blocks:seed&&seed.blocks?seed.blocks:[]};saveDoc(path);nbSave();return p;}
async function toProjectNote(pid,title,blocks,asPage){const p=proj(pid);if(!p)return null;let pg=asPage?null:p.pages.find(x=>x.kind==="note");
  if(!pg){pg={id:uid(),kind:"note",title:asPage?title:"Notes",created:Date.now()};p.pages.push(pg);}
  const path=PG(pg.id);let d=await getDoc(path);if(!d||!Array.isArray(d.blocks))d={blocks:[]};DS.docs[path]=d;
  if(d.blocks.length===1&&d.blocks[0].type==="text"&&!d.blocks[0].text)d.blocks.length=0;
  blocks.forEach(x=>d.blocks.push(x));saveDoc(path);p.updated=Date.now();save();hlog(p.id,"edit",asPage?"added the page “"+pg.title+"” from the Notebook":"added a quick note to “"+pg.title+"”",{pg:pg.id});renderSide();return{p,pg};}
function pickProjectDlg(title,sub,run){const ps=M().projects.filter(live);if(!ps.length){toast("Create a project first");return;}
  dialog({title,sub,ok:"Send",body:`<label class="field"><span>Project</span><select class="in" name="p">${ps.map(p=>{const b=p.biz&&M().biz.find(x=>x.id===p.biz);return `<option value="${p.id}">${esc(p.name)}${b?" — "+esc(b.name):""}</option>`;}).join("")}</select></label>`,onOk:s=>{run($("[name=p]",s).value);}});}
function nbShareDlg(pg){const L=members();if(!L.length){dialog({title:"Share this page",sub:"You have no users yet. Create them in Team, then share pages with them.",body:"",ok:"Open Team",onOk:()=>{go("team");}});return;}const sh=pg.share||{};
  dialog({title:"Share “"+pg.title+"”",sub:"Only this page is shared, not the whole notebook. Editors can change it, Viewers can only read.",ok:"Save",
    body:`<div>${L.map(m=>`<div class="srow">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span>${esc(m.title||m.email)}</span></span><select class="in sm" data-m="${m.id}" aria-label="Access for ${esc(m.name)}"><option value="">No access</option><option value="viewer"${sh[m.id]==="viewer"?" selected":""}>Viewer</option><option value="editor"${sh[m.id]==="editor"?" selected":""}>Editor</option></select></div>`).join("")}</div>`,
    onOk:s=>{const nw={};$$("[data-m]",s).forEach(x=>{if(x.value)nw[x.dataset.m]=x.value;});if(Object.keys(nw).length)pg.share=nw;else delete pg.share;nbSave();renderPage();toast("Sharing saved");}});}
function quickDlg(n){dialog({title:n?"Edit quick note":"Quick note",ok:n?"Save":"Add",body:`<label class="field"><span>Note</span><textarea class="in" name="x" maxlength="4000" style="min-height:140px" placeholder="An idea, a number, a link…">${esc(n?n.text:"")}</textarea></label>`,
  onOk:s=>{const v=$("[name=x]",s).value.trim();if(!v){$("[name=x]",s).focus();return false;}if(n)n.text=v;else nbNow().quick.unshift({id:uid(),text:v,t:Date.now()});nbSave();view.a==="notebook"?renderPage():toast("Quick note saved",{label:"Open",run:()=>go("notebook/quick")});}});}
function quickMenu(n,anchor){const D=nbNow(),drop=()=>{D.quick=D.quick.filter(x=>x!==n);nbSave();},first=n.text.split("\n")[0].slice(0,60)||"Quick note";
  menu(anchor,[{label:"Edit",icon:"edit",run:()=>quickDlg(n)},{label:"Copy text",icon:"copy",run:()=>copyText(n.text,"Note")},"-",
    {label:"Make it a notebook page",icon:"book",run:()=>{const p=nbNewPage(null,{title:first,blocks:lineBlocks(n.text)});drop();go("notebook/"+p.id);toast("Moved to a page");}},
    {label:"Send to a project",icon:"folder",run:()=>pickProjectDlg("Send to a project","The note is added to the project's first Block note page.",async pid=>{const r=await toProjectNote(pid,first,lineBlocks(n.text),false);if(!r)return;drop();renderPage();toast("Moved to "+r.p.name,{label:"Open",run:()=>go("p/"+r.p.id+"/"+r.pg.id)});})},
    {label:"Make it a to-do",icon:"check",run:()=>{const rest=n.text.split("\n").slice(1).join("\n").trim();todosNow().push({id:uid(),text:n.text.split("\n")[0].slice(0,200),who:null,biz:null,pid:null,due:null,pri:"normal",rep:null,note:rest,done:false,created:Date.now()});tdSave();drop();renderPage();toast("Added to your to-dos",{label:"Open",run:()=>go("todos")});}},"-",
    {label:"Delete",icon:"trash",danger:true,run:()=>{const k=D.quick.indexOf(n);drop();renderPage();toast("Note deleted",{label:"Undo",run:()=>{nbNow().quick.splice(k,0,n);nbSave();renderPage();}});}}]);}
function nbPageMenu(b,p,anchor){const D=nbNow(),path=NBP(p.id);
  menu(anchor,[{label:p.pin?"Unpin":"Pin to the top",icon:"pin",run:()=>{p.pin=!p.pin;if(!p.pin)delete p.pin;nbSave();renderPage();}},
    {label:ptlOn("note",p.id)?"Portal (on)…":"Portal…",icon:"eye",run:()=>portalDlg("note",p.id,p.title)},
    {label:"Duplicate",icon:"copy",run:async()=>{const d=await getDoc(path),np=nbNewPage(b.id,{title:p.title+" (copy)",blocks:reId(d&&d.blocks)});go("notebook/"+np.id);}},
    ...(D.books.length>1?[{label:"Move to another notebook",icon:"move",run:()=>dialog({title:"Move “"+p.title+"”",ok:"Move",body:`<label class="field"><span>Notebook</span><select class="in" name="b">${D.books.filter(x=>x!==b).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></label>`,
      onOk:s=>{const to=D.books.find(x=>x.id===$("[name=b]",s).value);if(!to)return;b.pages=b.pages.filter(x=>x!==p);to.pages.unshift(p);nbSave();renderPage();toast("Moved to "+to.name);}})}]:[]),
    {label:"Copy to a project",icon:"folder",run:()=>pickProjectDlg("Copy to a project","A copy of this page is added to the project as a Block note page.",async pid=>{const d=await getDoc(path),r=await toProjectNote(pid,p.title,reId(d&&d.blocks),true);if(r)toast("Copied to "+r.p.name,{label:"Open",run:()=>go("p/"+r.p.id+"/"+r.pg.id)});})},"-",
    {label:"Delete page",icon:"trash",danger:true,run:()=>{const k=b.pages.indexOf(p);b.pages.splice(k,1);nbSave();let back=false;go("notebook");renderPage();
      toast("Page deleted",{label:"Undo",run:()=>{back=true;b.pages.splice(k,0,p);nbSave();go("notebook/"+p.id);}});setTimeout(()=>{if(!back)delDoc(path);},15000);}}]);}
function nbBookMenu(b,anchor){const D=nbNow(),k=D.books.indexOf(b);
  menu(anchor,[{label:"Rename",icon:"edit",run:()=>nbBookDlg(b)},...(k>0?[{label:"Move up",icon:"left",run:()=>{D.books.splice(k,1);D.books.splice(k-1,0,b);nbSave();renderPage();}}]:[]),"-",
    {label:"Delete notebook",icon:"trash",danger:true,run:()=>confirmDlg("Delete “"+b.name+"”?",b.pages.length?"Its "+b.pages.length+" page"+(b.pages.length===1?"":"s")+" will be deleted too. This cannot be undone.":"This notebook is empty.","Delete",()=>{b.pages.forEach(p=>delDoc(NBP(p.id)));D.books.splice(k,1);nbSave();go("notebook");renderPage();})}]);}
async function pNotebook(P){
  topBar(crumb("book","Notebook"));LEGCUR=null;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Notebook</h1><p>Your own notes, in notebooks with pages. Quick notes catch an idea in two seconds.</p></div></div><button type="button" class="btn g" id="nq">${ic("spark",15)}Quick note</button><button type="button" class="btn p" id="npg">${ic("plus",15)}New page</button></div><div id="nbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#nq").onclick=()=>quickDlg();
  await nbDoc();const box=$("#nbody");if(view.a!=="notebook"||!box)return;
  const D=nbNow(),sel=view.b||"",wide=innerWidth>900,all=D.books.flatMap(b=>b.pages.map(p=>({b,p})));
  let cur=sel&&sel!=="quick"?nbFind(sel):null;if(!cur&&sel!=="quick"&&wide)cur=all.slice().sort((x,y)=>(y.p.updated||0)-(x.p.updated||0))[0]||null;
  const quick=!cur&&(sel==="quick"||wide);
  $("#npg").onclick=()=>{const p=nbNewPage(cur?cur.b.id:null);go("notebook/"+p.id);setTimeout(()=>{const t=$("#nbt");if(t){t.focus();t.select();}},80);};
  const pgRow=p=>`<a class="row irow${cur&&cur.p===p?" on":""}" href="#notebook/${p.id}"${cur&&cur.p===p?' aria-current="true"':""}><span class="ltile">${ic("note",16)}</span><span class="tx"><b data-nt="${p.id}">${esc(p.title)}</b><span class="meta">${p.updated?"Edited "+ago(p.updated).toLowerCase():""}</span></span>${p.pin?`<span class="pinm" title="Pinned">${ic("pin",14)}</span>`:""}${p.share&&Object.keys(p.share).length?mstack(Object.keys(p.share).map(member).filter(Boolean),20,3):""}</a>`;
  const left=`<section class="card ilist" aria-label="Notebooks"><div class="ch"><h2>Notebooks</h2><span class="count">${all.length} page${all.length===1?"":"s"}</span></div>
      <a class="row irow${quick?" on":""}" href="#notebook/quick"><span class="ltile" style="background:var(--accent-t);color:var(--accent);border-color:transparent">${ic("spark",16)}</span><span class="tx"><b>Quick notes</b><span class="meta">${D.quick.length?D.quick.length+" note"+(D.quick.length===1?"":"s"):"Ideas to sort later"}</span></span></a>
      ${D.books.map(b=>`<div class="tgrp nbg"><span>${esc(b.name)}</span><button type="button" class="ib sm" data-bp="${b.id}" aria-label="New page in ${esc(b.name)}" title="New page">${ic("plus")}</button><button type="button" class="ib sm" data-bm="${b.id}" aria-label="Actions for ${esc(b.name)}">${ic("dots")}</button></div>
        ${b.pages.length?b.pages.slice().sort((x,y)=>(!!y.pin)-(!!x.pin)).map(pgRow).join(""):`<div class="row" style="color:var(--muted);font-size:12.5px">No pages yet</div>`}`).join("")}
      <button type="button" class="row addrow" id="nbook">${ic("plus",15)}New notebook</button></section>`;
  const right=cur?`<section class="card ithread" aria-label="Page ${esc(cur.p.title)}"><div class="ch"><a class="ib sm iback" href="#notebook" aria-label="Back to the notebooks">${ic("left")}</a><input class="nbt" id="nbt" maxlength="120" value="${esc(cur.p.title)}" aria-label="Page title" placeholder="Untitled">
        <div class="r"><span class="count" id="nbe">${esc(cur.b.name)}${cur.p.updated?" · edited "+ago(cur.p.updated).toLowerCase():""}</span>${cur.p.share?mstack(Object.keys(cur.p.share).map(member).filter(Boolean),24,3):""}${ptlOn("note",cur.p.id)?`<button type="button" class="badge ptlb" id="nbptl">${ic("eye",12)}Portal on</button>`:""}<button type="button" class="ib sm" id="npm" aria-label="Page actions">${ic("dots")}</button></div></div>
      <div id="pbody" class="leg nbed"></div></section>`
    :quick?`<section class="card ithread" aria-label="Quick notes"><div class="ch"><a class="ib sm iback" href="#notebook" aria-label="Back to the notebooks">${ic("left")}</a><h2>Quick notes</h2><span class="count">${D.quick.length||""}</span></div>
      <form class="qadd" id="qf" style="border-top:0">${ic("plus",15)}<input id="qin" maxlength="1000" placeholder="Write a quick note and press Enter" aria-label="New quick note"></form>
      ${D.quick.length?D.quick.map(n=>`<div class="row td"><span class="tx"><button type="button" class="qtext" data-qe="${n.id}">${esc(n.text)}</button><span class="tdm"><span class="tdue">${ic("clock",13)}${ago(n.t)}</span></span></span><button type="button" class="ib sm" data-qm="${n.id}" aria-label="Actions for this note" style="margin-top:-5px">${ic("dots")}</button></div>`).join("")
        :`<div class="empty-box" style="padding:40px 24px"><span class="tile">${ic("spark")}</span><h2>No quick notes</h2><p>Write an idea here now. Later you can turn it into a page, a to-do, or send it to a project.</p></div>`}</section>`:"";
  box.innerHTML=`<div class="inbox nbk${sel?" has-th":""}">${left}${right}</div>`;
  $("#nbook").onclick=()=>nbBookDlg();
  $$("[data-bp]",box).forEach(x=>x.onclick=()=>{const p=nbNewPage(x.dataset.bp);go("notebook/"+p.id);setTimeout(()=>{const t=$("#nbt");if(t){t.focus();t.select();}},80);});
  $$("[data-bm]",box).forEach(x=>x.onclick=()=>nbBookMenu(D.books.find(b=>b.id===x.dataset.bm),x));
  if(cur){const p=cur.p,path=NBP(p.id),pb=$("#pbody"),tok=pb._tok=uid();pb.innerHTML=`<div class="empty-box"><p>Opening…</p></div>`;
    LEGCUR={p:{id:"_nb"},pg:{id:p.id,path,title:p.title},touch:()=>{p.updated=Date.now();nbSave(1500);const e=$("#nbe");if(e)e.textContent=cur.b.name+" · edited just now";}};
    getDoc(path).then(d=>{if(pb._tok!==tok||!document.contains(pb))return;if(!d||!Array.isArray(d.blocks)){d=LEG.blank.note();DS.docs[path]=d;saveDoc(path);}LEG.renderNote(LEGCUR.p,LEGCUR.pg,DS.docs[path]);});
    const t=$("#nbt");t.oninput=()=>{p.title=t.value.trim()||"Untitled";p.updated=Date.now();LEGCUR.pg.title=p.title;const r=$(`[data-nt="${p.id}"]`);if(r)r.textContent=p.title;nbSave(800);};
    t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();const x=$("#pbody .tx");if(x)x.focus();}};
    $("#npm").onclick=e=>nbPageMenu(cur.b,p,e.currentTarget);const nbp=$("#nbptl");if(nbp)nbp.onclick=()=>portalDlg("note",p.id,p.title);}
  else if(quick){$("#qf").onsubmit=e=>{e.preventDefault();const i=$("#qin"),v=i.value.trim();if(!v)return;D.quick.unshift({id:uid(),text:v,t:Date.now()});nbSave();renderPage();setTimeout(()=>{const n=$("#qin");if(n)n.focus();},40);};
    $$("[data-qe]",box).forEach(x=>x.onclick=()=>quickDlg(D.quick.find(n=>n.id===x.dataset.qe)));
    $$("[data-qm]",box).forEach(x=>x.onclick=()=>quickMenu(D.quick.find(n=>n.id===x.dataset.qm),x));}
}
/* ---------- Calendar + meetings (doc wsc/main). Events, meetings with people (answers, notes, decisions -> to-dos), to-do deadlines. ---------- */
const CREPS={daily:"Every day",weekly:"Every week",monthly:"Every month",yearly:"Every year"};
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"],WDS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const addD=(s,n)=>{const d=dAt(s);d.setDate(d.getDate()+n);return dS(d);};
const dGap=(a,b)=>Math.round((dAt(b)-dAt(a))/864e5);
const tMin=t=>{if(!t)return 0;const a=t.split(":").map(Number);return a[0]*60+(a[1]||0);};
const minT=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const wkStart=s=>addD(s,-((dAt(s).getDay()+6)%7));
const newEv=o=>({id:uid(),kind:"event",title:"",start:todayS(),end:null,t1:"",t2:"",rep:null,biz:null,who:[],rsvp:{},place:"",note:"",mnotes:"",dec:[],created:Date.now(),...o});
let _calP=null,CAV={mode:null,date:null,todos:true,biz:""};const CHP=44;
function calDoc(){return _calP||(_calP=(async()=>{let d=await getDoc(CA);if(!d||typeof d!=="object")d={};if(!Array.isArray(d.events))d.events=[];DS.docs[CA]=d;
  const I=await inboxDoc();let ch=0;/* meetings sent from the Inbox before the calendar existed become events */
  I.items.forEach(i=>{if(i.kind!=="meeting"||!i.meet||!i.meet.date||i.ev||i.cancel)return;const th=I.threads.find(t=>t.id===i.th);if(!th)return;const rs={};Object.entries(i.react||{}).forEach(([k,v])=>{if(v==="accept"||v==="decline")rs[k]=v;});
    const e=newEv({kind:"meeting",title:i.text,start:i.meet.date,t1:i.meet.time||"",who:th.members.slice(),rsvp:rs,inb:i.id});if(i.sample)e.sample=true;d.events.push(e);i.ev=e.id;ch++;});
  if(ch){saveDoc(CA);saveDoc(IN);}return d;})());}
const calNow=()=>{const d=DS.docs[CA];if(d&&!Array.isArray(d.events))d.events=[];return d||{events:[]};};
const caSave=()=>saveDoc(CA);
const meetRe=i=>{const e=i.ev&&calNow().events.find(x=>x.id===i.ev);return e?(e.rsvp=e.rsvp||{}):(i.react=i.react||{});};
const evPeople=e=>(e.who||[]).map(member).filter(Boolean);
const evBiz=e=>e.biz?M().biz.find(b=>b.id===e.biz):null;
const evTime=e=>e.t1?e.t1+(e.t2?" – "+e.t2:""):"All day";
const evWhen=(e,s)=>{const en=addD(s,Math.max(0,dGap(e.start,e.end||e.start)));return dNice(s)+(en!==s?" → "+dNice(en):"")+" · "+evTime(e);};
function evRsvp(e){const ps=evPeople(e),n=ps.length,r=e.rsvp||{},ac=ps.filter(m=>r[m.id]==="accept").length,de=ps.filter(m=>r[m.id]==="decline").length;
  if(n===1)return ac?["Accepted","ok"]:de?["Declined","bad"]:["No answer","sent"];if(!ac&&!de)return["No answers","sent"];return[`${ac}/${n} accepted`+(de?` · ${de} declined`:""),ac===n?"ok":ac?"seen":"bad"];}
/* every occurrence that touches the days a..b */
function evOcc(a,b){const out=[];calNow().events.forEach(e=>{if(!e.start)return;const L=Math.max(0,dGap(e.start,e.end||e.start)),push=s=>{const en=addD(s,L);if(en>=a&&s<=b)out.push({e,s,en});};
    if(!e.rep){push(e.start);return;}
    if(e.rep==="daily"||e.rep==="weekly"){const st=e.rep==="daily"?1:7,k=Math.max(0,Math.floor((dGap(e.start,a)-L)/st));for(let x=addD(e.start,k*st),g=0;x<=b&&g<400;x=addD(x,st),g++)push(x);return;}
    const base=dAt(e.start),D=base.getDate(),stp=e.rep==="monthly"?1:12,A=dAt(a);let i=Math.max(0,(A.getFullYear()-base.getFullYear())*12+A.getMonth()-base.getMonth()-1-Math.ceil(L/28));i=Math.floor(i/stp)*stp;
    for(let g=0;g<200;i+=stp,g++){const x=new Date(base.getFullYear(),base.getMonth()+i,D,12);if(x.getDate()!==D)continue;const xs=dS(x);if(xs>b)break;push(xs);}});
  return out;}
const calOcc=(a,b)=>evOcc(a,b).filter(o=>!CAV.biz||o.e.biz===CAV.biz);
/* to-dos of the general vision boards (they live in the board doc) that have a date */
const calVbTodos=()=>vbScope(null).flatMap(b=>{const d=DS.docs[VBP(b.id)];return((d&&d.todos)||[]).filter(t=>t.due&&(t.text||"").trim()).map(t=>({id:t.id,text:t.text,due:t.due,done:!!t.done,vb:b.id,vbt:b.title}));});/* SERVER: done to-dos stay on the calendar */
const evDn=(e,s)=>(e.dn||[]).includes(s);/* SERVER: e.dn = the days (occurrence starts) marked done */
function calDay(s,occ){const k=o=>o.e.t1&&o.en===o.s?o.e.t1:"";return{ev:occ.filter(o=>o.s<=s&&o.en>=s).sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)?1:0),td:CAV.todos?[...todosNow().filter(t=>t.due===s&&(!CAV.biz||t.biz===CAV.biz)),...(CAV.biz?[]:calVbTodos().filter(t=>t.due===s))]:[]};}
function evChip(o,showT=true){const e=o.e,b=evBiz(e),dn=evDn(e,o.s);return `<button type="button" class="cchip${dn?" cdn":""}" data-ev="${e.id}" data-occ="${o.s}" style="${b?bvars(b.color):""}" title="${dn?"Done · ":""}${esc(e.title)}">${showT&&e.t1&&o.en===o.s?`<time>${e.t1}</time>`:""}<span>${esc(e.title)}</span></button>`;}
const tdChip=t=>t.vb?`<button type="button" class="cchip ctd${t.done?" cdn":""}" data-cvb="${t.vb}" title="${t.done?"Done · ":""}To-do on the vision board “${esc(t.vbt)}”: ${esc(t.text)}">${ic("spark",12)}<span>${esc(t.text)}</span></button>`:`<button type="button" class="cchip ctd${t.done?" cdn":""}" data-ctd="${t.id}" title="${t.done?"Done · ":""}To-do: ${esc(t.text)}"><span>${esc(t.text)}</span></button>`;
const vbTdRow=t=>`<div class="row td"><span class="ltile ctdt">${ic("spark",16)}</span><span class="tx"><button type="button" class="tdt" data-cvb="${t.vb}">${esc(t.text)}</button><span class="tdm"><span class="badge ctdb">To-do · vision board “${esc(t.vbt)}”</span></span></span>${t.done?`<span class="ist s-ok">${ic("tick",13)}Done</span>`:""}</div>`;
function evRow(o,opt={}){const e=o.e,b=evBiz(e),ps=[],mt=false,st=evDn(e,o.s)?["Done","ok"]:null;/* SERVER: done */
  return `<div class="row td evr"><span class="ltile"${b?` style="${bvars(b.color)};background:var(--bt);color:var(--bc);border-color:transparent"`:""}>${ic(mt?"users":"calendar",16)}</span>
    <span class="tx"><button type="button" class="tdt" data-ev="${e.id}" data-occ="${o.s}">${esc(e.title)}</button><span class="tdm"><span class="tdue">${ic("clock",13)}${opt.date?dNice(o.s)+" · ":""}${evTime(e)}</span>${b&&!opt.mini?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${e.rep?`<span class="trep">${ic("repeat",13)}${CREPS[e.rep]}</span>`:""}</span></span>
    ${ps.length&&!opt.mini?mstack(ps,24):""}${st?`<span class="ist s-${st[1]}">${st[1]==="ok"?ic("tick",13):""}${st[0]}</span>`:""}</div>`;}
function openEv(e,occ){eventDlg(e,{occ});}
function wireEv(root){$$("[data-ev]",root).forEach(x=>x.onclick=ev=>{ev.stopPropagation();const e=calNow().events.find(y=>y.id===x.dataset.ev);if(e)openEv(e,x.dataset.occ);});
  $$("[data-ctd]",root).forEach(x=>x.onclick=ev=>{ev.stopPropagation();const t=todosNow().find(y=>y.id===x.dataset.ctd);if(t)todoDlg(t);});
  $$("[data-cvb]",root).forEach(x=>x.onclick=ev=>{ev.stopPropagation();go("vision/"+x.dataset.cvb);});}
const underDlg=()=>{view.a==="calendar"?calPaint():renderPage();};
function evInvite(e){const D=inboxNow(),key=e.who.slice().sort().join();let th=D.threads.find(t=>t.members.slice().sort().join()===key);
  if(!th){th={id:uid(),members:e.who.slice(),name:e.who.length>1?e.title:"",created:Date.now(),readAt:Date.now()};D.threads.push(th);}
  const it={id:uid(),th:th.id,from:"owner",kind:"meeting",text:e.title,t:Date.now(),meet:{date:e.start,time:e.t1||""},ev:e.id,seen:{},react:{}};D.items.push(it);e.inb=it.id;inSave();}
function evDelete(e){const L=calNow().events,k=L.indexOf(e);if(k<0)return;L.splice(k,1);const i=e.inb&&inboxNow().items.find(x=>x.id===e.inb);if(i){i.cancel=true;saveDoc(IN);}caSave();renderPage();
  toast("Event deleted",{label:"Undo",run:()=>{L.splice(k,0,e);if(i){delete i.cancel;saveDoc(IN);}caSave();renderPage();}});}
function eventDlg(e,pre={}){
  const v=e||newEv(pre),isNew=!e,hasM=false,occ=pre.occ||(e&&e.start);let kind="event";
  const dl=dialog({title:isNew?"New event":"Edit event",ok:isNew?"Add to calendar":"Save",
    body:`<label class="field"><span>Title</span><input class="in" name="x" maxlength="120" placeholder="e.g. Shooting day, Weekly sync" value="${esc(v.title)}"></label>
      ${hasM?`<div class="field"><span>Type</span><div class="seg" data-seg role="group" aria-label="Type">${[["event","Event"],["meeting","Meeting with people"]].map(([k,l])=>`<button type="button" data-v="${k}" class="${kind===k?"on":""}">${l}</button>`).join("")}</div></div>`:""}
      <div class="frow"><label class="field"><span>Date</span><input class="in" type="date" name="d" value="${esc(v.start||"")}"></label>
        <label class="field"><span>End date</span><input class="in" type="date" name="d2" value="${esc(v.end||"")}"><small>Only if it lasts several days</small></label></div>
      <div class="frow"><label class="field"><span>Starts at</span><input class="in" type="time" name="t1" value="${esc(v.t1||"")}"><small>Leave empty for all day</small></label>
        <label class="field"><span>Ends at</span><input class="in" type="time" name="t2" value="${esc(v.t2||"")}"></label></div>
      <div class="frow"><label class="field"><span>Repeat</span><select class="in" name="r"><option value="">Doesn't repeat</option>${Object.entries(CREPS).map(([k,l])=>`<option value="${k}"${v.rep===k?" selected":""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Business</span><select class="in" name="b"><option value="">No business</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label></div>
      <label class="field"><span>Place or link</span><input class="in" name="pl" maxlength="300" placeholder="Optional — office, Google Meet link…" value="${esc(v.place||"")}"></label>
      <label class="field"><span>Note</span><textarea class="in" name="n" maxlength="1000" placeholder="Optional details">${esc(v.note||"")}</textarea></label>
      ${isNew?"":`<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn g sm" data-dn>${ic("tick",14)}${evDn(e,occ)?"Mark as not done":"Mark as done"}</button><button type="button" class="btn g sm" data-del style="color:var(--danger)">${ic("trash",14)}Delete</button></div>`/* SERVER: done */}`,
    onOk:s=>{const title=$("[name=x]",s).value.trim();if(!title){$("[name=x]",s).focus();toast("Give it a title");return false;}
      const start=$("[name=d]",s).value;if(!start){toast("Pick a date");return false;}
      let end=$("[name=d2]",s).value||null;if(end&&end<=start)end=null;const t1=$("[name=t1]",s).value||"",r2=$("[name=t2]",s).value||"",t2=t1&&r2&&(end||r2>t1)?r2:"";
      const who=[];
      const nv={title,kind,start,end,t1,t2,rep:$("[name=r]",s).value||null,biz:$("[name=b]",s).value||null,who,place:$("[name=pl]",s).value.trim(),note:$("[name=n]",s).value.trim()};
      if(isNew){Object.assign(v,nv);calNow().events.push(v);}
      else{Object.assign(e,nv);Object.keys(e.rsvp||{}).forEach(k=>{if(!who.includes(k))delete e.rsvp[k];});const i=e.inb&&inboxNow().items.find(x=>x.id===e.inb);if(i){i.text=e.title;i.meet={date:e.start,time:e.t1||""};saveDoc(IN);}}
      caSave();renderSide();renderPage();toast(isNew?"Event added":"Saved");}});
  const del=$("[data-del]",dl);if(del)del.onclick=()=>{dl._close();evDelete(e);};
  const dn=$("[data-dn]",dl);if(dn)dn.onclick=()=>{const was=evDn(e,occ),L=(e.dn||[]).filter(x=>x!==occ);if(!was)L.push(occ);if(L.length)e.dn=L;else delete e.dn;caSave();dl._close();underDlg();toast(was?"Marked as not done":"Marked as done");};/* SERVER: done, it stays on the calendar */
}
function meetDlg(e,occ){
  const b=evBiz(e),dl=dialog({title:e.title,sub:evWhen(e,occ||e.start)+(e.rep?" · "+CREPS[e.rep].toLowerCase():""),ok:null,cls:"wide",body:`<div id="mbody" style="display:flex;flex-direction:column;gap:20px"></div>`});
  const paint=()=>{const ps=evPeople(e),box=$("#mbody",dl),url=/^https?:\/\//i.test(e.place||"");e.dec=e.dec||[];e.rsvp=e.rsvp||{};
    box.innerHTML=`${b||e.place?`<div class="tdm">${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${e.place?(url?`<a class="tdue" href="${esc(e.place)}" target="_blank" rel="noopener">${ic("link",13)}Open the meeting link</a>`:`<span class="tdue">${ic("pin",13)}${esc(e.place)}</span>`):""}</div>`:""}
      ${e.note?`<p class="mnote">${esc(e.note)}</p>`:""}
      <div class="field"><span>People</span><div>${ps.map(m=>`<div class="srow">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span>${esc(m.title||m.email)}</span></span><select class="in sm" data-rs="${m.id}" aria-label="Answer of ${esc(m.name)}">${[["","No answer"],["accept","Accepted"],["decline","Declined"]].map(([k,l])=>`<option value="${k}"${(e.rsvp[m.id]||"")===k?" selected":""}>${l}</option>`).join("")}</select></div>`).join("")||`<p class="mnote" style="color:var(--muted)">Nobody is in this meeting any more.</p>`}</div>
        <small>Set each answer here, for example after a phone call.</small></div>
      <label class="field"><span>Meeting notes</span><textarea class="in" id="mnotes" style="min-height:110px" maxlength="6000" placeholder="What was said, numbers, links…">${esc(e.mnotes||"")}</textarea></label>
      <div class="field"><span>Decisions</span><div>${e.dec.map(d=>{const t=d.todo&&todosNow().find(x=>x.id===d.todo),w=t&&t.who&&member(t.who);
          return `<div class="srow"><span class="tx"><b class="wrap">${esc(d.text)}</b>${t?`<span>To-do for ${w?esc(w.name):"you"}</span>`:""}</span>${t?`<span class="ist${t.done?" s-ok":""}">${t.done?ic("tick",13)+"Done":"To-do"}</span>`:`<select class="in sm" data-mk="${d.id}" aria-label="Make it a to-do" style="width:150px"><option value="">Make it a to-do…</option><option value="me">For me</option>${ps.map(m=>`<option value="${m.id}">For ${esc(m.name.split(" ")[0])}</option>`).join("")}</select>`}<button type="button" class="ib sm" data-dx="${d.id}" aria-label="Remove this decision">${ic("x")}</button></div>`;}).join("")}</div>
        <div class="dadd"><input class="in" id="dnew" maxlength="200" placeholder="Write a decision, then press Enter" aria-label="New decision"><button type="button" class="btn g" id="dadd">Add</button></div></div>
      <div class="mfoot"><button type="button" class="btn g" data-del style="color:var(--danger)">${ic("trash",14)}Delete</button><span style="flex:1"></span><button type="button" class="btn g" data-ed>${ic("edit",14)}Edit</button><button type="button" class="btn p" data-cl>Done</button></div>`;
    $$("[data-rs]",box).forEach(x=>x.onchange=()=>{if(x.value)e.rsvp[x.dataset.rs]=x.value;else delete e.rsvp[x.dataset.rs];caSave();underDlg();});
    $("#mnotes",box).oninput=ev=>{e.mnotes=ev.target.value;caSave();};
    const add=()=>{const i=$("#dnew",box),t=i.value.trim();if(!t){i.focus();return;}e.dec.push({id:uid(),text:t});caSave();paint();$("#dnew",dl).focus();};
    $("#dadd",box).onclick=add;$("#dnew",box).onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();add();}};
    $$("[data-mk]",box).forEach(x=>x.onchange=()=>{const d=e.dec.find(y=>y.id===x.dataset.mk);if(!d||!x.value)return;const who=x.value==="me"?null:x.value;
      const t={id:uid(),text:d.text,who,biz:e.biz||null,pid:null,due:null,pri:"normal",rep:null,note:"Decided in the meeting “"+e.title+"”",done:false,created:Date.now()};todosNow().push(t);d.todo=t.id;tdSave();caSave();paint();toast(who&&member(who)?"To-do assigned to "+member(who).name:"Added to your to-dos");});
    $$("[data-dx]",box).forEach(x=>x.onclick=()=>{e.dec=e.dec.filter(y=>y.id!==x.dataset.dx);caSave();paint();});
    $("[data-del]",box).onclick=()=>{dl._close();evDelete(e);};$("[data-ed]",box).onclick=()=>{dl._close();eventDlg(e);};$("[data-cl]",box).onclick=()=>dl._close();};
  paint();
}
function bizCalCard(b){const occ=evOcc(todayS(),addD(todayS(),60)).filter(o=>o.e.biz===b.id).sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:(x.e.t1||"")<(y.e.t1||"")?-1:1).slice(0,5);
  return `<section class="card"><div class="ch"><h2>Events</h2><span class="count">${occ.length?"next "+occ.length:""}</span><div class="r"><a class="slink" href="#calendar">Calendar${ic("right",14)}</a></div></div>
    ${occ.map(o=>evRow(o,{date:true,mini:true})).join("")}<button type="button" class="row addrow" id="addE">${ic("plus",15)}Add an event or meeting</button></section>`;}
async function pCalendar(P){
  topBar(crumb("calendar","Calendar"));
  if(!CAV.date)CAV.date=todayS();if(!CAV.mode)CAV.mode=innerWidth<=760?"agenda":"month";
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Calendar</h1><p>Your events and to-do deadlines in one place.</p></div></div><button type="button" class="btn p" id="ne">${ic("plus",15)}New event</button></div><div id="cbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#ne").onclick=()=>eventDlg(null,{start:CAV.mode==="day"?CAV.date:todayS(),biz:CAV.biz||null});
  await Promise.all([calDoc(),todoDoc(),vbDoc()]);await Promise.all(vbScope(null).map(b=>getDoc(VBP(b.id)).catch(()=>null)));if(view.a!=="calendar"||!$("#cbody"))return;
  if(CAV.biz&&!M().biz.some(b=>b.id===CAV.biz))CAV.biz="";
  if(view.b){const e=calNow().events.find(x=>x.id===view.b);history.replaceState(null,"","#calendar");view.b=null;
    if(e){const o=evOcc(todayS(),addD(todayS(),400)).find(x=>x.e===e);CAV.date=o?o.s:e.start;calPaint();openEv(e,CAV.date);return;}}
  calPaint();
}
function calTitle(){const d=dAt(CAV.date);if(CAV.mode==="month")return MONTHS[d.getMonth()]+" "+d.getFullYear();
  if(CAV.mode==="day")return d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const a=CAV.mode==="week"?wkStart(CAV.date):CAV.date,A=dAt(a),B=dAt(addD(a,CAV.mode==="week"?6:29));
  return A.getDate()+(A.getMonth()!==B.getMonth()?" "+MONTHS[A.getMonth()].slice(0,3):"")+" – "+B.getDate()+" "+MONTHS[B.getMonth()].slice(0,3)+" "+B.getFullYear();}
function calPaint(){const box=$("#cbody");if(!box)return;
  box.innerHTML=`<section class="card calc"><div class="ch"><button type="button" class="ib sm" id="cprev" aria-label="Previous">${ic("left")}</button><button type="button" class="ib sm" id="cnext" aria-label="Next">${ic("right")}</button><button type="button" class="btn g sm" id="ctoday">Today</button><h2>${calTitle()}</h2>
      <div class="r"><span class="ctogs"><span class="cks cev"></span>Events</span><span class="ctogs"><span class="cks cdnk"></span>Done</span><label class="ctog"><input type="checkbox" id="ctd"${CAV.todos?" checked":""}><span class="cks ctdw"></span>To-dos</label>${bizList().length?`<select class="in sm" id="cbiz" aria-label="Show one business" style="width:auto"><option value="">All businesses</option>${bizList().map(b=>`<option value="${b.id}"${CAV.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select>`:""}
        <div class="seg" role="group" aria-label="View">${[["month","Month"],["week","Week"],["day","Day"],["agenda","Agenda"]].map(([k,l])=>`<button type="button" data-cm="${k}" class="${CAV.mode===k?"on":""}">${l}</button>`).join("")}</div></div></div><div id="cview"></div></section>`;
  const v=$("#cview"),step=k=>{const d=dAt(CAV.date);CAV.date=CAV.mode==="month"?dS(new Date(d.getFullYear(),d.getMonth()+k,1,12)):addD(CAV.date,k*(CAV.mode==="week"?7:CAV.mode==="day"?1:30));calPaint();};
  $("#cprev").onclick=()=>step(-1);$("#cnext").onclick=()=>step(1);$("#ctoday").onclick=()=>{CAV.date=todayS();calPaint();};
  $("#ctd").onchange=ev=>{CAV.todos=ev.target.checked;calPaint();};const cb=$("#cbiz");if(cb)cb.onchange=()=>{CAV.biz=cb.value;calPaint();};
  $$("[data-cm]",box).forEach(x=>x.onclick=()=>{CAV.mode=x.dataset.cm;calPaint();});
  CAV.mode==="month"?calMonth(v):CAV.mode==="agenda"?calAgenda(v):calWeek(v,CAV.mode==="week"?7:1);
  wireEv(v);wireTodos(v);const day=s=>{CAV.mode="day";CAV.date=s;calPaint();};
  $$("[data-more],[data-goday]",v).forEach(x=>x.onclick=ev=>{ev.stopPropagation();day(x.dataset.more||x.dataset.goday);});
  $$("[data-day]",v).forEach(c=>c.onclick=ev=>{if(ev.target.closest("button"))return;innerWidth<=760&&CAV.mode==="month"?day(c.dataset.day):eventDlg(null,{start:c.dataset.day,biz:CAV.biz||null});});
  $$("[data-slot]",v).forEach(c=>c.onclick=ev=>{if(ev.target.closest("button"))return;const m=Math.max(0,Math.min(1380,Math.floor((ev.clientY-c.getBoundingClientRect().top)/CHP*2)*30));eventDlg(null,{start:c.dataset.slot,t1:minT(m),t2:minT(m+60),biz:CAV.biz||null});});
}
function calMonth(v){const d=dAt(CAV.date),first=dS(new Date(d.getFullYear(),d.getMonth(),1,12)),ws=wkStart(first),last=dS(new Date(d.getFullYear(),d.getMonth()+1,0,12)),weeks=Math.ceil((dGap(ws,last)+1)/7),occ=calOcc(ws,addD(ws,weeks*7-1)),T=todayS(),mo=d.getMonth();
  v.innerHTML=`<div class="cwdn">${WDS.map(w=>`<span>${w}</span>`).join("")}</div><div class="cmo">${[...Array(weeks*7)].map((_,i)=>{const s=addD(ws,i),D=calDay(s,occ),all=[...D.ev.map(o=>evChip(o)),...D.td.map(tdChip)],max=all.length>3?2:3;
    return `<div class="cday${dAt(s).getMonth()!==mo?" out":""}${s===T?" tod":""}" data-day="${s}"><span class="cnum">${dAt(s).getDate()}</span>${all.slice(0,max).join("")}${all.length>max?`<button type="button" class="cmore" data-more="${s}">+${all.length-max} more</button>`:""}</div>`;}).join("")}</div>`;}
function calLay(list){const ev=list.map(o=>{const a=tMin(o.e.t1);return{o,a,b:Math.min(1440,Math.max(a+30,o.e.t2?tMin(o.e.t2):a+60))};}).sort((x,y)=>x.a-y.a||y.b-x.b);let grp=[],end=-1;
  const flush=()=>{const n=Math.max(...grp.map(g=>g.c))+1;grp.forEach(g=>g.n=n);grp=[];};
  ev.forEach(x=>{if(grp.length&&x.a>=end){flush();end=-1;}const used=new Set(grp.filter(g=>g.b>x.a).map(g=>g.c));let c=0;while(used.has(c))c++;x.c=c;grp.push(x);end=Math.max(end,x.b);});if(grp.length)flush();return ev;}
function calWeek(v,n){const ws=n===7?wkStart(CAV.date):CAV.date,days=[...Array(n)].map((_,i)=>addD(ws,i)),occ=calOcc(ws,days[n-1]),T=todayS(),isAll=o=>!o.e.t1||o.en!==o.s,now=new Date(),nm=now.getHours()*60+now.getMinutes();
  v.innerHTML=`<div class="cwk n${n}" style="--n:${n}"><div class="cwh"><span></span>${days.map(s=>`<button type="button" class="cwd1${s===T?" tod":""}" data-goday="${s}" aria-label="${dAt(s).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}"><small>${WDS[(dAt(s).getDay()+6)%7]}</small><b>${dAt(s).getDate()}</b></button>`).join("")}</div>
    <div class="cwa"><span class="cgut">All day</span>${days.map(s=>{const D=calDay(s,occ);return `<div class="cwac" data-day="${s}">${D.ev.filter(isAll).map(o=>evChip(o,false)).join("")}${D.td.map(tdChip).join("")}</div>`;}).join("")}</div>
    <div class="cwg" id="cwg"><div class="cwgi" style="height:${24*CHP}px"><div class="cgut">${[...Array(24)].map((_,h)=>h?`<span style="top:${h*CHP}px">${String(h).padStart(2,"0")}:00</span>`:"").join("")}</div>
      ${days.map(s=>`<div class="cwc${s===T?" tod":""}" data-slot="${s}">${calLay(calDay(s,occ).ev.filter(o=>!isAll(o))).map(x=>{const e=x.o.e,b=evBiz(e);
        return `<button type="button" class="cchip ctev${x.b-x.a<45?" sh":""}" data-ev="${e.id}" data-occ="${s}" style="${b?bvars(b.color)+";":""}top:${x.a*CHP/60+1}px;height:${Math.max(22,(x.b-x.a)*CHP/60-2)}px;left:calc(${x.c/x.n*100}% + 2px);width:calc(${100/x.n}% - 4px)" title="${esc(e.title)} · ${evTime(e)}">${x.b-x.a<45?`<time>${e.t1}</time><span>${esc(e.title)}</span>`:`<span>${esc(e.title)}</span><time>${evTime(e)}</time>`}</button>`;}).join("")}${s===T?`<i class="cnow" style="top:${nm*CHP/60}px"></i>`:""}</div>`).join("")}</div></div></div>`;
  $("#cwg").scrollTop=7.5*CHP;}
function calAgenda(v){const a=CAV.date,occ=calOcc(a,addD(a,29)),T=todayS();let h="";
  for(let i=0;i<30;i++){const s=addD(a,i),D=calDay(s,occ);if(!D.ev.length&&!D.td.length)continue;const n=dGap(T,s);
    h+=`<div class="tgrp">${n===0||n===1||n===-1?dNice(s)+" · "+dAt(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}):dNice(s)}</div>`+D.ev.map(o=>evRow(o)).join("")+D.td.map(t=>t.vb?vbTdRow(t):tdRow(t)).join("");}
  v.innerHTML=h||`<div class="empty-box"><span class="tile">${ic("calendar")}</span><h2>Nothing planned in these 30 days</h2><p>Add an event or a meeting, or give a to-do a due date.</p></div>`;}
/* ---------- To-dos: mine + assigned to team users (doc wst/main) ---------- */
async function todoDoc(){let d=await getDoc(TD);if(!d||!Array.isArray(d.items))d={items:[]};return DS.docs[TD]=d;}
const todosNow=()=>(DS.docs[TD]&&DS.docs[TD].items)||[];
const myOpen=()=>todosNow().filter(t=>!t.done).length;
const tdSave=()=>{saveDoc(TD);renderSide();};
const dS=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const todayS=()=>dS(new Date());
const dAt=s=>new Date(s+"T12:00:00");
const dDiff=s=>Math.round((dAt(s)-dAt(todayS()))/864e5);
const dShort=s=>dAt(s).toLocaleDateString("en-GB",{day:"numeric",month:"short"});
function dueLabel(s){const n=dDiff(s);return n<0?["late","Late · "+dShort(s)]:n===0?["today","Today"]:n===1?["","Tomorrow"]:["",dAt(s).toLocaleDateString("en-GB",{weekday:"short"})+", "+dShort(s)];}
const REPS={daily:"Every day",weekly:"Every week",monthly:"Every month"};
function nextDue(s,rep){const d=dAt(s||todayS()),t=todayS();do{if(rep==="daily")d.setDate(d.getDate()+1);else if(rep==="weekly")d.setDate(d.getDate()+7);else d.setMonth(d.getMonth()+1);}while(dS(d)<=t);return dS(d);}
const PRI={high:0,normal:1,low:2};
const tdSort=(a,b)=>(b.created||0)-(a.created||0);
let TDF="open";
function tdGroups(list){
  const open=list.filter(t=>!t.done),done=list.filter(t=>t.done).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)),G=[];
  if(TDF!=="done"){const by={late:[],today:[],tomorrow:[],later:[],none:[]};open.forEach(t=>{const n=t.due?dDiff(t.due):null;by[n==null?"none":n<0?"late":n===0?"today":n===1?"tomorrow":"later"].push(t);});
    [["none","No date"],["late","Late"],["today","Today"],["tomorrow","Tomorrow"],["later","Later"]].forEach(([k,l])=>{if(by[k].length)G.push([l,by[k].sort(tdSort),k]);});}
  if(TDF!=="open"&&done.length)G.push(["Done",done,"done"]);return G;}
function tdRow(t,{showWho=true,showBiz=true}={}){
  const b=t.biz?M().biz.find(x=>x.id===t.biz):null,p=t.pid?proj(t.pid):null,m=t.who?member(t.who):null,due=t.due&&!t.done?dueLabel(t.due):null;
  return `<div class="row td${t.done?" done":""}"><input type="checkbox" class="tdck" data-tk="${t.id}"${t.done?" checked":""} aria-label="Done: ${esc(t.text)}">
    <span class="tx"><button type="button" class="tdt" data-te="${t.id}">${esc(t.text)}</button><span class="tdm">${t.pri==="high"&&!t.done?`<span class="badge pr-high">High</span>`:""}${t.pri==="low"&&!t.done?`<span class="badge">Low</span>`:""}${(t.tags||[]).map((g,i)=>`<button type="button" class="badge b tdtg" data-tbe="${t.id}" data-i="${i}" style="${bvars(g.c)}" title="Edit or remove this badge">${esc(g.x)}</button>`).join("")}${showBiz&&b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${due?`<span class="tdue ${due[0]}">${ic("clock",13)}${due[1]}</span>`:""}${t.done&&t.doneAt?`<span class="tdue">${ic("tick",13)}Done ${ago(t.doneAt).toLowerCase()}</span>`:""}${t.rep?`<span class="trep">${ic("repeat",13)}${REPS[t.rep]}</span>`:""}${p?`<a class="tdp" href="#p/${p.id}">${ic("folder",13)}${esc(p.name)}</a>`:""}${!t.done&&(t.tags||[]).length<5?`<button type="button" class="tdba" data-tba="${t.id}">${ic("plus",12)}Badge</button>`:""}</span></span>
    <button type="button" class="ib sm" data-tm="${t.id}" aria-label="Actions for ${esc(t.text)}" style="margin-top:-5px">${ic("dots")}</button></div>`;}
function tdToggle(t){
  if(t.done){t.done=false;delete t.doneAt;tdSave();return;}
  t.done=true;t.doneAt=Date.now();let nx=null;
  if(t.rep){nx={...clone(t),id:uid(),done:false,due:nextDue(t.due,t.rep),created:Date.now()};delete nx.doneAt;delete nx.sample;todosNow().push(nx);}
  tdSave();toast(nx?"Done · next one "+dueLabel(nx.due)[1].toLowerCase():"Done",{label:"Undo",run:()=>{t.done=false;delete t.doneAt;if(nx){const L=todosNow(),i=L.indexOf(nx);if(i>=0)L.splice(i,1);}tdSave();renderPage();}});}
function wireTodos(root){const find=id=>todosNow().find(t=>t.id===id);
  $$("[data-tk]",root).forEach(x=>x.onchange=()=>{const t=find(x.dataset.tk);if(t){tdToggle(t);renderPage();}});
  $$("[data-te]",root).forEach(x=>x.onclick=()=>{const t=find(x.dataset.te);if(t)todoDlg(t);});
  /* badges right on the row: "+ Badge" on hover (like the vision board to-dos), click a badge to edit or remove it */
  const tgDone=t=>()=>{if(t.tags&&!t.tags.length)delete t.tags;tdSave();renderPage();};
  $$("[data-tba]",root).forEach(x=>x.onclick=e=>{e.stopPropagation();const t=find(x.dataset.tba);if(!t)return;if(!t.tags)t.tags=[];vbTagDlg(t,null,tgDone(t));});
  $$("[data-tbe]",root).forEach(x=>x.onclick=e=>{e.stopPropagation();const t=find(x.dataset.tbe);if(t&&t.tags)vbTagDlg(t,+x.dataset.i,tgDone(t));});
  $$("[data-tm]",root).forEach(x=>x.onclick=()=>{const t=find(x.dataset.tm);if(!t)return;const L=todosNow();
    menu(x,[{label:"Edit",icon:"edit",run:()=>todoDlg(t)},{label:"Duplicate",icon:"copy",run:()=>{const c={...clone(t),id:uid(),done:false,created:Date.now()};delete c.doneAt;delete c.sample;L.splice(L.indexOf(t)+1,0,c);tdSave();renderPage();}},"-",
      {label:"Delete",icon:"trash",danger:true,run:async()=>{const i=L.indexOf(t);L.splice(i,1);tdSave();renderPage();const o=await txPut("todo",t,t.text,t.biz?((M().biz.find(x=>x.id===t.biz)||{}).name||""):"",{pos:i});toast("To-do moved to Trash",{label:"Undo",run:()=>txRestore(o)});}}]);});}
function todoDlg(t,pre={}){
  const v=t||{text:"",who:pre.who||null,biz:pre.biz||null,pid:pre.pid||null,due:"",pri:"normal",rep:"",note:""};
  const pOpts=(bid,cur)=>`<option value="">No project</option>`+M().projects.filter(p=>live(p)&&(!bid||p.biz===bid)).map(p=>`<option value="${p.id}"${p.id===cur?" selected":""}>${esc(p.name)}</option>`).join("");
  const dl=dialog({title:t?"Edit to-do":"New to-do",ok:t?"Save":"Add to-do",
    body:`<label class="field"><span>To-do</span><input class="in" name="x" maxlength="200" placeholder="What needs to be done?" value="${esc(v.text)}"></label>
      <div class="frow"><label class="field"><span>Due date</span><input class="in" type="date" name="d" value="${esc(v.due||"")}"></label><div class="field"><span>Priority</span><div class="seg" data-seg role="group" aria-label="Priority">${[["low","Low"],["normal","Normal"],["high","High"]].map(([k,l])=>`<button type="button" data-v="${k}" class="${(v.pri||"normal")===k?"on":""}">${l}</button>`).join("")}</div></div></div>
      <div class="frow"><label class="field"><span>Repeat</span><select class="in" name="r"><option value="">Doesn't repeat</option>${Object.entries(REPS).map(([k,l])=>`<option value="${k}"${v.rep===k?" selected":""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Business</span><select class="in" name="b"><option value="">No business</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label></div>
      <label class="field"><span>Project</span><select class="in" name="p">${pOpts(v.biz,v.pid)}</select></label>
      <div class="field"><span>Badges</span><div class="tdbg" id="tdbg"></div></div>
      <label class="field"><span>Note</span><textarea class="in" name="n" maxlength="600" placeholder="Optional details">${esc(v.note||"")}</textarea></label>
      ${t?`<button type="button" class="btn g sm" data-tdn style="align-self:flex-start">${ic("tick",14)}${t.done?"Mark as not done":"Mark as done"}</button>`:""/* SERVER: done */}`,
    onOk:s=>{const text=$("[name=x]",s).value.trim();if(!text){$("[name=x]",s).focus();toast("Write what needs to be done");return false;}
      const pid=$("[name=p]",s).value||null,p=pid?proj(pid):null;
      const nv={text,who:null,due:$("[name=d]",s).value||null,pri:$("[data-seg] .on",s).dataset.v,rep:$("[name=r]",s).value||null,biz:p?(p.biz||null):($("[name=b]",s).value||null),pid,note:$("[name=n]",s).value.trim()};
      if(TG.tags.length)nv.tags=TG.tags;
      if(t){Object.assign(t,nv);if(!TG.tags.length)delete t.tags;}else todosNow().push({id:uid(),done:false,created:Date.now(),...nv});
      tdSave();renderPage();toast(t?"Saved":"To-do added");}});
  $$("[data-seg] button",dl).forEach(x=>x.onclick=()=>$$("[data-seg] button",dl).forEach(y=>y.classList.toggle("on",y===x)));
  const tdn=$("[data-tdn]",dl);if(tdn)tdn.onclick=()=>{dl._close();tdToggle(t);renderPage();};/* SERVER: done */
  const bs=$("[name=b]",dl),ps=$("[name=p]",dl);bs.onchange=()=>{ps.innerHTML=pOpts(bs.value||null,null);};ps.onchange=()=>{const p=proj(ps.value);if(p&&p.biz)bs.value=p.biz;};
  /* custom badges: own text + color, up to 5; badges used on other to-dos can be added in one click */
  const TG={tags:clone((t&&t.tags)||[])},key=g=>g.x.toLowerCase()+"|"+g.c;
  const paintTg=()=>{const box=$("#tdbg",dl);if(!box)return;const have=new Set(TG.tags.map(key)),seen=new Set(),used=[];
    todosNow().forEach(o=>(o.tags||[]).forEach(g=>{const k=key(g);if(!have.has(k)&&!seen.has(k)){seen.add(k);used.push(g);}}));
    box.innerHTML=`<div class="tdbgr">${TG.tags.map((g,i)=>`<button type="button" class="badge b tdbx" data-tgi="${i}" style="${bvars(g.c)}" title="Edit or remove">${esc(g.x)}</button>`).join("")}${TG.tags.length<5?`<button type="button" class="btn g sm" id="tgnew">${ic("plus",13)}New badge</button>`:""}</div>
      ${used.length&&TG.tags.length<5?`<div class="tdbgu"><span class="meta">Your badges:</span>${used.slice(0,12).map((g,i)=>`<button type="button" class="badge b tdbu" data-tgu="${i}" style="${bvars(g.c)}">${ic("plus",11)}${esc(g.x)}</button>`).join("")}</div>`:""}`;
    $$("[data-tgi]",box).forEach(x=>x.onclick=()=>vbTagDlg(TG,+x.dataset.tgi,paintTg));
    const nb=$("#tgnew",box);if(nb)nb.onclick=()=>vbTagDlg(TG,null,paintTg);
    $$("[data-tgu]",box).forEach(x=>x.onclick=()=>{TG.tags.push({...used[+x.dataset.tgu]});paintTg();});};
  paintTg();
}
function tdCard({title,lead="",list,opts={},add,quick}){
  const G=tdGroups(list),n=list.filter(t=>!t.done).length;
  return `<section class="card"><div class="ch">${lead}<h2>${title}</h2><span class="count">${n} open</span></div>
    ${quick?`<form class="qadd qtop" data-quick>${ic("plus",15)}<input placeholder="Add a to-do and press Enter" aria-label="Add a to-do" maxlength="200"></form>`:add?`<button type="button" class="row addrow" data-add='${esc(JSON.stringify(add[1]))}'>${ic("plus",15)}${esc(add[0])}</button>`:""}
    ${G.length?G.map(([l,its,k])=>`<div class="tgrp${k==="late"?" late":""}">${l}</div>`+its.map(t=>tdRow(t,opts)).join("")).join(""):`<div class="row"><span class="tx"><span class="meta">${TDF==="done"?"Nothing done yet.":"Nothing to do here."}</span></span></div>`}</section>`;}
async function pTodos(P){
  const tab=view.b==="business"?"business":"mine";
  topBar(crumb("check","To-dos"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">To-dos</h1><p>Your to-dos, by date or by business.</p></div></div><button type="button" class="btn p" id="nt">${ic("plus",15)}New to-do</button></div><div id="tdbody"><div class="card"><div class="empty-box"><p>Opening…</p></div></div></div>`;
  $("#nt").onclick=()=>todoDlg();
  await todoDoc();if(view.a!=="todos"||!$("#tdbody"))return;
  const all=todosNow(),open=L=>L.filter(t=>!t.done).length,mine=all;
  const T=(k,label,n)=>`<span class="ptw${tab===k?" on":""}"><a class="ptab" role="tab" aria-selected="${tab===k}" href="#todos${k==="mine"?"":"/"+k}">${label}${n!=null?`<span class="n">${n}</span>`:""}</a></span>`;
  let body="";
  if(tab==="mine")body=tdCard({title:"My to-dos",list:mine,opts:{showWho:false},quick:true});
  else body=bizList().map(b=>tdCard({title:esc(b.name),lead:`<span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>`,list:all.filter(t=>t.biz===b.id),opts:{showBiz:false},add:["Add a to-do in "+b.name,{biz:b.id}]})).join("")+tdCard({title:"No business",list:all.filter(t=>!t.biz||!M().biz.some(b=>b.id===t.biz)),opts:{showBiz:false},add:["Add a to-do",{}]});
  $("#tdbody").outerHTML=`<div class="ptabs tdtabs" role="tablist" aria-label="To-do views"><div class="ptabs-s">${T("mine","My to-dos",open(mine))}${T("business","By business")}</div><span class="sp"></span>
      <div class="seg" role="group" aria-label="Show" style="margin-bottom:6px">${[["open","Open"],["done","Done"],["all","All"]].map(([k,l])=>`<button type="button" data-tf="${k}" class="${TDF===k?"on":""}">${l}</button>`).join("")}</div></div>
    <div id="tdbody" style="display:flex;flex-direction:column;gap:20px">${body}</div>`;
  $$("[data-tf]",P).forEach(x=>x.onclick=()=>{TDF=x.dataset.tf;renderPage();});
  $$("[data-add]",P).forEach(x=>x.onclick=()=>todoDlg(null,JSON.parse(x.dataset.add)));
  const q=$("[data-quick]",P);if(q)q.onsubmit=e=>{e.preventDefault();const i=$("input",q),v=i.value.trim();if(!v)return;todosNow().push({id:uid(),text:v,who:null,biz:null,pid:null,due:null,pri:"normal",rep:null,note:"",done:false,created:Date.now()});tdSave();renderPage();const n=$("[data-quick] input");if(n)n.focus();};
  wireTodos(P);
}
function bizTodosCard(b){const L=todosNow().filter(t=>t.biz===b.id&&!t.done).sort((x,y)=>((x.due||"9999")<(y.due||"9999")?-1:(x.due||"9999")>(y.due||"9999")?1:0)||tdSort(x,y));
  return `<section class="card"><div class="ch"><h2>To-dos</h2><span class="count">${L.length?L.length+" open":""}</span><div class="r"><a class="slink" href="#todos/business">All${ic("right",14)}</a></div></div>
    ${L.slice(0,5).map(t=>tdRow(t,{showBiz:false})).join("")}<button type="button" class="row addrow" id="addT">${ic("plus",15)}Add a to-do</button></section>`;}
/* ---------- Team: users, businesses they are in, per-project sharing (preview: nothing is enforced until the server) ---------- */
const MTINT=[["#FEF3C7","#92400E"],["#DBEAFE","#1E40AF"],["#DCFCE7","#166534"],["#FCE7F3","#9D174D"],["#EDE9FE","#5B21B6"],["#CCFBF1","#115E59"],["#FFE4E6","#9F1239"],["#E2E8F0","#334155"]];
const ROLE={editor:"Editor",viewer:"Viewer"};
const members=()=>M().team.members;
const member=id=>members().find(x=>x.id===id);
const ini2=n=>{const w=String(n||"").trim().split(/\s+/).filter(Boolean);return ((w[0]||"?")[0]+(w[1]?w[1][0]:((w[0]||"")[1]||""))).toUpperCase();};
function mav(m,size=28){const t=MTINT[(m.c||0)%MTINT.length];return `<span class="mav" title="${esc(m.name)}" style="width:${size}px;height:${size}px;background:${t[0]};color:${t[1]};font-size:${Math.max(10,Math.round(size*.39))}px">${esc(ini2(m.name))}</span>`;}
function mstack(list,size=24,max=4){return "";/* sharing removed (v87): only Finances will be shared */if(!list.length)return "";const more=list.length-max;
  return `<span class="mstack" aria-label="Shared with ${esc(list.map(m=>m.name).join(", "))}">${list.slice(0,max).map(m=>mav(m,size)).join("")}${more>0?`<span class="mav more" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.39)}px">+${more}</span>`:""}</span>`;}
const sharedWith=p=>Object.keys(p.share||{}).map(member).filter(Boolean);
const sharedCount=m=>M().projects.filter(p=>p.share&&p.share[m.id]).length;
const bizOfMember=m=>(m.biz||[]).map(id=>M().biz.find(b=>b.id===id)).filter(Boolean);
function bizChecks(sel){const L=bizList();return L.length?`<div class="clist">${L.map(b=>`<label class="crow"><input type="checkbox" name="biz" value="${b.id}"${sel.includes(b.id)?" checked":""}><span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>${esc(b.name)}</label>`).join("")}</div>`:`<small>No businesses yet. You can add them later.</small>`;}
/* Finances access of a team user (v97): m.fin = {all:true} or {all:false,spaces:[finance business ids]}; missing = no access.
   They only ever see Finances; personal charges are never shared. Enforced on the server later. */
/* v128: m.role = "manager" | "partner"; m.fin.spaces = the businesses (a partner is a partner of those). Old data: fin.view counts as spaces,
   and a user with only fin.view and no role is a partner. */
const finIds=m=>{const f=m&&m.fin;return f?[...new Set([...(f.spaces||[]),...(f.view||[])])]:[];};
const memRole=m=>m&&m.role==="partner"||m&&!m.role&&m.fin&&!m.fin.all&&(m.fin.view||[]).length&&!(m.fin.spaces||[]).length?"partner":"manager";
const ROLEL={manager:"Manager",partner:"Partner"};
const roleBadge=m=>`<span class="badge urole${memRole(m)==="partner"?" pt":""}">${ROLEL[memRole(m)]}</span>`;
const finAcc=m=>{const f=m&&m.fin;if(!f)return{k:"none",L:[]};if(f.all&&memRole(m)!=="partner")return{k:"all",L:fnNow().spaces};const ids=finIds(m),L=fnNow().spaces.filter(x=>ids.includes(x.id));return L.length?{k:"some",L}:{k:"none",L:[]};};
/* one business for one user: "" no access · "all" every business (manager) · "in" this business */
const finMode=(m,sid)=>{const a=finAcc(m);return a.k==="all"?"all":a.L.some(x=>x.id===sid)?"in":"";};
function finSet(m,sid,on){if(finAcc(m).k==="all")return;const ids=finIds(m).filter(x=>x!==sid);if(on)ids.push(sid);if(ids.length)m.fin={all:false,spaces:ids};else delete m.fin;}
function finAccCell(m){const a=finAcc(m);if(memRole(m)!=="partner"&&m.fin&&m.fin.personal===true){const pb=`<span class="badge">${ic("user",12)}Personal</span>`,h=finAccCell({...m,fin:{...m.fin,personal:false}});return `<span class="fnacc">${a.k==="none"?"":h}${pb}</span>`;}/* SERVER: Personal badge */
  if(a.k==="some")return `<span class="fnacc">${a.L.map(x=>`<span class="badge b" style="${bvars(x.color)}">${esc(x.name)}</span>`).join("")}</span>`;
  if(a.k==="all")return `<span class="badge fnall">${ic("wallet",12)}All finances</span>`;
  if(a.k==="some")return `<span class="fnacc">${a.L.map(x=>`<span class="badge b" style="${bvars(x.color)}">${esc(x.name)}</span>`).join("")}</span>`;
  return `<span class="muted">No access</span>`;}
/* the password goes straight to the server (never into the workspace data) */
async function srvSetPw(m,pw){try{const r=await fetch("/api/team/password",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"application/json","X-Requested-With":"XMLHttpRequest","X-CSRF-TOKEN":(document.querySelector('meta[name="csrf-token"]')||{}).content||""},body:JSON.stringify({member_id:m.id,name:m.name,email:m.email,password:pw})});
    if(!r.ok){let j={};try{j=await r.json();}catch(e){}throw new Error(j.message||"The server said no ("+r.status+")");}toast("Saved · password set");}
  catch(e){toast("The user is saved, but the password was not: "+(e.message||"no connection"));}}
function userDlg(m,preBiz){
  dialog({title:m?"Edit user":"New user",sub:m?"":ONSRV?"You set their password. They sign in with this e-mail and that password.":"They sign in with this e-mail. You set their password on your server.",ok:m?"Save":"Create user",
    body:`<label class="field"><span>Full name</span><input class="in" name="n" maxlength="60" placeholder="e.g. Salma Bennani" value="${esc(m?m.name:"")}"></label>
      <label class="field"><span>E-mail</span><input class="in" name="e" type="email" maxlength="120" placeholder="name@company.com" value="${esc(m?m.email:"")}"></label>
      <label class="field"><span>Role</span><select class="in" name="rl"><option value="manager"${m&&memRole(m)==="partner"?"":" selected"}>Manager</option><option value="partner"${m&&memRole(m)==="partner"?" selected":""}>Partner</option></select><small id="rlh"></small></label>
      <label class="field"><span>Job title</span><input class="in" name="t" maxlength="60" placeholder="Optional — e.g. Store manager" value="${esc(m?m.title||"":"")}"></label>
      <div class="field"><span id="fsl">Finances access</span><div class="seg" data-fseg role="group" aria-label="Finances access">${[["none","No access"],["all","All finances"],["some","Some businesses"]].map(([k,l])=>`<button type="button" data-v="${k}" class="${finAcc(m).k===k||(!m&&k==="none")?"on":""}">${l}</button>`).join("")}</div>
        <div class="clist" id="fsp" style="margin-top:8px"${finAcc(m).k==="some"?"":" hidden"}>${fnNow().spaces.length?fnNow().spaces.map(x=>{const md=m&&finAcc(m).k==="some"&&finMode(m,x.id);return `<label class="crow"><input type="checkbox" name="fs" value="${x.id}"${md?" checked":""}><span class="badge b" style="${bvars(x.color)}">${esc(x.name)}</span></label>`;}).join(""):`<p class="muted" style="margin:0;font-size:var(--t-sm)">No business in Finances yet. Make them in Finances first.</p>`}</div>
        <label class="crow" id="fper" style="margin-top:8px"><input type="checkbox" name="fper"${m&&memRole(m)!=="partner"&&m.fin&&m.fin.personal===true?" checked":""}><span class="badge">${ic("user",12)}Personal expenses</span></label>
        <small id="fsh">They only see Finances, and only these businesses. Your personal expenses and debt are never shown.</small></div>${ONSRV?`
      <div class="field"><span>${m?"New password":"Password"}</span><div class="ltrow"><input class="in" type="password" name="pw" maxlength="100" autocomplete="new-password" placeholder="${m?"Leave empty to keep the current one":"At least 8 characters"}"><button type="button" class="btn g sm" id="pwshow">Show</button><button type="button" class="btn g sm" id="pwgen">Generate</button></div><small>You set it and give it to them. It is stored safely on your server and never shown again.</small></div>`:""}`,
    onOk:s=>{const n=$("[name=n]",s).value.trim(),e=$("[name=e]",s).value.trim().toLowerCase(),t=$("[name=t]",s).value.trim();
      if(!n){$("[name=n]",s).focus();toast("Type the person's name");return false;}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){$("[name=e]",s).focus();toast("That e-mail doesn't look right");return false;}
      if(members().some(x=>x!==m&&x.email===e)){$("[name=e]",s).focus();toast("Another user already has this e-mail");return false;}
      const rl=$("[name=rl]",s).value==="partner"?"partner":"manager",biz=m?m.biz||[]:[],fk=rl==="partner"?"some":$("[data-fseg] .on",s).dataset.v,fsel=$$("[name=fs]:checked",s).map(x=>x.value);
      if(fk==="some"&&!fsel.length){toast(rl==="partner"?"Tick the businesses this partner is in":"Tick at least one business, or choose No access");return false;}
      const pwI=$("[name=pw]",s),pw=pwI?pwI.value:"";if(pwI&&(pw||!m)&&pw.length<8){pwI.focus();toast(m?"The new password needs at least 8 characters":"Set a password of at least 8 characters");return false;}
      const per=rl==="manager"&&$("[name=fper]",s).checked;/* SERVER: share Personal expenses with a manager */
      let fin=fk==="all"?{all:true}:fk==="some"?{all:false,spaces:fsel}:null;if(per)fin=fin?{...fin,personal:true}:{all:false,spaces:[],personal:true};
      if(m){Object.assign(m,{name:n,email:e,title:t,biz,role:rl});if(fin)m.fin=fin;else delete m.fin;}else{const used=members().map(x=>x.c||0);let c=0;while(used.includes(c)&&c<MTINT.length-1)c++;members().push({id:uid(),name:n,email:e,title:t,role:rl,biz,c,...(fin?{fin}:{}),added:Date.now()});}
      save();route();const who=m||members()[members().length-1];if(pw)srvSetPw(who,pw);else toast(m?"Saved":"User created");}});
  const fd=$$(".scrim").pop();if(fd)$$("[data-fseg] button",fd).forEach(x=>x.onclick=()=>{$$("[data-fseg] button",fd).forEach(y=>y.classList.toggle("on",y===x));$("#fsp",fd).hidden=x.dataset.v!=="some";});
  if(fd){const rs=$("[name=rl]",fd),rol=()=>{const pt=rs.value==="partner";$("#rlh",fd).textContent=pt?"A partner sees all the entries of his businesses and adds his own. He can only change his own entries. A business can have several partners.":"A manager adds, edits and deletes entries in his businesses, for you or for one of their partners.";
      $("[data-fseg]",fd).hidden=pt;$("#fper",fd).hidden=pt;$("#fsh",fd).textContent=pt?"They only see Finances, and only these businesses. Your personal expenses and debt are never shown.":"They only see Finances, and only these businesses. Your personal expenses only if you tick them. Your debt is never shown.";$("#fsl",fd).textContent=pt?"Partner in":"Finances access";$("#fsp",fd).hidden=pt?false:$("[data-fseg] .on",fd).dataset.v!=="some";};rs.onchange=rol;rol();
    const pi=$("[name=pw]",fd),sh=$("#pwshow",fd),gn=$("#pwgen",fd);if(pi){sh.onclick=()=>{pi.type=pi.type==="password"?"text":"password";sh.textContent=pi.type==="password"?"Show":"Hide";};
      gn.onclick=()=>{const A="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789",r=crypto.getRandomValues(new Uint32Array(14));pi.value=[...r].map(n=>A[n%A.length]).join("");pi.type="text";sh.textContent="Hide";copyText(pi.value,"Password");};}}
}
function removeUser(m){const n=sharedCount(m);
  confirmDlg(`Remove ${m.name}?`,"They will no longer be able to sign in.","Remove user",()=>{
    M().projects.forEach(p=>{if(p.share&&p.share[m.id]){delete p.share[m.id];hlog(p.id,"unshare","removed "+m.name+"’s access");}});M().trash.forEach(t=>{if(t.project&&t.project.share)delete t.project.share[m.id];});
    M().team.members=members().filter(x=>x!==m);save();calDoc().then(()=>{calNow().events.forEach(e=>{e.who=(e.who||[]).filter(x=>x!==m.id);if(e.rsvp)delete e.rsvp[m.id];});caSave();});nbDoc().then(()=>{nbNow().books.forEach(b=>b.pages.forEach(p=>{if(p.share)delete p.share[m.id];}));nbSave();});if(VD){VD.items.forEach(e=>{e.share=(e.share||[]).filter(x=>x!==m.id);});vSave();}sfDoc().then(()=>{sfNow().people.forEach(p=>{if(p.user===m.id)p.user=null;});sfSave();});ckDoc().then(()=>{const d=ckNow();d.items=d.items.filter(c=>c.who!==m.id);ckSave();});lbDoc().then(()=>{lbNow().items.forEach(i=>{i.share=(i.share||[]).filter(x=>x!==m.id);});lbSave();});inboxDoc().then(d=>{d.threads.forEach(th=>{th.members=th.members.filter(x=>x!==m.id);});const dead=d.threads.filter(th=>!th.members.length).map(th=>th.id);d.threads=d.threads.filter(th=>th.members.length);d.items=d.items.filter(i=>!dead.includes(i.th));inSave();});todoDoc().then(d=>{let n=0;d.items.forEach(t=>{if(t.who===m.id){t.who=null;n++;}});if(n)tdSave();});route();toast("User removed");});}
function shareDlg(p){
  const L=members().slice().sort((a,b)=>((b.biz||[]).includes(p.biz)-(a.biz||[]).includes(p.biz))||a.name.localeCompare(b.name)),sh=p.share||{},bz=bizOf(p.biz);
  if(!L.length){dialog({title:"Share “"+p.name+"”",sub:"You have no users yet. Create them in Team, then share projects with them as Editor or Viewer.",body:"",ok:"Open Team",onOk:()=>{go("team");}});return;}
  dialog({title:"Share “"+p.name+"”",sub:"Choose who can open this project. Editors can change it, Viewers can only read.",ok:"Save",
    body:`<div>${L.map(m=>`<div class="srow">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span>${esc(m.title||m.email)}${p.biz&&!(m.biz||[]).includes(p.biz)?" · not in "+esc(bz.name):""}</span></span>
      <select class="in sm" data-m="${m.id}" aria-label="Access for ${esc(m.name)}"><option value="">No access</option><option value="viewer"${sh[m.id]==="viewer"?" selected":""}>Viewer</option><option value="editor"${sh[m.id]==="editor"?" selected":""}>Editor</option></select></div>`).join("")}</div>`,
    onOk:s=>{const nw={};$$("[data-m]",s).forEach(x=>{if(x.value)nw[x.dataset.m]=x.value;});let ch=0;
      L.forEach(m=>{const a=sh[m.id],b=nw[m.id];if(a===b)return;ch++;
        if(!a)hlog(p.id,"share",`shared the project with ${m.name} as ${ROLE[b]}`);else if(!b)hlog(p.id,"unshare",`removed ${m.name}’s access`);else hlog(p.id,"role",`changed ${m.name} to ${ROLE[b]}`);});
      if(!ch)return;p.share=nw;touch(p);save();route();toast("Sharing saved");}});
}
function peopleCard(b){const L=members().filter(m=>(m.biz||[]).includes(b.id));
  return `<section class="card"><div class="ch"><h2>People</h2><span class="count">${L.length||""}</span><div class="r"><a class="slink" href="#team">Team${ic("right",14)}</a></div></div>
    ${L.map(m=>`<div class="row">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span class="meta">${esc(m.title||m.email)}</span></span></div>`).join("")}
    <button type="button" class="row addrow" id="addP">${ic("plus",15)}${members().length?"Add or remove people":"Create the first user"}</button></section>`;}
function bizPeopleDlg(b){
  dialog({title:"People in "+b.name,sub:"Tick the users who work on this business.",ok:"Save",
    body:`<div class="clist">${members().map(m=>`<label class="crow"><input type="checkbox" name="m" value="${m.id}"${(m.biz||[]).includes(b.id)?" checked":""}>${mav(m,28)}<span>${esc(m.name)}<small>${esc(m.title||m.email)}</small></span></label>`).join("")}</div>`,
    onOk:s=>{const on=new Set($$("[name=m]:checked",s).map(x=>x.value));members().forEach(m=>{const has=(m.biz||[]).includes(b.id);if(on.has(m.id)&&!has)(m.biz=m.biz||[]).push(b.id);if(!on.has(m.id)&&has)m.biz=m.biz.filter(x=>x!==b.id);});save();route();}});
}
async function pTeam(P){
  await fnDoc();if(view.a!=="team")return;
  const tab="users",L=members();
  topBar(crumb("users","Team"));
  const T=(k,icon,label,n)=>`<span class="ptw${tab===k?" on":""}"><a class="ptab" role="tab" aria-selected="${tab===k}" href="#team${k==="users"?"":"/"+k}">${ic(icon,15)}${label}${n!=null?`<span class="n">${n}</span>`:""}</a></span>`;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Team</h1><p>The people who can sign in. They will only see Finances, and only the businesses you give them.</p></div></div><button type="button" class="btn p" id="nu">${ic("plus",15)}New user</button></div>
   <div id="tbody"></div>`;
  $("#nu").onclick=()=>userDlg();const box=$("#tbody");
  box.innerHTML=`<section class="card">${L.length?`<div class="tw"><table class="t"><thead><tr><th scope="col">User</th><th scope="col" class="hrl">Role</th><th scope="col" class="fa">Finances access</th><th scope="col" class="hp">Added</th><th scope="col"><span style="position:absolute;left:-9999px">Actions</span></th></tr></thead><tbody>
     ${L.map(m=>{const bs=bizOfMember(m),n=sharedCount(m);return `<tr data-u="${m.id}"><td><span class="u-cell">${mav(m,32)}<span class="tx"><b>${esc(m.name)}</b><span>${esc(m.email)}${m.title?" · "+esc(m.title):""}<span class="srl"> · ${ROLEL[memRole(m)]}</span></span></span></span></td>
<td class="hrl">${roleBadge(m)}</td><td class="fa">${finAccCell(m)}</td><td class="muted hp">${ago(m.added)}</td>
       <td style="width:40px;text-align:right"><button type="button" class="ib sm" data-um="${m.id}" aria-label="Actions for ${esc(m.name)}">${ic("dots")}</button></td></tr>`;}).join("")}</tbody></table></div>`
     :`<div class="empty-box"><span class="tile">${ic("users")}</span><h2>No users yet</h2><p>Create an account for each team leader who will enter finances.</p><button type="button" class="btn p" id="nu2">${ic("plus",15)}New user</button></div>`}</section>`;
  const n2=$("#nu2");if(n2)n2.onclick=()=>userDlg();
  $$("tr[data-u]",box).forEach(tr=>tr.onclick=e=>{if(e.target.closest("button"))return;userDlg(member(tr.dataset.u));});
  $$("[data-um]",box).forEach(x=>x.onclick=e=>{e.stopPropagation();const m=member(x.dataset.um);menu(x,[{label:"Edit",icon:"edit",run:()=>userDlg(m)},{label:"Finances access…",icon:"wallet",run:()=>userDlg(m)},{label:"Copy e-mail",icon:"copy",run:()=>copyText(m.email,"E-mail")},"-",{label:"Remove user",icon:"trash",danger:true,run:()=>removeUser(m)}]);});
}
/* ---------- business page: Overview · Projects · Brand kit (doc wsb/<bizId>) ---------- */
const blankKit=()=>({links:[],colors:[],fonts:[],files:[],logo:null});
async function kitDoc(id){let d=await getDoc(BP(id));if(!d||typeof d!=="object")d=blankKit();["links","colors","fonts","files"].forEach(k=>{if(!Array.isArray(d[k]))d[k]=[];});return DS.docs[BP(id)]=d;}
const asrc=o=>o?(o.aid?"/_blob/"+o.aid:(o.src||"")):"";
const FROLES=["Headings","Body text","Arabic text","Accent","Other"];
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,"");}catch(e){return u;}};
const fmtSize=n=>n>=1048576?(n/1048576).toFixed(1)+" MB":n>=1024?Math.round(n/1024)+" KB":(n||0)+" B";
function normUrl(v){v=(v||"").trim();if(!v)return null;if(!/^https?:\/\//i.test(v))v="https://"+v;try{const u=new URL(v);return /^https?:$/.test(u.protocol)&&u.hostname.includes(".")?u.href:null;}catch(e){return null;}}
async function copyText(t,what){let ok=false;try{await navigator.clipboard.writeText(t);ok=true;}catch(e){}
  if(!ok){const ta=document.createElement("textarea");ta.value=t;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{ok=document.execCommand("copy");}catch(e){}ta.remove();}
  toast(ok?what+" copied":"Couldn't copy here");}
const FONTSEEN=new Set();
function useFont(name){if(!name||FONTSEEN.has(name)||!/^[\w ]{2,40}$/.test(name))return;FONTSEEN.add(name);const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(name).replace(/%20/g,"+")+":wght@400;700&display=swap";document.head.appendChild(l);}
const fontCss=n=>`'${String(n).replace(/[^\w ]/g,"")}',var(--f)`;
function pBiz(P){
  const b=view.biz?bizOf(view.biz):PERSONAL,key=b.id??"personal",tab=b.id?view.btab:"projects",all=projOf(b.id);
  const bc=b.id&&catOf(b.cat);topBar(`${bc?`<a href="#c/${bc.id}">${esc(bc.name)}</a><span class="sep">/</span>`:""}<span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span><b>${esc(b.name)}</b>`);
  const T=(k,icon,label,n)=>`<span class="ptw${tab===k?" on":""}"><a class="ptab" role="tab" aria-selected="${tab===k}" href="#b/${key}${k==="overview"?"":"/"+k}">${ic(icon,15)}${label}${n!=null?`<span class="n">${n}</span>`:""}</a></span>`;
  P.innerHTML=`<div class="ph" style="${bvars(b.color)}"><div class="grow"><span class="bi lg">${esc(initials(b.name))}</span><div style="min-width:0"><h1 class="pt">${esc(b.name)}</h1><p>${esc(b.desc||(b.id?"No description yet.":"Projects that don't belong to a business."))}</p></div></div>
     ${b.id?`<button type="button" class="ib" id="bm" aria-label="Business actions">${ic("dots",17)}</button>`:""}<button type="button" class="btn ${b.mode==="spaces"?"g":"p"}" id="np">${ic("plus",15)}New project</button></div>
   ${b.id?`<div class="ptabs bztabs" role="tablist" aria-label="Business sections"><div class="ptabs-s">${bzTabs(b).map(k=>{const m=BZT[k];return T(k,m[1],m[0],k==="projects"?all.length:k==="todos"?(todosNow().filter(t=>t.biz===b.id&&!t.pid&&!t.done).length||null):null);}).join("")}</div><span class="sp"></span></div>`:""}
   <div id="bbody" style="display:flex;flex-direction:column;gap:20px"></div>`;
  $("#np").onclick=()=>projectDialog(b.id);const bm=$("#bm");if(bm)bm.onclick=e=>bizMenu(bizOf(b.id),e.currentTarget);
  const box=$("#bbody");
  if(tab==="projects")return bizProjects(box,b,all);
  box.innerHTML=`<div class="card"><div class="empty-box"><p>Opening…</p></div></div>`;const tok=box._tok=uid();
  Promise.all([kitDoc(b.id),getDoc(VA),sfDoc(),fnDoc(),vbDoc(),todoDoc()]).then(([k])=>{if(box._tok!==tok||!document.contains(box))return;
    if(tab==="vision")return bizVision(box,b);if(tab==="todos")return bizTodos(box,b);if(BZSP[tab])return bizSpace(box,b,tab);
    if(tab==="kit")return bizKit(box,b,k);if(tab==="links")return bizLinks(box,b,k);if(tab==="staff")return bizStaffTab(box,b);if(tab==="logins")return bizLoginsTab(box,b);bizOverview(box,b,all,k);});
}
function bizProjects(box,b,all){
  const draw=()=>{const list=applyFilt(all,false);
    box.innerHTML=`<section class="card"><div class="ch"><h2>Projects</h2><span class="count">${list.length}</span></div>${filterBar(false)}
       ${all.length?projTable(list,{showBiz:false}):`<div class="empty-box"><span class="tile">${ic("folder")}</span><h2>No projects in ${esc(b.name)} yet</h2><p>Projects you create here belong to this business.</p><button type="button" class="btn p" id="np2">${ic("plus",15)}New project</button></div>`}</section>`;
    const n2=$("#np2");if(n2)n2.onclick=()=>projectDialog(b.id);wireTable(box);wireFilters(box,draw);};
  FILT.biz="all";draw();
}
/* link types (v95): made by Karim, each with a name and a color — M().ltypes=[{id,name,color}]; a link keeps its type id in l.type */
const ltypes=()=>(M().ltypes=Array.isArray(M().ltypes)?M().ltypes:[]),ltOf=id=>id?ltypes().find(t=>t.id===id)||null:null;
function linkRow(l){const t=ltOf(l.type);
  return `<div class="row"><span class="ltile"${t?` style="${bvars(t.color)};background:var(--bt);color:var(--bc)"`:""}>${ic("link",16)}</span><span class="tx"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(l.label)}</b></a><span class="meta">${esc(hostOf(l.url))}</span></span>
    ${t?`<span class="badge b" style="${bvars(t.color)}">${esc(t.name)}</span>`:""}<a class="ib sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(l.label)}" title="Open">${ic("ext")}</a><button type="button" class="ib sm" data-lm="${l.id}" aria-label="Actions for ${esc(l.label)}">${ic("dots")}</button></div>`;}
function ltypeDlg(t,done){const isNew=!t;
  const dl=dialog({title:isNew?"New type":"Edit type",ok:isNew?"Add type":"Save",
    body:`<label class="field"><span>Name</span><input class="in" name="tn" maxlength="30" placeholder="e.g. Ads account, Supplier, Store" value="${esc(t?t.name:"")}"></label><div class="field"><span>Color</span>${swatchesHTML(t?t.color:"blue")}</div>${t?`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("trash",14)}Delete this type</button>`:""}`,
    onOk:s=>{const n=$("[name=tn]",s).value.trim();if(!n){$("[name=tn]",s).focus();toast("Give the type a name");return false;}
      if(t){t.name=n;t.color=pickedColor(s);save();done(t);}else{const nt={id:uid(),name:n,color:pickedColor(s)};ltypes().push(nt);save();done(nt);}}});
  wireSwatches(dl);const del=$("[data-del]",dl);if(del)del.onclick=()=>{const L=ltypes(),i=L.indexOf(t);L.splice(i,1);save();dl._close();done(null);toast("Type deleted",{label:"Undo",run:()=>{ltypes().splice(i,0,t);save();renderPage();}});};}
function linkDlg(b,k,l){let sel=l?(ltOf(l.type)?l.type:""):"";
  const opts=()=>`<option value="">No type</option>${ltypes().map(t=>`<option value="${t.id}"${sel===t.id?" selected":""}>${esc(t.name)}</option>`).join("")}<option value="__new">+ New type…</option>`;
  const dl=dialog({title:l?"Edit link":"Add a link",sub:l?"":"Store, admin, ads accounts, social pages — anything you open often for "+b.name+".",ok:l?"Save":"Add link",
    body:`<div class="field"><span>Type</span><div class="ltrow"><select class="in" name="k">${opts()}</select><button type="button" class="btn g sm" id="lte"${sel?"":" hidden"}>${ic("edit",14)}Edit type</button></div><small>Make your own types, each with its color.</small></div>
      <label class="field"><span>Link</span><input class="in" name="u" inputmode="url" placeholder="https://" value="${esc(l?l.url:"")}"></label>
      <label class="field"><span>Name</span><input class="in" name="n" maxlength="60" placeholder="The site name if left empty" value="${esc(l?l.label:"")}"></label>`,
    onOk:s=>{const u=normUrl($("[name=u]",s).value);if(!u){$("[name=u]",s).focus();toast("Enter a full web address, like eclat.ma");return false;}
      const type=$("[name=k]",s).value||null,label=$("[name=n]",s).value.trim()||hostOf(u);
      if(l){Object.assign(l,{type,label,url:u});delete l.kind;}else k.links.push({id:uid(),type,label,url:u});saveDoc(BP(b.id));renderPage();}});
  const se=$("[name=k]",dl),ed=$("#lte",dl),redo=()=>{se.innerHTML=opts();ed.hidden=!sel;};
  se.onchange=()=>{if(se.value==="__new"){se.value=sel;ltypeDlg(null,t=>{if(t)sel=t.id;redo();});return;}sel=se.value;ed.hidden=!sel;};
  ed.onclick=()=>{const t=ltOf(sel);if(t)ltypeDlg(t,x=>{if(!x)sel="";redo();});};
  return dl;
}
/* category page (v92): #c/<id> or #c/none (businesses without a category) */
function pCat(P){
  const none=view.b==="none",c=none?null:catOf(view.b);if(!none&&!c)return go("home");
  const L=bizList().filter(b=>none?!catOf(b.cat):b.cat===c.id);if(none&&!L.length)return go("home");
  const name=none?"Businesses":c.name,all=L.flatMap(b=>projOf(b.id)),n=x=>all.filter(p=>p.status===x).length,recent=all.slice().sort((x,y)=>y.updated-x.updated).slice(0,6);
  topBar(crumb(none?"briefcase":catIc(c),name));
  P.innerHTML=`<div class="ph"><div class="grow"><span class="ctile">${ic(none?"briefcase":catIc(c),22)}</span><div style="min-width:0"><h1 class="pt">${esc(name)}</h1><p>${none?"Businesses that are not in a category yet. Open one and choose its category with Edit business.":`${L.length} business${L.length===1?"":"es"} · ${all.length} project${all.length===1?"":"s"}`}</p></div></div>
     ${none?"":`<button type="button" class="ib" id="cm" aria-label="Category actions">${ic("dots",17)}</button><button type="button" class="btn p" id="cnb">${ic("plus",15)}New business</button>`}</div>
   <div style="display:flex;flex-direction:column;gap:20px;margin-top:24px">
   <div class="grid sfstats">${[["Businesses",L.length,none?"briefcase":catIc(c),none?"not in a category":"in "+name,"#EDE9FE","#6D28D9"],["Projects",all.length,"folder","in these businesses","#E5EFFD","#0A4FB8"],["Active",n("active"),"spark","being worked on","#E5EFFD","#0A4FB8"],["Done",n("done"),"tick","finished","#E3F7EC","#15803D"]].map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
   <div class="cols"><div class="c2"><section class="card"><div class="ch"><h2>Businesses</h2><span class="count">${L.length||""}</span></div>
     ${L.map(b=>{const ps=projOf(b.id),act=ps.filter(p=>p.status==="active").length;return `<div class="row"><span class="bi md" style="${bvars(b.color)}">${esc(initials(b.name))}</span><span class="tx"><a class="lgname" href="#b/${b.id}">${esc(b.name)}</a><span class="meta">${esc(b.desc||"No description yet")}</span></span><span class="count">${ps.length} project${ps.length===1?"":"s"}${act?" · "+act+" active":""}</span><button type="button" class="ib sm" data-cbm="${b.id}" aria-label="Actions for ${esc(b.name)}">${ic("dots")}</button></div>`;}).join("")}
     ${none?"":`<button type="button" class="row addrow" id="cnb2">${ic("plus",15)}${L.length?"Add a business":"Add the first business of "+esc(name)}</button>`}</section></div>
   <div class="c1">${none?`<section class="card"><div class="ch"><h2>Recent projects</h2><span class="count">${all.length||""}</span></div>
     ${recent.length?recent.map(projRow).join(""):`<div class="empty-box" style="padding:32px"><p>No projects here yet.</p></div>`}</section>`:`<section class="card" id="catpg"><div class="ch"><h2>Progress</h2></div><div class="empty-box" style="padding:32px"><p>Opening…</p></div></section>`}</div></div></div>`;
  if(!none){$("#cm").onclick=e=>catMenu(c,e.currentTarget);$("#cnb").onclick=$("#cnb2").onclick=()=>bizDialog(null,c.id);scopeProgress($("#catpg"),{name:c.name,bizIds:L.map(x=>x.id),catId:c.id});}
  $$("[data-cbm]",P).forEach(x=>x.onclick=()=>bizMenu(bizOf(x.dataset.cbm),x));
}
/* progress (v95): to-dos done ÷ all to-dos of a business or of a whole category —
   the to-dos of the business (general to-dos with this business), of its projects (pid), of its vision boards,
   and for a category also of the general vision boards linked to it (board.cat) */
async function scopeProgress(card,{name,bizIds,catId=null}){
  await Promise.all([todoDoc(),vbDoc()]);const inB=id=>bizIds.includes(id);
  const TD=todosNow().filter(t=>{const p=t.pid?proj(t.pid):null;return p?inB(p.biz):inB(t.biz);});
  const BB=vbNow().boards.filter(x=>x.biz&&inB(x.biz)),LB=catId?vbNow().boards.filter(x=>!x.biz&&x.cat===catId):[];
  const D=await Promise.all([...BB,...LB].map(x=>getDoc(VBP(x.id))));if(!document.contains(card))return;
  const bt=(L,off)=>L.flatMap((x,i)=>{const d=D[off+i];return d&&Array.isArray(d.todos)?d.todos:[];});
  const G=[["check","To-dos of the business"+(catId?"es":""),TD.filter(t=>!t.pid)],["folder","To-dos of the projects",TD.filter(t=>t.pid)],...(catId?[["layers","Linked vision boards",bt(LB,BB.length)]]:[])]
    .map(([i,l,L])=>({i,l,n:L.length,d:L.filter(t=>t.done).length}));
  const n=G.reduce((a,g)=>a+g.n,0),d=G.reduce((a,g)=>a+g.d,0),pc=n?Math.round(d/n*100):0,C=2*Math.PI*40;
  card.innerHTML=`<div class="ch"><h2>Progress</h2></div>
    <div class="catpr"><span class="hmring" role="progressbar" aria-label="Progress of ${esc(name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="hmrt" cx="48" cy="48" r="40"/>${pc?`<circle class="hmrv" cx="48" cy="48" r="40" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C*(1-pc/100)).toFixed(2)}"/>`:""}</svg><b>${pc}<small>%</small></b></span><span class="catprt"><b>${n?d+" of "+n+" to-dos done":"No to-dos yet"}</b><span class="meta">All the to-dos of ${esc(name)}${catId?", its businesses, projects and vision boards":", its projects and vision boards"}</span></span></div>
    ${G.map(g=>`<div class="row"><span class="ltile">${ic(g.i,16)}</span><span class="tx"><b>${esc(g.l)}</b><span class="meta">${g.n?g.d+" of "+g.n+" done":"None yet"}</span></span><span class="count">${g.n?Math.round(g.d/g.n*100)+"%":""}</span></div>`).join("")}
    ${catId&&!LB.length?`<div class="row"><span class="tx"><span class="meta">To count a general vision board here, open its ••• menu in Vision board and choose “Link to a category”.</span></span></div>`:""}`;}
function bizOverview(box,b,all,k){
  const n=s=>all.filter(p=>p.status===s).length,recent=all.slice().sort((x,y)=>y.updated-x.updated).slice(0,6),TD=todosNow().filter(t=>t.biz===b.id&&!t.pid);
  const ST=b.mode==="spaces"?[["Open to-dos",TD.filter(t=>!t.done).length,"check","in the to-do list","#E5EFFD","#0A4FB8"],["Done",TD.filter(t=>t.done).length,"tick","to-dos finished","#E3F7EC","#15803D"],["Vision boards",vbScope(b.id).length,"spark","for "+b.name,"#EDE9FE","#5B21B6"],["Projects",all.length,"folder","inside "+b.name,"#FFF1E5","#C2410C"]]
    :[["Projects",all.length,"folder","in "+b.name,"#E5EFFD","#0A4FB8"],["Active",n("active"),"spark","being worked on","#E5EFFD","#0A4FB8"],["Paused",n("paused"),"clock","on hold","#FFF1E5","#C2410C"],["Done",n("done"),"tick","finished","#E3F7EC","#15803D"]];
  box.innerHTML=`<div class="grid sfstats">${ST.map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
   <section class="card" id="bzfin"></section><section class="card" id="bzgoal"></section>
   <div class="cols"><div class="c2"><section class="card"><div class="ch"><h2>Recent projects</h2><span class="count">${all.length}</span><div class="r"><a class="slink" href="#b/${b.id}/projects">All projects${ic("right",14)}</a></div></div>
       ${recent.length?recent.map(projRow).join(""):`<div class="empty-box" style="padding:32px"><p>No projects in ${esc(b.name)} yet.</p><button type="button" class="btn g sm" id="np3">${ic("plus",14)}New project</button></div>`}</section></div>
     <div class="c1"><section class="card" id="bzpg"><div class="ch"><h2>Progress</h2></div><div class="empty-box" style="padding:32px"><p>Opening…</p></div></section></div></div>`;
  const n3=$("#np3");if(n3)n3.onclick=()=>projectDialog(b.id);
  bizFinCard($("#bzfin",box),b);goalCard($("#bzgoal",box),b);scopeProgress($("#bzpg",box),{name:b.name,bizIds:[b.id]});
}
/* ===================== v106: trash for everything, business delete, subscriptions, alerts, goals, weekly review, pins, search inside ===================== */
/* ---- trash (wsx/main): deleted to-dos, library items, blueprints, vision boards, staff cards, subscriptions and businesses ---- */
const TX="wsx/main";let _txP=null;
function txDoc(){return _txP||(_txP=getDoc(TX).then(d=>{if(!d||typeof d!=="object")DS.docs[TX]={items:[]};return txNow();}));}
const txNow=()=>{const d=DS.docs[TX]||(DS.docs[TX]={items:[]});if(!Array.isArray(d.items))d.items=[];return d;};
const txCount=()=>(DS.docs[TX]&&Array.isArray(DS.docs[TX].items)?DS.docs[TX].items.length:0);
const TXK={todo:["To-do","check"],lib:["Library item","library"],bp:["Blueprint","map"],board:["Vision board","spark"],staff:["Staff card","idcard"],sub:["Subscription","repeat"],biz:["Business","briefcase"]};
async function txPut(type,data,label,sub,extra){await txDoc();const o={id:uid(),type,at:Date.now(),data,label:label||"",sub:sub||"",...(extra||{})};txNow().items.unshift(o);saveDoc(TX);renderSide();return o;}
async function txRestore(o,quiet){await txDoc();const L=txNow().items;if(!L.includes(o))return false;const d=o.data;
  const put=A=>{if(o.pos>=0)A.splice(Math.min(o.pos,A.length),0,d);else A.push(d);};
  if(o.type==="todo"){await todoDoc();if(d.biz&&!M().biz.some(b=>b.id===d.biz))d.biz=null;if(d.pid&&!proj(d.pid))d.pid=null;put(todosNow());tdSave();}
  else if(o.type==="lib"){await lbDoc();put(lbNow().items);lbSave();}
  else if(o.type==="bp"){await lbDoc();put(lbBps());lbSave();}
  else if(o.type==="board"){await vbDoc();if(d.biz&&!M().biz.some(b=>b.id===d.biz))delete d.biz;put(vbNow().boards);vbSave();}
  else if(o.type==="staff"){await sfDoc();put(sfNow().people);sfSave();}
  else if(o.type==="sub"){await suDoc();put(suNow().subs);suSave();}
  else if(o.type==="biz"){await Promise.all([todoDoc(),vbDoc(),fnDoc()]);bizRestore(o);}
  L.splice(L.indexOf(o),1);saveDoc(TX);renderSide();renderPage();if(!quiet)toast("Restored");return true;}
function txForever(o){const L=txNow().items,i=L.indexOf(o);if(i<0)return;L.splice(i,1);saveDoc(TX);const d=o.data;
  if(o.type==="lib"&&libRich(d.kind))delDoc(LBP(d.id));if(o.type==="board"){delDoc(VBP(d.id));(d.sheets||[]).forEach(x=>{if(x.id)delDoc(VBP(d.id+"-"+x.id));});}
  if(o.type==="biz"){Object.values(d.sp||{}).forEach(id=>delDoc(PG(id)));delDoc(BP(d.id));(o.boards||[]).forEach(b=>delDoc(VBP(b.id)));}}
function txRow(o){const k=TXK[o.type]||["Item","file"];return `<div class="row"><span class="ltile">${ic(k[1],16)}</span><span class="tx"><b>${esc(o.label||"Untitled")}</b><span class="meta">${k[0]}${o.sub?" · "+esc(o.sub):""} · deleted ${ago(o.at)}</span></span>
  <button type="button" class="btn g sm" data-txr="${o.id}">${ic("restore",14)}Restore</button><button type="button" class="btn q sm" data-txd="${o.id}">Delete forever</button></div>`;}
/* a business goes to Trash with what pointed to it, so Restore puts everything back */
function bizDelete(b){const ps=M().projects.filter(p=>p.biz===b.id).length;
  confirmDlg(`Delete "${b.name}"?`,`It goes to Trash${ps?`, and its ${ps} project${ps>1?"s":""} move to Personal`:""}. Restore it from Trash to get everything back.`,"Delete business",async()=>{
    await Promise.all([todoDoc(),vbDoc(),fnDoc(),txDoc()]);
    const pids=M().projects.filter(p=>p.biz===b.id).map(p=>p.id),tds=todosNow().filter(t=>t.biz===b.id).map(t=>t.id),boards=vbNow().boards.filter(x=>x.biz===b.id),mem=members().filter(m=>(m.biz||[]).includes(b.id)).map(m=>m.id),sp=fnLink(b);
    M().projects.forEach(p=>{if(p.biz===b.id)p.biz=null;});members().forEach(m=>{m.biz=(m.biz||[]).filter(x=>x!==b.id);});
    todosNow().forEach(t=>{if(t.biz===b.id)t.biz=null;});tdSave();
    if(boards.length){const D=vbNow();D.boards=D.boards.filter(x=>x.biz!==b.id);vbSave();}
    if(sp){sp.solo=true;fnSave();}
    M().biz=M().biz.filter(x=>x!==b);if(Array.isArray(M().pins))M().pins=M().pins.filter(p=>!(p.k==="biz"&&p.id===b.id));save();
    const o=await txPut("biz",b,b.name,pids.length+" project"+(pids.length===1?"":"s")+(boards.length?" · "+boards.length+" vision board"+(boards.length>1?"s":""):""),{projects:pids,todos:tds,boards,members:mem,fin:sp?sp.id:null});
    go(catOf(b.cat)?"c/"+b.cat:"home");toast("Business moved to Trash",{label:"Undo",run:()=>txRestore(o)});});}
function bizRestore(o){const b=o.data;if(M().biz.some(x=>x.id===b.id))return;if(b.cat&&!catOf(b.cat))b.cat=null;M().biz.push(b);
  M().projects.forEach(p=>{if(!p.biz&&(o.projects||[]).includes(p.id))p.biz=b.id;});members().forEach(m=>{if((o.members||[]).includes(m.id))m.biz=[...new Set([...(m.biz||[]),b.id])];});save();
  todosNow().forEach(t=>{if(!t.biz&&(o.todos||[]).includes(t.id))t.biz=b.id;});tdSave();
  (o.boards||[]).forEach(x=>{if(!vbNow().boards.some(y=>y.id===x.id))vbNow().boards.push(x);});vbSave();
  const sp=o.fin&&fnNow().spaces.find(x=>x.id===o.fin);if(sp){delete sp.solo;fnSave();}}
/* ---- subscriptions (wsu/main): what is paid again and again, with the next renewal date and a reminder ---- */
const SU="wsu/main";let _suP=null;
function suDoc(){return _suP||(_suP=getDoc(SU).then(d=>{if(!d||typeof d!=="object")DS.docs[SU]={subs:[]};return suNow();}));}
const suNow=()=>{const d=DS.docs[SU]||(DS.docs[SU]={subs:[]});if(!Array.isArray(d.subs))d.subs=[];return d;};
const suSave=()=>saveDoc(SU),suOn=x=>x.on!==false,suRem=x=>x.remind>=0?x.remind:3;
const SUPER={month:"Every month",year:"Every year",week:"Every week",days:"Every … days"};
const suPer=x=>x.per==="days"?"Every "+(x.n||30)+" days":SUPER[x.per]||"Every month";
const suDH=x=>(+x.price||0)*(x.cur==="USD"?(fnNow().rate||10):1);
const suMonthly=x=>{const v=suDH(x);return x.per==="year"?v/12:x.per==="week"?v*52/12:x.per==="days"?v*30/(x.n||30):v;};
const suPrice=x=>x.price?(x.cur==="USD"?"$"+x.price:x.price+" DH"):"";
function addMon(d,k,day){const a=dAt(d),y=a.getFullYear(),m=a.getMonth()+k,last=new Date(y,m+1,0).getDate();return dS(new Date(y,m,Math.min(day||a.getDate(),last)));}
const suAdv=x=>x.per==="year"?addMon(x.next,12,x.day):x.per==="week"?addD(x.next,7):x.per==="days"?addD(x.next,x.n||30):addMon(x.next,1,x.day);
function suChip(x){if(!suOn(x))return `<span class="badge lbrn">Paused</span>`;const n=dDiff(x.next),d=dShort(x.next);return n<0?`<span class="badge lbrn late">Renewal was ${esc(d)} · ${-n} day${n===-1?"":"s"} late</span>`:n===0?`<span class="badge lbrn today">Renews today</span>`:n<=suRem(x)?`<span class="badge lbrn soon">Renews ${esc(d)} · in ${n} day${n===1?"":"s"}</span>`:`<span class="badge lbrn">Renews ${esc(d)}</span>`;}
function suRenewed(x){const was=x.next;x.paid=x.paid&&typeof x.paid==="object"?x.paid:{};x.paid[was]=Date.now();x.next=suAdv(x);suSave();renderPage();renderSide();
  toast(x.name+": next renewal "+dShort(x.next),{label:"Undo",run:()=>{x.next=was;delete x.paid[was];suSave();renderPage();renderSide();}});}
function suDlg(x,pre={}){const isNew=!x,v=x||{name:"",price:"",cur:"MAD",per:"month",n:30,next:"",remind:3,biz:null,url:"",note:"",...pre};
  const dl=dialog({title:isNew?"New subscription":"Edit subscription",ok:isNew?"Add":"Save",cls:"wide",
    body:`<label class="field"><span>Name</span><input class="in" name="nm" maxlength="80" autocomplete="off" placeholder="e.g. Shopify, Canva, Google Workspace" value="${esc(v.name)}"></label>
      <div class="frow"><label class="field"><span>Price</span><input class="in" name="pr" inputmode="decimal" maxlength="20" autocomplete="off" placeholder="0" value="${esc(v.price||"")}"></label><label class="field"><span>Currency</span><select class="in" name="cu"><option value="MAD"${v.cur!=="USD"?" selected":""}>DH</option><option value="USD"${v.cur==="USD"?" selected":""}>$</option></select></label></div>
      <div class="frow"><label class="field"><span>How often</span><select class="in" name="pe">${Object.entries(SUPER).map(([k,l])=>`<option value="${k}"${v.per===k?" selected":""}>${l}</option>`).join("")}</select></label><label class="field" data-nd><span>Every how many days</span><input class="in" name="nd" type="number" min="1" max="730" value="${esc(v.n||30)}"></label></div>
      <div class="frow"><label class="field"><span>Next renewal</span><input class="in" type="date" name="nx" value="${esc(v.next||"")}"></label><label class="field"><span>Remind me (days before)</span><input class="in" name="rm" type="number" min="0" max="60" value="${esc(suRem(v))}"></label></div>
      <div class="frow"><label class="field"><span>Business</span><select class="in" name="bz"><option value="">None</option>${bizList().map(b=>`<option value="${b.id}"${v.biz===b.id?" selected":""}>${esc(b.name)}</option>`).join("")}</select></label><label class="field"><span>Link</span><input class="in" name="ur" inputmode="url" maxlength="500" autocomplete="off" placeholder="Where you manage it" value="${esc(v.url||"")}"></label></div>
      <label class="field"><span>Note</span><input class="in" name="no" maxlength="300" autocomplete="off" placeholder="Which card pays it, who has the login…" value="${esc(v.note||"")}"></label>`,
    onOk:s=>{const g=n=>$("[name="+n+"]",s).value.trim(),name=g("nm"),pr=g("pr"),nx=g("nx"),per=g("pe"),nd=Math.round(+g("nd")||0),rm=Math.round(+g("rm"));
      if(!name){$("[name=nm]",s).focus();toast("Give it a name");return false;}
      if(pr&&!/^[0-9][0-9 .,]*$/.test(pr)){$("[name=pr]",s).focus();toast("Write the price as a number");return false;}
      if(!/^\d{4}-\d{2}-\d{2}$/.test(nx)){$("[name=nx]",s).focus();toast("Pick the next renewal date");return false;}
      if(per==="days"&&!(nd>=1&&nd<=730)){$("[name=nd]",s).focus();toast("Write a number of days between 1 and 730");return false;}
      const ur=g("ur")?normUrl(g("ur")):"";if(g("ur")&&!ur){$("[name=ur]",s).focus();toast("That link is not valid");return false;}
      const nv={name,price:pr,cur:g("cu"),per,n:per==="days"?nd:undefined,next:nx,day:+nx.slice(8),remind:rm>=0&&rm<=60?rm:3,biz:g("bz")||null,url:ur||"",note:g("no")};if(nv.n===undefined)delete nv.n;
      if(isNew){suNow().subs.push({id:uid(),on:true,paid:{},created:Date.now(),...nv});toast("Subscription added");}else{if(x.next!==nx)x.paid={};Object.assign(x,nv);if(!nv.n)delete x.n;toast("Saved");}
      suSave();renderPage();renderSide();}});
  const pe=$("[name=pe]",dl),nd=$("[data-nd]",dl),sh=()=>{nd.style.visibility=pe.value==="days"?"visible":"hidden";};pe.onchange=sh;sh();}
function suMenu(x,anchor){menu(anchor,[{label:"Edit",icon:"edit",run:()=>suDlg(x)},...(x.url?[{label:"Open the link",icon:"ext",run:()=>{const a=document.createElement("a");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";a.click();}}]:[]),
  {label:suOn(x)?"Pause (no reminders)":"Resume",icon:suOn(x)?"clock":"repeat",run:()=>{x.on=!suOn(x);suSave();renderPage();renderSide();toast(suOn(x)?"Resumed":"Paused");}},"-",
  {label:"Delete",icon:"trash",danger:true,run:async()=>{const L=suNow().subs,k=L.indexOf(x);L.splice(k,1);suSave();renderPage();renderSide();const o=await txPut("sub",x,x.name,suPrice(x),{pos:k});toast("Subscription moved to Trash",{label:"Undo",run:()=>txRestore(o)});}}]);}
const suDue=()=>DS.docs[SU]?suNow().subs.filter(x=>suOn(x)&&x.next&&dDiff(x.next)<=suRem(x)):[];
async function pSubs(P){topBar(crumb("repeat","Subscriptions"));await Promise.all([suDoc(),fnDoc()]);if(view.a!=="subs")return;
  const L=suNow().subs.slice().sort((a,b)=>(suOn(b)-suOn(a))||String(a.next).localeCompare(String(b.next))),A=L.filter(suOn),mo=A.reduce((n,x)=>n+suMonthly(x),0),soon=A.filter(x=>dDiff(x.next)<=7).length;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Subscriptions</h1><p>Everything you pay again and again. Set the next renewal date: the reminder shows on Home and in the bell before it.</p></div></div><button type="button" class="btn p" id="sun">${ic("plus",15)}New subscription</button></div>
    ${L.length?`<div class="grid sfstats">${[["Per month",fnBig(mo),"wallet","all active ones, in DH","#E5EFFD","#0A4FB8"],["Per year",fnBig(mo*12),"calendar","at this rhythm","#EDE9FE","#5B21B6"],["Active",String(A.length),"repeat",(L.length-A.length)+" paused","#E3F7EC","#15803D"],["Renew in 7 days",String(soon),"clock","late ones included","#FFF1E5","#C2410C"]].map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
    <section class="card" style="margin-top:20px"><div class="ch"><h2>Your subscriptions</h2><span class="count">${L.length}</span></div>${L.map(x=>{const b=x.biz&&M().biz.find(y=>y.id===x.biz);
      return `<div class="row sur${suOn(x)?"":" off"}"><span class="ltile">${ic("repeat",16)}</span><span class="tx"><b>${esc(x.name)}</b><span class="meta">${esc([suPrice(x),suPer(x),x.note].filter(Boolean).join(" · "))}</span></span><span class="sutags">${b?`<span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>`:""}${suChip(x)}</span>${suOn(x)?`<button type="button" class="btn g sm" data-surn="${x.id}">${ic("check",14)}Renewed</button>`:""}<button type="button" class="ib sm" data-sum="${x.id}" aria-label="Actions for ${esc(x.name)}">${ic("dots")}</button></div>`;}).join("")}
      <button type="button" class="row addrow" id="sun2">${ic("plus",16)}New subscription</button></section>`
    :`<section class="card"><div class="empty-box"><span class="tile">${ic("repeat")}</span><h2>No subscription yet</h2><p>Add Shopify, your apps, your domains, your tools… with their price and next renewal date. You get a reminder before each one.</p><button type="button" class="btn p" id="sun2">${ic("plus",15)}New subscription</button></div></section>`}`;
  $("#sun").onclick=$("#sun2").onclick=()=>suDlg();const f=id=>suNow().subs.find(x=>x.id===id);
  $$("[data-surn]",P).forEach(x=>x.onclick=()=>suRenewed(f(x.dataset.surn)));$$("[data-sum]",P).forEach(x=>x.onclick=()=>suMenu(f(x.dataset.sum),x));}
/* ---- alerts: staff pay, subscriptions, tool renewals (library), vision board target dates ---- */
function allAlerts(){const A=payAlerts().map(a=>({k:"pay",n:a.n,a}));
  suDue().forEach(x=>A.push({k:"sub",n:dDiff(x.next),x}));
  if(DS.docs[LB])lbNow().items.filter(i=>i.kind==="tool"&&i.renew).forEach(i=>{const n=dDiff(i.renew);if(n<=7)A.push({k:"tool",n,i});});
  if(DS.docs[VB])vbNow().boards.filter(b=>b.due&&vbStage(b)!=="done"&&(!b.biz||M().biz.some(x=>x.id===b.biz))).forEach(b=>{const n=dDiff(b.due);if(n<=3)A.push({k:"board",n,b});});
  return A.sort((x,y)=>x.n-y.n);}
function alertNeeds(){return allAlerts().filter(a=>a.k!=="pay").map(a=>a.k==="sub"?{icon:"repeat",hot:a.n<0,title:"Renew "+a.x.name,sub:(a.n<0?-a.n+" days late":a.n===0?"Today":"In "+a.n+" days")+" · "+suPrice(a.x),href:"subs"}
  :a.k==="tool"?{icon:"wrench",hot:a.n<0,title:a.i.title+" renews",sub:(a.n<0?"Renewal date passed":a.n===0?"Today":"In "+a.n+" days")+(lbPrice(a.i)?" · "+lbPrice(a.i):""),href:"library/"+a.i.id}
  :{icon:"spark",hot:a.n<0,title:"Target date: "+a.b.title,sub:a.n<0?-a.n+" days late":a.n===0?"Today":"In "+a.n+" days",href:vbHref(a.b)});}
const hmCd=n=>`<span class="hmcd">${n===0?"<b>Today</b>":`<b>${Math.abs(n)}</b>${Math.abs(n)===1?"day":"days"} ${n<0?"late":"left"}`}</span>`,hmLong=d=>dAt(d).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
function hmAlertRow(r){const late=r.n<0?" late":"";
  if(r.k==="pay"){const a=r.a,p=a.p;return `<div class="row hma${late}">${sfAv(p,32)}<span class="tx"><b>Pay ${esc(p.name)}</b><span class="meta">${esc(payLabel(p.paySch))}${p.pay?" · "+esc(p.pay):""} · ${hmLong(a.d)}. This stays here until you mark it as paid.</span></span>${hmCd(a.n)}<button type="button" class="btn p sm" data-sfpaid="${p.id}" data-d="${a.d}">${ic("check",14)}I paid</button></div>`;}
  if(r.k==="sub"){const x=r.x,b=x.biz&&M().biz.find(y=>y.id===x.biz);return `<div class="row hma${late}"><span class="ltile">${ic("repeat",16)}</span><span class="tx"><b>Renew ${esc(x.name)}</b><span class="meta">${esc([suPrice(x),suPer(x),b?b.name:""].filter(Boolean).join(" · "))} · ${hmLong(x.next)}. This stays here until you mark it as renewed.</span></span>${hmCd(r.n)}<button type="button" class="btn p sm" data-surn="${x.id}">${ic("check",14)}Renewed</button></div>`;}
  if(r.k==="tool"){const i=r.i;return `<div class="row hma${late}"><span class="ltile">${ic("wrench",16)}</span><span class="tx"><b>${esc(i.title)} renews</b><span class="meta">Tool in your library${lbPrice(i)?" · "+esc(lbPrice(i)):""} · ${hmLong(i.renew)}. Change its renewal date once it is paid.</span></span>${hmCd(r.n)}<a class="btn g sm" href="#library/${i.id}">Open</a></div>`;}
  const b=r.b;return `<div class="row hma${late}"><span class="ltile">${ic("spark",16)}</span><span class="tx"><b>Target date: ${esc(b.title)}</b><span class="meta">Vision board${b.biz?" · "+esc((M().biz.find(x=>x.id===b.biz)||{}).name||""):""} · ${esc(vbStageL(vbStage(b)))} · ${hmLong(b.due)}</span></span>${hmCd(r.n)}<a class="btn g sm" href="#${vbHref(b)}">Open</a></div>`;}
/* ---- goals: one target per business (profit or income, this month or this year), fed by Finances ---- */
function goalOf(b){const g=b&&b.goal;if(!g||!(g.a>0))return null;const sp=fnLink(b),T=todayS(),y=T.slice(0,4),a=g.per==="year"?y+"-01-01":T.slice(0,7)+"-01",end=g.per==="year"?y+"-12-31":mEnd(T.slice(0,7));let v=0;
  if(sp)fnAll().forEach(e=>{if(e.s===sp.id&&e.d>=a&&e.d<=T){const x=fnDH(e);v+=g.m==="income"?(e.k==="in"?x:0):(e.k==="in"?x:-x);}});
  const tot=dDiff(end)-dDiff(a)+1,gone=dDiff(T)-dDiff(a)+1,el=gone/tot*100,pc=v/g.a*100,left=dDiff(end);
  return{g,v,pc,el,left,sp,lab:(g.m==="income"?"Income":"Profit")+(g.per==="year"?" in "+y:" in "+dAt(T).toLocaleDateString("en-GB",{month:"long"})),track:pc>=100?"done":pc>=el?"on":"behind"};}
function goalDlg(b){const g=b.goal||{m:"profit",a:"",per:"year"};
  const dl=dialog({title:"Goal for "+b.name,sub:"A target the business should reach. Its progress comes from Finances.",ok:"Save",
    body:`<div class="frow"><label class="field"><span>What</span><select class="in" name="m"><option value="profit"${g.m!=="income"?" selected":""}>Profit</option><option value="income"${g.m==="income"?" selected":""}>Income</option></select></label><label class="field"><span>When</span><select class="in" name="pe"><option value="month"${g.per==="month"?" selected":""}>Every month</option><option value="year"${g.per!=="month"?" selected":""}>Every year</option></select></label></div>
      <label class="field"><span>Target in DH</span><input class="in" name="a" inputmode="decimal" maxlength="20" autocomplete="off" placeholder="e.g. 100 000" value="${esc(g.a||"")}"></label>${b.goal?`<button type="button" class="btn g sm" data-del style="align-self:flex-start;color:var(--danger)">${ic("x",14)}Remove the goal</button>`:""}`,
    onOk:s=>{const a=fnAmt($("[name=a]",s).value);if(!(a>0)){$("[name=a]",s).focus();toast("Write the target as a number");return false;}b.goal={m:$("[name=m]",s).value,per:$("[name=pe]",s).value,a};save();renderPage();toast("Goal saved");}});
  const d=$("[data-del]",dl);if(d)d.onclick=()=>{const o=b.goal;delete b.goal;save();dl._close();renderPage();toast("Goal removed",{label:"Undo",run:()=>{b.goal=o;save();renderPage();}});};}
function goalBar(b,G,mini){const pc=Math.max(0,Math.min(100,G.pc)),cls=G.track==="behind"?"behind":"on";
  return `<div class="gl${mini?" mini":""}"><div class="glh">${mini?`<span class="bi sm" style="${bvars(b.color)}">${esc(initials(b.name))}</span><a href="#b/${b.id}">${esc(b.name)}</a>`:`<b>${esc(G.lab)}</b>`}<span class="glv"><b>${fnM(G.v)}</b> of ${fnM(G.g.a)}</span></div>
    <div class="glb ${cls}" role="progressbar" aria-label="${esc(b.name)} goal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc)}"><i style="width:${pc}%"></i><u style="left:${Math.max(0,Math.min(100,G.el))}%" title="Where you should be today"></u></div>
    <div class="glm"><span class="badge gl-${G.track}">${G.track==="done"?"Reached":G.track==="on"?"On track":"Behind"}</span><span>${Math.round(G.pc)}%${mini?" · "+esc(G.lab.toLowerCase()):""} · ${G.left>0?G.left+" day"+(G.left===1?"":"s")+" left":"last day"}</span></div></div>`;}
function goalCard(card,b){const G=goalOf(b);
  card.innerHTML=`<div class="ch"><h2>Goal</h2>${G?`<div class="r"><button type="button" class="btn g sm" id="gle">${ic("edit",14)}Change</button></div>`:""}</div>${G?`<div class="glp">${goalBar(b,G)}${G.sp?"":`<p class="muted" style="margin:8px 0 0;font-size:var(--t-sm)">This business is not connected to Finances, so the progress stays at 0.</p>`}</div>`
    :`<div class="row"><span class="ltile">${ic("star",16)}</span><span class="tx"><b>No goal yet</b><span class="meta">Set a profit or income target for each month or each year. Its progress comes from Finances.</span></span><button type="button" class="btn g sm" id="gle">${ic("plus",14)}Set a goal</button></div>`}`;
  $("#gle",card).onclick=()=>goalDlg(b);}
function hmGoals(){const L=bizList().map(b=>[b,goalOf(b)]).filter(x=>x[1]);if(!L.length)return "";
  return `<section class="card hmgoal" aria-label="Goals"><div class="ch"><h2>Goals</h2><span class="count">${L.length}</span></div><div class="glp">${L.map(([b,G])=>goalBar(b,G,true)).join("")}</div></section>`;}
/* ---- weekly review (wsw/main): the week in numbers + three notes ---- */
const RV="wsw/main";let _rvP=null,RVW=null;
function rvDoc(){return _rvP||(_rvP=getDoc(RV).then(d=>{if(!d||typeof d!=="object")DS.docs[RV]={weeks:{}};return rvNow();}));}
const rvNow=()=>{const d=DS.docs[RV]||(DS.docs[RV]={weeks:{}});if(!d.weeks||typeof d.weeks!=="object")d.weeks={};return d;};
const rvMon=d=>{const a=dAt(d);return addD(d,-((a.getDay()+6)%7));};
async function pReview(P){topBar(crumb("history","Weekly review"));await Promise.all([todoDoc(),fnDoc(),calDoc(),rvDoc()]);if(view.a!=="review")return;
  const T=todayS(),cur=rvMon(T);if(view.b&&/^\d{4}-\d{2}-\d{2}$/.test(view.b))RVW=rvMon(view.b);if(!RVW||RVW>cur)RVW=cur;const w=RVW,we=addD(w,6),nw=addD(w,7),nwe=addD(w,13);
  const fmt=(a,b)=>{const x=dAt(a),y=dAt(b);return x.toLocaleDateString("en-GB",{day:"numeric",...(x.getMonth()!==y.getMonth()?{month:"short"}:{})})+" – "+y.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});};
  const done=todosNow().filter(t=>t.done&&t.doneAt&&dS(new Date(t.doneAt))>=w&&dS(new Date(t.doneAt))<=we).sort((a,b)=>a.doneAt-b.doneAt);
  const G=hmGenDays();let inc=0,out=0,per=0,debt=0;for(const d in G)if(d>=w&&d<=we){inc+=G[d].inc;out+=G[d].out;per+=G[d].per;debt+=G[d].debt;}const net=inc-out-per-debt;
  const nextT=todosNow().filter(t=>!t.done&&t.due&&t.due>=nw&&t.due<=nwe).sort((a,b)=>a.due.localeCompare(b.due)),nextE=evOcc(nw,nwe);
  const R=rvNow().weeks[w]||{},note=(k,l,h)=>`<label class="lbfl rvn"><span>${l}</span><textarea class="in" data-rv="${k}" rows="3" data-min="96" maxlength="4000" placeholder="${h}">${esc(R[k]||"")}</textarea></label>`;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Weekly review</h1><p>One page per week: what got done, the money of the week, and your notes for the next one.</p></div></div></div>
    <div class="rvbar"><button type="button" class="ib" id="rvp" aria-label="Previous week">${ic("left")}</button><button type="button" class="ib" id="rvn" aria-label="Next week"${w>=cur?" disabled":""}>${ic("right")}</button><h2>${w===cur?"This week":"Week"} · ${esc(fmt(w,we))}</h2>${w===cur?"":`<button type="button" class="btn g sm" id="rvt">This week</button>`}</div>
    <div class="grid sfstats" style="margin-top:20px">${[["To-dos done",String(done.length),"check","ticked this week","#E5EFFD","#0A4FB8"],["Business profit",fnBig(inc-out),"wallet","income "+fnM(inc)+" · charges "+fnM(out),"#E3F7EC","#15803D"],["Personal expenses",fnBig(per),"user","spent this week","#FDECEB","#C2302A"],["Your result",fnBig(net),"coin","businesses, personal and debt","#EDE9FE","#5B21B6"]].map(([l,v,i,h,tb,tf])=>`<div class="card stat"><span class="tile" style="background:${tb};color:${tf}">${ic(i,19)}</span><div><div class="num">${v}</div><div class="lb">${l}</div><div class="hn">${esc(h)}</div></div></div>`).join("")}</div>
    <div class="cols" style="margin-top:20px"><div class="c2"><section class="card" aria-label="Done this week"><div class="ch"><h2>Done this week</h2><span class="count">${done.length}</span></div>${done.length?done.slice(0,40).map(t=>{const b=t.biz&&M().biz.find(x=>x.id===t.biz),p=t.pid&&proj(t.pid);return `<div class="row"><span class="ltile rvok">${ic("tick",15)}</span><span class="tx"><b>${esc(t.text)}</b><span class="meta">${esc([dShort(dS(new Date(t.doneAt))),b?b.name:"",p?p.name:""].filter(Boolean).join(" · "))}</span></span></div>`;}).join("")+(done.length>40?`<div class="row"><span class="tx"><span class="meta">and ${done.length-40} more</span></span></div>`:""):`<div class="row"><span class="tx"><span class="meta">Nothing ticked this week.</span></span></div>`}</section></div>
      <div class="c1"><section class="card" aria-label="Next week"><div class="ch"><h2>Next week</h2><span class="count">${esc(fmt(nw,nwe))}</span></div>${nextT.length||nextE.length?nextE.slice(0,10).map(o=>evRow(o,{mini:true})).join("")+nextT.slice(0,15).map(t=>tdRow(t,{showWho:false,showBiz:true})).join(""):`<div class="row"><span class="tx"><span class="meta">Nothing planned with a date yet.</span></span></div>`}</section></div></div>
    <section class="card" style="margin-top:20px" aria-label="Your review"><div class="ch"><h2>Your review</h2><span class="count" id="rvs">${R.at?"saved "+ago(R.at).toLowerCase():""}</span></div><div class="rvg">${note("good","What went well","Wins, good decisions, things to keep")}${note("fix","What to fix","What went wrong or took too long")}${note("next","Plan for next week","The few things that matter next week")}</div></section>`;
  $("#rvp").onclick=()=>{RVW=addD(w,-7);go("review/"+RVW);};$("#rvn").onclick=()=>{RVW=addD(w,7);go("review/"+RVW);};const t=$("#rvt");if(t)t.onclick=()=>{RVW=cur;go("review");};
  $$("[data-rv]",P).forEach(x=>{lbGrow(x);x.oninput=()=>{lbGrow(x);const W=rvNow().weeks,o=W[w]||(W[w]={});o[x.dataset.rv]=x.value;o.at=Date.now();saveDoc(RV,800);$("#rvs").textContent="saved just now";};});
  wireEv(P);wireTodos(P);}
/* ---- pins: things he uses every day, at the top of the sidebar ---- */
const pins=()=>(M().pins=Array.isArray(M().pins)?M().pins:[]),pinned=(k,id)=>pins().some(p=>p.k===k&&p.id===id);
function pinToggle(k,id){const L=pins(),i=L.findIndex(p=>p.k===k&&p.id===id);if(i>=0){L.splice(i,1);toast("Unpinned");}else{if(L.length>=12){toast("You can pin up to 12 things");return;}L.push({k,id});toast("Pinned to the sidebar");}save();renderSide();}
const pinItem=(k,id)=>({label:pinned(k,id)?"Unpin from the sidebar":"Pin to the sidebar",icon:"pin",run:()=>pinToggle(k,id)});
function pinRows(){const h=location.hash.slice(1);return pins().map(p=>{let o=null;
    if(p.k==="biz"){const b=M().biz.find(x=>x.id===p.id);if(b)o={h:"b/"+b.id,t:b.name,lead:`<span class="bi pinbi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>`};}
    else if(p.k==="cat"){const c=catOf(p.id);if(c)o={h:"c/"+c.id,t:c.name,i:catIc(c)};}
    else if(p.k==="proj"){const x=proj(p.id);if(x&&!x.archived)o={h:"p/"+x.id,t:x.name,i:"folder"};}
    else if(p.k==="board"){const x=DS.docs[VB]&&vbNow().boards.find(y=>y.id===p.id);if(x)o={h:vbHref(x),t:x.title,i:"spark"};}
    else if(p.k==="lib"){const x=DS.docs[LB]&&lbNow().items.find(y=>y.id===p.id);if(x)o={h:"library/"+x.id,t:x.title,i:(LIBK[x.kind]||LIBK.file)[2]};}
    else if(p.k==="bp"){const x=DS.docs[LB]&&lbBps().find(y=>y.id===p.id);if(x)o={h:"library/bp/"+x.id,t:x.name,i:"map"};}
    return o?ni(o.h,o.i||"",o.t,{on:h===o.h||h.startsWith(o.h+"/"),lead:o.lead}):"";}).join("");}
/* ---- search inside: text of notes, notebook pages, SOP steps, guides, library items, board notes and to-dos ---- */
let CMDX=null,CMDXT=0;
async function cmdIndex(){if(CMDX&&Date.now()-CMDXT<20000)return CMDX;await Promise.all([nbDoc(),lbDoc(),vbDoc(),todoDoc()]);const out=[],jobs=[];
  const bt=d=>d&&Array.isArray(d.blocks)?d.blocks.map(b=>b.type==="table"?(b.rows||[]).map(r=>r.join(" ")).join("\n"):(b.text||"")).join("\n"):"";
  nbNow().books.forEach(bk=>(bk.pages||[]).forEach(p=>jobs.push(()=>getDoc("wsn/"+p.id).then(d=>out.push({h:"notebook/"+p.id,i:"note",t:p.title||"Untitled",w:"Notebook",x:bt(d)})))));
  M().projects.filter(p=>!p.archived).forEach(p=>(p.pages||[]).filter(g=>g.kind==="note").forEach(g=>jobs.push(()=>getDoc(PG(g.id)).then(d=>out.push({h:"p/"+p.id+"/"+g.id,i:"note",t:g.title,w:p.name,x:bt(d)})))));
  lbNow().items.forEach(i=>{const m=LIBK[i.kind]||LIBK.file;if(i.kind==="sop"||i.kind==="guide"||i.kind==="table")jobs.push(()=>getDoc(LBP(i.id)).then(d=>out.push({h:"library/"+i.id,i:m[2],t:i.title,w:m[0],x:i.kind==="sop"?((d&&d.steps)||[]).map(s=>(s.t||"")+"\n"+(s.x||"")).join("\n"):i.kind==="table"?((d&&d.rows)||[]).map(r=>r.join(" ")).join("\n"):bt(d)})));else out.push({h:"library/"+i.id,i:m[2],t:i.title,w:m[0],x:lbHay(i)});});
  vbNow().boards.forEach(b=>jobs.push(()=>getDoc(VBP(b.id)).then(d=>out.push({h:vbHref(b),i:"spark",t:b.title,w:"Vision board",x:[...((d&&d.notes)||[]).map(n=>n.text),...((d&&d.todos)||[]).map(n=>n.text),...((d&&d.nodes)||[]).map(n=>n.text||"")].join("\n")}))));
  todosNow().forEach(t=>out.push({h:t.pid?"p/"+t.pid+"/todos":t.biz?"b/"+t.biz+"/todos":"todos",i:"check",t:t.text,w:"To-do",x:(t.text||"")+"\n"+(t.note||"")}));
  for(let k=0;k<jobs.length;k+=20)await Promise.all(jobs.slice(k,k+20).map(f=>f().catch(()=>{})));CMDX=out;CMDXT=Date.now();return out;}
function cmdSnip(x,q){const i=x.toLowerCase().indexOf(q);if(i<0)return "";const a=Math.max(0,i-30),b=Math.min(x.length,i+q.length+40);return (a?"…":"")+x.slice(a,b).replace(/\s+/g," ").trim()+(b<x.length?"…":"");}
/* ---- Finances and the workspace share one list: every business is in both, categories come from the sidebar ---- */
const fnCats=()=>M().cats||[],fnBizOf=sp=>M().biz.find(b=>fnLink(b)===sp)||null,fnCid=sp=>{const b=fnBizOf(sp);return b&&catOf(b.cat)?b.cat:null;},fnCatOf=sp=>catOf(fnCid(sp));
let _fnSync=null;
function fnSync(){if(_fnSync)return _fnSync;return _fnSync=(async()=>{try{await fnDoc();const D=fnNow();let chM=false,chF=false;
  const cmap={};(Array.isArray(D.cats)?D.cats:[]).forEach(c=>{const nm=String(c.name||"").trim();if(!nm)return;let w=fnCats().find(x=>x.name.trim().toLowerCase()===nm.toLowerCase());
    if(!w&&D.spaces.some(s=>s.cat===c.id&&!s.solo)){w={id:uid(),name:nm,icon:c.icon||"layers",created:Date.now()};M().cats.push(w);chM=true;}if(w)cmap[c.id]=w.id;});
  D.spaces.forEach(sp=>{if(sp.solo)return;let b=fnBizOf(sp);if(!b){b={id:uid(),name:sp.name,desc:"",color:sp.color||"blue",cat:cmap[sp.cat]||null,created:Date.now(),fin:sp.id};M().biz.push(b);chM=true;}
    else{if(b.fin!==sp.id){b.fin=sp.id;chM=true;}if(!b.cat&&cmap[sp.cat]){b.cat=cmap[sp.cat];chM=true;}}});
  M().biz.forEach(b=>{if(b.sample)return;const sp=fnLink(b);if(sp){if(sp.name!==b.name){sp.name=b.name;chF=true;}if(b.color&&sp.color!==b.color){sp.color=b.color;chF=true;}return;}
    if(b.fin!==undefined&&b.fin!==null)return;const o={id:uid(),name:b.name,color:b.color||"blue",created:Date.now(),projects:[]};D.spaces.push(o);b.fin=o.id;chM=chF=true;});
  UN.busy=true;try{if(chM)save();if(chF)fnSave();}finally{UN.busy=false;}UN.base.__meta=unSnap("__meta");UN.base[FN]=unSnap(FN);
  if(chM||chF){renderSide();if(view.a==="finances"||view.a==="b"||view.a==="c")renderPage();}}finally{_fnSync=null;}})();}
/* business type (v105): b.mode "spaces" = not project dependent; its spaces are one page each, ids in b.sp */
const BZT={overview:["Overview","home"],projects:["Projects","folder"],vision:["Vision board","spark"],todos:["To-do list","check"],images:["Images","image"],voice:["Voice notes","mic"],videos:["Videos","video"],links:["Links","link"],table:["Table","table"],phases:["Phases","phases"],staff:["Staff","idcard"],kit:["Brand kit","palette"],logins:["Logins","key"]};
const BZSP={images:"Images",voice:"Voice notes",videos:"Videos",table:"Table",phases:"Phases"};
const bzTabs=b=>b&&b.mode==="spaces"?["overview","vision","todos","images","voice","videos","links","table","phases","staff","kit","logins","projects"]:["overview","projects","vision","todos","links","kit","staff","logins"];
function bizSpace(box,b,kind){if(!b.sp||typeof b.sp!=="object")b.sp={};if(!b.sp[kind]){b.sp[kind]=uid();save();}
  box.innerHTML=`<div id="pbody"></div>`;pageView($("#pbody",box),{id:"_bz",name:b.name,biz:b.id,pages:[]},{id:b.sp[kind],kind,title:BZSP[kind]+" · "+b.name});}
function bizTodos(box,b){
  box.innerHTML=`<div class="ptdbar"><div class="seg" role="group" aria-label="Show">${[["open","Open"],["done","Done"],["all","All"]].map(([k,l])=>`<button type="button" data-tf="${k}" class="${TDF===k?"on":""}">${l}</button>`).join("")}</div><button type="button" class="btn g sm" id="ptdn">${ic("plus",14)}New to-do</button></div>`
    +tdCard({title:"To-dos of "+b.name,list:todosNow().filter(t=>t.biz===b.id&&!t.pid),opts:{showBiz:false},quick:true});
  $$("[data-tf]",box).forEach(x=>x.onclick=()=>{TDF=x.dataset.tf;bizTodos(box,b);});
  $("#ptdn").onclick=()=>todoDlg(null,{biz:b.id});
  const q=$("[data-quick]",box);q.onsubmit=e=>{e.preventDefault();const i=$("input",q),v=i.value.trim();if(!v)return;todosNow().push({id:uid(),text:v,who:null,biz:b.id,pid:null,due:null,pri:"normal",rep:null,note:"",done:false,created:Date.now()});tdSave();renderPage();const n=$("[data-quick] input");if(n)n.focus();};
  wireTodos(box);}
/* v105: business vision boards have no to-do box any more — their to-dos move once into the business To-do list */
async function vbMoveBizTodos(){const B=vbNow().boards.filter(x=>x.biz&&bizOf(x.biz));let moved=0;
  for(const x of B){const path=VBP(x.id),d=await getDoc(path);if(!d||!Array.isArray(d.todos)||!d.todos.length)continue;
    d.todos.forEach(t=>{if(!String(t.text||"").trim())return;todosNow().push({id:uid(),text:String(t.text).trim().slice(0,300),who:null,biz:x.biz,pid:null,due:t.due||null,pri:"normal",rep:null,note:"From the vision board “"+x.title+"”"+((t.tags||[]).length?" · "+t.tags.map(g=>g.x).join(", "):""),done:!!t.done,doneAt:t.done?(t.doneAt||Date.now()):null,created:t.t||Date.now()});moved++;});
    delete d.todos;saveDoc(path);}
  if(moved){tdSave();renderSide();if(view.a==="b"||view.a==="todos"||view.a==="home")renderPage();}}
/* business tabs moved out of the Overview (v94) */
function bizLinks(box,b,k){
  box.innerHTML=`<section class="card"><div class="ch"><h2>Links & accounts</h2><span class="count">${k.links.length||""}</span></div>
     ${k.links.map(linkRow).join("")}<button type="button" class="row addrow" id="addL">${ic("plus",15)}Add a link</button></section>`;
  $("#addL").onclick=()=>linkDlg(b,k);
  $$("[data-lm]",box).forEach(x=>x.onclick=()=>{const l=k.links.find(y=>y.id===x.dataset.lm),i=k.links.indexOf(l);
    menu(x,[{label:"Edit",icon:"edit",run:()=>linkDlg(b,k,l)},{label:"Copy link",icon:"copy",run:()=>copyText(l.url,"Link")},...(i>0?[{label:"Move up",icon:"left",run:()=>{k.links.splice(i,1);k.links.splice(i-1,0,l);saveDoc(BP(b.id));renderPage();}}]:[]),"-",
      {label:"Delete",icon:"trash",danger:true,run:()=>{k.links.splice(i,1);saveDoc(BP(b.id));renderPage();toast("Link deleted",{label:"Undo",run:()=>{k.links.splice(i,0,l);saveDoc(BP(b.id));renderPage();}});}}]);});
}
function bizVision(box,b){LEGCUR=null;const cur=view.vb&&vbNow().boards.find(x=>x.id===view.vb&&x.biz===b.id);
  if(view.vb&&!cur)return go("b/"+b.id+"/vision");
  if(cur){const bc=catOf(b.cat);topBar(`${bc?`<a href="#c/${bc.id}">${esc(bc.name)}</a><span class="sep">/</span>`:""}<a href="#b/${b.id}" style="display:inline-flex;align-items:center;gap:6px"><span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>${esc(b.name)}</a><span class="sep">/</span><a href="#b/${b.id}/vision">Vision board</a><span class="sep">/</span><b>${esc(cur.title)}</b>`);return vbBoardView(box,cur);}
  box.innerHTML=`<div class="vbbh"><p>Boards for ${esc(b.name)}: what you want to build for this business, its strategies and plans. Each board keeps its name and its place.</p><button type="button" class="btn p" id="vbnew">${ic("plus",15)}New board</button></div><div id="vbbody"></div>`;
  $("#vbnew",box).onclick=()=>vbNew(b.id);vbListView($("#vbbody",box),b.id);}
function bizStaffTab(box,b){box.innerHTML=bizStaffCard(b);
  $("#addSf").onclick=()=>staffDlg(null,{biz:[b.id]});$$("[data-sfo]",box).forEach(x=>x.onclick=()=>{const p=sfNow().people.find(y=>y.id===x.dataset.sfo);if(p)staffView(p);});}
function bizLoginsTab(box,b){box.innerHTML=bizLoginsCard(b);const aL=$("#addLg");if(aL)aL.onclick=()=>loginDlg(null,{biz:b.id});wireLogins(box);}
function colorDlg(b,k,c){
  const dl=dialog({title:c?"Edit color":"Add a color",ok:c?"Save":"Add color",
    body:`<label class="field"><span>Name</span><input class="in" name="n" maxlength="40" placeholder="e.g. Primary green" value="${esc(c?c.name:"")}"></label>
      <div class="field"><span>Color</span><div class="hexrow"><input type="color" name="p" value="${esc(c?c.hex:"#0A66E8")}" aria-label="Pick a color"><input class="in" name="h" maxlength="7" value="${esc(c?c.hex:"#0A66E8")}" aria-label="Hex code" spellcheck="false"></div><small>Pick it, or type the hex code like #1F7A55.</small></div>`,
    onOk:s=>{let h=$("[name=h]",s).value.trim();if(!h.startsWith("#"))h="#"+h;if(/^#[0-9a-f]{3}$/i.test(h))h="#"+[...h.slice(1)].map(x=>x+x).join("");
      if(!/^#[0-9a-f]{6}$/i.test(h)){$("[name=h]",s).focus();toast("That hex code isn't valid");return false;}h=h.toUpperCase();
      const name=$("[name=n]",s).value.trim()||h;if(c)Object.assign(c,{name,hex:h});else k.colors.push({id:uid(),name,hex:h});saveDoc(BP(b.id));renderPage();}});
  const p=$("[name=p]",dl),h=$("[name=h]",dl);p.oninput=()=>{h.value=p.value.toUpperCase();};h.oninput=()=>{if(/^#[0-9a-f]{6}$/i.test(h.value.trim()))p.value=h.value.trim();};
}
function fontDlg(b,k,f){
  dialog({title:f?"Edit font":"Add a font",ok:f?"Save":"Add font",
    body:`<label class="field"><span>Font name</span><input class="in" name="n" maxlength="40" placeholder="e.g. Poppins" value="${esc(f?f.name:"")}"><small>Google Fonts show a live preview. Other fonts are saved by name.</small></label>
      <label class="field"><span>Used for</span><select class="in" name="r">${FROLES.map(r=>`<option${(f?f.role:"Headings")===r?" selected":""}>${r}</option>`).join("")}</select></label>`,
    onOk:s=>{const name=$("[name=n]",s).value.trim();if(!name){$("[name=n]",s).focus();toast("Type the font name");return false;}const role=$("[name=r]",s).value;
      if(f)Object.assign(f,{name,role});else k.fonts.push({id:uid(),name,role});saveDoc(BP(b.id));renderPage();}});
}
async function setLogo(b,k,file){
  if(!file.type.startsWith("image/")){toast("Choose an image file for the logo");return;}toast("Uploading the logo…");let r=null;
  if(file.type==="image/svg+xml"){const a=await LEG.assetsNS();if(a){try{const u=await a.upload(file);r={aid:u.id};}catch(e){toast("Couldn't upload that SVG"+(e&&e.code?" ("+e.code+")":""));return;}}}
  if(!r)r=await LEG.storeImage(file);if(!r)return;k.logo={...r,name:file.name};saveDoc(BP(b.id));renderPage();toast("Logo saved");
}
async function addFiles(b,k,files){
  const a=await LEG.assetsNS();if(!a){toast("Files save only when the workspace is opened from your Claude account");return;}let ok=0,bad=0;
  for(const f of files){if(f.size>20*1048576){toast("“"+f.name+"” is over 20 MB");bad++;continue;}
    try{const u=await a.upload(f);k.files.push({id:uid(),aid:u.id,name:f.name,size:f.size,type:f.type||"",added:Date.now()});ok++;saveDoc(BP(b.id));}catch(e){bad++;}}
  renderPage();toast(ok?(ok===1?"File uploaded":ok+" files uploaded")+(bad?" · "+bad+" not accepted":""):"That kind of file can't be stored here. Use PDF, images, fonts or text files.");
}
async function downloadAsset(o,name,what){try{const r=await fetch(asrc(o));if(!r.ok)throw 0;LEG.saveFile(await r.blob(),name,what);}catch(e){toast("Couldn't get that file");}}
const extOf=n=>{const m=/\.([a-z0-9]{1,5})$/i.exec(n||"");return m?m[1].toUpperCase():"FILE";};
function bizKit(box,b,k){
  k.fonts.forEach(f=>useFont(f.name));const save=()=>{saveDoc(BP(b.id));renderPage();};
  const more=(attr,id,label)=>`<button type="button" class="ib sm" ${attr}="${id}" aria-label="Actions for ${esc(label)}">${ic("dots")}</button>`;
  box.innerHTML=`<div class="cols"><div class="c1">
      <section class="card"><div class="ch"><h2>Logo</h2></div>
        <div class="logo-box">${k.logo?`<img src="${esc(asrc(k.logo))}" alt="Logo of ${esc(b.name)}">`:`<div><div class="empty-box" style="padding:0"><span class="tile">${ic("image")}</span></div><div style="margin-top:10px">No logo yet. PNG or SVG works best.</div></div>`}</div>
        <div class="cfoot"><label class="btn ${k.logo?"g":"p"} sm">${ic("upload",14)}${k.logo?"Replace":"Upload logo"}<input type="file" id="lgUp" accept="image/*" hidden></label>${k.logo?`<button type="button" class="btn g sm" id="lgDl">${ic("download",14)}Download</button><button type="button" class="btn q sm" id="lgRm">Remove</button>`:""}</div></section>
      <section class="card"><div class="ch"><h2>Fonts</h2><span class="count">${k.fonts.length||""}</span></div>
        ${k.fonts.map(f=>`<div class="row"><span class="ftile" style="font-family:${fontCss(f.name)}">Aa</span><span class="tx"><b style="font-family:${fontCss(f.name)};font-size:var(--t-md)">${esc(f.name)}</b><span class="meta">${esc(f.role)}</span></span><button type="button" class="ib sm" data-fc="${f.id}" aria-label="Copy the name ${esc(f.name)}" title="Copy name">${ic("copy")}</button>${more("data-fm",f.id,f.name)}</div>`).join("")}
        <button type="button" class="row addrow" id="addF">${ic("plus",15)}Add a font</button></section></div>
    <div class="c2">
      <section class="card"><div class="ch"><h2>Colors</h2><span class="count">${k.colors.length||""}</span></div>
        ${k.colors.map(c=>`<div class="row"><span class="csw" style="--c:${esc(c.hex)}"></span><span class="tx"><b>${esc(c.name)}</b><span class="meta">${esc(c.hex)}</span></span><button type="button" class="btn g sm" data-cc="${c.id}">${ic("copy",14)}Copy hex</button>${more("data-cm",c.id,c.name)}</div>`).join("")}
        <button type="button" class="row addrow" id="addC">${ic("plus",15)}Add a color</button></section>
      <section class="card"><div class="ch"><h2>Files</h2><span class="count">${k.files.length||""}</span><div class="r"><label class="btn g sm">${ic("upload",14)}Upload<input type="file" id="flUp" multiple hidden></label></div></div>
        ${k.files.length?k.files.map(f=>`<div class="row"><span class="ltile ext-b">${esc(extOf(f.name))}</span><span class="tx"><b>${esc(f.name)}</b><span class="meta">${fmtSize(f.size)} · added ${ago(f.added)}</span></span><button type="button" class="ib sm" data-fd="${f.id}" aria-label="Download ${esc(f.name)}" title="Download">${ic("download")}</button>${more("data-flm",f.id,f.name)}</div>`).join(""):`<div class="empty-box" style="padding:32px"><span class="tile">${ic("file")}</span><p>Brand guide, logo pack, product sheets… PDF, images, fonts and text files up to 20 MB each.</p></div>`}</section></div></div>`;
  $("#lgUp").onchange=e=>{const f=e.target.files[0];if(f)setLogo(b,k,f);};
  const rm=$("#lgRm");if(rm)rm.onclick=()=>{const old=k.logo;k.logo=null;save();toast("Logo removed",{label:"Undo",run:()=>{k.logo=old;save();}});};
  const ld=$("#lgDl");if(ld)ld.onclick=()=>downloadAsset(k.logo,k.logo.name||(b.name+" logo.png"),"Logo");
  $("#addC").onclick=()=>colorDlg(b,k);$("#addF").onclick=()=>fontDlg(b,k);
  $("#flUp").onchange=e=>{const fs=[...e.target.files];if(fs.length)addFiles(b,k,fs);e.target.value="";};
  $$("[data-cc]",box).forEach(x=>x.onclick=()=>copyText(k.colors.find(c=>c.id===x.dataset.cc).hex,"Hex code"));
  $$("[data-fc]",box).forEach(x=>x.onclick=()=>copyText(k.fonts.find(f=>f.id===x.dataset.fc).name,"Font name"));
  $$("[data-fd]",box).forEach(x=>x.onclick=()=>{const f=k.files.find(y=>y.id===x.dataset.fd);downloadAsset(f,f.name,"File");});
  const listMenu=(attr,arr,edit,what)=>$$(`[${attr}]`,box).forEach(x=>x.onclick=()=>{const it=arr.find(y=>y.id===x.getAttribute(attr)),i=arr.indexOf(it);
    menu(x,[...(edit?[{label:"Edit",icon:"edit",run:()=>edit(it)}]:[]),...(i>0?[{label:"Move up",icon:"left",run:()=>{arr.splice(i,1);arr.splice(i-1,0,it);save();}}]:[]),...(edit||i>0?["-"]:[]),
      {label:"Delete",icon:"trash",danger:true,run:()=>{arr.splice(i,1);save();toast(what+" deleted",{label:"Undo",run:()=>{arr.splice(i,0,it);save();}});}}]);});
  listMenu("data-cm",k.colors,c=>colorDlg(b,k,c),"Color");listMenu("data-fm",k.fonts,f=>fontDlg(b,k,f),"Font");listMenu("data-flm",k.files,null,"File");
}
function pProject(P){
  const p=proj(view.pid),b=bizOf(p.biz);if(!Array.isArray(p.pages))p.pages=[];const pages=p.pages;
  const cur=view.hist||view.todos?null:(pages.find(x=>x.id===view.pg)||pages[0]||null),ptd=todosNow().filter(t=>t.pid===p.id&&!t.done).length;
  const crumbs=()=>`<a href="#b/${b.id??"personal"}" style="display:inline-flex;align-items:center;gap:6px"><span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>${esc(b.name)}</a><span class="sep">/</span><b>${esc(p.name)}</b>`;
  topBar(crumbs());
  P.innerHTML=`<div class="ph"><div class="grow" style="flex-direction:column;align-items:flex-start;gap:8px">
      <input class="title-in" id="pt" value="${esc(p.name)}" aria-label="Project name" maxlength="80">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="badge b" style="${bvars(b.color)}">${esc(b.name)}</span>
        <button type="button" class="badge st-${p.status}" id="stB" style="cursor:pointer">${STATUS[p.status]}${ic("chev",12)}</button>
        ${(p.flags||[]).map(f=>`<span class="badge flag">${esc(f)}</span>`).join("")}${ptlOn("project",p.id)?`<button type="button" class="badge ptlb" id="ptlB">${ic("eye",12)}Portal on</button>`:""}<span class="muted" style="font-size:12.5px">${pages.length} page${pages.length===1?"":"s"} · updated ${ago(p.updated)}</span></div></div>
     <button type="button" class="ib" id="pm" aria-label="Project actions">${ic("dots",17)}</button></div>
   <div class="ptabs" role="tablist" aria-label="Pages"><div class="ptabs-s">
     ${pages.map(pg=>{const on=cur&&cur.id===pg.id;return `<span class="ptw${on?" on":""}" draggable="true" data-pg="${pg.id}"><a class="ptab" role="tab" aria-selected="${on}" href="#p/${p.id}/${pg.id}" draggable="false">${kicon(pg)}<span class="tt">${esc(pg.title)}</span></a>${on?`<button type="button" class="more" data-pgm="${pg.id}" aria-label="Actions for page ${esc(pg.title)}">${ic("dots",15)}</button>`:""}</span>`;}).join("")}
     </div><span class="ptw"><button type="button" class="ptab add" id="addPg">${ic("plus",15)}Add page</button></span><span class="sp"></span>
     <span class="ptw${view.todos?" on":""}"><a class="ptab" role="tab" aria-selected="${!!view.todos}" href="#p/${p.id}/todos">${ic("check",15)}To-dos${ptd?`<span class="n">${ptd}</span>`:""}</a></span>
     <span class="ptw${view.hist?" on":""}"><a class="ptab" role="tab" aria-selected="${view.hist}" href="#p/${p.id}/history">${ic("history",15)}History</a></span></div>
   <div id="pbody"></div>`;
  const t=$("#pt");t.onchange=()=>{const v=t.value.trim();if(!v||v===p.name){t.value=p.name;return;}p.name=v;touch(p);save();hlog(p.id,"rename","renamed the project to "+q(v),{merge:"rename"});renderSide();topBar(crumbs());};
  t.onkeydown=e=>{if(e.key==="Enter")t.blur();if(e.key==="Escape"){t.value=p.name;t.blur();}};
  $("#stB").onclick=e=>menu(e.currentTarget,Object.entries(STATUS).map(([k,v])=>({label:v,on:p.status===k,run:()=>setStatusP(p,k)})));
  $("#pm").onclick=e=>projectMenu(p,e.currentTarget);const pB=$("#ptlB");if(pB)pB.onclick=()=>portalDlg("project",p.id,p.name);
  $("#addPg").onclick=()=>addPageDlg(p);
  $$("[data-pgm]",P).forEach(x=>x.onclick=e=>{e.preventDefault();pageMenu(p,pages.find(y=>y.id===x.dataset.pgm),x);});
  $$(".ptw[data-pg] .ptab",P).forEach(a=>a.ondblclick=e=>{e.preventDefault();renamePage(p,pages.find(y=>y.id===a.parentNode.dataset.pg));});
  wireTabDrag(p);
  const box=$("#pbody");
  if(view.hist)return renderHist(box,p);
  if(view.todos)return projTodos(box,p);
  if(!cur){box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile">${ic("layers")}</span><h2>Add the first page</h2><p>A project holds pages of different kinds — notes, tables, diagrams, media. Pick one to start.</p>${kindGrid()}</div></section>`;
    $$(".kopt",box).forEach(o=>o.onclick=()=>addPage(p,o.dataset.k));return;}
  pageView(box,p,cur);
}
/* to-dos of one project (v94): the normal to-dos with pid = this project, so they also show in My to-dos */
async function projTodos(box,p){box.className="";box.innerHTML=`<div class="card"><div class="empty-box"><p>Opening…</p></div></div>`;
  await todoDoc();if(view.pid!==p.id||!view.todos||!document.contains(box))return;
  box.innerHTML=`<div class="ptdbar"><div class="seg" role="group" aria-label="Show">${[["open","Open"],["done","Done"],["all","All"]].map(([k,l])=>`<button type="button" data-tf="${k}" class="${TDF===k?"on":""}">${l}</button>`).join("")}</div><button type="button" class="btn g sm" id="ptdn">${ic("plus",14)}New to-do</button></div>`
    +tdCard({title:"To-dos of this project",list:todosNow().filter(t=>t.pid===p.id),opts:{showBiz:false},quick:true});
  $$("[data-tf]",box).forEach(x=>x.onclick=()=>{TDF=x.dataset.tf;projTodos(box,p);});
  $("#ptdn").onclick=()=>todoDlg(null,{pid:p.id,biz:p.biz||null});
  const q=$("[data-quick]",box);q.onsubmit=e=>{e.preventDefault();const i=$("input",q),v=i.value.trim();if(!v)return;todosNow().push({id:uid(),text:v,who:null,biz:p.biz||null,pid:p.id,due:null,pri:"normal",rep:null,note:"",done:false,created:Date.now()});tdSave();renderPage();const n=$("[data-quick] input");if(n)n.focus();};
  wireTodos(box);}
function kindGrid(){return `<div class="kgrid" style="max-width:760px;margin-top:8px">${Object.entries(KINDS).map(([key,k])=>`<button type="button" class="kopt" data-k="${key}"><span class="tile" style="background:${k.tint[0]};color:${k.tint[1]}">${ic(k.icon,19)}</span><span><b>${esc(k.label)}</b><small>${esc(k.sub)}</small></span></button>`).join("")}</div>`;}
const LEGK={note:"renderNote",phases:"renderSheets",table:"renderSheets",diagram:"renderBoard",images:"renderMedia",videos:"renderMedia",voice:"renderVoice",sheet:"renderSketch"};
function pageView(box,p,pg){const k=kindOf(pg);box.className="";LEGCUR=null;
  if(LEGK[pg.kind]){LEGCUR={p,pg};box.className="leg lwrap"+(pg.kind==="diagram"||pg.kind==="sheet"?" board":"");box.innerHTML=`<div class="empty-box"><p>Opening…</p></div>`;const tok=box._tok=uid(),path=PG(pg.id);
    getDoc(path).then(d=>{if(box._tok!==tok||!document.contains(box))return;if(!d){d=LEG.blank[pg.kind]();DS.docs[path]=d;saveDoc(path);}LEG[LEGK[pg.kind]](p,pg,DS.docs[path]);});return;}
  box.innerHTML=`<section class="card"><div class="empty-box"><span class="tile" style="background:${k.tint[0]};color:${k.tint[1]}">${ic(k.icon)}</span><span class="step">Step 2 · part ${k.part}</span>
    <h2>${esc(pg.title)}</h2><p>This ${esc(k.label)} page is created and saved. Its tools (${esc(k.sub.toLowerCase())}) come back in part ${k.part} of step 2, in the new look.</p></div></section>`;}
function addPageDlg(p){const dl=dialog({title:"Add a page",sub:"Pick the kind of page to add to "+q(p.name)+".",body:kindGrid(),ok:null,cls:"wide"});
  $$(".kopt",dl).forEach(o=>o.onclick=()=>{dl._close();addPage(p,o.dataset.k);});}
function addPage(p,kind){const k=KINDS[kind];const used=new Set(p.pages.map(x=>x.title));let t=k.label,n=1;while(used.has(t)){n++;t=k.label+" "+n;}
  const pg={id:uid(),kind,title:t,created:Date.now()};p.pages.push(pg);touch(p);save();hlog(p.id,"page+",`added the page ${q(t)} (${k.label})`,{pg:pg.id});go(`p/${p.id}/${pg.id}`);}
function renamePage(p,pg){if(!pg)return;
  dialog({title:"Rename page",ok:"Rename",body:`<label class="field"><span>Page name</span><input class="in" name="n" maxlength="60" value="${esc(pg.title)}"></label>`,
    onOk:s=>{const v=$("[name=n]",s).value.trim();if(!v){toast("Give the page a name");return false;}if(v===pg.title)return;const old=pg.title;pg.title=v;touch(p);save();hlog(p.id,"pgrename",`renamed the page ${q(old)} to ${q(v)}`,{pg:pg.id,merge:"pgrename:"+pg.id});route();}});}
function movePage(p,pg,d){const i=p.pages.indexOf(pg),j=i+d;if(j<0||j>=p.pages.length)return;p.pages.splice(i,1);p.pages.splice(j,0,pg);touch(p);save();hlog(p.id,"order","reordered the pages",{merge:"order"});route();}
function dupPage(p,pg){const n={id:uid(),kind:pg.kind,title:pg.title+" (copy)",created:Date.now()};p.pages.splice(p.pages.indexOf(pg)+1,0,n);copyDoc(pg.id,n.id);touch(p);save();hlog(p.id,"page+",`duplicated the page ${q(pg.title)}`,{pg:n.id});go(`p/${p.id}/${n.id}`);}
function trashPage(p,pg){const i=p.pages.indexOf(pg);if(i<0)return;p.pages.splice(i,1);M().trash.unshift({type:"page",at:Date.now(),pid:p.id,idx:i,page:pg});touch(p);save();hlog(p.id,"page-",`removed the page ${q(pg.title)}`);
  go("p/"+p.id);toast(`"${pg.title}" moved to Trash`,{label:"Undo",run:()=>restorePage(M().trash.find(t=>t.page&&t.page.id===pg.id))});}
function restorePage(t){if(!t)return;const p=proj(t.pid);if(!p){toast("Its project is no longer here");return false;}M().trash.splice(M().trash.indexOf(t),1);
  p.pages.splice(Math.min(t.idx??p.pages.length,p.pages.length),0,t.page);touch(p);save();hlog(p.id,"pgrestore",`brought back the page ${q(t.page.title)}`,{pg:t.page.id});if(view.pid===p.id)go(`p/${p.id}/${t.page.id}`);else route();return true;}
function pageMenu(p,pg,anchor){if(!pg)return;const i=p.pages.indexOf(pg),n=p.pages.length;
  menu(anchor,[{label:"Rename",icon:"edit",run:()=>renamePage(p,pg)},
    ...(i>0?[{label:"Move left",icon:"left",run:()=>movePage(p,pg,-1)}]:[]),...(i<n-1?[{label:"Move right",icon:"right",run:()=>movePage(p,pg,1)}]:[]),
    {label:"Duplicate",icon:"copy",run:()=>dupPage(p,pg)},"-",{label:"Delete page",icon:"trash",danger:true,run:()=>trashPage(p,pg)}]);}
function wireTabDrag(p){let from=null;
  $$(".ptw[data-pg]").forEach(w=>{
    w.ondragstart=e=>{from=w.dataset.pg;w.classList.add("drag");e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",from);}catch(x){}};
    w.ondragend=()=>{from=null;$$(".ptw").forEach(x=>x.classList.remove("drag","drop"));};
    w.ondragover=e=>{if(!from||from===w.dataset.pg)return;e.preventDefault();$$(".ptw").forEach(x=>x.classList.toggle("drop",x===w));};
    w.ondragleave=()=>w.classList.remove("drop");
    w.ondrop=e=>{e.preventDefault();if(!from||from===w.dataset.pg)return;const a=p.pages.findIndex(x=>x.id===from),pg=p.pages[a];p.pages.splice(a,1);
      const b=p.pages.findIndex(x=>x.id===w.dataset.pg);p.pages.splice(b+(a<=b?1:0),0,pg);touch(p);save();hlog(p.id,"order","reordered the pages",{merge:"order"});route();};});}
/* History tab */
let HSF="all";
const HKIND={all:null,edits:["edit","tick","untick","due","st","media+","media-"],pages:["page+","page-","pgrename","order","pgrestore"],sharing:["share","role","unshare"],project:["create","rename","status","flag","biz","arch","trash","restore"]};
function renderHist(box,p){
  box.innerHTML=`<section class="card"><div class="tools"><div class="seg" role="group" aria-label="Show">${[["all","All"],["edits","Edits"],["pages","Pages"],["sharing","Sharing"],["project","Project"]].map(([k,l])=>`<button type="button" data-hsf="${k}" class="${HSF===k?"on":""}">${l}</button>`).join("")}</div><div class="r"><span class="count" id="hsN"></span></div></div><div id="hsL"><div class="empty-box"><p>Opening…</p></div></div></section>`;
  $$("[data-hsf]",box).forEach(b=>b.onclick=()=>{HSF=b.dataset.hsf;$$("[data-hsf]",box).forEach(x=>x.classList.toggle("on",x===b));histPaint();});
  getDoc(HP(p.id)).then(()=>{if(view.hist&&view.pid===p.id)histPaint();});
}
function dayLabel(t){const d=new Date(t),n=new Date(),y=new Date();y.setDate(n.getDate()-1);if(d.toDateString()===n.toDateString())return "Today";if(d.toDateString()===y.toDateString())return "Yesterday";
  return d.toLocaleDateString("en-GB",{weekday:"short"})+", "+d.toLocaleDateString("en-GB",{day:"numeric",month:"short",...(d.getFullYear()!==n.getFullYear()?{year:"numeric"}:{})});}
function histPaint(){const box=$("#hsL"),p=proj(view.pid);if(!box||!p)return;const d=DS.docs[HP(p.id)],all=(d&&d.items)||[],kinds=HKIND[HSF],L=kinds?all.filter(e=>kinds.includes(e.k)):all;
  $("#hsN").textContent=all.length?all.length+(all.length===1?" change":" changes"):"";
  if(!L.length){box.innerHTML=`<div class="empty-box"><span class="tile">${ic("history")}</span><h2>${all.length?"Nothing of this kind yet":"No history yet"}</h2><p>${all.length?"Pick All to see every change.":"From now on, every change to this project is written here: who did it, what changed and when."}</p></div>`;return;}
  let h="",cur="";L.forEach(e=>{const dl=dayLabel(e.t);if(dl!==cur){cur=dl;h+=`<div class="hday">${dl}</div>`;}
    const pg=e.pg&&p.pages.find(x=>x.id===e.pg);
    h+=`<div class="hrow"><span class="av" title="${OWNER}">KN</span><span class="tx"><b>${OWNER}</b> ${esc(e.txt)}${e.n>1?` <span class="muted">· ${e.n} changes</span>`:""}</span>${pg?`<a class="pgchip" href="#p/${p.id}/${pg.id}">${kicon(pg,12)}<span>${esc(pg.title)}</span></a>`:""}<time>${new Date(e.t).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}</time></div>`;});
  box.innerHTML=h;}
function pArchive(P){
  topBar(crumb("archive","Archive"));const list=M().projects.filter(p=>p.archived);
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Archive</h1><p>Projects you put away. They keep everything and can come back any time.</p></div></div><span class="count">${list.length}</span></div>
   <section class="card">${list.length?list.map(p=>{const b=bizOf(p.biz);return `<div class="row"><span class="pi" style="${bvars(b.color)}">${esc(initials(p.name))}</span><span class="tx"><b>${esc(p.name)}</b><span class="meta">${esc(b.name)} · archived ${ago(p.updated)}</span></span><button type="button" class="btn g sm" data-un="${p.id}">${ic("restore",14)}Bring back</button></div>`;}).join(""):`<div class="empty-box"><span class="tile">${ic("archive")}</span><h2>Nothing archived</h2><p>Archive a project from its ••• menu.</p></div>`}</section>`;
  $$("[data-un]",P).forEach(x=>x.onclick=()=>{const p=proj(x.dataset.un);p.archived=false;touch(p);save();hlog(p.id,"arch","brought the project back from the archive");route();toast("Back in "+bizOf(p.biz).name);});
}
function trashRow(t,i){
  if(t.type==="page"){const p=proj(t.pid),k=kindOf(t.page);return `<div class="row"><span class="pi" style="background:${k.tint[0]};color:${k.tint[1]}">${ic(k.icon,16)}</span><span class="tx"><b>${esc(t.page.title)}</b><span class="meta">${esc(k.label)} page${p?" from "+esc(p.name):""} · deleted ${ago(t.at)}</span></span>
    <button type="button" class="btn g sm" data-rs="${i}"${p?"":" disabled"}>${ic("restore",14)}Restore</button><button type="button" class="btn q sm" data-del="${i}">Delete forever</button></div>`;}
  const p=t.project,b=bizOf(p.biz);return `<div class="row"><span class="pi" style="${bvars(b.color)}">${esc(initials(p.name))}</span><span class="tx"><b>${esc(p.name)}</b><span class="meta">Project in ${esc(b.name)} · ${(p.pages||[]).length} page${(p.pages||[]).length===1?"":"s"} · deleted ${ago(t.at)}</span></span>
    <button type="button" class="btn g sm" data-rs="${i}">${ic("restore",14)}Restore</button><button type="button" class="btn q sm" data-del="${i}">Delete forever</button></div>`;}
function purge(t){if(t.type==="page")delDoc(PG(t.page.id));else{(t.project.pages||[]).forEach(pg=>delDoc(PG(pg.id)));delDoc(HP(t.project.id));}}
const trashName=t=>t.type==="page"?t.page.title:t.project.name;
async function pTrash(P){
  topBar(crumb("trash","Trash"));await txDoc();if(view.a!=="trash")return;const list=M().trash,X=txNow().items,all=list.length+X.length;
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Trash</h1><p>Everything you delete stays here until you empty the trash: businesses, projects, pages, to-dos, library items, blueprints, vision boards, staff cards and subscriptions.</p></div></div><span class="count">${all}</span>${all?`<button type="button" class="btn g" id="empty">${ic("trash",15)}Empty trash</button>`:""}</div>
   <section class="card">${all?X.map(txRow).join("")+list.map(trashRow).join(""):`<div class="empty-box"><span class="tile">${ic("trash")}</span><h2>Trash is empty</h2></div>`}</section>`;
  $$("[data-txr]",P).forEach(x=>x.onclick=()=>{const o=txNow().items.find(y=>y.id===x.dataset.txr);if(o)txRestore(o);});
  $$("[data-txd]",P).forEach(x=>x.onclick=()=>{const o=txNow().items.find(y=>y.id===x.dataset.txd);if(o)confirmDlg(`Delete "${o.label||"this"}" forever?`,"This can't be undone.","Delete forever",()=>{txForever(o);route();});});
  $$("[data-rs]",P).forEach(x=>x.onclick=()=>{const t=M().trash[+x.dataset.rs];
    if(t.type==="page"){if(restorePage(t))toast("Page restored");return;}
    M().trash.splice(M().trash.indexOf(t),1);if(t.project.biz&&!M().biz.find(b=>b.id===t.project.biz))t.project.biz=null;M().projects.push(t.project);save();hlog(t.project.id,"restore","brought the project back from Trash");route();toast("Restored");});
  $$("[data-del]",P).forEach(x=>x.onclick=()=>{const t=M().trash[+x.dataset.del];confirmDlg(`Delete "${trashName(t)}" forever?`,"This can't be undone.","Delete forever",()=>{M().trash.splice(M().trash.indexOf(t),1);purge(t);save();route();});});
  const e=$("#empty");if(e)e.onclick=()=>confirmDlg("Empty the trash?",`${all} item${all>1?"s":""} will be deleted forever.`,"Empty trash",()=>{M().trash.forEach(purge);M().trash=[];save();txNow().items.slice().forEach(txForever);route();});
}
function pBackup(P){
  topBar(crumb("download","Backup"));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">Backup</h1><p>Download everything as one file, or restore from a file you downloaded.</p></div></div></div>
   <div class="grid"><section class="card pad" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><span class="empty-box" style="padding:0;align-items:flex-start"><span class="tile">${ic("download")}</span></span><h2>Download a backup</h2><p class="muted" style="margin:0;font-size:var(--t-sm)">${bizList().length} businesses · ${M().projects.length} projects · ${M().projects.reduce((n,p)=>n+(p.pages||[]).length,0)} pages</p><button type="button" class="btn p" id="dl">${ic("download",15)}Download</button></section>
   <section class="card pad" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><span class="empty-box" style="padding:0;align-items:flex-start"><span class="tile">${ic("upload")}</span></span><h2>Restore from a file</h2><p class="muted" style="margin:0;font-size:var(--t-sm)">Replaces what is in the workspace now.</p><label class="btn g">${ic("upload",15)}Choose file<input type="file" id="ul" accept=".json,application/json" hidden></label></section></div>`;
  $("#dl").onclick=async()=>{const docs=await allDocs();const blob=new Blob([JSON.stringify({app:"karim-workspace",v:3,at:new Date().toISOString(),meta:M(),docs},null,1)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="karim-workspace-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);};
  $("#ul").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!j||j.app!=="karim-workspace"||!j.meta)throw 0;
    confirmDlg("Restore this backup?","Everything in the workspace now is replaced by the file.","Restore",()=>{S.meta=fix(j.meta);save();Object.entries(j.docs||{}).forEach(([p,v])=>{if(/^ws[phbticnlfkyrdmgvauwx]\/[\w-]+$/.test(p)&&v&&typeof v==="object"){DS.docs[p]=v;saveDoc(p);}});go("home");toast("Backup restored");});}catch(x){toast("This file is not a workspace backup");}e.target.value="";};
}
function pSoon(P,k){
  const s=SPACES[k];topBar(crumb(s.i,s.t));
  P.innerHTML=`<div class="ph"><div class="grow"><div><h1 class="pt">${esc(s.t)}</h1><p>${esc(s.d)}</p></div></div></div>
   <div class="card"><div class="empty-box"><span class="tile">${ic(s.i)}</span><span class="step">Step ${s.step}</span><h2>${esc(s.t)} is coming</h2><p>${s.f.length?"Here is what this space will have:":"I'll build it once you tell me how your finances should work."}</p>
     ${s.f.length?`<div class="soon-list">${s.f.map(x=>`<div>${ic("tick",14)}<span>${esc(x)}</span></div>`).join("")}</div>`:""}</div></div>`;
}

/* ======================= search (Ctrl / ⌘ K) ======================= */
function openCmd(){
  if($(".cmd"))return;
  const pages=[["home","home","Home"],["todos","check","To-dos"],["calendar","calendar","Calendar"],["notebook","book","Notebook"],["vision","spark","Vision board"],["review","history","Weekly review"],["subs","repeat","Subscriptions"],["team","users","Team"],["staff","idcard","Staff"],["logins","key","Logins"],["finances","wallet","Finances"],["library","library","Library"],["drawing","pen","Drawing"],["archive","archive","Archive"],["trash","trash","Trash"],["backup","download","Backup"]];
  const s=document.createElement("div");s.className="scrim";
  s.innerHTML=`<div class="dlg cmd" role="dialog" aria-modal="true" aria-label="Search"><label class="sinput">${ic("search")}<input class="in" id="cq" placeholder="Search everything, even words inside notes" aria-label="Search" autocomplete="off"></label><div class="cmd-list" id="cl" role="listbox"></div></div>`;
  document.body.appendChild(s);let sel=0,items=[];
  const draw=()=>{const q=$("#cq").value.trim().toLowerCase(),m=x=>!q||x.toLowerCase().includes(q);
    const bz=[...bizList(),...(projOf(null).length?[PERSONAL]:[])].filter(b=>m(b.name)).map(b=>({h:"b/"+(b.id??"personal"),lead:`<span class="bi" style="${bvars(b.color)}">${esc(initials(b.name))}</span>`,t:b.name,g:"Businesses"}));
    const ct=catList().filter(c=>m(c.name)).map(c=>({h:"c/"+c.id,lead:ic(catIc(c)),t:c.name,sub:bizList().filter(b=>b.cat===c.id).length+" businesses",g:"Categories"}));
    const pr=M().projects.filter(p=>m(p.name)).slice(0,12).map(p=>({h:"p/"+p.id,lead:`<span class="sd ${p.status}"></span>`,t:p.name+(p.archived?" (archived)":""),sub:bizOf(p.biz).name,g:"Projects"}));
    const pg=pages.filter(x=>m(x[2])).map(x=>({h:x[0],lead:ic(x[1]),t:x[2],g:"Pages"}));
    const pe=members().filter(u=>m(u.name)||m(u.email)).slice(0,8).map(u=>({h:"team",lead:mav(u,20),t:u.name,sub:u.email,g:"People"}));
    const cv=inboxNow().threads.filter(th=>thPeople(th).length&&m(thName(th))).slice(0,6).map(th=>({h:"inbox/"+th.id,lead:ic("inbox"),t:thName(th),g:"Conversations"}));
    const ce=calNow().events.filter(e=>m(e.title)).slice(0,6).map(e=>({h:"calendar/"+e.id,lead:ic(e.kind==="meeting"?"users":"calendar"),t:e.title,sub:dNice(e.start)+(e.t1?" · "+e.t1:""),g:"Calendar"}));
    const np=nbNow().books.flatMap(b=>b.pages.filter(p=>m(p.title)).map(p=>({h:"notebook/"+p.id,lead:ic("note"),t:p.title,sub:b.name,g:"Notebook"}))).slice(0,6),nq=nbNow().quick.filter(x=>m(x.text)).slice(0,4).map(x=>({h:"notebook/quick",lead:ic("spark"),t:x.text.split("\n")[0].slice(0,80),sub:"Quick note",g:"Notebook"}));
    const sf=sfNow().people.filter(p=>m(p.name)||m(p.role||"")).slice(0,6).map(p=>({h:"staff/"+p.id,lead:ic("idcard"),t:p.name,sub:p.role||"",g:"Staff"}));
    const lb=[...lbBps().filter(b=>m(b.name)).slice(0,4).map(b=>({h:"library/bp/"+b.id,lead:ic("map"),t:b.name,sub:"Blueprint",g:"Library"})),...lbNow().items.filter(i=>m(i.title)||(i.tags||[]).some(t=>m(t))).slice(0,6).map(i=>({h:"library/"+i.id,lead:ic((LIBK[i.kind]||LIBK.file)[2]),t:i.title,sub:(LIBK[i.kind]||LIBK.file)[0],g:"Library"}))];
    const vb=vbNow().boards.filter(x=>m(x.title)).slice(0,5).map(x=>({h:vbHref(x),lead:ic("spark"),t:x.title,sub:x.biz?"Vision board · "+((bizOf(x.biz)||{}).name||""):"Vision board",g:"Vision board"}));
    const dw=dwNow().sheets.filter(x=>m(x.title)).slice(0,5).map(x=>({h:"drawing/"+x.id,lead:ic("pen"),t:x.title,sub:"Drawing sheet",g:"Drawing"}));
    const fs=fnNow().spaces.flatMap(x=>[{h:"finances/"+x.id,t:x.name,sub:"Business"},...x.projects.map(y=>({h:"finances/"+x.id+"/"+y.id,t:y.name,sub:x.name}))]).filter(x=>m(x.t)).slice(0,6).map(x=>({...x,lead:ic("wallet"),g:"Finances"}));
    const lg=VD?VD.items.filter(e=>m(e.name)||m(e.user||"")).slice(0,6).map(e=>({h:"logins/"+e.id,lead:ic("key"),t:e.name,sub:e.user||"",g:"Logins"})):[];
    const td=todosNow().filter(t=>!t.done&&m(t.text)).slice(0,8).map(t=>({h:"todos",lead:ic("check"),t:t.text,sub:t.due?dNice(t.due):"",g:"To-dos"}));
    const seen=new Set([...ct,...bz,...pr,...td,...ce,...np,...nq,...lg,...lb,...vb,...dw,...fs,...pe,...sf,...pg].map(x=>x.h+"|"+x.t)),ins=q.length>=2&&CMDX?CMDX.filter(x=>!m(x.t||"")&&(x.x||"").toLowerCase().includes(q)).slice(0,8).map(x=>({h:x.h,lead:ic(x.i||"file"),t:x.t,sub:x.w+" · "+cmdSnip(x.x,q),g:"Found inside"})).filter(x=>!seen.has(x.h+"|"+x.t)):[];
    const su=DS.docs[SU]?suNow().subs.filter(x=>m(x.name)).slice(0,4).map(x=>({h:"subs",lead:ic("repeat"),t:x.name,sub:"Subscription",g:"Subscriptions"})):[];
    items=[...ct,...bz,...pr,...td,...ce,...np,...nq,...lg,...lb,...vb,...dw,...fs,...su,...pe,...sf,...pg,...ins];sel=Math.min(sel,Math.max(0,items.length-1));let g="";
    $("#cl").innerHTML=items.length?items.map((it,i)=>(it.g!==g?`<div class="lab">${(g=it.g)}</div>`:"")+`<button type="button" role="option" data-i="${i}" class="${i===sel?"sel":""}" aria-selected="${i===sel}">${it.lead}<span>${esc(it.t)}</span>${it.sub?`<span class="muted" style="margin-left:auto;font-size:var(--t-xs)">${esc(it.sub)}</span>`:""}</button>`).join(""):`<div class="none">Nothing found</div>`;
    $$("#cl [data-i]").forEach(b=>b.onclick=()=>pick(+b.dataset.i));};
  const close=()=>s.remove();const pick=i=>{const it=items[i];if(!it)return;close();go(it.h);};
  $("#cq").oninput=()=>{sel=0;draw();};cmdIndex().then(()=>{if(document.contains(s)&&$("#cq").value.trim())draw();}).catch(()=>{});
  s.addEventListener("keydown",e=>{if(e.key==="Escape"){close();}if(e.key==="ArrowDown"){e.preventDefault();sel=Math.min(items.length-1,sel+1);draw();$("#cl .sel")?.scrollIntoView({block:"nearest"});}if(e.key==="ArrowUp"){e.preventDefault();sel=Math.max(0,sel-1);draw();$("#cl .sel")?.scrollIntoView({block:"nearest"});}if(e.key==="Enter"){e.preventDefault();pick(sel);}});
  s.addEventListener("pointerdown",e=>{if(e.target===s)close();});draw();$("#cq").focus();
}
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(S.ready)openCmd();}if(e.key==="Escape"){document.body.classList.remove("nav-open");const sc=$$(".scrim").pop();if(sc&&sc._close)sc._close();}});
document.addEventListener("click",e=>{if(document.body.classList.contains("nav-open")&&!e.target.closest(".side")&&!e.target.closest("#menuBtn"))document.body.classList.remove("nav-open");});


/* ======================= LEGACY PAGE TOOLS (Block note, Phase table, Table) =======================
   Ported from v54 so every feature stays; restyled to B1 by the ".leg" CSS layer. Runs in its own scope. */
let LEGCUR=null;const EDLOG={};
function legTouch(pid){if(LEGCUR&&LEGCUR.touch){LEGCUR.touch();return;}const p=proj(pid);if(!p)return;p.updated=Date.now();save();const c=LEGCUR;if(!c||c.p.id!==pid)return;const k=pid+":"+c.pg.id,t=Date.now();
  if(!EDLOG[k]||t-EDLOG[k]>120000){EDLOG[k]=t;hlog(pid,"edit","edited "+q(c.pg.title),{pg:c.pg.id,merge:"edit:"+c.pg.id});}}
const LEG=(()=>{
  if(!document.getElementById("pop")){const e=document.createElement("div");e.id="pop";e.className="lpop";e.hidden=true;document.body.appendChild(e);}
  if(!document.getElementById("dlgRoot")){const e=document.createElement("div");e.id="dlgRoot";document.body.appendChild(e);}
  const S={docs:DS.docs,get meta(){return M();}};const live=()=>M().projects.filter(p=>!p.archived);
function renameDlg(title,value,run){dialog(`<h2>${esc(title)}</h2><div class="fld" style="margin-top:14px"><input class="input" id="rnI" value="${esc(value)}" autofocus></div><div class="acts"><button class="btn btn-outline" data-x>Cancel</button><button class="btn btn-primary" data-ok>Save</button></div>`,
  d=>{const ok=()=>{const v=$("#rnI").value.trim();if(!v)return;closeDlg();run(v);};$("[data-x]",d).onclick=closeDlg;$("[data-ok]",d).onclick=ok;$("#rnI").onkeydown=e=>{if(e.key==="Enter")ok();};});}const H={mute:false,base:{},refocus:null,mark(){},known(){},commit(){},cur(){return "";},apply(){}};let JUMP=null;
  const toastUndo=m=>toast(m);
  const pathOf=pg=>pg.path||PG(pg.id);const save=(path,delay)=>saveDoc(path,delay);const touch=pid=>legTouch(pid);
const SVG=(d,c="ico")=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I={plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',note:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="m9 13 2 2 4-4"/>',
  diag:'<rect x="3" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="15" width="8" height="6" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><path d="M7 9v6a2 2 0 0 0 2 2h4M11 6h2"/>',
  dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',side:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  grip:'<circle cx="9" cy="6" r="1.1"/><circle cx="15" cy="6" r="1.1"/><circle cx="9" cy="12" r="1.1"/><circle cx="15" cy="12" r="1.1"/><circle cx="9" cy="18" r="1.1"/><circle cx="15" cy="18" r="1.1"/>',
  text:'<path d="M5 6h14M5 12h14M5 18h9"/>',h:'<path d="M6 4v16M18 4v16M6 12h12"/>',todo:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  bullet:'<circle cx="6" cy="7" r="1.4"/><circle cx="6" cy="17" r="1.4"/><path d="M11 7h9M11 17h9"/>',quote:'<path d="M5 6v12M10 8h9M10 12h9M10 16h6"/>',divider:'<path d="M4 12h16"/>',
  phases:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M9 8v13M15 8v13"/>',table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
  box:'<rect x="4" y="6" width="16" height="12" rx="2"/>',pill:'<rect x="3" y="8" width="18" height="8" rx="4"/>',circle:'<circle cx="12" cy="12" r="8"/>',
  sticky:'<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/>',label:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',minus:'<path d="M5 12h14"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  frame:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',pin:'<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>',archive:'<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',num:'<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'};
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
const TONES=["orange","yellow","lime","green","teal","sky","blue","indigo","purple","pink","red","brown","gray","black","white"];
const ICO={callout:'<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',toggle:'<path d="m9 6 6 6-6 6"/>',table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',date:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',mention:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'};
const BLOCKS=[["text","Text","Plain writing",I.text],["h1","Heading","Big title",I.h],["h2","Subheading","Smaller title",I.h],["h3","Small heading","Third level",I.h],["todo","Checkbox","A task you can tick",I.todo],["bullet","Bullet","Simple list item",I.bullet],["num","Numbered list","1. 2. 3.",I.num],["quote","Quote","Set a line apart",I.quote],["callout","Callout","A colored box that stands out",ICO.callout],["toggle","Toggle","Open and close what is under it",ICO.toggle],["code","Code","Monospace box",ICO.code],["divider","Divider","Line between parts",I.divider],["divider2","Bold divider","Thick dark line",I.divider],["image","Image","Upload a picture",I.image],["table","Table","Rows and columns",ICO.table],["date","Today's date","Write the date here",ICO.date]];
const TEXTY=["text","h1","h2","h3","todo","bullet","num","quote","callout","toggle","code"];
function newPhases(){const cols=[["Phase 1","orange"],["Phase 2","green"],["Phase 3","blue"]].map(([n,t])=>({id:uid(),name:n,tone:t,check:true}));
  return{id:uid(),title:"New plan",sub:"What this table is for",tone:"yellow",cols,rows:[0,1,2,3,4].map(()=>({id:uid(),cells:{}}))};}
function newTable(){return{id:uid(),title:"New table",tone:"gray",cols:[{id:uid(),name:"Item",kind:"text"},{id:uid(),name:"Notes",kind:"text"},{id:uid(),name:"Done",kind:"check"}],rows:[0,1,2].map(()=>({id:uid(),cells:{}}))};}
/* the four kinds of page a project can hold */
function editable(el){el.setAttribute("contenteditable","plaintext-only");if(el.contentEditable!=="plaintext-only")el.setAttribute("contenteditable","true");}
const readText=el=>(el.getAttribute("contenteditable")==="plaintext-only"?el.textContent:el.innerText).replace(/\n$/,"");
function caretOff(el){const s=getSelection();if(!s.rangeCount)return 0;const r=s.getRangeAt(0),p=r.cloneRange();p.selectNodeContents(el);p.setEnd(r.endContainer,r.endOffset);return p.toString().length;}
function caret(el,end=true,off=null){el.focus();const s=getSelection(),r=document.createRange();if(off!=null&&el.firstChild&&el.firstChild.nodeType===3){r.setStart(el.firstChild,Math.min(off,el.firstChild.length));r.collapse(true);}else{r.selectNodeContents(el);r.collapse(!end);}s.removeAllRanges();s.addRange(r);}
const fmtDate=t=>t?new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"—";
function ring(p){const c=2*Math.PI*6,o=c*(1-p/100);return `<svg class="ring" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="#e4e4e7" stroke-width="2.4"/><circle cx="8" cy="8" r="6" fill="none" stroke="${p===100?"#16a34a":"#18181b"}" stroke-width="2.4" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 8 8)" stroke-linecap="round"/></svg>`;}
const pop=$("#pop");let popAnchor=null,popClose=null;
function openPop(anchor,html,{wire,at,onClose}={}){
  closePop();pop.innerHTML=html;pop.hidden=false;popAnchor=anchor;popClose=onClose||null;
  const r=at||anchor.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=Math.min(r.left,innerWidth-pw-12),y=r.bottom+6;if(y+ph>innerHeight-12)y=Math.max(12,r.top-ph-6);
  pop.style.left=Math.max(12,x)+"px";pop.style.top=y+"px";if(wire)wire(pop);
}
function closePop(){if(pop.hidden)return;pop.hidden=true;pop.innerHTML="";popAnchor=null;const c=popClose;popClose=null;if(c)c();}
document.addEventListener("pointerdown",e=>{if(!pop.hidden&&!pop.contains(e.target)&&!(popAnchor&&popAnchor.contains(e.target)))closePop();},true);
addEventListener("keydown",e=>{if(e.key==="Escape"){if(!pop.hidden){closePop();e.stopPropagation();}else if($(".scrim-dlg")){closeDlg();e.stopPropagation();}}},true);
function menu(anchor,items,opts={}){
  openPop(anchor,items.map(it=>it==="-"?"<hr>":it.group?`<div class="grp">${esc(it.group)}</div>`:it.html?it.html:`<button class="mi${it.danger?" danger":""}" data-k="${it.k}">${it.icon?SVG(it.icon):""}<span>${esc(it.label)}${it.sub?`<small>${esc(it.sub)}</small>`:""}</span></button>`).join(""),
    {...opts,wire:p=>{p.querySelectorAll(".mi[data-k]").forEach(b=>b.onclick=()=>{const it=items.find(i=>i.k===b.dataset.k);closePop();it.run();});if(opts.wire2)opts.wire2(p);}});
}
let DLGOFF=null;function closeDlg(){$("#dlgRoot").innerHTML="";const f=DLGOFF;DLGOFF=null;if(f)f();}
function dialog(html,wire){$("#dlgRoot").innerHTML=`<div class="scrim-dlg"><div class="dlg" role="dialog" aria-modal="true">${html}</div></div>`;const s=$(".scrim-dlg");s.onpointerdown=e=>{if(e.target===s)closeDlg();};wire($(".dlg"));const f=$(".dlg [autofocus]");if(f){f.focus();if(f.select)f.select();}}
const KEY=MAC?"⌘":"Ctrl+";
function flash(el,scroll=true){if(!el)return;if(scroll)el.scrollIntoView({block:"center",behavior:"smooth"});el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1800);}
let ASSETS;const TMPIMG={};
async function assetsNS(){if(ASSETS!==undefined)return ASSETS;try{ASSETS=window.claude&&typeof window.claude.use==="function"?await window.claude.use("assets"):null;}catch(e){ASSETS=null;}return ASSETS;}
const imgSrc=o=>TMPIMG[o.id]||(o.aid?"/_blob/"+o.aid:(o.src||""));
function pickImage(cb){const i=document.createElement("input");i.type="file";i.accept="image/*";i.onchange=()=>{if(i.files&&i.files[0])cb(i.files[0]);};i.click();}
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});}
function canvasBlob(im,k,type,q){const c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const g=c.getContext("2d");
  if(type==="image/jpeg"){g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);}g.drawImage(im,0,0,c.width,c.height);return new Promise(r=>c.toBlob(b=>r({b,c}),type,q));}
async function storeImage(file){
  const url=URL.createObjectURL(file);let im;try{im=await loadImg(url);}catch(e){URL.revokeObjectURL(url);toast("That file isn't an image we can read");return null;}
  const W0=im.naturalWidth,H0=im.naturalHeight,ar=H0/W0,a=await assetsNS();
  if(a){let blob=file;const ok=/^image\/(png|jpeg|gif|webp)$/.test(file.type),k=Math.min(1,1800/Math.max(W0,H0));
    if(!ok||(k<1&&file.type!=="image/gif")||file.size>8e6){const t=file.type==="image/png"?"image/png":"image/jpeg";blob=(await canvasBlob(im,k,t,.88)).b;}
    for(let t=0;t<2;t++){try{const r=await a.upload(blob,{type:blob.type});URL.revokeObjectURL(url);return{aid:r.id,ar};}
      catch(e){if(e&&e.code==="store_unavailable"&&t===0){await new Promise(r=>setTimeout(r,900));continue;}toast("Couldn't upload the image"+(e&&e.code?" ("+e.code+")":""));URL.revokeObjectURL(url);return null;}}}
  const k=Math.min(1,900/Math.max(W0,H0)),{c}=await canvasBlob(im,k,"image/jpeg",.8);URL.revokeObjectURL(url);return{src:c.toDataURL("image/jpeg",.8),ar};}
/* ======================= BLOCK NOTE ======================= */
/* Each block keeps `html` (formatted: b,i,u,s + span color/background/size/font) and `text` (plain, for search and counts). */
const NFONTS=[["sans","Default","Inter","var(--font)"],["serif","Serif","Newsreader","'Newsreader',Georgia,serif"],["mono","Mono","Geist Mono","'Geist Mono',ui-monospace,monospace"],["hand","Handwriting","Caveat","'Caveat',cursive"],["display","Display","Bricolage Grotesque","'Bricolage Grotesque',sans-serif"]];
const NSIZES=[10,11,12,13,14,15,16,18,20,22,24,28,32,36,40,48,56,64,72,96];
/* a number box + list of sizes, used everywhere text size is picked */
function sizeChips(cur,attr){return `<div class="fs-in"><input type="number" min="6" max="200" value="${cur||""}" placeholder="px" aria-label="Text size" data-fsin><button class="btn btn-primary" data-fsok>Set</button></div>
  <div class="fs-chips">${[12,14,16,18,20,24,28,32,40,48].map(v=>`<button class="dv-b opt${+cur===v?" on":""}" ${attr}="${v}">${v}</button>`).join("")}</div>`;}
function sizePicker(cur,attr,withDefault){return `<div class="fs-in"><input type="number" min="6" max="200" value="${cur||""}" placeholder="px" aria-label="Text size" data-fsin><button class="btn btn-primary" data-fsok>Set</button></div>
  <div class="fs-list">${withDefault?`<button class="fp-it" ${attr}="">Default</button>`:""}${NSIZES.map(v=>`<button class="fp-it${+cur===v?" on":""}" ${attr}="${v}"><span style="font-size:${Math.min(v,24)}px">${v}</span></button>`).join("")}</div>`;}
function wireSizePicker(p,attr,apply){$$(`[${attr}]`,p).forEach(x=>x.onclick=()=>apply(x.getAttribute(attr)===""?null:+x.getAttribute(attr)));
  const inp=$("[data-fsin]",p),go=()=>{const v=Math.round(+inp.value);if(!(v>=6&&v<=200)){inp.focus();return;}apply(v);};$("[data-fsok]",p).onclick=go;
  inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();go();}};const on=$(".fp-it.on",p);if(on)on.scrollIntoView({block:"nearest"});}
const TCOL=[["Default","#09090b"],["Gray","#71717a"],["Red","#dc2626"],["Orange","#ea580c"],["Yellow","#ca8a04"],["Green","#16a34a"],["Blue","#2563eb"],["Purple","#7c3aed"],["Pink","#db2777"]];
const HCOL=[["None","transparent"],["Yellow","#fef08a"],["Green","#bbf7d0"],["Blue","#bfdbfe"],["Purple","#ddd6fe"],["Pink","#fbcfe8"],["Red","#fecaca"],["Orange","#fed7aa"],["Gray","#e4e4e7"]];
const DIVW=[["Thin",1],["Medium",2],["Bold",4],["Heavy",8]];
const DIVL=[["Solid","solid"],["Dashed","dashed"],["Dotted","dotted"],["Double","double"]];
const DIVC=[["Light","#e4e4e7"],["Dark","#18181b"],["Orange","#f97316"],["Green","#22c55e"],["Blue","#3b82f6"],["Purple","#8b5cf6"],["Red","#ef4444"],["Yellow","#eab308"]];
const okColor=v=>/^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%]+\))$/i.test(v.trim());
const noColor=v=>/^(transparent|rgba\(0,\s*0,\s*0,\s*0\)|rgb\(9,\s*9,\s*11\)|#09090b)$/i.test(v.trim());
function fontOf(v){v=(v||"").toLowerCase();const f=NFONTS.find(f=>v.includes(f[2].toLowerCase()));return f&&f[0]!=="sans"?f[3]:null;}
function cleanHTML(root){
  const walk=(n,first)=>{
    if(n.nodeType===3)return esc(n.data);
    if(n.nodeType!==1)return "";
    const t=n.tagName;if(t==="BR")return "<br>";
    let inner="";n.childNodes.forEach((c,i)=>inner+=walk(c,i===0));
    if(t==="DIV"||t==="P")return (first?"":"<br>")+inner;
    if(!inner)return "";
    const st=n.style||{},css=[];
    const col=st.color||(t==="FONT"&&n.getAttribute("color"))||"";if(col&&okColor(col)&&!noColor(col))css.push("color:"+col);
    const bg=st.backgroundColor||"";if(bg&&okColor(bg)&&!noColor(bg))css.push("background-color:"+bg);
    const ff=fontOf(st.fontFamily||(t==="FONT"&&n.getAttribute("face"))||"");if(ff)css.push("font-family:"+ff);
    const fs=(st.fontSize||"").trim();if(/^\d{1,2}(\.\d+)?px$/.test(fs))css.push("font-size:"+fs);
    let out=css.length?`<span style="${css.join(";")}">${inner}</span>`:inner;
    const fw=st.fontWeight,td=st.textDecorationLine||st.textDecoration||"";
    if(t==="B"||t==="STRONG"||fw==="bold"||+fw>=600)out="<b>"+out+"</b>";
    if(t==="I"||t==="EM"||st.fontStyle==="italic")out="<i>"+out+"</i>";
    if(t==="U"||td.includes("underline"))out="<u>"+out+"</u>";
    if(t==="S"||t==="STRIKE"||t==="DEL"||td.includes("line-through"))out="<s>"+out+"</s>";
    return out;};
  let h="";root.childNodes.forEach((c,i)=>h+=walk(c,i===0));return h==="<br>"?"":h;}
function plainOf(el){let s="";const w=(n,first)=>{if(n.nodeType===3){s+=n.data;return;}if(n.nodeType!==1)return;if(n.tagName==="BR"){s+="\n";return;}if((n.tagName==="DIV"||n.tagName==="P")&&!first)s+="\n";n.childNodes.forEach((c,i)=>w(c,i===0));};
  el.childNodes.forEach((c,i)=>w(c,i===0));return s.replace(/\n$/,"");}
const htmlOf=b=>b.html!=null?b.html:esc(b.text||"").replace(/\n/g,"<br>");
function caretAt(el,off){el.focus();const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,left=off;
  while((n=w.nextNode())){if(left<=n.data.length){const r=document.createRange();r.setStart(n,left);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r);return;}left-=n.data.length;}caret(el,true);}
function stripPrefix(el,k){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(k>0&&(n=w.nextNode())){const d=Math.min(k,n.data.length);n.data=n.data.slice(d);k-=d;}}
function sync(tx,b){if(tx.innerHTML==="<br>")tx.innerHTML="";b.html=cleanHTML(tx);b.text=plainOf(tx);}
function hrStyle(b){let w=b.w||1;const l=b.line||"solid",c=b.color||"#e4e4e7";if(l==="double"&&w<3)w=3;return `border-top:${w}px ${l} ${c}`;}

let NC=null;
function renderNote(p,pg,d){
  if((d.blocks||[]).some(b=>b.inbox&&!b.inbox.seen)){const path=pathOf(pg);H.mute=true;d.blocks.forEach(b=>{if(b.inbox)b.inbox.seen=true;});save(path,1500);H.mute=false;H.base[path]=JSON.stringify(d);}
  NC={p,d,path:pathOf(pg)};fbHide();
  $("#pbody").innerHTML=`<div class="note"><div class="note-prog" id="nprog"></div><div class="blocks" id="blocks"></div></div>`;
  if(!d.blocks.length)d.blocks.push({id:uid(),type:"text",text:"",html:""});
  const w=$("#blocks");d.blocks.forEach(b=>w.appendChild(blockEl(b)));only();prog();nlay();
  const nt=$(".note");nt.addEventListener("dragover",e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files")){e.preventDefault();}});
  nt.addEventListener("drop",e=>{const f=e.dataTransfer&&[...e.dataTransfer.files].find(f=>f.type.startsWith("image/"));if(!f)return;e.preventDefault();const el=e.target.closest&&e.target.closest(".blk");addImage(el?el.dataset.id:null,f);});
  $("#pbody").addEventListener("scroll",()=>{if(!$("#fbar").hidden)fbPlace();},{passive:true});
  if(H.refocus){const t=$(`.blk[data-id="${H.refocus}"] .tx`);H.refocus=null;if(t)caret(t);}
  if(JUMP&&JUMP.block){const el=$(`.blk[data-id="${JUMP.block}"]`);JUMP=null;if(el){flash($(".bd",el));const t=$(".tx",el);if(t)caret(t);}}
  JUMP=null;
}
function prog(){const td=NC.d.blocks.filter(b=>b.type==="todo"),dn=td.filter(b=>b.done).length;
  $("#nprog").innerHTML=td.length?`<span class="num">${dn} of ${td.length} done</span><div class="bar"><i style="width:${Math.round(dn/td.length*100)}%"></i></div>`:`<span>Type <b>[]</b> and a space for a checkbox, <b>/</b> for more, or select text to style it</span>`;}
let NLT=0;const nchg=()=>{save(NC.path);touch(NC.p.id);if(!NLT)NLT=requestAnimationFrame(()=>{NLT=0;if(NC&&$("#blocks"))nlay();});};
/* numbering + folding */
function nlay(){const bl=NC.d.blocks,cnt=[];let hide=null;const hl=b=>b.type==="h1"?1:b.type==="h2"?2:b.type==="h3"?3:0;
  bl.forEach((b,i)=>{const el=$(`.blk[data-id="${b.id}"]`);if(!el)return;const lv=b.ind||0;
    if(b.type==="num"){cnt.length=lv+1;cnt[lv]=(cnt[lv]||0)+1;const n=cnt[lv],m=lv%3,lab=m===0?n+".":m===1?String.fromCharCode(96+((n-1)%26)+1)+".":["i","ii","iii","iv","v","vi","vii","viii","ix","x","xi","xii"][(n-1)%12]+".";const sp=$(".numb",el);if(sp)sp.textContent=lab;}
    else cnt.length=lv;
    let hidden=false;
    if(hide){if(hide.h){const h=hl(b);if(h&&h<=hide.h)hide=null;else hidden=true;}else{if(lv>hide.ind)hidden=true;else hide=null;}}
    const nx=bl[i+1],can=hl(b)?!!nx&&!(hl(nx)&&hl(nx)<=hl(b)):!!nx&&(nx.ind||0)>lv;
    el.hidden=hidden;el.classList.toggle("can-fold",can);el.classList.toggle("folded",!!b.fold&&can);
    if(!hidden&&b.fold&&can&&!hide)hide=hl(b)?{h:hl(b)}:{ind:lv};});}
const only=()=>{const b=$$(".blk");b.forEach(x=>x.classList.toggle("only",b.length===1));};
const BI=id=>NC.d.blocks.findIndex(b=>b.id===id);
const NB=id=>NC.d.blocks.find(b=>b.id===id);
function blockEl(b){
  const el=document.createElement("div");el.className=`blk k-${b.type}${b.type==="todo"&&b.done?" done":""}`;el.dataset.id=b.id;el.style.setProperty("--ind",b.ind||0);
  el.innerHTML=`<div class="gut"><button class="fold" title="Fold / unfold" aria-label="Fold or unfold">${SVG(I.chev)}</button><button class="add" title="Add below" aria-label="Add below">${SVG(I.plus)}</button><button class="grip" draggable="true" title="Drag to move · click for options" aria-label="Options">${SVG(I.grip)}</button></div><div class="bd"></div>`;
  const bd=$(".bd",el);
  $(".fold",el).onclick=()=>{b.fold=!b.fold;nchg();nlay();};
  if(b.type==="divider"){bd.innerHTML=`<hr style="${hrStyle(b)}">`;bd.title="Click to change the line";bd.onclick=()=>divMenu(bd,b);}
  else if(b.type==="image")imgBlock(bd,b);
  else if(b.type==="table")tblBlock(bd,b);
  else{
    if(b.type==="callout")el.dataset.tone=b.tone||"blue";
    if(b.type==="toggle"){const t=document.createElement("button");t.type="button";t.className="tgl";t.setAttribute("aria-label","Open or close");t.innerHTML=SVG(ICO.toggle);t.onclick=()=>{b.fold=!b.fold;nchg();nlay();};bd.appendChild(t);}
    if(b.type==="todo"){const c=document.createElement("button");c.className="ck"+(b.done?" on":"");c.setAttribute("role","checkbox");c.setAttribute("aria-checked",!!b.done);c.setAttribute("aria-label","Done");
      c.onclick=()=>{b.done=!b.done;c.classList.toggle("on",b.done);c.setAttribute("aria-checked",b.done);el.classList.toggle("done",b.done);prog();nchg();};bd.appendChild(c);}
    if(b.type==="bullet")bd.insertAdjacentHTML("beforeend",`<span class="dotb"></span>`);
    if(b.type==="num")bd.insertAdjacentHTML("beforeend",`<span class="numb"></span>`);
    const tx=document.createElement("div");tx.className="tx";tx.setAttribute("contenteditable","true");tx.innerHTML=htmlOf(b);linkify(tx);tx.addEventListener("blur",e=>{if(!toBar(e))relink(tx);});if(b.align)tx.style.textAlign=b.align;
    tx.dataset.ph={text:"Start writing, or type / for options",h1:"Heading",h2:"Subheading",todo:"To-do",bullet:"List item",num:"List item",quote:"Quote",h3:"Small heading",callout:"Something that must stand out",toggle:"Toggle — Enter adds a line inside",code:"Code — Ctrl + Enter to leave the box"}[b.type];
    tx._rtSave=()=>{sync(tx,b);nchg();};tx._rtAlign=k=>{if(k==="left")delete b.align;else b.align=k;tx.style.textAlign=b.align||"";nchg();};tx._rtAlignGet=()=>b.align||"left";
    bd.appendChild(tx);wireTx(tx,b);
    if(b.inbox){el.classList.add("from-ib");bd.insertAdjacentHTML("beforeend",`<span class="ibx" contenteditable="false" title="You sent this here from your Inbox">${SVG('<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>')}From Inbox · ${fmtDate(b.inbox.at)}<button aria-label="Remove the Inbox mark" title="Remove the mark">${SVG(I.x)}</button></span>`);
      $(".ibx button",bd).onclick=e=>{e.stopPropagation();delete b.inbox;el.classList.remove("from-ib");$(".ibx",bd).remove();nchg();};}
  }
  wireGut(el,b);return el;
}
function replaceB(b,focus){const o=$(`.blk[data-id="${b.id}"]`);const n=blockEl(b);o.replaceWith(n);only();if(focus){const t=$(".tx",n);if(t)caret(t);}return n;}
function insertB(after,b,focus=true){const i=after?BI(after)+1:NC.d.blocks.length;NC.d.blocks.splice(i,0,b);const n=blockEl(b);const pv=after&&$(`.blk[data-id="${after}"]`);pv?pv.after(n):$("#blocks").appendChild(n);only();if(focus){const t=$(".tx",n);if(t)caret(t,false);}prog();nchg();return n;}
function delB(id,focusPrev=true){const i=BI(id);if(i<0)return;NC.d.blocks.splice(i,1);$(`.blk[data-id="${id}"]`)?.remove();
  if(!NC.d.blocks.length)insertB(null,newB("text"));else if(focusPrev){const p=NC.d.blocks[Math.max(0,i-1)];const t=$(`.blk[data-id="${p.id}"] .tx`);if(t)caret(t);}only();prog();nchg();}
function newB(type,extra={}){const b={id:uid(),type,...extra};if(TEXTY.includes(type)){b.text=b.text||"";if(b.html==null)b.html=esc(b.text);}if(type==="todo")b.done=false;return b;}
const BOLDDIV={w:4,color:"#18181b"};
const newTbl=()=>newB("table",{rows:[["",""],["",""],["",""]],head:true});
function insInline(b,type){const tx=$(`.blk[data-id="${b.id}"] .tx`);if(!tx)return;const put=h=>{caret(tx);document.execCommand("insertHTML",false,h);sync(tx,b);nchg();};
  if(type==="date"){put(esc(new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}))+"&nbsp;");return;}
  const ms=members();if(!ms.length){toast("Create your users in Team first");return;}
  menu(tx,ms.map(m=>({k:m.id,label:m.name,sub:m.title||m.email,icon:ICO.mention,run:()=>put(`<b><span style="color:#0A66E8">@${esc(m.name)}</span></b>&nbsp;`)})));}
function tblBlock(bd,b){if(!Array.isArray(b.rows)||!b.rows.length)b.rows=[["",""],["",""]];const C=Math.max(...b.rows.map(r=>r.length));b.rows.forEach(r=>{while(r.length<C)r.push("");});
  const upd=()=>{b.text=b.rows.map(r=>r.join(" ")).join("\n");nchg();};
  bd.innerHTML=`<div class="ntb-w"><table class="ntb${b.head?" hd":""}"><tbody>${b.rows.map((r,i)=>`<tr>${r.map((c,j)=>`<td contenteditable="true" data-r="${i}" data-c="${j}">${esc(c).replace(/\n/g,"<br>")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="ntb-a"><button type="button" data-ta="r+">${SVG(I.plus)}Row</button><button type="button" data-ta="c+">${SVG(I.plus)}Column</button><button type="button" data-ta="r-">Remove last row</button><button type="button" data-ta="c-">Remove last column</button></div>`;
  $$("td",bd).forEach(td=>{td.oninput=()=>{b.rows[+td.dataset.r][+td.dataset.c]=plainOf(td);upd();};
    td.onpaste=e=>{e.preventDefault();document.execCommand("insertText",false,((e.clipboardData&&e.clipboardData.getData("text/plain"))||"").replace(/\r/g,""));};
    td.onkeydown=e=>{if(e.key==="Tab"){e.preventDefault();const all=$$("td",bd),k=all.indexOf(td)+(e.shiftKey?-1:1);if(all[k])caret(all[k]);}
      else if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();const nx=$(`td[data-r="${+td.dataset.r+1}"][data-c="${td.dataset.c}"]`,bd);if(nx)caret(nx);}};});
  $$("[data-ta]",bd).forEach(x=>x.onclick=()=>{const a=x.dataset.ta,n=b.rows[0].length;if(a==="r+")b.rows.push(Array(n).fill(""));else if(a==="c+"){if(n>=8){toast("8 columns is the most");return;}b.rows.forEach(r=>r.push(""));}
    else if(a==="r-"){if(b.rows.length<2)return;b.rows.pop();}else{if(n<2)return;b.rows.forEach(r=>r.pop());}upd();replaceB(b);});}
function convB(b,type){
  if(type==="table"){const nb=newTbl();if(!(b.text||"").trim()){const i=BI(b.id);NC.d.blocks[i]=nb;$(`.blk[data-id="${b.id}"]`).replaceWith(blockEl(nb));insertB(nb.id,newB("text"),false);}else insertB(b.id,nb,false);prog();nchg();return;}
  if(type==="date"||type==="mention"){insInline(b,type);return;}
  if(type==="image"){pickImage(f=>addImage(b.id,f,!(b.text||"").trim()));return;}
  if(type==="divider"||type==="divider2"){const ex=type==="divider2"?BOLDDIV:{};
    if(!(b.text||"").trim()){const i=BI(b.id);const nb=newB("divider",{...ex});NC.d.blocks[i]=nb;$(`.blk[data-id="${b.id}"]`).replaceWith(blockEl(nb));insertB(nb.id,newB("text"));}else insertB(b.id,newB("divider",{...ex}),false);prog();nchg();return;}
  b.type=type;if(type==="todo")b.done=!!b.done;replaceB(b,true);prog();nchg();}
function wireTx(tx,b){
  tx.addEventListener("input",()=>{if(tx.innerHTML==="<br>")tx.innerHTML="";const v=plainOf(tx);
    if(b.type==="text"){for(const [pre,t] of [["# ","h1"],["## ","h2"],["### ","h3"],[">> ","toggle"],["!! ","callout"],["``` ","code"],["[] ","todo"],["[ ] ","todo"],["- ","bullet"],["* ","bullet"],["1. ","num"],["> ","quote"]])if(v.startsWith(pre)){stripPrefix(tx,pre.length);sync(tx,b);b.type=t;if(t==="todo")b.done=false;const n=replaceB(b);caret($(".tx",n));prog();nchg();return;}
      if(v==="---"){b.text="";b.html="";convB(b,"divider");return;}}
    sync(tx,b);nchg();if(v.startsWith("/"))slash(tx,b,v.slice(1));else if(SL)closePop();});
  tx.addEventListener("paste",e=>{const fi=e.clipboardData&&[...e.clipboardData.files].find(f=>f.type.startsWith("image/"));if(fi){e.preventDefault();addImage(b.id,fi,!plainOf(tx).trim());return;}
    const t=e.clipboardData&&e.clipboardData.getData("text/plain");if(t==null)return;e.preventDefault();
    const lines=t.replace(/\r/g,"").split("\n");document.execCommand("insertText",false,lines[0]);if(lines.length===1)return;
    const r=getSelection().getRangeAt(0),tail=document.createRange();tail.setStart(r.endContainer,r.endOffset);tail.setEnd(tx,tx.childNodes.length);
    const box=document.createElement("div");box.appendChild(tail.extractContents());sync(tx,b);tx.innerHTML=b.html;
    const kind=["todo","bullet","num"].includes(b.type)?b.type:"text";let after=b.id,last=null;
    lines.slice(1).forEach((ln,i,a)=>{const nb=newB(kind,{text:ln,html:esc(ln),ind:b.ind||0});if(i===a.length-1){nb.html+=cleanHTML(box);nb.text+=plainOf(box);}const n=insertB(after,nb,false);after=nb.id;last=n;});
    if(last){const lt=$(".tx",last);caretAt(lt,lines[lines.length-1].length);}});
  tx.addEventListener("keydown",e=>{
    if(SL&&["ArrowDown","ArrowUp","Enter"].includes(e.key)){e.preventDefault();slashKey(e.key);return;}
    if(e.key==="Tab"){e.preventDefault();const o=b.ind||0,n=e.shiftKey?Math.max(0,o-1):Math.min(6,o+1);if(n===o)return;b.ind=n;if(!n)delete b.ind;
      $(`.blk[data-id="${b.id}"]`).style.setProperty("--ind",n);nchg();return;}
    if(e.key==="Enter"&&b.type==="code"&&!e.isComposing){e.preventDefault();if(e.ctrlKey||e.metaKey){const n=insertB(b.id,newB("text",b.ind?{ind:b.ind}:{}),false);caret($(".tx",n),false);}else if(!document.execCommand("insertLineBreak"))document.execCommand("insertHTML",false,"<br>");return;}
    if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();
      if(["todo","bullet","num","quote","callout","toggle"].includes(b.type)&&!plainOf(tx).trim()){if(b.ind){b.ind--;if(!b.ind)delete b.ind;$(`.blk[data-id="${b.id}"]`).style.setProperty("--ind",b.ind||0);nchg();return;}convB(b,"text");return;}
      const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);r.deleteContents();
      const tail=document.createRange();tail.setStart(r.endContainer,r.endOffset);tail.setEnd(tx,tx.childNodes.length);
      const box=document.createElement("div");box.appendChild(tail.extractContents());sync(tx,b);tx.innerHTML=b.html;
      const nb=newB(["todo","bullet","num"].includes(b.type)?b.type:"text",{html:cleanHTML(box),text:plainOf(box)});if(b.align)nb.align=b.align;if(b.ind)nb.ind=b.ind;if(b.type==="toggle"&&!b.fold)nb.ind=Math.min(6,(b.ind||0)+1);
      const n=insertB(b.id,nb,false);caret($(".tx",n),false);}
    else if(e.key==="Enter"&&e.shiftKey){e.preventDefault();if(!document.execCommand("insertLineBreak"))document.execCommand("insertHTML",false,"<br>");}
    else if(e.key==="Backspace"&&caretOff(tx)===0&&getSelection().isCollapsed){
      if(b.type!=="text"){e.preventDefault();b.type="text";const n=replaceB(b);caret($(".tx",n),false);prog();nchg();return;}
      if(b.ind){e.preventDefault();b.ind--;if(!b.ind)delete b.ind;$(`.blk[data-id="${b.id}"]`).style.setProperty("--ind",b.ind||0);nchg();return;}
      const i=BI(b.id),pv=NC.d.blocks[i-1];
      if(pv&&TEXTY.includes(pv.type)){e.preventDefault();const pt=$(`.blk[data-id="${pv.id}"] .tx`),j=pt.textContent.length;pt.innerHTML=htmlOf(pv)+htmlOf(b);sync(pt,pv);delB(b.id,false);caretAt(pt,j);nchg();}
      else if(!plainOf(tx)&&NC.d.blocks.length>1){e.preventDefault();delB(b.id);}}
    else if(e.key==="ArrowUp"&&caretOff(tx)===0){const pv=NC.d.blocks[BI(b.id)-1],pt=pv&&$(`.blk[data-id="${pv.id}"] .tx`);if(pt){e.preventDefault();caret(pt);}}
    else if(e.key==="ArrowDown"&&caretOff(tx)===tx.textContent.length){const nx=NC.d.blocks[BI(b.id)+1],nt=nx&&$(`.blk[data-id="${nx.id}"] .tx`);if(nt){e.preventDefault();caret(nt,false);}}
  });
}
let SL=null;
function slash(tx,b,q){const items=BLOCKS.filter(([k,l])=>!q||l.toLowerCase().includes(q.toLowerCase())||k.startsWith(q.toLowerCase()));if(!items.length){closePop();return;}
  const r=tx.getBoundingClientRect(),keep=SL&&SL.b===b?Math.min(SL.i,items.length-1):0;
  openPop(tx,items.map(([k,l,s,ic],i)=>`<button class="mi${i===keep?" act":""}" data-k="${k}">${SVG(ic)}<span>${l}<small>${s}</small></span></button>`).join(""),
    {at:{left:r.left,top:r.top,bottom:r.bottom},onClose:()=>{SL=null;},wire:p=>p.querySelectorAll(".mi").forEach(x=>x.onmousedown=e=>{e.preventDefault();pickSl(b,x.dataset.k);})});
  SL={b,items,i:keep};}
function slashKey(k){if(k==="Enter"){pickSl(SL.b,SL.items[SL.i][0]);return;}SL.i=(SL.i+(k==="ArrowDown"?1:-1)+SL.items.length)%SL.items.length;$$(".pop .mi").forEach((x,i)=>x.classList.toggle("act",i===SL.i));}
function pickSl(b,t){closePop();SL=null;const tx=$(`.blk[data-id="${b.id}"] .tx`);if(tx){const m=plainOf(tx).match(/^\/\S*/);if(m)stripPrefix(tx,m[0].length);sync(tx,b);}convB(b,t);}
function divMenu(anchor,b){
  const row=(key,list,draw)=>`<div class="dv-row">${list.map(([l,v])=>`<button class="dv-b${(b[key]||(key==="w"?1:key==="line"?"solid":"#e4e4e7"))===v?" on":""}" data-dk="${key}" data-dv="${v}" title="${l}">${draw(v)}</button>`).join("")}</div>`;
  const ln=s=>`<i style="display:block;width:70%;${s}"></i>`;
  menu(anchor,[{group:"Thickness"},{html:row("w",DIVW,v=>ln(`border-top:${v}px solid #18181b`))},{group:"Style"},{html:row("line",DIVL,v=>ln(`border-top:${v==="double"?4:2}px ${v} #18181b`))},
    {group:"Color"},{html:`<div class="swatch-row">${DIVC.map(([l,v])=>`<button class="sw${(b.color||"#e4e4e7")===v?" on":""}" style="--h:${v}" data-dk="color" data-dv="${v}" title="${l}" aria-label="${l}"></button>`).join("")}</div>`},"-",
    {k:"del",label:"Delete line",icon:I.trash,danger:true,run:()=>delB(b.id,false)}],
    {wire2:p=>$$("[data-dk]",p).forEach(x=>x.onclick=()=>{const k=x.dataset.dk;b[k]=k==="w"?+x.dataset.dv:x.dataset.dv;$("hr",anchor.closest(".bd")||anchor).setAttribute("style",hrStyle(b));
      $$(`[data-dk="${k}"]`,p).forEach(y=>y.classList.toggle("on",y===x));nchg();})});}
let dragB=null;
function wireGut(el,b){
  $(".add",el).onclick=e=>menu(e.currentTarget,BLOCKS.map(([k,l,s,ic])=>({k,label:l,sub:s,icon:ic,run:()=>{if(k==="image"){pickImage(f=>addImage(b.id,f));return;}if(k==="table"){insertB(b.id,newTbl(),false);return;}if(k==="date"||k==="mention"){const t=newB("text");insertB(b.id,t);insInline(t,k);return;}const nb=k.startsWith("divider")?newB("divider",k==="divider2"?{...BOLDDIV}:{}):newB(k);if(b.ind&&TEXTY.includes(k))nb.ind=b.ind;insertB(b.id,nb);if(nb.type==="divider")insertB(nb.id,newB("text"));}})));
  const g=$(".grip",el);
  g.onclick=e=>{const it=[];if(TEXTY.includes(b.type)){it.push({group:"Turn into"});BLOCKS.filter(x=>TEXTY.includes(x[0])).forEach(([k,l,,ic])=>it.push({k:"to"+k,label:l,icon:ic,run:()=>convB(b,k)}));it.push("-");}
    if(b.type==="callout")it.push({group:"Color"},{html:optRow([["Blue","blue"],["Green","green"],["Amber","amber"],["Red","red"],["Grey","grey"]],b.tone||"blue","data-ct")},"-");
    if(b.type==="table")it.push({k:"th",label:b.head?"No header row":"Header row",icon:ICO.table,run:()=>{b.head=!b.head;replaceB(b);nchg();}},"-");
    if(b.type==="divider")it.push({k:"ls",label:"Line style…",icon:I.divider,run:()=>divMenu($(".bd",el),b)},"-");
    if(b.type==="image")it.push({group:"Size"},{html:optRow([["Small","33"],["Medium","50"],["Large","75"],["Full","100"]],String(b.w||100),"data-iw")},{group:"Position"},{html:optRow([["Left","left"],["Center","center"],["Right","right"]],b.pos||"left","data-ip")},
      {k:"rp",label:"Replace image",icon:I.image,run:()=>pickImage(async f=>{const r=await storeImage(f);if(!r)return;delete b.aid;delete b.src;Object.assign(b,r);replaceB(b);nchg();})},"-");
    if(TEXTY.includes(b.type)&&b.type!=="h1"&&b.type!=="h2")it.push({k:"in",label:"Indent",sub:"Tab",icon:I.right,run:()=>{b.ind=Math.min(6,(b.ind||0)+1);el.style.setProperty("--ind",b.ind);nchg();}},{k:"out",label:"Outdent",sub:"Shift + Tab",icon:I.left,run:()=>{b.ind=Math.max(0,(b.ind||0)-1);if(!b.ind)delete b.ind;el.style.setProperty("--ind",b.ind||0);nchg();}},"-");
    it.push({k:"dup",label:"Duplicate",icon:I.copy,run:()=>{const c=clone(b);c.id=uid();insertB(b.id,c,false);}},{k:"up",label:"Move up",icon:I.up,run:()=>moveB(b.id,-1)},{k:"dn",label:"Move down",icon:I.down,run:()=>moveB(b.id,1)},"-",{k:"del",label:"Delete",icon:I.trash,danger:true,run:()=>delB(b.id,false)});
    menu(e.currentTarget,it,{wire2:p=>{$$("[data-ct]",p).forEach(x=>x.onclick=()=>{b.tone=x.dataset.ct;closePop();el.dataset.tone=b.tone;nchg();});$$("[data-iw]",p).forEach(x=>x.onclick=()=>{b.w=+x.dataset.iw;if(b.w>=100)delete b.w;closePop();replaceB(b);nchg();});$$("[data-ip]",p).forEach(x=>x.onclick=()=>{b.pos=x.dataset.ip;closePop();replaceB(b);nchg();});}});};
  g.addEventListener("dragstart",e=>{dragB=b.id;el.classList.add("dragging");try{e.dataTransfer.setData("text/plain",b.id);e.dataTransfer.setDragImage(el,20,16);}catch(_){}});
  g.addEventListener("dragend",()=>{dragB=null;el.classList.remove("dragging");$$(".drop-before,.drop-after").forEach(x=>x.classList.remove("drop-before","drop-after"));});
  el.addEventListener("dragover",e=>{if(!dragB||dragB===b.id)return;e.preventDefault();const r=el.getBoundingClientRect(),bf=e.clientY<r.top+r.height/2;$$(".drop-before,.drop-after").forEach(x=>x.classList.remove("drop-before","drop-after"));el.classList.add(bf?"drop-before":"drop-after");});
  el.addEventListener("drop",e=>{if(!dragB||dragB===b.id)return;e.preventDefault();const bf=el.classList.contains("drop-before"),a=NC.d.blocks,mv=a.splice(BI(dragB),1)[0];a.splice(BI(b.id)+(bf?0:1),0,mv);
    const m=$(`.blk[data-id="${dragB}"]`);bf?el.before(m):el.after(m);$$(".drop-before,.drop-after").forEach(x=>x.classList.remove("drop-before","drop-after"));nchg();});
}
function imgBlock(bd,b){const src=imgSrc(b);
  bd.innerHTML=`<figure class="nimg pos-${b.pos||"left"}" style="width:${b.w||100}%">${src?`<img alt="" src="${esc(src)}" draggable="false">`:`<div class="nimg-ph">${SVG(I.image)}<span>Image not available</span></div>`}${TMPIMG[b.id]?`<div class="nimg-up"><span class="spin"></span>Uploading…</div>`:""}<span class="nimg-rs" title="Drag to resize"></span></figure>`;
  const im=$("img",bd);if(im)im.onerror=()=>{im.replaceWith(Object.assign(document.createElement("div"),{className:"nimg-ph",innerHTML:SVG(I.image)+"<span>Image not available</span>"}));};
  const h=$(".nimg-rs",bd),fig=$(".nimg",bd);h.addEventListener("pointerdown",e=>{e.preventDefault();h.setPointerCapture(e.pointerId);const W=bd.clientWidth,w0=fig.offsetWidth,x0=e.clientX;
    const mv=ev=>{b.w=Math.round(Math.max(15,Math.min(100,(w0+ev.clientX-x0)/W*100)));fig.style.width=b.w+"%";};
    const up=()=>{h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);if(b.w>=100)delete b.w;nchg();};h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);});}
async function addImage(afterId,file,replace){if(!NC)return;const path=NC.path;let b;
  if(replace&&afterId){b=NB(afterId);if(!b)return;Object.keys(b).forEach(k=>{if(k!=="id")delete b[k];});b.type="image";TMPIMG[b.id]=URL.createObjectURL(file);replaceB(b);}
  else{b={id:uid(),type:"image"};TMPIMG[b.id]=URL.createObjectURL(file);insertB(afterId,b,false);}
  const r=await storeImage(file);const tmp=TMPIMG[b.id];delete TMPIMG[b.id];
  if(!r){if(NC&&NC.path===path)delB(b.id,false);else{const d=S.docs[path];if(d)d.blocks=d.blocks.filter(x=>x.id!==b.id);save(path);}return;}
  Object.assign(b,r);setTimeout(()=>URL.revokeObjectURL(tmp),3000);
  if(NC&&NC.path===path){replaceB(b);nchg();}else save(path);}
function moveB(id,dlt){const a=NC.d.blocks,i=BI(id),j=i+dlt;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];const el=$(`.blk[data-id="${id}"]`),o=$(`.blk[data-id="${a[i].id}"]`);dlt<0?o.before(el):o.after(el);nchg();}

/* ---- formatting bar: shows when text is selected in a note ---- */
const FB={tx:null,bid:null,range:null,panel:null};
const FI={alL:'<path d="M4 6h16M4 12h10M4 18h14"/>',alC:'<path d="M4 6h16M7 12h10M5 18h14"/>',alR:'<path d="M4 6h16M10 12h10M6 18h14"/>',
  hl:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',clr:'<path d="M4 7V4h16v3"/><path d="M5 20h6"/><path d="M13 4 8 20"/><path d="m15 15 5 5"/><path d="m20 15-5 5"/>'};
function fbBuild(){const f=document.createElement("div");f.className="fbar";f.id="fbar";f.hidden=true;f.setAttribute("role","toolbar");f.setAttribute("aria-label","Text style");
  f.innerHTML=`<button data-f="font" class="dd" title="Font"><span style="font-family:'Newsreader',serif;font-size:15px">Aa</span>${SVG(I.chev)}</button>
    <button data-f="size" class="dd" title="Size"><span id="fbSize">Size</span>${SVG(I.chev)}</button><span class="fb-sep"></span>
    <button data-f="bold" title="Bold (${KEY}B)"><b>B</b></button><button data-f="italic" title="Italic (${KEY}I)"><i style="font-family:'Newsreader',serif;font-size:16px">I</i></button>
    <button data-f="underline" title="Underline (${KEY}U)"><u>U</u></button><button data-f="strikeThrough" title="Strikethrough"><s>S</s></button><span class="fb-sep"></span>
    <button data-f="color" class="dd" title="Text color"><span class="fb-a">A<i></i></span>${SVG(I.chev)}</button>
    <button data-f="hl" class="dd" title="Highlight">${SVG(FI.hl)}${SVG(I.chev)}</button><span class="fb-sep"></span>
    <button data-f="left" title="Align left">${SVG(FI.alL)}</button><button data-f="center" title="Center">${SVG(FI.alC)}</button><button data-f="right" title="Align right">${SVG(FI.alR)}</button><span class="fb-sep"></span>
    <button data-f="clear" title="Clear style">${SVG(FI.clr)}</button>`;
  document.body.appendChild(f);
  const pn=document.createElement("div");pn.className="fpanel";pn.id="fpanel";pn.hidden=true;document.body.appendChild(pn);
  [f,pn].forEach(x=>x.addEventListener("mousedown",e=>{if(!e.target.closest("input"))e.preventDefault();}));
  $$("[data-f]",f).forEach(btn=>btn.onclick=()=>fbAct(btn.dataset.f,btn));}
function restoreSel(){if(!FB.range||!FB.tx||!document.contains(FB.tx))return false;const s=getSelection();if(document.activeElement!==FB.tx)FB.tx.focus({preventScroll:true});s.removeAllRanges();s.addRange(FB.range);return true;}
function fexec(cmd,val=null,css=false){if(!restoreSel())return;document.execCommand("styleWithCSS",false,css);const ok=document.execCommand(cmd,false,val);document.execCommand("styleWithCSS",false,false);return ok;}
function fbDone(){const tx=FB.tx;if(!tx||!tx._rtSave)return;tx._rtSave();const s=getSelection();if(s.rangeCount&&!s.isCollapsed)FB.range=s.getRangeAt(0).cloneRange();fbState();fbPlace();}
function fbAct(k,btn){
  if(["bold","italic","underline","strikeThrough"].includes(k)){fpClose();fexec(k);fbDone();return;}
  if(["left","center","right"].includes(k)){if(!FB.tx||!FB.tx._rtAlign)return;FB.tx._rtAlign(k);restoreSel();fbState();return;}
  if(k==="clear"){fpClose();fexec("removeFormat");if(FB.tx)FB.tx.querySelectorAll("span,font,b,strong,i,em,u,s,strike").forEach(n=>{const sel=getSelection();if(sel.rangeCount&&sel.getRangeAt(0).intersectsNode(n)&&sel.getRangeAt(0).toString().includes(n.textContent))n.replaceWith(...n.childNodes);});fbDone();return;}
  if(FB.panel===k){fpClose();return;}
  let html="";
  if(k==="font")html=NFONTS.map(([id,l,,css])=>`<button class="fp-it" data-v="${id}" style="font-family:${css}">${l}</button>`).join("");
  if(k==="size")html=`<div class="fp-h">Text size</div>`+sizePicker(selSize(),"data-sz",true);
  if(k==="color")html=`<div class="fp-h">Text color</div><div class="fp-grid">${TCOL.map(([l,v])=>`<button class="fp-sw" data-v="${v}"><span class="fp-dot" style="color:${v}">A</span>${l}</button>`).join("")}</div>`;
  if(k==="hl")html=`<div class="fp-h">Highlight</div><div class="fp-grid">${HCOL.map(([l,v])=>`<button class="fp-sw" data-v="${v}"><span class="fp-dot" style="background:${v==="transparent"?"#fff":v}">${v==="transparent"?SVG(I.x):""}</span>${l}</button>`).join("")}</div>`;
  const pn=$("#fpanel");pn.innerHTML=html;pn.hidden=false;FB.panel=k;
  const r=btn.getBoundingClientRect(),fr=$("#fbar").getBoundingClientRect(),above=fr.top>innerHeight/2;
  pn.style.left=Math.max(8,Math.min(r.left,innerWidth-pn.offsetWidth-8))+"px";pn.style.top=(above?fr.top-pn.offsetHeight-6:fr.bottom+6)+"px";
  if(k==="size")wireSizePicker(pn,"data-sz",n=>{fpClose();const v=n?n+"px":"";fexec("fontSize","7",true);FB.tx.querySelectorAll('font[size="7"]').forEach(fo=>{const sp=document.createElement("span");while(fo.firstChild)sp.appendChild(fo.firstChild);fo.replaceWith(sp);sp.style.fontSize=v;});
      FB.tx.querySelectorAll("span").forEach(sp=>{if(/xxx-large|-webkit-xxx-large/.test(sp.style.fontSize))sp.style.fontSize=v;});fbDone();});
  $$("[data-v]",pn).forEach(x=>x.onclick=()=>{const v=x.dataset.v;fpClose();
    if(k==="font"){const f=NFONTS.find(f=>f[0]===v);fexec("fontName",f[2],true);}
    if(k==="size"){fexec("fontSize","7",true);FB.tx.querySelectorAll('font[size="7"]').forEach(fo=>{const sp=document.createElement("span");while(fo.firstChild)sp.appendChild(fo.firstChild);fo.replaceWith(sp);sp.style.fontSize=v;});
      FB.tx.querySelectorAll("span").forEach(sp=>{if(/xxx-large|-webkit-xxx-large/.test(sp.style.fontSize))sp.style.fontSize=v;});}
    if(k==="color")fexec("foreColor",v,true);
    if(k==="hl"){if(!fexec("hiliteColor",v,true))fexec("backColor",v,true);}
    fbDone();});}
function selSize(){const r=FB.range;if(!r)return "";let n=r.startContainer;if(n.nodeType===3)n=n.parentElement;if(n&&n.nodeType===1&&n.childNodes[r.startOffset]&&n.childNodes[r.startOffset].nodeType===1&&!r.collapsed)n=n.childNodes[r.startOffset];
  return n&&n.nodeType===1?Math.round(parseFloat(getComputedStyle(n).fontSize)):"";}
const toBar=e=>e&&e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest("#fpanel,#fbar");
function fpClose(){const pn=$("#fpanel");const hadFocus=pn&&pn.contains(document.activeElement);if(pn){pn.hidden=true;pn.innerHTML="";}FB.panel=null;
  if(hadFocus&&FB.tx)setTimeout(()=>{if(FB.tx&&document.activeElement!==FB.tx&&!FB.tx.contains(document.activeElement))FB.tx.dispatchEvent(new FocusEvent("blur"));},0);}
function fbState(){const f=$("#fbar");if(!f||f.hidden)return;
  ["bold","italic","underline","strikeThrough"].forEach(c=>{let on=false;try{on=document.queryCommandState(c);}catch(e){}$(`[data-f="${c}"]`,f).classList.toggle("on",on);});
  const al=FB.tx&&FB.tx._rtAlignGet?FB.tx._rtAlignGet():"left";["left","center","right"].forEach(a=>$(`[data-f="${a}"]`,f).classList.toggle("on",a===al));
  const z=selSize();$("#fbSize").textContent=z||"Size";}
function fbPlace(){const f=$("#fbar");if(!f||f.hidden||!FB.range)return;const rr=FB.range.getBoundingClientRect();if(!rr.width&&!rr.height){fbHide();return;}
  const w=f.offsetWidth,h=f.offsetHeight,below=TOUCH||rr.top-h-10<60;
  f.style.left=Math.max(8,Math.min(rr.left+rr.width/2-w/2,innerWidth-w-8))+"px";f.style.top=(below?Math.min(rr.bottom+10,innerHeight-h-8):rr.top-h-10)+"px";
  if(FB.panel)fpClose();}
function fbHide(){const f=$("#fbar");if(f)f.hidden=true;fpClose();const nb=$("#nbar");if(nb)nb.classList.remove("fbon");}
document.addEventListener("selectionchange",()=>{
  const f=$("#fbar");if(!f)return;const bl=$("#pbody");if(!bl||!$(".tx,.rtx",bl)){if(!f.hidden)fbHide();return;}
  const s=getSelection();if(!s.rangeCount||s.isCollapsed){if(!f.hidden&&document.activeElement&&document.activeElement.closest&&!document.activeElement.closest(".fbar,.fpanel"))fbHide();return;}
  const r=s.getRangeAt(0),c=r.commonAncestorContainer,tx=(c.nodeType===1?c:c.parentElement).closest(".tx,.rtx");
  if(!tx||!bl.contains(tx)){fbHide();return;}
  FB.tx=tx;FB.range=r.cloneRange();
  const was=f.hidden;f.hidden=false;if(was)fpClose();fbPlace();fbState();const nb=$("#nbar");if(nb)nb.classList.add("fbon");});
addEventListener("resize",()=>fbHide());
document.addEventListener("focusout",e=>{if(FB.tx&&(e.target===FB.tx||FB.tx.contains(e.target))&&!toBar(e))setTimeout(()=>{const a=document.activeElement;if(!(a&&(a===FB.tx||FB.tx.contains(a)||a.closest&&a.closest("#fbar,#fpanel"))))fbHide();},0);});

/* ======================= PHASE TABLES & TABLES (own pages) ======================= */
let SC=null;
function renderSheets(p,pg,d){
  d.items=d.items||[];const ph=pg.kind==="phases";
  SC={p,pg,d,path:pathOf(pg),ph};
  $("#pbody").innerHTML=`<div class="sheetpg"><div id="items" style="display:flex;flex-direction:column;gap:28px"></div>
    <div class="add-item"><button class="btn btn-outline" id="addItem">${SVG(I.plus)}${ph?"Add phase table":"Add table"}</button></div></div>`;
  d.items.forEach(n=>$("#items").appendChild(itemEl(n)));
  if(JUMP&&JUMP.item){const j=JUMP;JUMP=null;const it=$(`[data-item="${j.item}"]`);const c=it&&j.r?$(`[data-r="${j.r}"][data-c="${j.c}"]`,it):null;flash(c||$(".pt,.tb",it));if(c){const e=$(".ed",c);if(e)setTimeout(()=>caret(e),350);}}
  JUMP=null;
  $("#addItem").onclick=()=>{const n=ph?newPhases():newTable();d.items.push(n);const el=itemEl(n);$("#items").appendChild(el);schg();el.scrollIntoView({behavior:"smooth",block:"center"});const f=$('[data-bandt]',el)||$('.ed[data-f="title"]',el);if(f){f.focus();getSelection().selectAllChildren(f);}};
  $("#pbody").addEventListener("scroll",()=>{if(!$("#fbar").hidden)fbPlace();},{passive:true});
}
const schg=()=>{save(SC.path);touch(SC.p.id);};
function itemEl(n){const w=document.createElement("div");w.className="item";w.dataset.item=n.id;if(SC.ph){normPT(n);w.innerHTML=ptHTML(n);}else{normTB(n);w.innerHTML=tableHTML(n);}wirePT(w,n);return w;}
function redrawItem(n){const o=$(`[data-item="${n.id}"]`);const el=itemEl(n);o.replaceWith(el);return el;}
function colStat(n,cid){const col=n.cols.find(c=>c.id===cid);if(col&&col.check===false)return "";const filled=n.rows.filter(r=>{const c=r.cells[cid];return c&&((c.t||"").trim()||c.d);}).length,dn=n.rows.filter(r=>r.cells[cid]&&r.cells[cid].d).length;return filled?dn+"/"+filled:"";}
/* ---- phase tables: lines (bands) above/below, phases with optional checkboxes, widths, rich text ---- */
const PWIDTHS=[["Auto",0],["Small",130],["Medium",200],["Wide",300]];
function newBand(tone,size="md",fill="soft"){return{id:uid(),t:"",h:"",tone:tone||"yellow",size,fill};}
function normPT(n){if(!n.head){n.head=[{id:uid(),t:n.title||"",tone:n.tone||"yellow",size:"lg",fill:"normal"},{id:uid(),t:n.sub||"",tone:n.tone||"yellow",size:"md",fill:"soft"}];delete n.title;delete n.sub;}
  n.foot=n.foot||[];n.cols.forEach(c=>{if(c.check===undefined)c.check=true;});return n;}
const ptTitle=n=>(((n.head||[])[0]||{}).t||n.title||"").trim()||"Untitled";
const rich=(h,t)=>h!=null?h:esc(t||"");
const ptTpl=n=>n.cols.map(c=>c.w?`${c.w}px`:"minmax(170px,1fr)").join(" ");
const ptMin=n=>n.cols.reduce((s,c)=>s+(c.w||170),0);
function bandHTML(b){const w=b.w||100,part=w<100;
  return `<div class="pt-band${part?" part":""} pos-${b.pos||"center"}" data-band="${b.id}"><div class="pt-bi t-${b.tone} sz-${b.size||"md"} f-${b.fill||"normal"}${b.caps===false?" nocaps":""}" style="width:${w}%;${b.hh?`min-height:${b.hh}px;`:""}${b.fs?`font-size:${b.fs}px;`:""}">
    <div class="ed rtx" data-bandt style="text-align:${b.al||"center"}" data-ph="Type here">${rich(b.h,b.t)}</div><button class="hm" data-bandm="${b.id}" aria-label="Line options" title="Line options">${SVG(I.dots)}</button>
    <span class="brs l" data-brs="l" title="Drag to resize"></span><span class="brs r" data-brs="r" title="Drag to resize"></span><span class="brs b" data-brs="b" title="Drag to change height"></span></div></div>`;}
const STATUS=[["todo","To do"],["doing","Doing"],["done","Done"],["blocked","Blocked"]];
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
function dueChip(due,done){if(!due)return "";const t=todayStr(),cls=done?"ok":due<t?"late":due===t?"today":"",d=new Date(due+"T12:00:00");
  return `<span class="due ${cls}" title="${cls==="late"?"Overdue":cls==="today"?"Due today":"Due date"}">${SVG('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')}${d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</span>`;}
const tagChips=cell=>(cell.tags||[]).map(g=>`<span class="tag ctag t-${g.tone}" data-tag="${g.id}" title="Click to edit this label">${esc(g.t)}</span>`).join("");
const cellImg=cell=>cell.img?`<div class="cimgw">${imgSrc(cell.img)?`<img class="cimg" src="${esc(imgSrc(cell.img))}" alt="" draggable="false">`:""}${TMPIMG[cell.img.id]?`<div class="nimg-up"><span class="spin"></span></div>`:""}</div>`:"";
function cellMeta(cell,c){const st=cell.st&&STATUS.find(x=>x[0]===cell.st);const dn=(c.check&&cell.d)||cell.st==="done";
  return st||cell.due||(cell.tags&&cell.tags.length)?`<div class="cmeta">${st?`<span class="stt st-${st[0]}">${st[1]}</span>`:""}${dueChip(cell.due,dn)}${tagChips(cell)}</div>`:"";}
async function setCellImg(n,cell,file){const path=SC&&SC.path;cell.img={id:uid()};TMPIMG[cell.img.id]=URL.createObjectURL(file);redrawItem(n);
  const r=await storeImage(file);const tmp=TMPIMG[cell.img.id];delete TMPIMG[cell.img.id];if(!r){delete cell.img;}else{Object.assign(cell.img,r);setTimeout(()=>URL.revokeObjectURL(tmp),3000);}
  if(SC&&SC.path===path){redrawItem(n);schg();}else if(path)save(path);}
/* menu items for labels + image, shared by phase-table and table cells */
function cellExtras(n,cell){const items=[{group:"Labels"},{html:`<div class="tag-edit">${(cell.tags||[]).map(g=>`<span class="tag t-${g.tone}">${esc(g.t)}<button data-tagx="${g.id}" title="Remove" aria-label="Remove label">${SVG(I.x)}</button></span>`).join("")}</div>
    <div class="tag-add"><input class="input" placeholder="Write a label…" data-tagin maxlength="40"><button class="btn btn-primary" data-tagok>Add</button></div><div class="swatch-row tag-tones">${TONES.filter(t=>t!=="white").map((t,i)=>`<button class="sw t-${t}${i===6?" on":""}" data-tagt="${t}" title="${t}"></button>`).join("")}</div>`},
    "-",{k:"img",label:cell.img?"Replace image":"Add image",sub:"Or paste a picture in the cell",icon:I.image,run:()=>pickImage(f=>setCellImg(n,cell,f))}];
  if(cell.img)items.push({k:"rimg",label:"Remove image",icon:I.trash,run:()=>{delete cell.img;redrawItem(n);schg();}});
  const wire=p=>{let tone="sky";$$("[data-tagt]",p).forEach(b=>b.onclick=()=>{tone=b.dataset.tagt;$$("[data-tagt]",p).forEach(x=>x.classList.toggle("on",x===b));});
    const inp=$("[data-tagin]",p),add=()=>{const t=inp.value.trim();if(!t){inp.focus();return;}(cell.tags=cell.tags||[]).push({id:uid(),t,tone});closePop();redrawItem(n);schg();};
    $("[data-tagok]",p).onclick=add;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();add();}};
    $$("[data-tagx]",p).forEach(b=>b.onclick=()=>{cell.tags=cell.tags.filter(g=>g.id!==b.dataset.tagx);if(!cell.tags.length)delete cell.tags;closePop();redrawItem(n);schg();});};
  return{items,wire};}
function tagMenu(anchor,n,cell,id){const g=(cell.tags||[]).find(x=>x.id===id);if(!g)return;
  menu(anchor,[{group:"Label"},{html:`<div class="tag-add"><input class="input" value="${esc(g.t)}" data-tagrn maxlength="40"><button class="btn btn-primary" data-tagsv>Save</button></div>`},{group:"Color"},{html:toneRow(g.tone,"data-tgc")},"-",
    {k:"x",label:"Remove label",icon:I.trash,danger:true,run:()=>{cell.tags=cell.tags.filter(x=>x!==g);if(!cell.tags.length)delete cell.tags;redrawItem(n);schg();}}],
    {wire2:p=>{const inp=$("[data-tagrn]",p),sv=()=>{const t=inp.value.trim();if(t)g.t=t;closePop();redrawItem(n);schg();};$("[data-tagsv]",p).onclick=sv;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();sv();}};
      $$("[data-tgc]",p).forEach(b=>b.onclick=()=>{g.tone=b.dataset.tgc;closePop();redrawItem(n);schg();});}});}
function colNums(n,cid){let f=0,d=0;n.rows.forEach(r=>{const c=r.cells[cid];if(c&&((c.t||"").trim()||c.d)){f++;if(c.d)d++;}});return{f,d};}
function ptProg(n){let f=0,d=0;n.cols.forEach(c=>{if(!c.check)return;const x=colNums(n,c.id);f+=x.f;d+=x.d;});return{f,d,p:f?Math.round(d/f*100):0};}
function ptHTML(n){const nc=n.cols.length;
  const bar=`<div class="item-bar"><button class="btn btn-ghost btn-icon" data-itemm aria-label="Options" title="Phase table options">${SVG(I.dots)}</button></div>`;
  return bar+`<div class="hscroll"><div class="pt" style="min-width:${ptMin(n)}px">${n.head.map(bandHTML).join("")}
    <div class="pt-grid" style="grid-template-columns:${ptTpl(n)};--tp:${n.cols.map(c=>`minmax(0,${((c.w||170)/170).toFixed(2)}fr)`).join(" ")}">
      ${n.cols.map((c,ci)=>`<div class="pt-h t-${c.tone}${c.strong?" strong":""}${ci===0?" c0":""}" data-hc="${c.id}"><div class="ed" data-col="${c.id}" data-ph="Phase">${esc(c.name)}</div>${c.check?`<span class="pt-count" data-cnt="${c.id}">${colStat(n,c.id)}</span>`:""}${c.check?(()=>{const x=colNums(n,c.id);return `<span class="ph-bar${x.f?"":" none"}" data-pb="${c.id}"><i style="width:${x.f?Math.round(x.d/x.f*100):0}%"></i></span>`;})():""}<button class="hck${c.check?" on":""}" data-colck="${c.id}" aria-label="${c.check?"Remove":"Add"} checkboxes in this phase" title="${c.check?"Remove checkboxes from this phase":"Add checkboxes to this phase"}">${SVG(I.todo)}</button><button class="hm" data-colm="${c.id}" aria-label="Phase options" title="Phase options">${SVG(I.dots)}</button>${ci<nc-1||c.w?`<span class="colrs" data-colrs="${c.id}" title="Drag to resize"></span>`:""}</div>`).join("")}
      ${n.rows.map(r=>n.cols.map((c,ci)=>{const cell=r.cells[c.id]||{},dn=c.check&&cell.d;return `<div class="pt-c t-${c.tone}${c.check?"":" nock"}${dn?" done":""}${c.caps===false?" nocaps":""}${ci===0?" c0":""}" data-r="${r.id}" data-c="${c.id}">
        ${c.check?`<div class="ckw"><button class="ck${cell.d?" on":""}" data-ck aria-label="Done"></button></div>`:""}<div class="cbody">${cellImg(cell)}<div class="ed rtx" data-cell style="text-align:${cell.al||"center"}">${rich(cell.h,cell.t)}</div>${cellMeta(cell,c)}</div>${ci===0?`<button class="rm" data-rowm="${r.id}" draggable="true" aria-label="Row options" title="Drag to move this row · click for options">${SVG(I.grip)}</button>`:""}<button class="cm" data-cm draggable="true" title="Drag to move this task · click for status, dates, labels and image" aria-label="Task options">${SVG(I.grip)}</button></div>`;}).join("")).join("")}
    </div>${n.foot.map(bandHTML).join("")}<div class="nfoot"><button data-act="row">${SVG(I.plus)}Row</button><button data-act="col">${SVG(I.plus)}Phase</button><button data-act="line">${SVG(I.plus)}Line</button>${(()=>{const g=ptProg(n);return `<span class="pt-sum${g.f?"":" none"}" data-sum><span data-sumt>${g.d} of ${g.f} done · ${g.p}%</span><span class="sumbar"><i style="width:${g.p}%"></i></span></span>`;})()}</div></div></div>`;}
/* ---- tables: same lines + styling as phase tables; columns are text or checkbox ---- */
const TWIDTHS=[["Auto",0],["Small",110],["Medium",180],["Wide",280]];
const cellTxt=v=>typeof v==="string"?v:(v&&typeof v==="object"?(v.t||(v.v!=null&&typeof v.v!=="string"?String(v.v):/^\d{4}-/.test(v.v||"")?v.v:"")):"");
function normTB(n){if(!n.head){n.head=[{id:uid(),t:n.title||"",tone:n.tone||"gray",size:"md",fill:"normal",caps:false,al:"left"}];delete n.title;}n.foot=n.foot||[];
  n.cols.forEach(c=>{if(!c.tone)c.tone=n.tone==="white"?"gray":(n.tone||"gray");});
  n.rows.forEach(r=>n.cols.forEach(c=>{const v=r.cells[c.id];if(isRich(c)&&typeof v==="string")r.cells[c.id]={t:v};}));return n;}
const tbW=c=>c.w||(c.kind==="check"?90:160);
const tbTpl=n=>n.cols.map(c=>c.w?`${c.w}px`:c.kind==="check"?"90px":"minmax(160px,1fr)").join(" ");
const tbMin=n=>n.cols.reduce((s,c)=>s+tbW(c),0);
const TKINDS=[["Text","text"],["Checkbox","check"],["Number","number"],["Date","date"],["Status","status"],["Link","link"]];
const DEFOPTS=()=>[{id:uid(),label:"To do",tone:"gray"},{id:uid(),label:"Doing",tone:"blue"},{id:uid(),label:"Done",tone:"green"},{id:uid(),label:"Blocked",tone:"red"}];
const UNITS=[["None",""],["DH","DH"],["€","€"],["$","$"],["%","%"]];
const fmtNum=(v,u)=>{if(v==null||v===""||!isFinite(v))return "";const s=Number(v).toLocaleString("en-US",{maximumFractionDigits:2});return u==="%"?s+"%":u==="$"?"$"+s:u==="€"?s+" €":u?s+" "+u:s;};
const isRich=c=>!c.kind||c.kind==="text"||c.kind==="link";
function tbCell(n,r,c,ci){const v=r.cells[c.id],k=c.kind||"text",first=ci===0,cls=`tb-c t-${c.tone}${c.tint?" tint":""} k-${k}${k==="check"?" ckc":""}${first?" c0 first":""}`,
  rm=first?`<button class="rm" data-rowm="${r.id}" draggable="true" aria-label="Row options" title="Drag to move this row · click for options">${SVG(I.grip)}</button>`:"",at=`data-r="${r.id}" data-c="${c.id}"`;
  if(k==="check")return `<div class="${cls}" ${at}><button class="ck${v?" on":""}" data-ck aria-label="Done"></button>${rm}</div>`;
  if(k==="number")return `<div class="${cls}" ${at}><input class="cin num" data-cin inputmode="decimal" value="${v&&v.v!=null?esc(fmtNum(v.v,c.unit)):""}" placeholder="0" aria-label="${esc(c.name)}">${rm}</div>`;
  if(k==="date")return `<div class="${cls}" ${at}><input class="cin" data-cin type="date" value="${v&&v.v?esc(v.v):""}" aria-label="${esc(c.name)}">${rm}</div>`;
  if(k==="status"){const o=(c.opts||[]).find(o=>v&&o.id===v.v);return `<div class="${cls}" ${at}><button class="stbtn" data-stb>${o?`<span class="tag t-${o.tone}">${esc(o.label)}</span>`:`<span class="tag-empty">Choose</span>`}</button>${rm}</div>`;}
  const vv=v||{},tg=tagChips(vv);
  return `<div class="${cls}" ${at}>${cellImg(vv)}<div class="ed rtx" data-cell${k==="link"?' data-ph="Paste a link"':""} style="text-align:${vv.al||"left"}">${rich(vv.h,vv.t)}</div>${tg?`<div class="tb-tags">${tg}</div>`:""}${rm}<button class="cm" data-cm title="Labels and image" aria-label="Cell options">${SVG(I.dots)}</button></div>`;}
function tbTotals(n){if(!n.cols.some(c=>c.kind==="number"))return "";
  return n.cols.map((c,ci)=>{const sum=c.kind==="number"?n.rows.reduce((s,r)=>{const v=r.cells[c.id];return s+(v&&isFinite(v.v)&&v.v!==""?Number(v.v):0);},0):null;
    return `<div class="tb-tot t-${c.tone}${ci===0?" c0":""}" data-tot="${c.id}">${c.kind==="number"?`${ci===0?`<span class="tl">Total</span>`:""}<b>${fmtNum(sum,c.unit)}</b>`:ci===0?`<span class="tl">Total</span>`:""}</div>`;}).join("");}
function tableHTML(n){const nc=n.cols.length;
  const bar=`<div class="item-bar"><button class="btn btn-ghost btn-icon" data-itemm aria-label="Options" title="Table options">${SVG(I.dots)}</button></div>`;
  return bar+`<div class="hscroll${n.nosticky?"":" stk"}"><div class="pt tbl" style="min-width:${tbMin(n)}px"><div class="tbx">${n.head.map(bandHTML).join("")}
    <div class="tb-grid" style="grid-template-columns:${tbTpl(n)};--tp:${n.cols.map(c=>`minmax(0,${(tbW(c)/160).toFixed(2)}fr)`).join(" ")}">
      ${n.cols.map((c,ci)=>`<div class="tb-h t-${c.tone}${c.strong?" strong":""}${c.caps?" caps":""}${ci===0?" c0":""}" data-hc="${c.id}"><div class="ed" data-col="${c.id}" data-ph="Column">${esc(c.name)}</div><button class="hm" data-colm="${c.id}" aria-label="Column options" title="Column options">${SVG(I.dots)}</button>${ci<nc-1||c.w?`<span class="colrs" data-colrs="${c.id}" title="Drag to resize"></span>`:""}</div>`).join("")}
      ${n.rows.map(r=>n.cols.map((c,ci)=>tbCell(n,r,c,ci)).join("")).join("")}${tbTotals(n)}
    </div>${n.foot.map(bandHTML).join("")}</div><div class="nfoot"><button data-act="row">${SVG(I.plus)}Row</button><button data-act="col">${SVG(I.plus)}Column</button><button data-act="line">${SVG(I.plus)}Line</button></div></div></div>`;}
function convertCol(n,c,k){const from=c.kind||"text";if(k===from)return;const rich=x=>x==="text"||x==="link";
  if(!c.opts&&k==="status")c.opts=DEFOPTS();
  n.rows.forEach(r=>{const v=r.cells[c.id],txt=from==="check"?(v?"Yes":""):from==="status"?(((c.opts||[]).find(o=>v&&o.id===v.v)||{}).label||""):rich(from)?cellTxt(v).trim():(v&&v.v!=null?String(v.v):"");
    const keep=()=>{if(rich(from)&&txt){r.bak=r.bak||{};r.bak[c.id]=v;}};let nv;
    const bk=r.bak&&r.bak[c.id];
    if(rich(k)){nv=rich(from)?v:(from==="check"||from==="status")&&bk?bk:(txt?{t:txt}:(bk||{}));if(r.bak){delete r.bak[c.id];if(!Object.keys(r.bak).length)delete r.bak;}}
    else if(k==="check"){keep();nv=from==="status"?/^(done|yes|ok)$/i.test(txt):!!txt;}
    else if(k==="number"){const f=parseFloat(txt.replace(/[^\d.,-]/g,"").replace(",","."));nv=isFinite(f)?{v:f}:{};if(!isFinite(f))keep();}
    else if(k==="date"){nv=/^\d{4}-\d{2}-\d{2}$/.test(txt)?{v:txt}:{};if(!nv.v)keep();}
    else if(k==="status"){keep();const o=c.opts.find(o=>o.label.toLowerCase()===txt.toLowerCase())||(from==="check"&&v?c.opts.find(o=>/done/i.test(o.label)):null);nv=o?{v:o.id}:{};}
    r.cells[c.id]=nv;});c.kind=k;}
function statusOptsDlg(n,c){let opts=clone(c.opts||DEFOPTS());
  const draw=d=>{$("#soList",d).innerHTML=opts.map((o,i)=>`<div class="so-row" data-i="${i}"><span class="tag t-${o.tone}">${esc(o.label||"Option")}</span><input class="input" value="${esc(o.label)}" data-sol><button class="btn btn-ghost btn-icon" data-sotone title="Color"><span class="sw t-${o.tone}" style="width:18px;height:18px"></span></button><button class="btn btn-ghost btn-icon" data-sodel title="Delete" style="color:var(--danger)">${SVG(I.trash)}</button></div>`).join("");
    $$(".so-row",d).forEach(rw=>{const o=opts[+rw.dataset.i];$("[data-sol]",rw).oninput=e=>{o.label=e.target.value;$(".tag",rw).textContent=o.label||"Option";};
      $("[data-sodel]",rw).onclick=()=>{opts.splice(+rw.dataset.i,1);draw(d);};
      $("[data-sotone]",rw).onclick=e=>menu(e.currentTarget,[{group:"Color"},{html:toneRow(o.tone,"data-sot")}],{wire2:p=>$$("[data-sot]",p).forEach(b=>b.onclick=()=>{o.tone=b.dataset.sot;closePop();draw(d);})});});};
  dialog(`<h2>Status options</h2><p>Rename, recolor, add or remove the choices for “${esc(c.name||"this column")}”.</p><div id="soList"></div><button class="btn btn-outline" id="soAdd" style="margin:6px 0 14px">${SVG(I.plus)}Add option</button><div class="acts"><button class="btn btn-outline" data-x>Cancel</button><button class="btn btn-primary" data-ok>Save</button></div>`,d=>{
    draw(d);$("#soAdd",d).onclick=()=>{opts.push({id:uid(),label:"New option",tone:TONES[opts.length%TONES.length]});draw(d);const ins=$$("[data-sol]",d);ins[ins.length-1].focus();ins[ins.length-1].select();};
    $("[data-x]",d).onclick=closeDlg;$("[data-ok]",d).onclick=()=>{c.opts=opts.filter(o=>o.label.trim());const ids=new Set(c.opts.map(o=>o.id));n.rows.forEach(r=>{const v=r.cells[c.id];if(v&&v.v&&!ids.has(v.v))r.cells[c.id]={};});closeDlg();redrawItem(n);schg();};});}
function tbColMenu(anchor,n,c){const i=n.cols.indexOf(c),re=()=>{redrawItem(n);schg();};
  menu(anchor,[{group:"Type"},{html:`<div class="dv-row kind-row">${TKINDS.map(([l,v])=>`<button class="dv-b opt${(c.kind||"text")===v?" on":""}" data-ck2="${v}">${l}</button>`).join("")}</div>`},
    ...(c.kind==="number"?[{group:"Unit"},{html:optRow(UNITS,c.unit||"","data-cu")}]:[]),
    ...(c.kind==="status"?[{k:"so",label:"Edit status options…",icon:I.edit,run:()=>statusOptsDlg(n,c)}]:[]),{group:"Header color"},{html:toneRow(c.tone,"data-ct")},
    {group:"Header"},{html:optRow([["Normal",""],["Strong","1"]],c.strong?"1":"","data-cs")},{group:"Cells"},{html:optRow([["White",""],["Tinted","1"]],c.tint?"1":"","data-tn")},
    {group:"Width"},{html:optRow(TWIDTHS.map(([l,w])=>[l,String(w)]),String(c.w||0),"data-cw")},"-",
    {k:"cp",label:c.caps?"Normal letters in header":"Capital letters in header",icon:I.text,run:()=>{c.caps=!c.caps;re();}},"-",
    {k:"il",label:"Insert column left",icon:I.left,run:()=>{n.cols.splice(i,0,{id:uid(),name:"New column",kind:"text",tone:c.tone});re();}},
    {k:"ir",label:"Insert column right",icon:I.right,run:()=>{n.cols.splice(i+1,0,{id:uid(),name:"New column",kind:"text",tone:c.tone});re();}},
    {k:"l",label:"Move left",icon:I.left,run:()=>{if(i>0){[n.cols[i-1],n.cols[i]]=[n.cols[i],n.cols[i-1]];re();}}},{k:"r",label:"Move right",icon:I.right,run:()=>{if(i<n.cols.length-1){[n.cols[i+1],n.cols[i]]=[n.cols[i],n.cols[i+1]];re();}}},"-",
    {k:"x",label:"Delete column",icon:I.trash,danger:true,run:()=>{if(n.cols.length<=1){toast("Keep at least one column");return;}
      const kill=()=>{n.cols.splice(i,1);n.rows.forEach(r=>delete r.cells[c.id]);re();};
      const has=n.rows.some(r=>{const v=r.cells[c.id];return c.kind==="check"?v:isRich(c)?cellTxt(v).trim():v&&v.v!=null&&v.v!=="";});has?confirmDlg("Delete this column?",`“${c.name||"Untitled"}” and everything in it will be deleted.`,"Delete",kill):kill();}}],
    {wire2:p=>{$$("[data-ct]",p).forEach(b=>b.onclick=()=>{c.tone=b.dataset.ct;closePop();re();});$$("[data-cs]",p).forEach(b=>b.onclick=()=>{c.strong=!!b.dataset.cs;closePop();re();});
      $$("[data-tn]",p).forEach(b=>b.onclick=()=>{c.tint=!!b.dataset.tn;closePop();re();});
      $$("[data-cw]",p).forEach(b=>b.onclick=()=>{const w=+b.dataset.cw;if(w)c.w=w;else delete c.w;closePop();re();});
      $$("[data-ck2]",p).forEach(b=>b.onclick=()=>{const k=b.dataset.ck2;closePop();convertCol(n,c,k);re();});
      $$("[data-cu]",p).forEach(b=>b.onclick=()=>{c.unit=b.dataset.cu;if(!c.unit)delete c.unit;closePop();re();});}});}
function wirePT(el,n){
  const cnt=cid=>{if(!SC.ph)return;const c=$(`[data-cnt="${cid}"]`,el);if(c)c.textContent=colStat(n,cid);const x=colNums(n,cid),b=$(`[data-pb="${cid}"]`,el);
    if(b){b.classList.toggle("none",!x.f);$("i",b).style.width=(x.f?Math.round(x.d/x.f*100):0)+"%";}const g=ptProg(n),sm=$("[data-sum]",el);if(sm){sm.classList.toggle("none",!g.f);$("[data-sumt]",sm).textContent=`${g.d} of ${g.f} done · ${g.p}%`;$("i",sm).style.width=g.p+"%";}};
  const band=id=>n.head.find(b=>b.id===id)||n.foot.find(b=>b.id===id);
  const cellOf=ed=>{const box=ed.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r),cid=box.dataset.c;if(!r.cells[cid])r.cells[cid]={};return{v:r.cells[cid],cid,box};};
  $$(".ed",el).forEach(ed=>{
    if(ed.classList.contains("rtx")){ed.setAttribute("contenteditable","true");linkify(ed);ed.addEventListener("blur",e=>{if(!toBar(e))relink(ed);});
      const tgt=()=>ed.hasAttribute("data-cell")?cellOf(ed).v:band(ed.closest("[data-band]").dataset.band);
      ed._rtSave=()=>{if(ed.innerHTML==="<br>")ed.innerHTML="";const v=tgt();v.h=cleanHTML(ed);v.t=plainOf(ed);if(ed.hasAttribute("data-cell"))cnt(cellOf(ed).cid);schg();};
      ed._rtAlign=k=>{const v=tgt();v.al=k;ed.style.textAlign=k;schg();};
      ed._rtAlignGet=()=>tgt().al||(SC.ph||!ed.hasAttribute("data-cell")?"center":"left");
      ed.addEventListener("input",ed._rtSave);
      ed.addEventListener("paste",e=>{const fi=e.clipboardData&&[...e.clipboardData.files].find(f=>f.type.startsWith("image/"));if(fi&&ed.hasAttribute("data-cell")){e.preventDefault();setCellImg(n,cellOf(ed).v,fi);return;}
        const t=e.clipboardData&&e.clipboardData.getData("text/plain");if(t==null)return;e.preventDefault();document.execCommand("insertText",false,t);});}
    else{editable(ed);ed.addEventListener("input",()=>{n.cols.find(c=>c.id===ed.dataset.col).name=readText(ed);schg();});}
    ed.addEventListener("keydown",e=>{
      if(e.key==="Enter"&&e.shiftKey&&ed.classList.contains("rtx")){e.preventDefault();if(!document.execCommand("insertLineBreak"))document.execCommand("insertHTML",false,"<br>");return;}
      if(e.key!=="Enter"||e.shiftKey)return;e.preventDefault();
      if(ed.hasAttribute("data-cell")){const {cid,box}=cellOf(ed),ri=n.rows.findIndex(x=>x.id===box.dataset.r);
        if(ri===n.rows.length-1){n.rows.push({id:uid(),cells:{}});const ne=redrawItem(n);schg();const nx=$(`[data-r="${n.rows[ri+1].id}"][data-c="${cid}"] .ed`,ne);if(nx)caret(nx);}
        else{const nx=$(`[data-r="${n.rows[ri+1].id}"][data-c="${cid}"] .ed`,el);if(nx)caret(nx);}}
      else ed.blur();});});
  $$("[data-ck]",el).forEach(b=>b.onclick=()=>{const box=b.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r),cid=box.dataset.c;
    if(!SC.ph){r.cells[cid]=!r.cells[cid];b.classList.toggle("on",!!r.cells[cid]);schg();return;}
    const cur=r.cells[cid]||{},nv={...cur,d:!cur.d};if(!nv.d&&nv.st==="done")delete nv.st;r.cells[cid]=nv;b.classList.toggle("on",nv.d);box.classList.toggle("done",nv.d);
    const col=n.cols.find(c=>c.id===cid),cb=$(".cbody",box),old=$(".cmeta",cb);if(old)old.remove();cb.insertAdjacentHTML("beforeend",cellMeta(nv,col));cnt(cid);schg();});
  $$("[data-tag]",el).forEach(t=>t.onclick=e=>{e.stopPropagation();const box=t.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r);tagMenu(t,n,r.cells[box.dataset.c],t.dataset.tag);});
  if(!SC.ph)$$("[data-cm]",el).forEach(h=>h.onclick=e=>{e.stopPropagation();const box=h.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r),cid=box.dataset.c;
    if(!r.cells[cid]||typeof r.cells[cid]!=="object")r.cells[cid]={};const cell=r.cells[cid],x=cellExtras(n,cell);
    menu(h,[...x.items,"-",{k:"clr",label:"Clear this cell",icon:I.x,run:()=>{r.cells[cid]={};redrawItem(n);schg();}}],{wire2:x.wire});});
  if(!SC.ph){
    const tot=cid=>{const t=$(`[data-tot="${cid}"] b`,el),c=n.cols.find(x=>x.id===cid);if(t)t.textContent=fmtNum(n.rows.reduce((s,r)=>{const v=r.cells[cid];return s+(v&&v.v!==""&&isFinite(v.v)?Number(v.v):0);},0),c.unit);};
    $$("[data-cin]",el).forEach(inp=>{const box=inp.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r),cid=box.dataset.c,c=n.cols.find(x=>x.id===cid);
      const set=()=>{if(c.kind==="number"){const t=inp.value.trim().replace(/\s/g,"").replace(",",".");if(t===""){r.cells[cid]={};}else{const f=parseFloat(t);if(!isFinite(f))return;r.cells[cid]={v:f};}tot(cid);}else r.cells[cid]=inp.value?{v:inp.value}:{};schg();};
      inp.addEventListener(c.kind==="date"?"change":"input",set);
      inp.addEventListener("keydown",e=>{if(e.key!=="Enter")return;e.preventDefault();const ri=n.rows.indexOf(r),nx=n.rows[ri+1];if(nx){const t=$(`[data-r="${nx.id}"][data-c="${cid}"] input`,el);if(t)t.focus();}else inp.blur();});
      if(c.kind==="number"){inp.addEventListener("focus",()=>{const v=r.cells[cid];inp.value=v&&v.v!=null?String(v.v):"";setTimeout(()=>inp.select(),0);});inp.addEventListener("blur",()=>{const v=r.cells[cid];inp.value=v&&v.v!=null?fmtNum(v.v,c.unit):"";});}});
    $$("[data-stb]",el).forEach(b=>b.onclick=e=>{e.stopPropagation();const box=b.closest("[data-r]"),r=n.rows.find(x=>x.id===box.dataset.r),c=n.cols.find(x=>x.id===box.dataset.c),cur=r.cells[c.id]&&r.cells[c.id].v;
      menu(b,[{group:c.name||"Status"},...(c.opts||[]).map(o=>({k:o.id,html:`<button class="mi${cur===o.id?" act":""}" data-so="${o.id}"><span class="tag t-${o.tone}">${esc(o.label)}</span></button>`})),{html:`<button class="mi" data-so=""><span class="muted">None</span></button>`},"-",{k:"ed",label:"Edit options…",icon:I.edit,run:()=>statusOptsDlg(n,c)}],
        {wire2:p=>$$("[data-so]",p).forEach(x=>x.onclick=()=>{const v=x.dataset.so;r.cells[c.id]=v?{v}:{};closePop();redrawItem(n);schg();})});});}
  {let RD=null;const rowCells=id=>$$(`[data-r="${id}"]`,el);
    $$("[data-rowm]",el).forEach(h=>{h.addEventListener("dragstart",e=>{RD=h.dataset.rowm;rowCells(RD).forEach(x=>x.classList.add("dragging"));try{e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","row");}catch(_){}});
      h.addEventListener("dragend",()=>{if(RD)rowCells(RD).forEach(x=>x.classList.remove("dragging"));RD=null;$$(".row-before,.row-after",el).forEach(x=>x.classList.remove("row-before","row-after"));});});
    $$("[data-r]",el).forEach(box=>{box.addEventListener("dragover",e=>{if(!RD||box.dataset.r===RD)return;e.preventDefault();const r=box.getBoundingClientRect(),bf=e.clientY<r.top+r.height/2;
        $$(".row-before,.row-after",el).forEach(x=>x.classList.remove("row-before","row-after"));rowCells(box.dataset.r).forEach(x=>x.classList.add(bf?"row-before":"row-after"));});
      box.addEventListener("drop",e=>{if(!RD||box.dataset.r===RD)return;e.preventDefault();const bf=box.classList.contains("row-before"),mv=n.rows.find(x=>x.id===RD);n.rows.splice(n.rows.indexOf(mv),1);
        n.rows.splice(n.rows.findIndex(x=>x.id===box.dataset.r)+(bf?0:1),0,mv);RD=null;redrawItem(n);schg();});});}
  if(SC.ph){let DRG=null;
    $$("[data-cm]",el).forEach(h=>{const box=h.closest("[data-r]");
      h.onclick=e=>{e.stopPropagation();ptCellMenu(h,n,n.rows.find(r=>r.id===box.dataset.r),n.cols.find(c=>c.id===box.dataset.c));};
      h.addEventListener("dragstart",e=>{DRG={r:box.dataset.r,c:box.dataset.c};box.classList.add("dragging");try{e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","task");e.dataTransfer.setDragImage(box,20,20);}catch(_){}});
      h.addEventListener("dragend",()=>{DRG=null;box.classList.remove("dragging");$$(".drop-in",el).forEach(x=>x.classList.remove("drop-in"));});});
    $$(".pt-c",el).forEach(box=>{box.addEventListener("dragover",e=>{if(!DRG||(DRG.r===box.dataset.r&&DRG.c===box.dataset.c))return;e.preventDefault();$$(".drop-in",el).forEach(x=>x.classList.remove("drop-in"));box.classList.add("drop-in");});
      box.addEventListener("drop",e=>{if(!DRG)return;e.preventDefault();const a=n.rows.find(r=>r.id===DRG.r),b=n.rows.find(r=>r.id===box.dataset.r),A=a.cells[DRG.c],B=b.cells[box.dataset.c];
        a.cells[DRG.c]=B||{};b.cells[box.dataset.c]=A||{};DRG=null;redrawItem(n);schg();});});}
  $$("[data-act]",el).forEach(b=>b.onclick=()=>{const a=b.dataset.act;
    if(a==="row")n.rows.push({id:uid(),cells:{}});
    if(a==="col"&&!SC.ph){const lt=n.cols[n.cols.length-1];n.cols.push({id:uid(),name:"Column "+(n.cols.length+1),kind:"text",tone:lt?lt.tone:"gray"});}
    else if(a==="col"){const used=n.cols.map(c=>c.tone);n.cols.push({id:uid(),name:"Phase "+(n.cols.length+1),tone:TONES.find(t=>!used.includes(t)&&!["white","black"].includes(t))||"gray",check:true});}
    if(a==="line"){const nb=newBand(n.cols[0]?n.cols[0].tone:"gray","md","soft");if(!SC.ph){nb.caps=false;nb.al="left";}n.foot.push(nb);const ne=redrawItem(n);schg();const t=$(`[data-band="${nb.id}"] .ed`,ne);if(t)caret(t);return;}
    redrawItem(n);schg();});
  $$("[data-colm]",el).forEach(b=>b.onclick=e=>{e.stopPropagation();(SC.ph?ptColMenu:tbColMenu)(b,n,n.cols.find(c=>c.id===b.dataset.colm));});
  $$("[data-colck]",el).forEach(b=>b.onclick=e=>{e.stopPropagation();const c=n.cols.find(x=>x.id===b.dataset.colck);c.check=!c.check;redrawItem(n);schg();toast(c.check?"Checkboxes added to “"+(c.name||"phase")+"”":"Checkboxes removed from “"+(c.name||"phase")+"”");});
  $$("[data-brs]",el).forEach(h=>h.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();const row=h.closest("[data-band]"),bi=h.closest(".pt-bi"),b=band(row.dataset.band),side=h.dataset.brs,pos=b.pos||"center";
    const W0=row.clientWidth,w0=bi.offsetWidth,h0=bi.offsetHeight,x0=e.clientX,y0=e.clientY;h.setPointerCapture(e.pointerId);h.classList.add("on");
    const mv=ev=>{if(side==="b"){b.hh=Math.max(24,Math.round(h0+ev.clientY-y0));bi.style.minHeight=b.hh+"px";return;}
      let dx=ev.clientX-x0;if(side==="l")dx=-dx;const k=pos==="center"?2:1;const nw=Math.max(W0*.1,Math.min(W0,w0+dx*k));b.w=Math.round(nw/W0*1000)/10;if(b.w>=99.5)delete b.w;
      bi.style.width=(b.w||100)+"%";row.classList.toggle("part",(b.w||100)<100);};
    const up=()=>{h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);h.classList.remove("on");schg();};
    h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up);}));
  $$("[data-bandm]",el).forEach(b=>b.onclick=e=>{e.stopPropagation();bandMenu(b,n,band(b.dataset.bandm));});
  $$("[data-rowm]",el).forEach(b=>b.onclick=e=>{e.stopPropagation();rowMenu(b,n,n.rows.findIndex(r=>r.id===b.dataset.rowm));});
  $$("[data-colrs]",el).forEach(h=>h.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();const c=n.cols.find(x=>x.id===h.dataset.colrs),hd=h.closest(".pt-h,.tb-h"),w0=hd.offsetWidth,x0=e.clientX,grid=$(".pt-grid,.tb-grid",el),pt=$(".pt",el);
    h.setPointerCapture(e.pointerId);h.classList.add("on");
    const mv=ev=>{c.w=Math.max(SC.ph?90:60,Math.min(900,Math.round(w0+ev.clientX-x0)));grid.style.gridTemplateColumns=(SC.ph?ptTpl:tbTpl)(n);pt.style.minWidth=(SC.ph?ptMin:tbMin)(n)+"px";};
    const up=()=>{h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);h.classList.remove("on");redrawItem(n);schg();};
    h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up);}));
  $("[data-itemm]",el).onclick=e=>{const it=SC.d.items,i=it.indexOf(n);
    const lbl=SC.ph?"phase table":"table";
    menu(e.currentTarget,[{group:SC.ph?"Phase table":"Table"},{k:"top",label:"Add line on top",icon:I.up,run:()=>{const nb=newBand(n.head[0]?n.head[0].tone:"yellow","md","soft");if(!SC.ph){nb.caps=false;nb.al="left";}n.head.unshift(nb);const ne=redrawItem(n);schg();const t=$(`[data-band="${nb.id}"] .ed`,ne);if(t)caret(t);}},
      ...(SC.ph?[]:[{k:"stk",label:n.nosticky?"Keep header visible when scrolling":"Stop keeping header visible",icon:I.table,run:()=>{if(n.nosticky)delete n.nosticky;else n.nosticky=true;redrawItem(n);schg();}}]),
      {k:"dup",label:"Duplicate",icon:I.copy,run:()=>{const c=clone(n);c.id=uid();const map={};c.cols.forEach(col=>{const ni=uid();map[col.id]=ni;col.id=ni;});c.rows.forEach(r=>{r.id=uid();const nc={};Object.keys(r.cells).forEach(k=>{if(map[k])nc[map[k]]=r.cells[k];});r.cells=nc;});
        c.head.concat(c.foot).forEach(b=>b.id=uid());it.splice(i+1,0,c);el.after(itemEl(c));schg();}},
      {k:"u",label:"Move up",icon:I.up,run:()=>{if(i>0){[it[i-1],it[i]]=[it[i],it[i-1]];el.previousElementSibling.before(el);schg();}}},
      {k:"d",label:"Move down",icon:I.down,run:()=>{if(i<it.length-1){[it[i+1],it[i]]=[it[i],it[i+1]];el.nextElementSibling.after(el);schg();}}},"-",
      {k:"x",label:"Delete "+lbl,icon:I.trash,danger:true,run:()=>confirmDlg("Delete this "+lbl+"?",`“${ptTitle(n)}” and everything in it will be deleted.`,"Delete",()=>{it.splice(it.indexOf(n),1);el.remove();schg();})}]);};
}
function ptCellMenu(anchor,n,r,c){const cell=r.cells[c.id]||(r.cells[c.id]={}),re=()=>{redrawItem(n);schg();};
  const others=n.cols.filter(x=>x!==c);
  menu(anchor,[{group:"Status"},{html:`<div class="dv-row st-row">${[["","None"],...STATUS].map(([k,l])=>`<button class="dv-b opt${(cell.st||"")===k?" on":""}" data-st="${k}">${k?`<span class="stt st-${k}">${l}</span>`:l}</button>`).join("")}</div>`},
    {group:"Due date"},{html:`<div class="due-in"><input type="date" value="${cell.due||""}" aria-label="Due date"><button class="btn btn-outline" data-dueclr ${cell.due?"":"disabled"}>Clear</button></div>`},"-",
    ...(others.length?[{k:"mv",label:"Move to another phase",icon:I.right,run:()=>menu(anchor,[{group:"Move this task to"},...others.map(o=>({k:o.id,label:o.name||"Phase",run:()=>{
      let tr=r.cells[o.id]&&((r.cells[o.id].t||"").trim()||r.cells[o.id].d)?n.rows.find(x=>{const v=x.cells[o.id];return !v||!((v.t||"").trim()||v.d);}):r;
      if(!tr){tr={id:uid(),cells:{}};n.rows.push(tr);}tr.cells[o.id]=cell;r.cells[c.id]={};re();toast("Moved to "+(o.name||"phase"));}}))])}]:[]),
    ...(()=>{const x=cellExtras(n,cell);ptCellMenu._w=x.wire;return x.items;})(),"-",
    {k:"clr",label:"Clear this cell",icon:I.x,run:()=>{r.cells[c.id]={};re();}}],
    {wire2:p=>{ptCellMenu._w(p);$$("[data-st]",p).forEach(x=>x.onclick=()=>{const k=x.dataset.st;if(k)cell.st=k;else delete cell.st;if(k==="done"&&c.check)cell.d=true;else if(cell.d&&k&&k!=="done"&&c.check)cell.d=false;closePop();re();});
      const inp=$(".due-in input",p);inp.onchange=()=>{if(inp.value)cell.due=inp.value;else delete cell.due;closePop();re();};
      $("[data-dueclr]",p).onclick=()=>{delete cell.due;closePop();re();};}});}
function rowMenu(b,n,i){
  menu(b,[{k:"a",label:"Insert row above",icon:I.up,run:()=>{n.rows.splice(i,0,{id:uid(),cells:{}});redrawItem(n);schg();}},{k:"b",label:"Insert row below",icon:I.down,run:()=>{n.rows.splice(i+1,0,{id:uid(),cells:{}});redrawItem(n);schg();}},
    {k:"u",label:"Move up",icon:I.up,run:()=>{if(i>0){[n.rows[i-1],n.rows[i]]=[n.rows[i],n.rows[i-1]];redrawItem(n);schg();}}},{k:"d",label:"Move down",icon:I.down,run:()=>{if(i<n.rows.length-1){[n.rows[i+1],n.rows[i]]=[n.rows[i],n.rows[i+1]];redrawItem(n);schg();}}},"-",
    {k:"x",label:"Delete row",icon:I.trash,danger:true,run:()=>{if(n.rows.length<=1){toast("A table needs at least one row");return;}n.rows.splice(i,1);redrawItem(n);schg();}}]);}
const toneRow=(cur,attr)=>`<div class="swatch-row">${TONES.map(t=>`<button class="sw t-${t}${cur===t?" on":""}" ${attr}="${t}" aria-label="${t}" title="${t[0].toUpperCase()+t.slice(1)}"></button>`).join("")}</div>`;
const optRow=(list,cur,attr)=>`<div class="dv-row">${list.map(([l,v])=>`<button class="dv-b opt${cur===v?" on":""}" ${attr}="${v}">${l}</button>`).join("")}</div>`;
function ptColMenu(anchor,n,c){const i=n.cols.indexOf(c),re=()=>{redrawItem(n);schg();};
  menu(anchor,[{k:"ck0",label:c.check?"Remove checkboxes":"Add checkboxes",sub:c.check?"Make this whole phase text only":"Tick items done in this phase",icon:I.todo,run:()=>{c.check=!c.check;re();}},"-",{group:"Color"},{html:toneRow(c.tone,"data-ct")},{group:"Header"},{html:optRow([["Normal",""],["Strong","1"]],c.strong?"1":"","data-cs")},
    {group:"Width"},{html:optRow(PWIDTHS.map(([l,w])=>[l,String(w)]),String(c.w||0),"data-cw")},"-",
    {k:"cp",label:c.caps===false?"Use capital letters":"Use normal letters",icon:I.text,run:()=>{c.caps=c.caps===false?true:false;re();}},"-",
    {k:"il",label:"Insert phase left",icon:I.left,run:()=>{n.cols.splice(i,0,{id:uid(),name:"New phase",tone:c.tone,check:true});re();}},
    {k:"ir",label:"Insert phase right",icon:I.right,run:()=>{n.cols.splice(i+1,0,{id:uid(),name:"New phase",tone:c.tone,check:true});re();}},
    {k:"l",label:"Move left",icon:I.left,run:()=>{if(i>0){[n.cols[i-1],n.cols[i]]=[n.cols[i],n.cols[i-1]];re();}}},{k:"r",label:"Move right",icon:I.right,run:()=>{if(i<n.cols.length-1){[n.cols[i+1],n.cols[i]]=[n.cols[i],n.cols[i+1]];re();}}},"-",
    {k:"x",label:"Delete phase",icon:I.trash,danger:true,run:()=>{if(n.cols.length<=1){toast("Keep at least one phase");return;}
      const kill=()=>{n.cols.splice(i,1);n.rows.forEach(r=>delete r.cells[c.id]);re();};
      const has=n.rows.some(r=>{const v=r.cells[c.id];return v&&((v.t||"").trim()||v.d);});has?confirmDlg("Delete this phase?",`“${c.name||"Untitled"}” and everything in it will be deleted.`,"Delete",kill):kill();}}],
    {wire2:p=>{$$("[data-ct]",p).forEach(b=>b.onclick=()=>{c.tone=b.dataset.ct;closePop();re();});$$("[data-cs]",p).forEach(b=>b.onclick=()=>{c.strong=!!b.dataset.cs;closePop();re();});
      $$("[data-cw]",p).forEach(b=>b.onclick=()=>{const w=+b.dataset.cw;if(w)c.w=w;else delete c.w;closePop();re();});}});}
function bandMenu(anchor,n,b){const inHead=n.head.includes(b),L=inHead?n.head:n.foot,i=L.indexOf(b),re=()=>{redrawItem(n);schg();};
  const add=(where)=>{const nb=newBand(b.tone,"md","soft");L.splice(where==="above"?i:i+1,0,nb);const ne=redrawItem(n);schg();const t=$(`[data-band="${nb.id}"] .ed`,ne);if(t)caret(t);};
  const mv=d=>{if(d<0){if(i>0)[L[i-1],L[i]]=[L[i],L[i-1]];else if(!inHead){n.foot.splice(0,1);n.head.push(b);}}else{if(i<L.length-1)[L[i+1],L[i]]=[L[i],L[i+1]];else if(inHead){n.head.splice(i,1);n.foot.unshift(b);}}re();};
  menu(anchor,[{group:"Color"},{html:toneRow(b.tone,"data-bt")},{group:"Fill"},{html:optRow([["Strong","strong"],["Normal","normal"],["Soft","soft"],["White","white"]],b.fill||"normal","data-bf")},
    {group:"Text size"},{html:sizeChips(b.fs||({lg:19,md:14,sm:12.5}[b.size||"md"]),"data-bz")},
    {group:"Width"},{html:optRow([["Full","100"],["3/4","75"],["2/3","66"],["Half","50"],["1/3","33"]],String(b.w||100),"data-bw")},
    {group:"Position"},{html:optRow([["Left","left"],["Center","center"],["Right","right"]],b.pos||"center","data-bp")},"-",
    ...(b.hh?[{k:"rh",label:"Reset height",icon:I.fit,run:()=>{delete b.hh;re();}}]:[]),
    {k:"cp",label:b.caps===false?"Use capital letters":"Use normal letters",icon:I.text,run:()=>{b.caps=b.caps===false?true:false;re();}},"-",
    {k:"ab",label:"Add line above",icon:I.up,run:()=>add("above")},{k:"bl",label:"Add line below",icon:I.down,run:()=>add("below")},
    {k:"mu",label:"Move up",icon:I.up,run:()=>mv(-1)},{k:"md",label:"Move down",icon:I.down,run:()=>mv(1)},"-",
    {k:"x",label:"Delete line",icon:I.trash,danger:true,run:()=>{L.splice(i,1);re();}}],
    {wire2:p=>{$$("[data-bt]",p).forEach(x=>x.onclick=()=>{b.tone=x.dataset.bt;closePop();re();});$$("[data-bf]",p).forEach(x=>x.onclick=()=>{b.fill=x.dataset.bf;closePop();re();});
      wireSizePicker(p,"data-bz",v=>{b.fs=v;b.size=v>=18?"lg":v<=13?"sm":"md";closePop();re();});
      $$("[data-bw]",p).forEach(x=>x.onclick=()=>{const w=+x.dataset.bw;if(w>=100)delete b.w;else b.w=w;closePop();re();});
      $$("[data-bp]",p).forEach(x=>x.onclick=()=>{b.pos=x.dataset.bp;closePop();re();});}});}

const URLRE=/\b(?:https?:\/\/|www\.)[^\s<>"]+[^\s<>".,:;'")\]!?]/gi;
const hrefOf=u=>/^www\./i.test(u)?"https://"+u:u;
function linkify(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest(".lnk")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const list=[];let n;while((n=w.nextNode()))if(/(?:https?:\/\/|www\.)/i.test(n.data))list.push(n);
  list.forEach(t=>{const s=t.data,ms=[...s.matchAll(URLRE)];if(!ms.length)return;const f=document.createDocumentFragment();let last=0;
    ms.forEach(m=>{if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));const a=document.createElement("span");a.className="lnk";a.dataset.href=hrefOf(m[0]);a.textContent=m[0];f.appendChild(a);last=m.index+m[0].length;});
    if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.replaceWith(f);});}
function relink(root){if(!root)return;root.querySelectorAll(".lnk").forEach(a=>a.replaceWith(...a.childNodes));root.normalize();linkify(root);}
let LCT=null,LCPIN=false;
function lcBuild(){const c=document.createElement("div");c.className="lcard";c.id="lcard";c.hidden=true;document.body.appendChild(c);
  c.addEventListener("mousedown",e=>{if(!e.target.closest("a"))e.preventDefault();});
  /* click: Ctrl/Cmd+click a link opens it; clicking a cell/line/note line that holds a link shows the card */
  document.addEventListener("click",e=>{const t=e.target;if(!t.closest||t.closest("#lcard"))return;const l=t.closest(".lnk");
    if(l&&(e.ctrlKey||e.metaKey)){e.preventDefault();openLink(l.dataset.href);return;}
    const box=t.closest(".tb-c,.pt-c,.pt-bi,.blk");const target=l||(box&&box.querySelector(".lnk"));if(target){LCPIN=true;setTimeout(()=>lcShow(target),0);}},true);
  /* hover a link (mouse only) */
  if(matchMedia("(hover:hover)").matches){
    document.addEventListener("mouseover",e=>{const t=e.target;if(!t.closest)return;const l=t.closest(".lnk");
      if(l){clearTimeout(LCT);if(!(LCPIN&&!c.hidden&&c._for===l))LCT=setTimeout(()=>{LCPIN=false;lcShow(l);},280);}else if(t.closest("#lcard"))clearTimeout(LCT);});
    document.addEventListener("mouseout",e=>{const t=e.target;if(!t.closest||!t.closest(".lnk,#lcard"))return;const to=e.relatedTarget;if(to&&to.closest&&to.closest(".lnk,#lcard"))return;
      clearTimeout(LCT);LCT=setTimeout(()=>{if(!LCPIN)lcHide();},350);});}
  document.addEventListener("pointerdown",e=>{if(!c.hidden&&!c.contains(e.target)&&!(e.target.closest&&e.target.closest(".lnk")))lcHide();},true);
  addEventListener("scroll",e=>{if(!c.contains(e.target))lcHide();},true);addEventListener("resize",lcHide);}
function openLink(u){const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener noreferrer";document.body.appendChild(a);a.click();a.remove();}
function lcShow(a){const c=$("#lcard"),u=a.dataset.href;if(!u||!document.contains(a))return;c._for=a;let host=u;try{host=new URL(u).hostname.replace(/^www\./,"");}catch(e){}
  c.innerHTML=`<div class="lc-top"><span class="lc-ic">${SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>')}</span><div class="lc-t"><b>${esc(host)}</b><small>${esc(u)}</small></div></div>
    <div class="lc-acts"><a class="btn btn-primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer" data-open>${SVG('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')}Open link</a><button class="btn btn-outline" data-copy>${SVG(I.copy)}Copy</button></div>`;
  c.hidden=false;const r=a.getBoundingClientRect(),w=c.offsetWidth,h=c.offsetHeight;
  c.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+"px";c.style.top=(r.bottom+8+h>innerHeight-8?Math.max(8,r.top-h-8):r.bottom+8)+"px";
  $("[data-open]",c).onclick=()=>setTimeout(lcHide,50);
  $("[data-copy]",c).onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(u);ok=true;}catch(e){}
    if(!ok){const t=document.createElement("textarea");t.value=u;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();try{ok=document.execCommand("copy");}catch(e){}t.remove();}
    lcHide();toast(ok?"Link copied":"Couldn't copy here");};}
function lcHide(){const c=$("#lcard");LCPIN=false;if(c&&!c.hidden){c.hidden=true;c.innerHTML="";c._for=null;}}


/* ---- Diagramograph (v54) ---- */
/* ======================= DIAGRAMOGRAPH (free board) ======================= */
let BC=null;const TOUCH=matchMedia("(pointer:coarse)").matches;
let BMODE=(()=>{try{return localStorage.getItem("kw-bmode")||"hand";}catch(e){return "hand";}})();
const MI={select:'<path d="M5 3l14 8-6 2-2 6z"/>',hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>'};
/* shapes: css-drawn or svg-drawn; sizes are the starting size */
const SHAPES=[["box","Box",[170,64],'<rect x="3" y="6" width="18" height="12" rx="3"/>'],["pill","Pill",[170,52],'<rect x="3" y="8" width="18" height="8" rx="4"/>'],["circle","Circle",[120,120],'<circle cx="12" cy="12" r="8"/>']];
const SH=Object.fromEntries(SHAPES.map(s=>[s[0],s]));
const SVGP={diamond:"M50 1L99 50L50 99L1 50Z",hexagon:"M24 1L76 1L99 50L76 99L24 99L1 50Z",parallelogram:"M20 1L99 1L80 99L1 99Z",triangle:"M50 1L99 99L1 99Z",cylinder:"M1 13C1 -3 99 -3 99 13L99 87C99 103 1 103 1 87Z"};
/* colors: key, label, light fill, light border, light text, sticky fill, bold fill */
const DCOLS=[["black","Black","#FFFFFF","#3F3F46","#18181B","#FFFFFF","#18181B"],["gray","Gray","#F4F4F5","#D4D4D8","#27272A","#E4E4E7","#52525B"],["red","Red","#FEE2E2","#FCA5A5","#7F1D1D","#FECACA","#DC2626"],
  ["orange","Orange","#FFEDD5","#FDBA74","#7C2D12","#FED7AA","#EA580C"],["yellow","Yellow","#FEF9C3","#FDE047","#713F12","#FEF08A","#FACC15"],["green","Green","#DCFCE7","#86EFAC","#14532D","#BBF7D0","#16A34A"],
  ["teal","Teal","#CCFBF1","#5EEAD4","#134E4A","#99F6E4","#0D9488"],["blue","Blue","#DBEAFE","#93C5FD","#1E3A8A","#BFDBFE","#2563EB"],["purple","Purple","#EDE9FE","#C4B5FD","#4C1D95","#DDD6FE","#7C3AED"],
  ["pink","Pink","#FCE7F3","#F9A8D4","#831843","#FBCFE8","#DB2777"],["brown","Brown","#F5EBE0","#D6BFA6","#5B3A1E","#E7D3BE","#8B5E34"]];
const DC=Object.fromEntries(DCOLS.map(([k,l,lf,lb,lt,m,b])=>[k,{k,l,lf,lb,lt,m,b}]));
const BORDERS=[["thin","Thin",1.5,"solid"],["thick","Thick",3,"solid"],["dashed","Dashed",2,"dashed"],["none","None",0,"solid"]];
const FSIZES=[10,12,14,16,18,20,24,28,32,40,48,56,64,72,80,96,120];
const EI={straight:'<path d="M4 20 20 4"/>',curved:'<path d="M4 20C4 10 20 14 20 4"/>',elbow:'<path d="M4 20v-8h16V4"/>',end:'<path d="M3 12h16M14 7l5 5-5 5"/>',both:'<path d="M5 12h14M9 7l-5 5 5 5M15 7l5 5-5 5"/>',none:'<path d="M3 12h18"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-1.9"/>',
  snap:'<path d="M4 4h4v4H4zM16 4h4v4h-4zM4 16h4v4H4zM16 16h4v4h-4z"/><path d="M10 6h4M6 10v4M18 10v4M10 18h4"/>',align:'<path d="M4 3v18"/><rect x="8" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="7" height="4" rx="1"/>',
  aL:'<path d="M4 3v18"/><rect x="8" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="7" height="4" rx="1"/>',aC:'<path d="M12 3v18"/><rect x="5" y="6" width="14" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/>',aR:'<path d="M20 3v18"/><rect x="4" y="6" width="12" height="4" rx="1"/><rect x="9" y="14" width="7" height="4" rx="1"/>',
  aT:'<path d="M3 4h18"/><rect x="6" y="8" width="4" height="12" rx="1"/><rect x="14" y="8" width="4" height="7" rx="1"/>',aM:'<path d="M3 12h18"/><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="8" width="4" height="8" rx="1"/>',aB:'<path d="M3 20h18"/><rect x="6" y="4" width="4" height="12" rx="1"/><rect x="14" y="9" width="4" height="7" rx="1"/>',
  dH:'<path d="M3 4v16M21 4v16"/><rect x="9" y="7" width="6" height="10" rx="1"/>',dV:'<path d="M4 3h16M4 21h16"/><rect x="7" y="9" width="10" height="6" rx="1"/>'};
const DI={grow:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',shrink:'<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',border:'<rect x="4" y="4" width="16" height="16" rx="3" stroke-dasharray="3 2.5"/>'};
function look(n){const c=DC[n.tone==="white"?"black":n.tone]||DC.blue;
  if(n.type==="label")return{fill:"transparent",line:"transparent",ink:!n.tone||n.tone==="black"||n.tone==="white"?"#18181B":c.b,c};
  if(n.bold)return{fill:c.b,line:c.b,ink:c.k==="yellow"?"#422006":"#FFFFFF",c};
  return n.type==="sticky"?{fill:c.m,line:c.lb,ink:c.lt,c}:{fill:c.lf,line:c.lb,ink:c.lt,c};}
const defFs=n=>n.type==="label"?(n.size==="md"?15:22):n.type==="sticky"?14:15;
const fsOf=n=>n.fs||defFs(n);
const fontCss=n=>{const f=NFONTS.find(f=>f[0]===n.font);return f?f[3]:"var(--font)";};
function renderBoard(p,pg,d){
  if(document.getElementById("ptlw"))d=JSON.parse(JSON.stringify(d)); // portal: work on a copy, the owner's board never changes
  d.nodes=(d.nodes||[]).filter(n=>["shape","sticky","label","frame","image"].includes(n.type));
  d.nodes.forEach(n=>{if(n.type==="frame"){n.type="shape";n.shape="box";}if(n.type==="shape"&&!SH[n.shape])n.shape="box";});
  d.edges=d.edges||[];d.view=d.view||{x:60,y:70,z:1};
  BC={p,d,path:pathOf(pg),sel:null,selE:null,editing:null,ms:new Set(),ro:!!document.getElementById("ptlw")};nbHide();
  $("#pbody").innerHTML=`<div class="cv${BMODE==="select"?" selmode":""}${d.snap?" snap":""}${d.vlock?" vlock":""}" id="cv"><div class="marq" id="marq" hidden></div><div class="world" id="world"><svg class="edges" id="edges"><defs id="edefs"></defs><g id="eg"></g><path class="tmp" id="tmpE" d=""/></svg><div id="nodes"></div><div id="elbls"></div><div id="gbox" hidden><button class="gb-mv" data-gmv title="Drag to move everything selected">${SVG('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>')}<span>Move</span></button><span class="rs gr nw" data-grs="nw"></span><span class="rs gr ne" data-grs="ne"></span><span class="rs gr sw" data-grs="sw"></span><span class="rs gr se" data-grs="se"></span></div></div>
    <div class="hint">${TOUCH?"Tap a box to write · use the arrow tool to select several · pinch to zoom":"Click a box to write · Shift + click or the arrow tool to select several · drag a blue dot to connect · Ctrl + scroll to zoom"}</div>
    <div class="cv-empty" id="cvEmpty" hidden><div>${SVG(I.diag,"ico")}<h3>A free board</h3><p>Add boxes, shapes, sticky notes and arrows. Click a box to write in it.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn btn-primary" data-add="box">${SVG(I.box)}Box</button><button class="btn btn-outline" data-add="circle">${SVG(I.circle)}Circle</button><button class="btn btn-outline" data-add="sticky">${SVG(I.sticky)}Sticky note</button></div></div></div>
    <div class="tool" id="tool">
      <button class="btn btn-ghost btn-icon mode${BMODE==="select"?" on":""}" data-mode="select" title="Select tool (V): drag to pick several">${SVG(MI.select)}</button><button class="btn btn-ghost btn-icon mode${BMODE==="hand"?" on":""}" data-mode="hand" title="Move around (H): drag to move the board">${SVG(MI.hand)}</button><span class="vsep"></span>
      <button class="btn btn-ghost" data-add="box" title="Box">${SVG(I.box)}<span class="tl">Box</span></button>
      <button class="btn btn-ghost btn-icon" data-add="pill" title="Pill">${SVG(I.pill)}</button><button class="btn btn-ghost btn-icon" data-add="circle" title="Circle">${SVG(I.circle)}</button>
      <button class="btn btn-ghost btn-icon" data-add="sticky" title="Sticky note">${SVG(I.sticky)}</button><button class="btn btn-ghost btn-icon" data-add="label" title="Text">${SVG(I.label)}</button><button class="btn btn-ghost btn-icon" id="addImg" title="Image (or paste / drop a picture)">${SVG(I.image)}</button>
      <span class="vsep"></span><button class="btn btn-ghost btn-icon${d.snap?" on":""}" id="snapB" title="Snap to grid">${SVG(EI.snap)}</button>
      <button class="btn btn-ghost btn-icon${d.vlock?" on":""}" id="vlockB" title="${d.vlock?"Unlock the board":"Lock the board: it stays in place, no moving or zooming"}" aria-pressed="${!!d.vlock}">${SVG(EI.lock)}</button><button class="btn btn-ghost btn-icon" id="zOut" title="Zoom out">${SVG(I.minus)}</button><span class="zl" id="zl"></span><button class="btn btn-ghost btn-icon" id="zIn" title="Zoom in">${SVG(I.plus)}</button><button class="btn btn-ghost btn-icon" id="zFit" title="Fit to screen">${SVG(I.fit)}</button>
    </div>${BC.ro?`<div class="pzb" data-ptok><button type="button" class="btn btn-ghost btn-icon" id="pzOut" title="Zoom out" aria-label="Zoom out">${SVG(I.minus)}</button><span class="zl" id="pzl"></span><button type="button" class="btn btn-ghost btn-icon" id="pzIn" title="Zoom in" aria-label="Zoom in">${SVG(I.plus)}</button><button type="button" class="btn btn-ghost btn-icon" id="pzFit" title="Fit to screen" aria-label="Fit to screen">${SVG(I.fit)}</button><span class="pzh">${TOUCH?"Drag to move · pinch to zoom":"Drag to move · Ctrl + scroll to zoom"}</span></div>`:""}</div>`;
  drawAll();applyView();wireBoard();
  if(d.nodes.length&&((!d.viewSet&&!d.vlock)||innerWidth<860))requestAnimationFrame(()=>fit(true));
  if(JUMP&&JUMP.node){const id=JUMP.node;JUMP=null;requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=N(id);if(!n)return;select(id);showNode(n);flash($(`.nd[data-n="${id}"]`),false);}));}
  JUMP=null;
}
const bchg=()=>{if(!BC||BC.ro)return;save(BC.path);touch(BC.p.id);};
function applyView(){const v=BC.d.view,w=$("#world");w.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.z})`;{const c=$("#cv");if(c){let g=20*v.z;while(g<12)g*=2;c.style.backgroundSize=g+"px "+g+"px";c.style.backgroundPosition=v.x+"px "+v.y+"px";}}w.style.setProperty("--iz",Math.max(.8,Math.min(1.7,1/v.z)).toFixed(3));$("#zl").textContent=Math.round(v.z*100)+"%";const pz=$("#pzl");if(pz)pz.textContent=Math.round(v.z*100)+"%";nbPlace();}
const N=id=>BC.d.nodes.find(n=>n.id===id);
const PORTS=`<span class="port n" data-port></span><span class="port e" data-port></span><span class="port s" data-port></span><span class="port w" data-port></span>`;
const RSH=`<span class="rs nw" data-rs="nw"></span><span class="rs ne" data-rs="ne"></span><span class="rs sw" data-rs="sw"></span><span class="rs se" data-rs="se"></span>`;
function nodeHTML(n){
  const lk=n.lock?" locked":"",badge=n.lock?`<span class="lockb">${SVG(EI.lock)}</span>`:"";
  if(n.type==="image"){const src=imgSrc(n);return `<div class="nd imgn${BC.ms.has(n.id)?" sel":""}${lk}${n.round?" round":""}" data-n="${n.id}" style="left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px">${src?`<img src="${esc(src)}" alt="" draggable="false">`:`<div class="nimg-ph">${SVG(I.image)}</div>`}${TMPIMG[n.id]?`<div class="nimg-up"><span class="spin"></span></div>`:""}${badge}${PORTS}${RSH}</div>`;}
  const L=look(n),sel=BC.ms.has(n.id)?" sel":"",bd=BORDERS.find(b=>b[0]===(n.border||"thin"))||BORDERS[0],bw=n.bold&&n.border!=="dashed"&&n.border!=="thick"?0:bd[2];
  const box=`left:${n.x}px;top:${n.y}px;width:${n.w}px;${n.type==="label"?"":`height:${n.h}px;`}--fill:${L.fill};--line:${L.line};--ink:${L.ink};--bw:${bw}px;--bs:${bd[3]}`;
  const ts=`font-family:${fontCss(n)};font-size:${fsOf(n)}px;font-weight:${n.fb?700:n.type==="label"?600:500};font-style:${n.it?"italic":"normal"}`;
  const t=`<div class="nt" style="${ts}${n.ta?`;text-align:${n.ta}`:""}">${n.rh!=null?n.rh:esc(n.text)}</div>`;
  if(n.type==="label")return `<div class="nd label${sel}${lk}" data-n="${n.id}" style="${box}">${t}${badge}${PORTS}${RSH}</div>`;
  if(n.type==="sticky")return `<div class="nd sticky${sel}${lk}" data-n="${n.id}" style="${box}">${t}${badge}${PORTS}${RSH}</div>`;
  const sh=SH[n.shape]?n.shape:"box",P=SVGP[sh];
  const svg=P?`<svg class="shp" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${P}" fill="${L.fill}" stroke="${bw?L.line:"none"}" stroke-width="${bw}" vector-effect="non-scaling-stroke"${bd[3]==="dashed"?' stroke-dasharray="6 4"':""} stroke-linejoin="round"/>${sh==="cylinder"&&bw?`<path d="M1 13C1 29 99 29 99 13" fill="none" stroke="${L.line}" stroke-width="${bw}" vector-effect="non-scaling-stroke"/>`:""}</svg>`:"";
  return `<div class="nd shape ${sh}${P?" svgs":""}${sel}${lk}" data-n="${n.id}" style="${box}">${badge}${svg}${sh==="circle"?`<div class="cin">${t}</div>`:t}${PORTS}${RSH}</div>`;
}
function drawAll(){$("#nodes").innerHTML=BC.d.nodes.map(nodeHTML).join("");$$("#nodes .nt").forEach(linkify);measure();let ch=false;BC.d.nodes.forEach(n=>{if(fitText(n,true))ch=true;});drawEdges();$("#cvEmpty").hidden=!!BC.d.nodes.length;if(ch)bchg();}
/* grow a box until its text fits inside it */
function fitText(n,quiet){if(!n||n.type==="label")return false;const el=$(`.nd[data-n="${n.id}"]`),t=el&&$(".nt",el);if(!t||!el.offsetParent)return false;let g=0;
  while(t.scrollHeight>t.clientHeight+1&&g<120){if(n.type==="shape"&&n.shape==="circle"){n.w+=8;n.x-=4;el.style.width=n.w+"px";el.style.left=n.x+"px";}n.h+=8;el.style.height=n.h+"px";g++;}
  if(g&&!quiet){drawEdges();nbPlace();}return g>0;}
function redrawNode(n){const old=$(`.nd[data-n="${n.id}"]`);const t=document.createElement("div");t.innerHTML=nodeHTML(n);const el=t.firstElementChild;old?old.replaceWith(el):$("#nodes").appendChild(el);linkify($(".nt",el));measure(n.id);fitText(n,true);drawEdges();$("#cvEmpty").hidden=!!BC.d.nodes.length;return el;}
function measure(id){(id?[N(id)]:BC.d.nodes).forEach(n=>{if(!n)return;const el=$(`.nd[data-n="${n.id}"]`);if(el&&n.type==="label"){n.w=el.offsetWidth;n.h=el.offsetHeight;}});}
const ctr=n=>({x:n.x+n.w/2,y:n.y+n.h/2});
function ePt(n,to){const c=ctr(n),dx=to.x-c.x,dy=to.y-c.y;if(!dx&&!dy)return c;const a=n.w/2+3,b=n.h/2+3;
  if(n.type==="shape"&&n.shape==="circle"){const s=1/Math.sqrt(dx*dx/(a*a)+dy*dy/(b*b));return{x:c.x+dx*s,y:c.y+dy*s};}
  if(n.type==="shape"&&n.shape==="diamond"){const s=1/(Math.abs(dx)/a+Math.abs(dy)/b);return{x:c.x+dx*s,y:c.y+dy*s};}
  const s=Math.min(a/Math.abs(dx||1e-9),b/Math.abs(dy||1e-9));return{x:c.x+dx*s,y:c.y+dy*s};}
const ECOL=[["Gray","#52525b"],["Black","#18181b"],["Red","#dc2626"],["Orange","#ea580c"],["Yellow","#ca8a04"],["Green","#16a34a"],["Teal","#0d9488"],["Blue","#2563eb"],["Purple","#7c3aed"],["Pink","#db2777"]];
const EW={thin:2.5,medium:3.5,thick:5,heavy:7};
function anchorPt(n,s){const c=ctr(n);return s==="l"?{x:n.x-3,y:c.y}:s==="r"?{x:n.x+n.w+3,y:c.y}:s==="t"?{x:c.x,y:n.y-3}:{x:c.x,y:n.y+n.h+3};}
function edgeGeo(e){const a=N(e.a),b=N(e.b);if(!a||!b)return null;const ca=ctr(a),cb=ctr(b),st=e.curve||"straight";
  if(st==="straight"){const p1=ePt(a,cb),p2=ePt(b,ca);return{d:`M${p1.x} ${p1.y}L${p2.x} ${p2.y}`,p1,p2,a1:Math.atan2(p1.y-p2.y,p1.x-p2.x),a2:Math.atan2(p2.y-p1.y,p2.x-p1.x),m:{x:(p1.x+p2.x)/2,y:(p1.y+p2.y)/2}};}
  const hz=Math.abs(cb.x-ca.x)>=Math.abs(cb.y-ca.y),s1=hz?(cb.x>ca.x?"r":"l"):(cb.y>ca.y?"b":"t"),s2=hz?(cb.x>ca.x?"l":"r"):(cb.y>ca.y?"t":"b"),p1=anchorPt(a,s1),p2=anchorPt(b,s2);
  if(st==="curved"){const k=Math.max(40,(hz?Math.abs(p2.x-p1.x):Math.abs(p2.y-p1.y))/2),off=s=>s==="r"?{x:k,y:0}:s==="l"?{x:-k,y:0}:s==="b"?{x:0,y:k}:{x:0,y:-k};
    const o1=off(s1),o2=off(s2),c1={x:p1.x+o1.x,y:p1.y+o1.y},c2={x:p2.x+o2.x,y:p2.y+o2.y};
    return{d:`M${p1.x} ${p1.y}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`,p1,p2,a1:Math.atan2(p1.y-c1.y,p1.x-c1.x),a2:Math.atan2(p2.y-c2.y,p2.x-c2.x),m:{x:(p1.x+3*c1.x+3*c2.x+p2.x)/8,y:(p1.y+3*c1.y+3*c2.y+p2.y)/8}};}
  if(hz){const mx=Math.round((p1.x+p2.x)/2);return{d:`M${p1.x} ${p1.y}H${mx}V${p2.y}H${p2.x}`,p1,p2,a1:s1==="r"?Math.PI:0,a2:s2==="l"?0:Math.PI,m:{x:mx,y:(p1.y+p2.y)/2}};}
  const my=Math.round((p1.y+p2.y)/2);return{d:`M${p1.x} ${p1.y}V${my}H${p2.x}V${p2.y}`,p1,p2,a1:s1==="b"?-Math.PI/2:Math.PI/2,a2:s2==="t"?Math.PI/2:-Math.PI/2,m:{x:(p1.x+p2.x)/2,y:my}};}
const ahSize=w=>Math.round(8+2.2*w);
const LSZ={sm:13,md:16,lg:20,xl:26};const lblSize=e=>typeof e.ls==="number"?e.ls:LSZ[e.ls||"md"];
function drawEdges(){const cols=new Map(),out=BC.d.edges.map(e=>{const G=edgeGeo(e);if(!G)return"";const s=BC.selE===e.id,col=s?"#2563eb":(e.color||"#52525b"),lw=EW[e.w||"thin"]+(s?.6:0),key=col.slice(1)+"-"+Math.round(lw*10),hd=e.head||"end";cols.set(key,[col,ahSize(lw)]);
  const mk=`url(#ah-${key})`;
  return `<g data-e="${e.id}"><path class="hit" d="${G.d}"/><path class="e${s?" sel":""}" d="${G.d}" style="stroke:${col};stroke-width:${lw}px"${e.dash?' stroke-dasharray="7 5"':""}${hd!=="none"?` marker-end="${mk}"`:""}${hd==="both"?` marker-start="${mk}"`:""}/></g>`;}).join("");
  $("#edefs").innerHTML=[...cols].map(([k,[c,z]])=>`<marker id="ah-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="${z}" markerHeight="${z}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join("");
  $("#eg").innerHTML=out;drawLabels();gbPlace();}
function gbBounds(ids){const ns=[...ids].map(N).filter(Boolean);if(!ns.length)return null;return{x0:Math.min(...ns.map(n=>n.x)),y0:Math.min(...ns.map(n=>n.y)),x1:Math.max(...ns.map(n=>n.x+n.w)),y1:Math.max(...ns.map(n=>n.y+n.h))};}
function gbPlace(){const g=$("#gbox");if(!g||!BC)return;if(BC.ms.size<2){g.hidden=true;return;}const b=gbBounds(BC.ms);if(!b){g.hidden=true;return;}const P=12;
  g.hidden=false;g.style.cssText=`left:${b.x0-P}px;top:${b.y0-P}px;width:${b.x1-b.x0+2*P}px;height:${b.y1-b.y0+2*P}px`;}
/* scale a group of items around an anchor point */
function groupScale(snap,ax,ay,k){snap.items.forEach(s=>{const n=s.n;n.x=Math.round(ax+(s.x-ax)*k);n.y=Math.round(ay+(s.y-ay)*k);n.w=Math.max(20,Math.round(s.w*k));n.h=Math.max(16,Math.round(s.h*k));
    if(n.type!=="image"){n.fs=Math.max(6,Math.min(300,Math.round(s.fs*k)));if(s.rh!=null)n.rh=s.rh.replace(/font-size:(\d+(?:\.\d+)?)px/g,(m,v)=>`font-size:${Math.max(6,Math.round(v*k))}px`);}
    const el=$(`.nd[data-n="${n.id}"]`);if(el){el.style.left=n.x+"px";el.style.top=n.y+"px";el.style.width=n.w+"px";if(n.type!=="label")el.style.height=n.h+"px";const t=$(".nt",el);if(t){t.style.fontSize=n.fs+"px";if(s.rh!=null)t.innerHTML=n.rh;}}});
  snap.edges.forEach(s=>{s.e.ls=Math.max(8,Math.round(s.ls*k));if(s.lh!=null)s.e.lh=s.lh.replace(/font-size:(\d+(?:\.\d+)?)px/g,(m,v)=>`font-size:${Math.max(6,Math.round(v*k))}px`);const l=$(`[data-el="${s.e.id}"]`);if(l)l.dataset.v="";});
  measure();drawEdges();}
function groupSnap(){const items=[...BC.ms].map(N).filter(n=>n&&!n.lock).map(n=>({n,x:n.x,y:n.y,w:n.w,h:n.h,fs:fsOf(n),rh:n.rh}));const ids=new Set(items.map(i=>i.n.id));
  return{items,edges:BC.d.edges.filter(e=>ids.has(e.a)&&ids.has(e.b)).map(e=>({e,ls:lblSize(e),lh:e.lh}))};}
function groupScaleBy(k){const sn=groupSnap();if(!sn.items.length)return;const b=gbBounds(sn.items.map(i=>i.n.id));groupScale(sn,(b.x0+b.x1)/2,(b.y0+b.y1)/2,k);sn.items.forEach(i=>fitText(i.n,true));drawEdges();bchg();nbPlace();}
function drawLabels(){const L=$("#elbls");if(!L)return;const seen=new Set();
  BC.d.edges.forEach(e=>{if(!e.label&&BC.lblEdit!==e.id)return;const G=edgeGeo(e);if(!G)return;seen.add(e.id);let el=$(`[data-el="${e.id}"]`,L);
    if(!el){el=document.createElement("div");el.className="elb";el.dataset.el=e.id;L.appendChild(el);}
    el.style.left=G.m.x+"px";el.style.top=G.m.y+"px";el.style.fontSize=lblSize(e)+"px";el.style.color=e.color||"";el.style.textAlign=e.la||"";el.classList.toggle("sel",BC.selE===e.id);
    if(BC.lblEdit!==e.id){const h=e.lh!=null?e.lh:esc(e.label||"");if(el.dataset.v!==h){el.innerHTML=h;el.dataset.v=h;linkify(el);}}});
  $$(".elb",L).forEach(el=>{if(!seen.has(el.dataset.el))el.remove();});}
function editLabel(id,pt){const e=BC.d.edges.find(x=>x.id===id);if(!e)return;BC.lblEdit=id;drawLabels();const el=$(`[data-el="${id}"]`);if(!el)return;
  el.setAttribute("contenteditable","true");el.classList.add("rtx","editing");el.focus({preventScroll:true});
  const s=getSelection();let r=null;if(pt&&document.caretRangeFromPoint){try{r=document.caretRangeFromPoint(pt.x,pt.y);}catch(_){}}
  if(r&&el.contains(r.startContainer)){r.collapse(true);s.removeAllRanges();s.addRange(r);}else if(!e.label){caret(el,true);}else s.selectAllChildren(el);
  const sync=()=>{if(el.innerHTML==="<br>")el.innerHTML="";e.lh=cleanHTML(el);e.label=plainOf(el).trim();if(e.lh===esc(e.label))delete e.lh;el.dataset.v=e.lh!=null?e.lh:esc(e.label);};
  el._rtSave=()=>{sync();bchg();};el._rtAlign=k=>{if(k==="center")delete e.la;else e.la=k;el.style.textAlign=e.la||"";bchg();};el._rtAlignGet=()=>e.la||"center";
  el.oninput=el._rtSave;el.onpaste=ev=>{const x=ev.clipboardData&&ev.clipboardData.getData("text/plain");if(x==null)return;ev.preventDefault();document.execCommand("insertText",false,x);};
  el.onkeydown=ev=>{if(ev.key==="Escape"||(ev.key==="Enter"&&!ev.shiftKey)){ev.preventDefault();ev.stopPropagation();el.blur();return;}if(ev.key==="Enter"){ev.preventDefault();document.execCommand("insertLineBreak");}};
  el.onblur=ev=>{if(toBar(ev))return;sync();el.removeAttribute("contenteditable");el.classList.remove("rtx","editing");if(!e.label){delete e.label;delete e.lh;}BC.lblEdit=null;el.dataset.v="";drawLabels();bchg();if(BC.selE===id)nbShow();};
  nbHid(true);const un=ev=>{if(toBar(ev))return;el.removeEventListener("blur",un);nbHid(false);nbPlace();};el.addEventListener("blur",un);}
function toW(cx,cy){const r=$("#cv").getBoundingClientRect(),v=BC.d.view;return{x:(cx-r.left-v.x)/v.z,y:(cy-r.top-v.y)/v.z};}
function select(id,e=null){setSel(id?[id]:[],e);}
function setSel(ids,e=null,quiet){const s=new Set(ids);BC.ms=s;BC.sel=s.size===1?[...s][0]:null;BC.selE=e;
  $$("#cv .nd").forEach(x=>x.classList.toggle("sel",s.has(x.dataset.n)));$("#cv").classList.toggle("multi",s.size>1);drawEdges();gbPlace();if(!quiet)nbShow();}
function setMode(m){BMODE=m;try{localStorage.setItem("kw-bmode",m);}catch(e){}const W=$("#cv");if(!W)return;W.classList.toggle("selmode",m==="select");$$("[data-mode]",W).forEach(b=>b.classList.toggle("on",b.dataset.mode===m));}
function showNode(n){const W=$("#cv"),v=BC.d.view,bw=W.clientWidth,bh=W.clientHeight-70;
  const sx=n.x*v.z+v.x,sy=n.y*v.z+v.y,ex=(n.x+n.w)*v.z+v.x,ey=(n.y+n.h)*v.z+v.y;
  if(sx>=20&&sy>=90&&ex<=bw-20&&ey<=bh)return;
  if((n.w*v.z>bw-40)||(n.h*v.z>bh-60)){v.z=Math.max(.3,Math.min((bw-60)/n.w,(bh-90)/n.h,1));}
  v.x=bw/2-(n.x+n.w/2)*v.z;v.y=Math.max(100-n.y*v.z,bh/2-(n.y+n.h/2)*v.z);
  const w=$("#world");w.style.transition="transform .35s ease";applyView();setTimeout(()=>{w.style.transition="";nbPlace();},380);}
function freeSpot(n){const hit=(x,y)=>BC.d.nodes.some(o=>x<o.x+o.w+30&&x+n.w+30>o.x&&y<o.y+o.h+40&&y+n.h+40>o.y);
  const offs=[];for(let r=0;r<6;r++)for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++)if(Math.max(Math.abs(dx),Math.abs(dy))===r)offs.push([dx,dy]);
  offs.sort((a,b)=>Math.hypot(a[0],a[1]*1.6)-Math.hypot(b[0],b[1]*1.6)||b[0]-a[0]);
  for(const [dx,dy] of offs){const x=n.x+dx*(n.w+50),y=n.y+dy*(n.h+60);if(!hit(x,y)){n.x=Math.round(x);n.y=Math.round(y);return;}}}
function newShape(kind,c,extra={}){const [w,h]=(SH[kind]||SH.box)[2];return{id:uid(),type:"shape",shape:SH[kind]?kind:"box",x:Math.round(c.x-w/2),y:Math.round(c.y-h/2),w,h,text:"",tone:BC.lastTone||"blue",bold:!!BC.lastBold,...extra};}
function addNode(kind,at){
  const r=$("#cv").getBoundingClientRect(),c=at||toW(r.left+r.width/2,r.top+r.height/2-30);let n;
  if(kind==="label")n={id:uid(),type:"label",x:Math.round(c.x-110),y:Math.round(c.y-16),w:220,h:36,text:"",tone:"black"};
  else if(kind==="sticky")n={id:uid(),type:"sticky",x:Math.round(c.x-95),y:Math.round(c.y-75),w:190,h:150,text:"",tone:"yellow"};
  else n=newShape(kind,c);
  if(!at)freeSpot(n);
  BC.d.nodes.push(n);BC.d.viewSet=true;redrawNode(n);select(n.id);showNode(n);bchg();editText(n.id);return n;}
function editText(id,pt,atEnd){const el=$(`.nd[data-n="${id}"]`),n=N(id),t=el&&$(".nt",el);if(!t)return;
  if(BC.editing&&BC.editing!==id&&document.activeElement)document.activeElement.blur();
  BC.editing=id;el.classList.add("editing");t.setAttribute("contenteditable","true");t.classList.add("rtx");t.focus({preventScroll:true});
  const s=getSelection();let r=null;
  if(pt){try{if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(pt.x,pt.y);else if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(pt.x,pt.y);if(c){r=document.createRange();r.setStart(c.offsetNode,c.offset);}}}catch(e){}}
  if(r&&t.contains(r.startContainer)){r.collapse(true);s.removeAllRanges();s.addRange(r);}else if(pt||atEnd)caret(t,true);else s.selectAllChildren(t);
  const sync=()=>{if(t.innerHTML==="<br>")t.innerHTML="";n.rh=cleanHTML(t);n.text=plainOf(t);if(n.rh===esc(n.text))delete n.rh;};
  t._rtSave=()=>{sync();if(n.type==="label"){measure(id);drawEdges();}else fitText(n);bchg();};
  t._rtAlign=k=>{if(k==="center")delete n.ta;else n.ta=k;t.style.textAlign=n.ta||"";bchg();};t._rtAlignGet=()=>n.ta||"center";
  t.oninput=t._rtSave;
  t.onpaste=e=>{const x=e.clipboardData&&e.clipboardData.getData("text/plain");if(x==null)return;e.preventDefault();document.execCommand("insertText",false,x);};
  t.onblur=ev=>{if(toBar(ev))return;sync();relink(t);t.removeAttribute("contenteditable");t.classList.remove("rtx");el.classList.remove("editing");if(BC&&BC.editing===id)BC.editing=null;bchg();};
  t.onkeydown=e=>{if(e.key==="Escape"||(e.key==="Enter"&&!e.shiftKey&&n.type!=="sticky")){e.preventDefault();e.stopPropagation();t.blur();return;}
    if(e.key==="Enter"){e.preventDefault();if(!document.execCommand("insertLineBreak"))document.execCommand("insertHTML",false,"<br>");}};}
function fit(force){const W=$("#cv"),ns=BC&&BC.d.nodes;if(!W||!ns)return;if(BC.d.vlock&&!force&&!BC.ro)return;if(!ns.length){BC.d.view={x:60,y:70,z:1};applyView();return;}measure();
  const x0=Math.min(...ns.map(n=>n.x)),y0=Math.min(...ns.map(n=>n.y)),x1=Math.max(...ns.map(n=>n.x+n.w)),y1=Math.max(...ns.map(n=>n.y+n.h));
  const bw=W.clientWidth,bh=W.clientHeight-70,pad=40;const z=Math.max(.25,Math.min(1.1,Math.min((bw-pad*2)/(x1-x0||1),(bh-pad*2-60)/(y1-y0||1))));
  BC.d.view={x:(bw-(x1-x0)*z)/2-x0*z,y:Math.max(90,(bh-(y1-y0)*z)/2)-y0*z,z};applyView();}
function zoomAt(f,cx,cy){if(BC.d.vlock&&!BC.ro)return;const v=BC.d.view,r=$("#cv").getBoundingClientRect(),nz=Math.max(.2,Math.min(2.5,v.z*f)),px=cx-r.left,py=cy-r.top;v.x=px-(px-v.x)*(nz/v.z);v.y=py-(py-v.y)*(nz/v.z);v.z=nz;BC.d.viewSet=true;applyView();clearTimeout(BC.zt);BC.zt=setTimeout(bchg,400);}
function wireBoard(){
  const W=$("#cv");let act=null;const pts=new Map();let pinch=null;
  W.addEventListener("pointerdown",e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:BC.d.view.z};act=null;W.classList.remove("panning");$("#marq").hidden=true;}},true);
  W.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinch&&pts.size===2){const [a,b]=[...pts.values()];zoomAt(pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d/BC.d.view.z,(a.x+b.x)/2,(a.y+b.y)/2);e.stopImmediatePropagation();}},true);
  const lift=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;};W.addEventListener("pointerup",lift,true);W.addEventListener("pointercancel",lift,true);
  W.addEventListener("pointerdown",e=>{
    if(BC.ro){if(pinch||e.button!==0||e.target.closest(".pzb"))return;act={k:"pan",sx:e.clientX,sy:e.clientY,vx:BC.d.view.x,vy:BC.d.view.y};W.classList.add("panning");W.setPointerCapture(e.pointerId);return;} // portal: drag only moves the view
    if(pinch||e.button!==0||e.target.closest(".tool,.cv-empty>div,.edge-in,.elb.editing"))return;
    npClose();if(BC.lblEdit&&document.activeElement&&document.activeElement.classList.contains("elb"))document.activeElement.blur();const el=e.target.closest(".nd");
    if(BC.editing&&el&&el.dataset.n===BC.editing&&e.target.closest(".nt"))return;   // clicking inside the text you're writing
    if(BC.editing&&(!el||el.dataset.n!==BC.editing)&&document.activeElement)document.activeElement.blur();
    const p=toW(e.clientX,e.clientY);
    if(e.target.closest("[data-grs]")){const sn=groupSnap(),b=gbBounds(sn.items.map(i=>i.n.id));if(!b)return;const d=e.target.closest("[data-grs]").dataset.grs;
      const ax=d.includes("w")?b.x1:b.x0,ay=d.includes("n")?b.y1:b.y0,cx=d.includes("w")?b.x0:b.x1,cy=d.includes("n")?b.y0:b.y1;
      act={k:"gsize",sn,ax,ay,cx,cy};nbHid(true);W.setPointerCapture(e.pointerId);e.preventDefault();return;}
    if(e.target.closest("[data-gmv]")){const ns=[...BC.ms].map(N).filter(n=>n&&!n.lock);if(!ns.length)return;const n=ns[0];
      act={k:"move",n,sx:n.x,sy:n.y,p,cx:e.clientX,cy:e.clientY,moved:false,grp:ns.slice(1).map(o=>({o,x:o.x,y:o.y})),noEdit:true};W.setPointerCapture(e.pointerId);e.preventDefault();return;}
    if(el&&e.target.hasAttribute("data-port")){act={k:"link",from:N(el.dataset.n)};W.setPointerCapture(e.pointerId);e.preventDefault();return;}
    if(el&&e.target.dataset.rs&&!N(el.dataset.n).lock){const n=N(el.dataset.n);act={k:"size",n,dir:e.target.dataset.rs,x:n.x,y:n.y,w:n.w,h:n.h,fs:fsOf(n),p};W.setPointerCapture(e.pointerId);e.preventDefault();nbHid(true);return;}
    const mod=e.shiftKey||e.metaKey||e.ctrlKey;
    if(el){const n=N(el.dataset.n);
      if(mod){const s=new Set(BC.ms);if(s.has(n.id))s.delete(n.id);else s.add(n.id);setSel([...s]);if(!s.has(n.id)){e.preventDefault();return;}}
      else if(!BC.ms.has(n.id))select(n.id);
      const grp=[...BC.ms].filter(x=>x!==n.id).map(N).filter(o=>o&&!o.lock).map(o=>({o,x:o.x,y:o.y}));
      act={k:"move",n,sx:n.x,sy:n.y,p,cx:e.clientX,cy:e.clientY,moved:false,grp,noEdit:mod,locked:!!n.lock};W.setPointerCapture(e.pointerId);e.preventDefault();return;}
    const lb=e.target.closest("[data-el]");if(lb){if(BC.lblEdit===lb.dataset.el)return;const id=lb.dataset.el,was=BC.selE===id;select(null,id);if(was){e.preventDefault();editLabel(id,{x:e.clientX,y:e.clientY});}return;}
    const g=e.target.closest("[data-e]");if(g){select(null,g.dataset.e);return;}
    if(BMODE==="select"||e.shiftKey){const base=e.shiftKey?[...BC.ms]:[];if(!e.shiftKey)select(null);nbHid(true);
      act={k:"box",cx:e.clientX,cy:e.clientY,base};const m=$("#marq");m.hidden=false;m.style.cssText="left:0;top:0;width:0;height:0";W.setPointerCapture(e.pointerId);e.preventDefault();return;}
    select(null);if(BC.d.vlock)return;act={k:"pan",sx:e.clientX,sy:e.clientY,vx:BC.d.view.x,vy:BC.d.view.y};W.classList.add("panning");W.setPointerCapture(e.pointerId);});
  W.addEventListener("pointermove",e=>{if(!act||pinch)return;const p=toW(e.clientX,e.clientY);
    if(act.k==="move"){if(!act.moved&&Math.hypot(e.clientX-act.cx,e.clientY-act.cy)<5)return;
      if(act.locked){if(!act.warned){act.warned=true;toast("This item is locked. Unlock it from its bar to move it.");}return;}
      if(!act.moved){act.moved=true;nbHid(true);if(BC.editing===act.n.id&&document.activeElement)document.activeElement.blur();}
      let dx=Math.round(p.x-act.p.x),dy=Math.round(p.y-act.p.y);if(BC.d.snap){dx=snapV(act.sx+dx)-act.sx;dy=snapV(act.sy+dy)-act.sy;}const mv=(o,x,y)=>{o.x=x;o.y=y;const el=$(`.nd[data-n="${o.id}"]`);if(el){el.style.left=x+"px";el.style.top=y+"px";}};
      mv(act.n,act.sx+dx,act.sy+dy);act.grp.forEach(g=>mv(g.o,g.x+dx,g.y+dy));drawEdges();}
    if(act.k==="box"){const r=W.getBoundingClientRect(),x0=Math.min(act.cx,e.clientX),y0=Math.min(act.cy,e.clientY),x1=Math.max(act.cx,e.clientX),y1=Math.max(act.cy,e.clientY);
      const m=$("#marq");m.style.cssText=`left:${x0-r.left}px;top:${y0-r.top}px;width:${x1-x0}px;height:${y1-y0}px`;
      const a=toW(x0,y0),b=toW(x1,y1),hits=BC.d.nodes.filter(n=>n.x<b.x&&n.x+n.w>a.x&&n.y<b.y&&n.y+n.h>a.y).map(n=>n.id);
      setSel([...new Set([...act.base,...hits])],null,true);}
    if(act.k==="size"){const n=act.n,d=act.dir,dx=p.x-act.p.x,dy=p.y-act.p.y,mw=n.type==="label"?60:40,mh=30;let x=act.x,y=act.y,w=act.w,h=act.h;
      if(d.includes("e"))w=Math.max(mw,act.w+dx);if(d.includes("w")){w=Math.max(mw,act.w-dx);x=act.x+act.w-w;}
      if(n.type!=="label"){if(d.includes("s"))h=Math.max(mh,act.h+dy);if(d.includes("n")){h=Math.max(mh,act.h-dy);y=act.y+act.h-h;}}
      if(n.type==="image"){const ar=n.ar||act.h/act.w;h=w*ar;if(d.includes("n"))y=act.y+act.h-h;}
      if(BC.d.snap&&n.type!=="image"){const r=snapV(x+w);if(d.includes("w"))x=snapV(x);w=Math.max(mw,(d.includes("e")?r:act.x+act.w)-x);if(n.type!=="label"){const b=snapV(y+h);if(d.includes("n"))y=snapV(y);h=Math.max(mh,(d.includes("s")?b:act.y+act.h)-y);}}
      n.x=Math.round(x);n.y=Math.round(y);n.w=Math.round(w);if(n.type!=="label")n.h=Math.round(h);
      const el=$(`.nd[data-n="${n.id}"]`);el.style.left=n.x+"px";el.style.top=n.y+"px";el.style.width=n.w+"px";
      if(n.type!=="image"){const k=n.type==="label"?n.w/act.w:Math.sqrt((n.w*n.h)/(act.w*act.h));n.fs=Math.max(8,Math.min(120,Math.round(act.fs*k)));$(".nt",el).style.fontSize=n.fs+"px";}if(n.type!=="label")el.style.height=n.h+"px";else measure(n.id);drawEdges();}
    if(act.k==="gsize"){const dx=act.cx-act.ax,dy=act.cy-act.ay,kx=dx?(p.x-act.ax)/dx:1,ky=dy?(p.y-act.ay)/dy:1;const k=Math.max(.15,Math.min(8,Math.max(kx,ky)));groupScale(act.sn,act.ax,act.ay,k);return;}
    if(act.k==="pan"){BC.d.view.x=act.vx+e.clientX-act.sx;BC.d.view.y=act.vy+e.clientY-act.sy;applyView();}
    if(act.k==="link"){const c=ctr(act.from);$("#tmpE").setAttribute("d",`M${c.x} ${c.y}L${p.x} ${p.y}`);}});
  const end=e=>{if(!act)return;W.classList.remove("panning");const a=act;act=null;
    if(a.k==="link"){$("#tmpE").setAttribute("d","");const t=document.elementFromPoint(e.clientX,e.clientY)?.closest(".nd");
      if(t&&t.dataset.n!==a.from.id){if(!BC.d.edges.some(x=>x.a===a.from.id&&x.b===t.dataset.n)){BC.d.edges.push({id:uid(),a:a.from.id,b:t.dataset.n,label:""});drawEdges();bchg();}}
      else if(!t&&e.type==="pointerup"){const p=toW(e.clientX,e.clientY);const f=a.from;const n=newShape(f.type==="shape"?f.shape:"box",p,f.type==="label"?{}:{tone:f.tone,bold:!!f.bold,border:f.border,font:f.font,fs:f.fs});
        BC.d.nodes.push(n);BC.d.edges.push({id:uid(),a:f.id,b:n.id,label:""});redrawNode(n);select(n.id);bchg();editText(n.id);}}
    const hit=a.k==="move"&&!a.moved&&e.type==="pointerup"&&document.elementFromPoint(e.clientX,e.clientY)?.closest(".lnk"),ndl=a.k==="move"&&!a.moved&&e.type==="pointerup"&&$(`.nd[data-n="${a.n.id}"] .lnk`),lk=hit||ndl;
    if(lk){if(hit&&(e.ctrlKey||e.metaKey))openLink(lk.dataset.href);else{LCPIN=true;setTimeout(()=>lcShow(lk),0);}if(a.noEdit)return;}
    if(a.k==="move"){if(a.moved){bchg();nbHid(false);nbPlace();}else if(e.type==="pointerup"&&!a.noEdit){if(BC.ms.size>1)select(a.n.id);editText(a.n.id,{x:e.clientX,y:e.clientY});}}
    if(a.k==="box"){$("#marq").hidden=true;nbHid(false);nbShow();}
    if(a.k==="size"){fitText(a.n);bchg();nbHid(false);nbPlace();}
    if(a.k==="gsize"){a.sn.items.forEach(i=>fitText(i.n,true));drawEdges();bchg();nbHid(false);nbPlace();}
    if(a.k==="pan"&&(BC.d.view.x!==a.vx||BC.d.view.y!==a.vy)){BC.d.viewSet=true;bchg();}};
  W.addEventListener("pointerup",end);W.addEventListener("pointercancel",end);
  W.addEventListener("wheel",e=>{if(e.target.closest(".tool")||(BC.d.vlock&&!BC.ro)||(BC.ro&&!(e.ctrlKey||e.metaKey)))return;e.preventDefault();
    if(e.ctrlKey||e.metaKey)zoomAt(Math.exp(-e.deltaY*.0022),e.clientX,e.clientY);
    else{BC.d.view.x-=e.deltaX;BC.d.view.y-=e.deltaY;BC.d.viewSet=true;applyView();clearTimeout(BC.wt);BC.wt=setTimeout(bchg,400);}},{passive:false});
  $$("[data-add]",W).forEach(b=>b.onclick=()=>addNode(b.dataset.add));
  $("#addImg").onclick=()=>pickImage(f=>addBoardImage(f));
  const sn=$("#snapB");sn.onclick=()=>{BC.d.snap=!BC.d.snap;if(!BC.d.snap)delete BC.d.snap;sn.classList.toggle("on",!!BC.d.snap);W.classList.toggle("snap",!!BC.d.snap);toast(BC.d.snap?"Snap to grid on":"Snap to grid off");bchg();};
  W.addEventListener("dragover",e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files"))e.preventDefault();});
  W.addEventListener("drop",e=>{const f=e.dataTransfer&&[...e.dataTransfer.files].find(f=>f.type.startsWith("image/"));if(!f)return;e.preventDefault();addBoardImage(f,toW(e.clientX,e.clientY));});
  $$("[data-mode]",W).forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
  $("#zIn").onclick=()=>{const r=W.getBoundingClientRect();zoomAt(1.2,r.left+r.width/2,r.top+r.height/2);};
  $("#zOut").onclick=()=>{const r=W.getBoundingClientRect();zoomAt(1/1.2,r.left+r.width/2,r.top+r.height/2);};
  $("#zFit").onclick=()=>{if(BC.d.vlock)return;fit();BC.d.viewSet=true;bchg();};
  if(BC.ro){const z=(f)=>{const r=W.getBoundingClientRect();zoomAt(f,r.left+r.width/2,r.top+r.height/2);};$("#pzIn").onclick=()=>z(1.2);$("#pzOut").onclick=()=>z(1/1.2);$("#pzFit").onclick=()=>fit(true);applyView();}
  const vl=$("#vlockB");vl.onclick=()=>{BC.d.vlock=!BC.d.vlock;if(!BC.d.vlock)delete BC.d.vlock;else BC.d.viewSet=true;const on=!!BC.d.vlock;vl.classList.toggle("on",on);vl.setAttribute("aria-pressed",on);vl.title=on?"Unlock the board":"Lock the board: it stays in place, no moving or zooming";W.classList.toggle("vlock",on);toast(on?"Board locked: it stays in place":"Board unlocked");bchg();};
}
const GRID=20,snapV=v=>Math.round(v/GRID)*GRID;
async function addBoardImage(file,at){if(!BC)return;const path=BC.path,url=URL.createObjectURL(file);let ar=.75;try{const im=await loadImg(url);ar=im.naturalHeight/im.naturalWidth;}catch(e){}
  const r=$("#cv").getBoundingClientRect(),c=at||toW(r.left+r.width/2,r.top+r.height/2-30),w=Math.round(Math.min(320,ar>1?240:320)),h=Math.round(w*ar);
  const n={id:uid(),type:"image",x:Math.round(c.x-w/2),y:Math.round(c.y-h/2),w,h,ar};if(!at)freeSpot(n);TMPIMG[n.id]=url;
  BC.d.nodes.push(n);BC.d.viewSet=true;redrawNode(n);select(n.id);showNode(n);
  const res=await storeImage(file);delete TMPIMG[n.id];
  if(!res){if(BC&&BC.path===path){BC.d.nodes=BC.d.nodes.filter(x=>x!==n);$(`.nd[data-n="${n.id}"]`)?.remove();nbHide();}return;}
  Object.assign(n,res);setTimeout(()=>URL.revokeObjectURL(url),3000);if(BC&&BC.path===path){redrawNode(n);nbShow();bchg();}else{save(path);}}
function alignSel(k){const ns=[...BC.ms].map(N).filter(n=>n&&!n.lock);if(ns.length<2){toast("Select at least two unlocked items");return;}
  const x0=Math.min(...ns.map(n=>n.x)),x1=Math.max(...ns.map(n=>n.x+n.w)),y0=Math.min(...ns.map(n=>n.y)),y1=Math.max(...ns.map(n=>n.y+n.h));
  if(k==="dH"||k==="dV"){if(ns.length<3){toast("Select at least three items to space them evenly");return;}const hz=k==="dH",o=[...ns].sort((a,b)=>hz?a.x-b.x:a.y-b.y),tot=o.reduce((s,n)=>s+(hz?n.w:n.h),0),gap=((hz?x1-x0:y1-y0)-tot)/(o.length-1);let cur=hz?x0:y0;o.forEach(n=>{if(hz)n.x=Math.round(cur);else n.y=Math.round(cur);cur+=(hz?n.w:n.h)+gap;});}
  else ns.forEach(n=>{if(k==="aL")n.x=x0;if(k==="aC")n.x=Math.round((x0+x1)/2-n.w/2);if(k==="aR")n.x=x1-n.w;if(k==="aT")n.y=y0;if(k==="aM")n.y=Math.round((y0+y1)/2-n.h/2);if(k==="aB")n.y=y1-n.h;});
  ns.forEach(n=>{const el=$(`.nd[data-n="${n.id}"]`);if(el){el.style.left=n.x+"px";el.style.top=n.y+"px";}});drawEdges();bchg();nbPlace();}
document.addEventListener("paste",e=>{if(!BC||!$("#cv"))return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA/.test(a.tagName)))return;
  const f=e.clipboardData&&[...e.clipboardData.files].find(f=>f.type.startsWith("image/"));if(f){e.preventDefault();addBoardImage(f);}});
function delSel(){const all=BC.ms,ids=new Set([...all].filter(id=>{const n=N(id);return n&&!n.lock;}));
  if(all.size&&!ids.size){toast(all.size>1?"These items are locked":"This item is locked. Unlock it to delete it.");return;}
  if(ids.size<all.size)toast("Locked items were kept");
  if(ids.size){BC.d.nodes=BC.d.nodes.filter(x=>!ids.has(x.id));BC.d.edges=BC.d.edges.filter(e=>!ids.has(e.a)&&!ids.has(e.b));ids.forEach(id=>$(`.nd[data-n="${id}"]`)?.remove());
    const k=ids.size;BC.ms=new Set();BC.sel=null;BC.editing=null;$("#cv").classList.remove("multi");drawEdges();nbHide();$("#cvEmpty").hidden=!!BC.d.nodes.length;bchg();if(k>1)toastUndo(k+" items deleted");}
  else if(BC.selE){BC.d.edges=BC.d.edges.filter(e=>e.id!==BC.selE);BC.selE=null;drawEdges();nbHide();bchg();}}
function editEdge(id){editLabel(id);}
addEventListener("keydown",e=>{if(!BC||!$("#cv"))return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(a.tagName)))return;if($(".scrim-dlg"))return;
  if((e.key==="Delete"||e.key==="Backspace")&&(BC.ms.size||BC.selE)){e.preventDefault();delSel();}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="a"){e.preventDefault();setSel(BC.d.nodes.map(n=>n.id));}
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key==="v"||e.key==="h"))setMode(e.key==="v"?"select":"hand");
  if(e.key==="Escape"){npClose();select(null);}
  if(e.key==="Enter"&&BC.sel){e.preventDefault();editText(BC.sel,null,true);}});

/* ---- style bar for the selected box / arrow ---- */
function shapeGrid(cur){return `<div class="nsh-grid">${SHAPES.map(([k,l,,ic])=>`<button class="nsh${k===cur?" on":""}" data-sh="${k}">${SVG(ic)}<span>${l}</span></button>`).join("")}</div>`;}
function nbBuild(){
  const f=document.createElement("div");f.className="fbar nbar";f.id="nbar";f.hidden=true;f.setAttribute("role","toolbar");f.setAttribute("aria-label","Box style");document.body.appendChild(f);
  const pn=document.createElement("div");pn.className="fpanel";pn.id="npanel";pn.hidden=true;document.body.appendChild(pn);
  [f,pn].forEach(x=>x.addEventListener("mousedown",e=>{if(!e.target.closest("input"))e.preventDefault();}));
  document.addEventListener("pointerdown",e=>{if(!pn.hidden&&!pn.contains(e.target)&&!e.target.closest("#nbar"))npClose();},true);}
let NBH=false;
function nbHid(v){NBH=v;const f=$("#nbar");if(f)f.classList.toggle("gone",v);if(v)npClose();}
function nbHide(){const f=$("#nbar");if(f){f.hidden=true;f.innerHTML="";}npClose();}
function npClose(){const pn=$("#npanel");if(pn&&!pn.hidden){pn.hidden=true;pn.innerHTML="";}}
function npOpen(btn,html,wire){const pn=$("#npanel");if(!pn.hidden&&pn.dataset.for===(btn.dataset.a||"shapes")){npClose();return;}
  pn.innerHTML=html;pn.hidden=false;pn.dataset.for=btn.dataset.a||"shapes";
  const r=btn.getBoundingClientRect(),up=r.top>innerHeight/2,h=pn.offsetHeight;
  pn.style.left=Math.max(8,Math.min(r.left,innerWidth-pn.offsetWidth-8))+"px";pn.style.top=Math.max(8,Math.min(up?r.top-h-6:r.bottom+6,innerHeight-h-8))+"px";wire(pn);}
function nbShow(){const f=$("#nbar");if(!f||!BC)return;const n=N(BC.sel),e=!n&&BC.selE&&BC.d.edges.find(x=>x.id===BC.selE);
  const ch=SVG(I.chev,"ico chv"),sep=`<span class="fb-sep"></span>`;
  if(BC.ms.size>1){npClose();f.innerHTML=`<span class="nb-t nb-cnt">${BC.ms.size} selected</span>${sep}<button data-a="color" class="dd" title="Color for all">${SVG('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>')}${ch}</button><button data-a="align" class="dd" title="Align & space evenly">${SVG(EI.align)}${ch}</button>${sep}<button data-a="gshrink" title="Make everything smaller">${SVG(DI.shrink)}</button><button data-a="ggrow" title="Make everything bigger">${SVG(DI.grow)}</button>${sep}<button data-a="lock" title="Lock / unlock all">${SVG(EI.lock)}</button><button data-a="dup" title="Duplicate all">${SVG(I.copy)}</button><button data-a="del" title="Delete all" class="dng">${SVG(I.trash)}</button>`;
    f.hidden=false;f.classList.toggle("gone",NBH);$$("[data-a]",f).forEach(b=>b.onclick=()=>nbMulti(b.dataset.a,b));nbPlace();return;}
  if(!n&&!e){nbHide();return;}npClose();
  if(e)f.innerHTML=`<button data-a="elabel">${SVG(I.edit)}<span class="nb-t">${e.label?"Edit label":"Add label"}</span></button>${sep}<button data-a="estyle" class="dd" title="Arrow style">${SVG(EI[e.curve||"straight"])}<span class="nb-t">Style</span>${ch}</button><button data-a="ecolor" class="dd" title="Arrow color"><span class="ncsw" style="background:${e.color||"#52525b"};border-color:${e.color||"#52525b"}"></span>${ch}</button>${sep}<button data-a="del" title="Delete arrow" class="dng">${SVG(I.trash)}</button>`;
  else if(n.type==="image")f.innerHTML=`<button data-a="iround" class="${n.round?"on":""}" title="Rounded corners">${SVG('<path d="M4 20V10a6 6 0 0 1 6-6h10"/>')}</button><button data-a="irep" title="Replace image">${SVG(I.image)}<span class="nb-t">Replace</span></button>${sep}<button data-a="shrink" title="Smaller">${SVG(DI.shrink)}</button><button data-a="grow" title="Bigger">${SVG(DI.grow)}</button>${sep}<button data-a="lock" class="${n.lock?"on":""}" title="${n.lock?"Unlock":"Lock"}">${SVG(n.lock?EI.lock:EI.unlock)}</button><button data-a="dup" title="Duplicate">${SVG(I.copy)}</button><button data-a="del" title="Delete" class="dng">${SVG(I.trash)}</button>`;
  else{const L=look(n),isS=n.type==="shape",isL=n.type==="label";
    f.innerHTML=(isS?`<button data-a="shape" class="dd" title="Shape">${SVG(SH[n.shape]?SH[n.shape][3]:SH.box[3])}${ch}</button>`:"")+
      `<button data-a="color" class="dd" title="${isL?"Text color":"Color"}">${isL?`<span class="fb-a" style="color:${L.ink}">A<i style="background:${L.ink}"></i></span>`:`<span class="ncsw" style="background:${L.fill};border-color:${L.line}"></span>`}${ch}</button>`+
      (isS?`<button data-a="border" class="dd" title="Border">${SVG(DI.border)}${ch}</button>`:"")+sep+
      `<button data-a="font" class="dd" title="Font"><span style="font-family:${fontCss(n)};font-size:15px">Aa</span>${ch}</button><button data-a="fs" class="dd" title="Text size"><span class="nfs">${fsOf(n)}</span>${ch}</button>`+
      `<button data-a="fb" class="${n.fb?"on":""}" title="Bold text"><b>B</b></button><button data-a="it" class="${n.it?"on":""}" title="Italic text"><i style="font-family:'Newsreader',serif;font-size:16px">I</i></button>`+sep+
      `<button data-a="shrink" title="Make box smaller">${SVG(DI.shrink)}</button><button data-a="grow" title="Make box bigger">${SVG(DI.grow)}</button>`+sep+
      `<button data-a="lock" class="${n.lock?"on":""}" title="${n.lock?"Unlock":"Lock so it can't be moved or deleted"}">${SVG(n.lock?EI.lock:EI.unlock)}</button><button data-a="dup" title="Duplicate">${SVG(I.copy)}</button><button data-a="del" title="Delete" class="dng">${SVG(I.trash)}</button>`;}
  f.hidden=false;f.classList.toggle("gone",NBH);f.classList.toggle("fbon",!$("#fbar").hidden);
  $$("[data-a]",f).forEach(b=>b.onclick=()=>nbAct(b.dataset.a,b,n,e));nbPlace();}
function nbPlace(){const f=$("#nbar");if(!f||f.hidden||!BC)return;let r=null;
  if(BC.ms.size){const rs=[...BC.ms].map(id=>$(`.nd[data-n="${id}"]`)).filter(Boolean).map(el=>el.getBoundingClientRect());
    if(rs.length){const l=Math.min(...rs.map(x=>x.left)),t=Math.min(...rs.map(x=>x.top)),rr=Math.max(...rs.map(x=>x.right)),b=Math.max(...rs.map(x=>x.bottom));r={left:l,top:t,right:rr,bottom:b,width:rr-l,height:b-t};}}
  else if(BC.selE){const g=$(`[data-e="${BC.selE}"] .e`);if(g)r=g.getBoundingClientRect();}
  const cv=$("#cv");if(!r||!cv){nbHide();return;}const c=cv.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight;
  let top=r.top-h-14;if(top<c.top+6)top=Math.min(r.bottom+14,c.bottom-h-70);
  f.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,innerWidth-w-8))+"px";f.style.top=Math.max(c.top+6,top)+"px";
  const off=r.bottom<c.top||r.top>c.bottom||r.right<c.left||r.left>c.right;f.classList.toggle("gone",NBH||off);}
function nbMulti(a,btn){const ns=[...BC.ms].map(N).filter(Boolean);
  if(a==="del")return delSel();
  if(a==="ggrow"||a==="gshrink")return groupScaleBy(a==="ggrow"?1.2:1/1.2);
  if(a==="lock"){const lockAll=ns.some(n=>!n.lock);ns.forEach(n=>{if(lockAll)n.lock=true;else delete n.lock;redrawNode(n);});setSel([...BC.ms]);bchg();toast(lockAll?"Locked "+ns.length+" items":"Unlocked "+ns.length+" items");return;}
  if(a==="align"){const b=(k,l)=>`<button class="dv-b opt" data-al="${k}" title="${l}">${SVG(EI[k])}</button>`;
    npOpen(btn,`<div class="fp-h">Align</div><div class="dv-row">${b("aL","Left")}${b("aC","Center")}${b("aR","Right")}</div><div class="dv-row">${b("aT","Top")}${b("aM","Middle")}${b("aB","Bottom")}</div><div class="fp-h">Space evenly</div><div class="dv-row">${b("dH","Across")}${b("dV","Down")}</div>`,
      pn=>$$("[data-al]",pn).forEach(x=>x.onclick=()=>alignSel(x.dataset.al)));return;}
  if(a==="dup"){const map={},news=ns.map(o=>{const c=clone(o);c.id=uid();map[o.id]=c.id;c.x+=30;c.y+=30;return c;});BC.d.nodes.push(...news);
    BC.d.edges.filter(x=>map[x.a]&&map[x.b]).forEach(x=>BC.d.edges.push({...clone(x),id:uid(),a:map[x.a],b:map[x.b]}));BC.ms=new Set(news.map(c=>c.id));drawAll();setSel(news.map(c=>c.id));bchg();return;}
  if(a==="color"){const sw=(c,bold)=>`<button class="ncs" data-c="${c.k}" data-b="${bold?1:0}" title="${c.l}${bold?" (bold)":""}" style="background:${bold?c.b:c.lf};border-color:${bold?c.b:c.lb}"></button>`;
    npOpen(btn,`<div class="fp-h">Light</div><div class="nc-grid">${DCOLS.map(([k])=>sw(DC[k],false)).join("")}</div><div class="fp-h">Bold</div><div class="nc-grid">${DCOLS.map(([k])=>sw(DC[k],true)).join("")}</div>`,
      pn=>$$("[data-c]",pn).forEach(x=>x.onclick=()=>{npClose();ns.forEach(o=>{o.tone=x.dataset.c;if(o.type!=="label")o.bold=x.dataset.b==="1";redrawNode(o);});$$("#cv .nd").forEach(el=>el.classList.toggle("sel",BC.ms.has(el.dataset.n)));bchg();nbShow();}));}}
function setFs(y,v){const k=v/fsOf(y),c=ctr(y);y.fs=v;if(y.type==="label")delete y.size;
  y.w=Math.max(y.type==="label"?60:40,Math.round(y.w*k));y.x=Math.round(c.x-y.w/2);if(y.type!=="label"){y.h=Math.max(30,Math.round(y.h*k));y.y=Math.round(c.y-y.h/2);}}
function setN(n,fn){const ed=BC.editing===n.id;if(ed&&document.activeElement)document.activeElement.blur();fn(n);redrawNode(n);bchg();nbShow();if(ed)editText(n.id,null,true);}
function nbAct(a,btn,n,e){
  if(e){if(a==="elabel")editEdge(e.id);if(a==="del")delSel();
    const ed=fn=>{fn(e);drawEdges();bchg();nbShow();};
    if(a==="ecolor")npOpen(btn,`<div class="fp-h">Arrow color</div><div class="nc-grid">${ECOL.map(([l,c])=>`<button class="ncs${(e.color||"#52525b")===c?" on":""}" data-ec="${c}" title="${l}" style="background:${c};border-color:${c}"></button>`).join("")}</div>`,pn=>$$("[data-ec]",pn).forEach(x=>x.onclick=()=>{npClose();ed(y=>{y.color=x.dataset.ec;if(y.color==="#52525b")delete y.color;});}));
    if(a==="estyle"){const row=(attr,list,cur)=>`<div class="dv-row">${list.map(([l,v,ic])=>`<button class="dv-b opt${cur===v?" on":""}" ${attr}="${v}" title="${l}">${ic?SVG(ic):l}</button>`).join("")}</div>`;
      npOpen(btn,`<div class="fp-h">Line</div>${row("data-ecv",[["Straight","straight",EI.straight],["Curved","curved",EI.curved],["Angled","elbow",EI.elbow]],e.curve||"straight")}
        <div class="fp-h">Thickness</div>${row("data-ew",[["Normal","thin"],["Medium","medium"],["Thick","thick"],["Heavy","heavy"]],e.w||"thin")}
        <div class="fp-h">Arrow heads</div>${row("data-eh",[["One end","end",EI.end],["Both ends","both",EI.both],["None","none",EI.none]],e.head||"end")}
        <div class="fp-h">Pattern</div>${row("data-ed",[["Solid",""],["Dashed","1"]],e.dash?"1":"")}
        <div class="fp-h">Label size</div>${sizeChips(lblSize(e),"data-els")}`,
        pn=>{const w=(attr,fn)=>$$(`[${attr}]`,pn).forEach(x=>x.onclick=()=>{fn(x.getAttribute(attr));drawEdges();bchg();$$(`[${attr}]`,pn).forEach(y=>y.classList.toggle("on",y===x));});
          w("data-ecv",v=>{if(v==="straight")delete e.curve;else e.curve=v;});w("data-ew",v=>{if(v==="thin")delete e.w;else e.w=v;});w("data-eh",v=>{if(v==="end")delete e.head;else e.head=v;});w("data-ed",v=>{if(v)e.dash=true;else delete e.dash;});wireSizePicker(pn,"data-els",v=>{if(v===16)delete e.ls;else e.ls=v;drawEdges();bchg();$$("[data-els]",pn).forEach(y=>y.classList.toggle("on",+y.dataset.els===v));$("[data-fsin]",pn).value=v;});});}
    return;}
  if(a==="fb"||a==="it")return setN(n,x=>{x[a]=!x[a];});
  if(a==="lock")return setN(n,x=>{if(x.lock)delete x.lock;else x.lock=true;});
  if(a==="iround")return setN(n,x=>{if(x.round)delete x.round;else x.round=true;});
  if(a==="irep"){pickImage(async f=>{TMPIMG[n.id]=URL.createObjectURL(f);redrawNode(n);const r=await storeImage(f);delete TMPIMG[n.id];if(!r){redrawNode(n);return;}delete n.aid;delete n.src;Object.assign(n,r);n.h=Math.round(n.w*n.ar);redrawNode(n);bchg();nbShow();});return;}
  if(a==="grow"||a==="shrink")return setN(n,x=>{const k=a==="grow"?1.2:1/1.2,c=ctr(x),w=Math.max(x.type==="label"?60:40,Math.round(x.w*k));if(x.type!=="image")x.fs=Math.max(8,Math.min(120,Math.round(fsOf(x)*k)));x.x=Math.round(c.x-w/2);x.w=w;if(x.type!=="label"){const h=Math.max(30,Math.round(x.h*k));x.y=Math.round(c.y-h/2);x.h=h;}});
  if(a==="dup"){const c=clone(n);c.id=uid();c.x+=30;c.y+=30;BC.d.nodes.push(c);redrawNode(c);select(c.id);bchg();return;}
  if(a==="del")return delSel();
  const pick=(sel,fn)=>pn=>$$(sel,pn).forEach(x=>x.onclick=()=>{npClose();setN(n,y=>fn(y,x));});
  if(a==="shape")npOpen(btn,`<div class="fp-h">Shape</div>${shapeGrid(n.shape)}`,pick("[data-sh]",(y,x)=>{const s=x.dataset.sh;y.shape=s;if(s==="circle"){const m=Math.max(y.w,y.h);y.w=y.h=Math.min(m,160);}}));
  if(a==="color"){const swatch=(c,bold)=>{const fill=bold?c.b:(n.type==="sticky"?c.m:c.lf),line=bold?c.b:c.lb,on=(n.tone===c.k||(n.tone==="white"&&c.k==="black"))&&!!n.bold===bold;
      return `<button class="ncs${on?" on":""}" data-c="${c.k}" data-b="${bold?1:0}" title="${c.l}${bold?" (bold)":""}" aria-label="${c.l}${bold?" bold":""}" style="background:${fill};border-color:${line}"></button>`;};
    const html=n.type==="label"?`<div class="fp-h">Text color</div><div class="nc-grid">${DCOLS.map(([k])=>{const c=DC[k];return `<button class="ncs${n.tone===k?" on":""}" data-c="${k}" data-b="0" title="${c.l}" style="background:${k==="black"?"#18181B":c.b};border-color:transparent"></button>`;}).join("")}</div>`
      :`<div class="fp-h">Light</div><div class="nc-grid">${DCOLS.map(([k])=>swatch(DC[k],false)).join("")}</div><div class="fp-h">Bold</div><div class="nc-grid">${DCOLS.map(([k])=>swatch(DC[k],true)).join("")}</div>`;
    npOpen(btn,html,pick("[data-c]",(y,x)=>{y.tone=x.dataset.c;y.bold=x.dataset.b==="1";if(y.type==="shape"){BC.lastTone=y.tone;BC.lastBold=y.bold;}}));}
  if(a==="border")npOpen(btn,`<div class="fp-h">Border</div>${BORDERS.map(([k,l,w,s])=>`<button class="fp-it nb-row${(n.border||"thin")===k?" on":""}" data-bd="${k}"><i style="border-top:${w||1}px ${w?s:"dotted"} ${w?"#18181b":"#d4d4d8"}"></i>${l}</button>`).join("")}`,pick("[data-bd]",(y,x)=>{y.border=x.dataset.bd;}));
  if(a==="font")npOpen(btn,`<div class="fp-h">Font</div>${NFONTS.map(([id,l,,css])=>`<button class="fp-it${(n.font||"sans")===id?" on":""}" data-ff="${id}" style="font-family:${css}">${l}</button>`).join("")}`,pick("[data-ff]",(y,x)=>{if(x.dataset.ff==="sans")delete y.font;else y.font=x.dataset.ff;}));
  if(a==="fs")npOpen(btn,`<div class="fp-h">Text size</div><div class="fs-in"><input type="number" min="6" max="300" value="${fsOf(n)}" aria-label="Any size"><button class="btn btn-primary" data-fsok>Set</button></div><div class="fs-list">${FSIZES.map(s=>`<button class="fp-it${fsOf(n)===s?" on":""}" data-fs="${s}"><span style="font-size:${Math.min(s,22)}px">${s}</span></button>`).join("")}</div>`,
    pn=>{pick("[data-fs]",(y,x)=>setFs(y,+x.dataset.fs))(pn);const inp=$("input",pn),go=()=>{const v=Math.round(+inp.value);if(!(v>=6&&v<=300)){inp.focus();return;}npClose();setN(n,y=>setFs(y,v));};
      $("[data-fsok]",pn).onclick=go;inp.onkeydown=k=>{if(k.key==="Enter"){k.preventDefault();go();}if(k.key==="Escape")npClose();};const on=$(".fp-it.on",pn);if(on)on.scrollIntoView({block:"nearest"});});
}



/* ---- Images, Videos, Voice notes (v54) ---- */
  const KINDS={},LETTER={};
async function savePdf(blob,name,what="PDF"){
  let dl=null;try{if(window.claude&&typeof window.claude.use==="function")dl=await window.claude.use("downloads");}catch(e){}
  if(dl){try{await dl.save({filename:name,data:blob});toast(what+" saved");}catch(e){if(e&&e.code!=="declined")toast("Couldn't save the "+what.toLowerCase()+(e&&e.code?" ("+e.code+")":""));}return;}
  const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(what+" downloaded");
}
const blobUrl=b=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=rej;fr.readAsDataURL(b);});
/* ======================= IMAGES + VIDEOS pages — named galleries inside a project =======================
   doc: {items:[{id,name,aid|src,ar,dur,pa(poster asset)|ps,size,added}],size:"s"|"m"|"l"} */
const MDI={images:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',videos:'<rect x="2.5" y="5" width="14.5" height="14" rx="2.5"/><path d="m17 10.5 4.5-2.8v8.6L17 13.5"/>',
  play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>'};
KINDS.images={coll:"images",letter:"i",label:"Images",sub:"Upload and name pictures",icon:MDI.images,blank:()=>({items:[],size:"m"})};
KINDS.videos={coll:"videos",letter:"v",label:"Videos",sub:"Upload and name videos",icon:MDI.videos,blank:()=>({items:[],size:"m"})};
LETTER.i="images";LETTER.v="videos";LETTER.s="drawing";
let MC=null;
const PARTURL={};
const mdSrc=it=>TMPIMG[it.id]||PARTURL[it.id]||(it.aid?"/_blob/"+it.aid:it.src||"");
const mdPoster=it=>it.pa?"/_blob/"+it.pa:it.ps||"";
const fmtDur=s=>{if(!s||!isFinite(s))return "";const p2=n=>String(n).padStart(2,"0");s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+p2(m):m)+":"+p2(x);};
const fmtMB=b=>b>=1048576?(b/1048576).toFixed(b>=1e8?0:1)+" MB":Math.max(1,Math.round(b/1024))+" KB";
function renderMedia(p,pg,d){if(!Array.isArray(d.items))d.items=[];const vid=pg.kind==="videos",W=vid?"videos":"images";
  MC={p,pg,path:pathOf(pg),d,vid,q:""};
  $("#pbody").innerHTML=`<div class="md" id="md"><div class="md-bar">
      <button class="btn btn-primary" id="mdUp">${SVG(I.plus)}Upload ${W}</button>${vid?`<button class="btn btn-outline" id="mdLink" title="For very long recordings kept on Google Drive, YouTube, Loom…">${SVG(I.link||'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')}Add a link</button>`:""}
      <label class="md-find">${SVG(I.search)}<input id="mdQ" placeholder="Find by name" autocomplete="off" spellcheck="false"></label>
      <span class="md-count" id="mdCount"></span><span class="spacer"></span>
      <button class="btn btn-ghost" id="mdAll" title="Download every ${W.slice(0,-1)} as one .zip">${SVG(DWI.dl)}<span class="desk-only">Download all</span></button><div class="seg" role="group" aria-label="Thumbnail size">${[["s","Small"],["m","Medium"],["l","Large"]].map(([k,l])=>`<button class="${(d.size||"m")===k?"on":""}" data-msz="${k}">${l}</button>`).join("")}</div></div>
    <div class="md-grid sz-${d.size||"m"}${vid?" vid":""}" id="mdGrid"></div><p class="md-foot" id="mdFoot"></p>
    <div class="md-drop" id="mdDrop" hidden><div>${SVG(MDI[W])}<b>Drop to upload</b></div></div></div>`;
  $("#mdUp").onclick=()=>mdPick();const ml=$("#mdLink");if(ml)ml.onclick=()=>mdLinkDlg();$("#mdAll").onclick=mdDownloadAll;
  $("#mdQ").oninput=e=>{MC.q=e.target.value.trim().toLowerCase();mdDraw();};
  $$("[data-msz]").forEach(b=>b.onclick=()=>{d.size=b.dataset.msz;$$("[data-msz]").forEach(x=>x.classList.toggle("on",x===b));$("#mdGrid").className="md-grid sz-"+d.size+(vid?" vid":"");mchg();});
  const md=$("#md");let dc=0;const hasF=e=>e.dataTransfer&&[...e.dataTransfer.types].includes("Files");
  md.addEventListener("dragenter",e=>{if(!hasF(e))return;dc++;$("#mdDrop").hidden=false;});
  md.addEventListener("dragleave",e=>{if(!hasF(e))return;if(--dc<=0){dc=0;$("#mdDrop").hidden=true;}});
  md.addEventListener("dragover",e=>{if(hasF(e))e.preventDefault();});
  md.addEventListener("drop",e=>{if(!hasF(e))return;e.preventDefault();dc=0;$("#mdDrop").hidden=true;mdUpload([...e.dataTransfer.files]);});
  mdDraw();mdUsage();
  if(JUMP&&JUMP.media){const id=JUMP.media;JUMP=null;requestAnimationFrame(()=>mvOpen(id));}JUMP=null;}
const mchg=()=>{if(!MC)return;save(MC.path);touch(MC.p.id);};
function mdPick(){const i=document.createElement("input");i.type="file";i.multiple=true;i.accept=MC.vid?"video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v":"image/*";i.onchange=()=>{if(i.files&&i.files.length)mdUpload([...i.files]);};i.click();}
function mdLinkDlg(it){const isNew=!it;
  dialog(`<h2>${isNew?"Add a video link":"Edit link"}</h2><p>For recordings kept somewhere else — Google Drive, YouTube, Loom, Vimeo, Dropbox. It opens in a new tab.</p>
    <div class="fld"><label class="label" for="mlN">Name</label><input class="input" id="mlN" value="${esc(it?it.name:"")}" placeholder="e.g. Full project walkthrough" autofocus></div>
    <div class="fld"><label class="label" for="mlU">Link</label><input class="input" id="mlU" value="${esc(it?it.url:"")}" placeholder="https://…" inputmode="url"></div>
    <div class="acts"><button class="btn btn-outline" data-x>Cancel</button><button class="btn btn-primary" data-ok>${isNew?"Add":"Save"}</button></div>`,d=>{
    const ok=()=>{let u=$("#mlU",d).value.trim();if(u&&!/^https?:\/\//i.test(u))u="https://"+u;if(!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(u)){$("#mlU",d).focus();toast("Paste a full web link");return;}
      const n=$("#mlN",d).value.trim()||u.replace(/^https?:\/\/(www\.)?/,"").split("/")[0];closeDlg();if(isNew)MC.d.items.push({id:uid(),name:n,url:u,added:Date.now()});else{it.name=n;it.url=u;}mdDraw();mchg();};
    $("[data-x]",d).onclick=closeDlg;$("[data-ok]",d).onclick=ok;$$(".input",d).forEach(x=>x.onkeydown=e=>{if(e.key==="Enter")ok();});});}
const ytId=u=>{const m=String(u).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);return m?m[1]:null;};
function mdCard(it){const src=mdSrc(it),up=!!TMPIMG[it.id];
  if(it.url){const dom=it.url.replace(/^https?:\/\/(www\.)?/,"").split("/")[0],yt=ytId(it.url);
    return `<figure class="md-c" data-m="${it.id}" draggable="true"><div class="md-th md-lk" data-open>${yt?`<img src="https://i.ytimg.com/vi/${esc(yt)}/hqdefault.jpg" alt="" draggable="false" onerror="this.remove()">`:""}<div class="md-lki">${SVG('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')}<span>${esc(dom)}</span></div></div>
      <figcaption><input class="md-name" value="${esc(it.name)}" placeholder="Name this video" aria-label="Name" spellcheck="false" data-mn><button class="btn btn-ghost btn-icon" data-mm aria-label="Options" title="Options">${SVG(I.dots)}</button></figcaption></figure>`;}
  const th=MC.vid?`${mdPoster(it)?`<img src="${esc(mdPoster(it))}" alt="" draggable="false">`:src&&!it.parts&&!it.b64?`<video src="${esc(src)}#t=0.5" preload="metadata" muted playsinline></video>`:""}<span class="md-play">${SVG(MDI.play)}</span>${it.dur?`<span class="md-dur">${fmtDur(it.dur)}</span>`:""}${it.parts||it.b64?`<span class="md-big">${fmtMB(it.size||0)}</span>`:""}`
    :src?`<img src="${esc(src)}" alt="" loading="lazy" draggable="false">`:"";
  return `<figure class="md-c" data-m="${it.id}" draggable="true"><div class="md-th" data-open>${th||`<div class="md-miss">${SVG(MDI[MC.vid?"videos":"images"])}</div>`}${up?`<div class="nimg-up"><span class="spin"></span>Uploading…</div>`:""}</div>
    <figcaption><input class="md-name" value="${esc(it.name)}" placeholder="Name this ${MC.vid?"video":"image"}" aria-label="Name" spellcheck="false" data-mn><button class="btn btn-ghost btn-icon" data-mm aria-label="Options" title="Options">${SVG(I.dots)}</button></figcaption></figure>`;}
function mdDraw(){if(!MC||!$("#mdGrid"))return;const all=MC.d.items,q=MC.q,list=all.filter(i=>!q||(i.name||"").toLowerCase().includes(q)),W=MC.vid?"video":"image";
  $("#mdCount").textContent=all.length?(q?`${list.length} of ${all.length}`:`${all.length} ${W}${all.length===1?"":"s"}`):"";
  $("#mdGrid").innerHTML=list.length?list.map(mdCard).join(""):all.length?`<p class="md-none">Nothing called “${esc(MC.q)}”.</p>`
    :`<div class="empty md-empty">${SVG(MDI[MC.vid?"videos":"images"],"ico")}<h2>No ${W}s yet</h2><p>Upload ${MC.vid?"videos for this project — MP4 or WebM, any size (screen recordings too), or add a link to one":"pictures for this project — or paste one, or drop files here"}. Give each one a name so you find it later.</p><button class="btn btn-primary" data-up2>${SVG(I.plus)}Upload ${W}s</button></div>`;
  const u2=$("[data-up2]");if(u2)u2.onclick=mdPick;
  $$(".md-c").forEach(c=>{const it=all.find(x=>x.id===c.dataset.m);
    $("[data-open]",c).onclick=()=>mvOpen(it.id);
    const inp=$("[data-mn]",c);inp.oninput=()=>{it.name=inp.value;mchg();};inp.onkeydown=e=>{if(e.key==="Enter"||e.key==="Escape"){e.preventDefault();inp.blur();}};
    inp.onblur=()=>{if(!inp.value.trim()){it.name=MC.vid?"Untitled video":"Untitled image";inp.value=it.name;mchg();}};
    $("[data-mm]",c).onclick=e=>mdMenu(e.currentTarget,it);
    c.addEventListener("dragstart",e=>{if(e.target.closest("input")){e.preventDefault();return;}MC.drag=it.id;c.classList.add("dragging");try{e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","x");}catch(_){}});
    c.addEventListener("dragend",()=>{MC.drag=null;c.classList.remove("dragging");$$(".drop-before,.drop-after").forEach(x=>x.classList.remove("drop-before","drop-after"));});
    c.addEventListener("dragover",e=>{if(!MC.drag||MC.drag===it.id)return;e.preventDefault();const r=c.getBoundingClientRect();$$(".drop-before,.drop-after").forEach(x=>x.classList.remove("drop-before","drop-after"));c.classList.add(e.clientX<r.left+r.width/2?"drop-before":"drop-after");});
    c.addEventListener("drop",e=>{if(!MC.drag||MC.drag===it.id)return;e.preventDefault();e.stopPropagation();const bf=c.classList.contains("drop-before"),A=MC.d.items,mv=A.find(x=>x.id===MC.drag);A.splice(A.indexOf(mv),1);A.splice(A.indexOf(it)+(bf?0:1),0,mv);MC.drag=null;mdDraw();mchg();});});}
function mdMenu(anchor,it){const W=MC.vid?"video":"image";
  menu(anchor,[{group:it.name||"Untitled"},{k:"o",label:"Open",icon:MC.vid?MDI.play:MDI.images,run:()=>mvOpen(it.id)},{k:"rn",label:"Rename",icon:I.edit,run:()=>{const i=$(`.md-c[data-m="${it.id}"] [data-mn]`);if(i){i.focus();i.select();}}},
    ...(it.url?[{k:"el",label:"Edit link",icon:I.edit,run:()=>mdLinkDlg(it)}]:[{k:"dl",label:"Download",icon:DWI.dl,run:()=>mdDownload(it)}]),
    "-",
    {k:"del",label:"Delete "+W,icon:I.trash,danger:true,run:()=>mdDelete(it)}]);}
function mdDelete(it){const A=MC.d.items,i=A.indexOf(it);if(i<0)return;A.splice(i,1);mdDraw();mchg();const _mc=MC;toast("Deleted",{label:"Undo",run:()=>{if(MC!==_mc)return;A.splice(i,0,it);mdDraw();mchg();}});}
async function mdDownload(it){let blob;if(it.url){openLink(it.url);return;}if((it.parts||it.b64)&&!PARTURL[it.id]){toast("Getting the video ready…");try{await mdLoadParts(it);}catch(e){toast("Couldn't get that video");return;}}try{const r=await fetch(mdSrc(it));if(!r.ok)throw 0;blob=await r.blob();}catch(e){toast("Couldn't get that file");return;}
  const ext=({"image/jpeg":"jpg","image/png":"png","image/gif":"gif","image/webp":"webp","video/webm":"webm"})[blob.type]||(MC&&MC.vid?"mp4":"jpg");
  savePdf(blob,((it.name||"file").replace(/[\\/:*?"<>|]/g,"").trim()||"file")+"."+ext,MC&&MC.vid?"Video":"Image");}
async function mdToDrawing(it){const L=drawList();const sh=L.find(x=>x.id===DUI.last)||L[0];if(!sh){toast("Open Drawing once first");return;}const path="draw/"+sh.id,d=await getDoc(path)||(S.docs[path]={items:[],bg:"dots",view:{x:0,y:0,z:1},viewSet:true});
  if(!Array.isArray(d.items))d.items=[];const ar=it.ar||.75,w=420,v=d.view||{x:0,y:0,z:1},cx=(400-v.x)/v.z,cy=(300-v.y)/v.z;
  d.items.push({id:uid(),t:"img",x:r1(cx-w/2),y:r1(cy-w*ar/2),w,h:r1(w*ar),...(it.aid?{aid:it.aid}:{src:it.src})});save(path);toast("Added to “"+sh.title+"”");}
/* upload: images keep full quality (big ones are shrunk to 4000px); videos must be MP4/WebM up to 20 MB */
const MAXV=20*1048576;
async function mdUpload(files){if(!MC)return;const vid=MC.vid,d=MC.d,path=MC.path,a=await assetsNS(),jobs=[];let room=null;
  if(a&&a.list){try{const u=(await a.list()).usage;if(u&&u.maxBytes)room=u.maxBytes-u.bytes;}catch(e){}}
  for(const f of files){const isV=/^video\//.test(f.type)||/\.(mp4|webm|mov|m4v)$/i.test(f.name),isI=/^image\//.test(f.type);
    if(vid&&!isV){toast("“"+f.name+"” isn't a video");continue;}if(!vid&&!isI){toast("“"+f.name+"” isn't an image");continue;}
    if(vid&&!a){toast("Videos save only when this page is opened from your Claude account");break;}
    if(a&&room!=null&&f.size>room){toast(`Not enough space for “${f.name}” (${fmtMB(f.size)}): ${fmtMB(Math.max(0,room))} left. Free some space, or add it as a link.`);continue;}if(room!=null)room-=f.size;
    const it={id:uid(),name:f._name||f.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim()||(vid?"Untitled video":"Untitled image"),added:Date.now(),size:f.size};
    TMPIMG[it.id]=URL.createObjectURL(f);d.items.push(it);jobs.push([it,f]);}
  if(!jobs.length)return;if(MC&&MC.d===d)mdDraw();
  let ok=0;for(const [it,f] of jobs){const res=await mdStore(it,f,vid,a);const url=TMPIMG[it.id];delete TMPIMG[it.id];
    if(!res){const i=d.items.indexOf(it);if(i>=0)d.items.splice(i,1);}else{Object.assign(it,res);ok++;}
    save(path);if(MC&&MC.d===d)mdDraw();setTimeout(()=>URL.revokeObjectURL(url),4000);}
  if(ok)toast(ok===1?"Uploaded":"Uploaded "+ok+" files");mdUsage();}
async function mdStore(it,f,vid,a){const url=TMPIMG[it.id];
  const put=async(blob,type,tries=2)=>{for(let t=0;t<tries;t++){try{const r=await a.upload(blob,{type});return r.id;}catch(e){const c=e&&e.code;
    if((c==="store_unavailable"||c==="rate_limited"||c==="upstream_error")&&t<tries-1){await new Promise(r=>setTimeout(r,1200*(t+1)));continue;}
    toast(c==="too_large"?`“${it.name}” is too big (20 MB max)`:c==="quota_or_state"?"Storage is full — delete some files first":c==="unsupported_type"?`“${it.name}” is a format that can't be stored${vid?" — use MP4 or WebM":""}`:"Couldn't upload “"+it.name+"”"+(c?" ("+c+")":""));return null;}}return null;};
  if(vid){const m=await videoMeta(url),type=f.type==="video/webm"||/\.webm$/i.test(f.name)?"video/webm":"video/mp4";let o;
    try{o=f.size<=PART?{aid:await rawPut(a,f,type)}:{parts:await putParts(it,f,a),mt:type};}
    catch(c){if(c!=="unsupported_type"&&c!=="invalid_request"){toast(upErr(c,it.name));return null;}
      try{o={b64:await b64Parts(a,f,x=>mdProg(it.id,x)),mt:type};}catch(c2){toast(upErr(c2,it.name));return null;}}
    if(!m.poster&&f._poster)m.poster=f._poster;Object.assign(o,{ar:m.ar||9/16,dur:(m.dur&&isFinite(m.dur)?m.dur:0)||f._dur||0});if(m.poster){const pa=await put(m.poster,"image/jpeg").catch(()=>null);if(pa)o.pa=pa;}
    if(!m.ar&&!f._dur)toast("“"+it.name+"” uploaded, but it may not play in every browser — MP4 (H.264) works everywhere");return o;}
  let im;try{im=await loadImg(url);}catch(e){toast("“"+f.name+"” can't be read as an image");return null;}
  const ar=im.naturalHeight/im.naturalWidth;
  if(!a){const r=await storeImage(f);return r?{...r,ar}:null;}
  const okT=/^image\/(png|jpeg|gif|webp)$/.test(f.type),k=Math.min(1,4000/Math.max(im.naturalWidth,im.naturalHeight));let blob=f,type=f.type;
  if(!okT||f.size>19.5*1048576||(k<1&&f.type!=="image/gif")){type=f.type==="image/png"&&f.size<12e6?"image/png":"image/jpeg";blob=(await canvasBlob(im,k,type,.9)).b;}
  const aid=await put(blob,type);return aid?{aid,ar}:null;}
function videoMeta(url){return new Promise(res=>{const v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";let done=false;const fin=o=>{if(done)return;done=true;v.removeAttribute("src");try{v.load();}catch(e){}res(o);};
  v.onloadedmetadata=()=>{const dur=isFinite(v.duration)?v.duration:0,ar=v.videoWidth?v.videoHeight/v.videoWidth:0;if(!ar){fin({dur});return;}
    v.onseeked=()=>{try{const c=document.createElement("canvas"),k=Math.min(1,720/v.videoWidth);c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);c.getContext("2d").drawImage(v,0,0,c.width,c.height);c.toBlob(b=>fin({dur,ar,poster:b}),"image/jpeg",.82);}catch(e){fin({dur,ar});}};
    try{v.currentTime=Math.min(Math.max(.1,dur*.1),1.5);}catch(e){fin({dur,ar});}};
  v.onerror=()=>fin({});setTimeout(()=>fin({}),10000);v.src=url;});}
/* the storage takes some file types only; anything it refuses is saved as plain text (base64), which it always accepts */
async function rawPut(a,blob,type,tries=5){for(let t=0;;t++){try{const r=await a.upload(blob,{type});return r.id;}catch(e){const c=(e&&e.code)||"error";
  if((c==="store_unavailable"||c==="rate_limited"||c==="upstream_error")&&t<tries-1){await new Promise(r=>setTimeout(r,1200*(t+1)));continue;}throw c;}}}
const B64SL=3*4893355;
async function b64Parts(a,blob,onp){const n=Math.max(1,Math.ceil(blob.size/B64SL)),ids=[];
  try{for(let i=0;i<n;i++){const u=await blobUrl(blob.slice(i*B64SL,(i+1)*B64SL));ids.push(await rawPut(a,new Blob([u.slice(u.indexOf(",")+1)],{type:"text/plain"}),"text/plain"));if(onp)onp((i+1)/n);}}
  catch(c){ids.forEach(id=>{try{a.delete(id).catch(()=>{});}catch(e){}});throw c;}return ids;}
async function b64Load(ids,onp){const out=[];let k=0;for(const id of ids){const r=await fetch("/_blob/"+id);if(!r.ok)throw new Error("part");const bin=atob((await r.text()).trim()),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);out.push(u);if(onp)onp(++k/ids.length);}return out;}
const upErr=(c,name)=>c==="quota_or_state"?"Storage is full — free some space first":c==="too_large"?`“${name}” is too big`:`Couldn't save “${name}”`+(c&&c!=="error"?" ("+c+")":"")+" — check your connection and try again";
/* a big video is kept as 19 MB pieces and put back together when you watch or download it */
const PART=19*1048576,PHDR=new Uint8Array([75,87,67,49]);
async function putParts(it,f,a){const n=Math.ceil(f.size/PART),ids=new Array(n);let next=0,done=0,err=null;
  const work=async()=>{while(!err&&next<n){const i=next++;const b=new Blob([PHDR,f.slice(i*PART,Math.min(f.size,(i+1)*PART))]);try{ids[i]=await rawPut(a,b,"video/mp4",6);}catch(c){err=c;return;}done++;mdProg(it.id,done/n);}};
  await Promise.all([work(),work(),work()]);
  if(err){ids.filter(Boolean).forEach(id=>{try{a.delete(id).catch(()=>{});}catch(e){}});throw err;}return ids;}
function mdProg(id,f){const o=$(`.md-c[data-m="${id}"] .nimg-up`);if(o)o.innerHTML=`<span class="spin"></span>Uploading ${Math.round(f*100)}%`;}
async function mdLoadParts(it,onp){if(PARTURL[it.id])return PARTURL[it.id];if(it.b64)return PARTURL[it.id]=URL.createObjectURL(new Blob(await b64Load(it.b64,onp),{type:it.mt||"video/mp4"}));const n=it.parts.length,bl=new Array(n);let next=0,got=0;
  const work=async()=>{while(next<n){const i=next++;const r=await fetch("/_blob/"+it.parts[i]);if(!r.ok)throw new Error("part");bl[i]=(await r.blob()).slice(4);got++;if(onp)onp(got/n);}};
  await Promise.all([work(),work(),work()]);return PARTURL[it.id]=URL.createObjectURL(new Blob(bl,{type:it.mt||"video/mp4"}));}
/* delete stored files that no page, sheet, template or trash item uses anymore */
async function cleanupAssets(){const a=await assetsNS();if(!a||!a.list)return;if(Object.keys(TMPIMG).length){toast("Wait for uploads to finish first");return;}
  H.commit();let list;try{list=(await a.list()).assets||[];}catch(e){toast("Couldn't read your storage");return;}
  const docs=await allDocs(),J=JSON.stringify([docs,S.meta]);
  const un=list.filter(x=>x&&x.id&&!J.includes(x.id));if(!un.length){toast("Nothing to clean up — every file is in use");return;}
  const bytes=un.reduce((s,x)=>s+(x.sizeBytes||0),0);
  confirmDlg("Free up "+fmtMB(bytes)+"?",un.length+" stored file"+(un.length===1?"":"s")+" that nothing uses anymore (things you deleted) will be removed for good. Undo can't bring those back after this.","Free up space",async()=>{let n=0;for(const x of un){try{await a.delete(x.id);n++;}catch(e){}}toast("Freed "+fmtMB(bytes)+" ("+n+" files)");mdUsage();});}
async function mdUsage(){const f=$("#mdFoot");if(!f)return;const a=await assetsNS();if(!a||!a.list){f.textContent=MC&&MC.vid?"":"Pictures are kept on this device only until you open the page from your Claude account.";return;}
  try{const r=await a.list(),u=r&&r.usage;if(u&&u.maxBytes&&$("#mdFoot")){$("#mdFoot").innerHTML=`All your pictures and videos use ${fmtMB(u.bytes)} of ${fmtMB(u.maxBytes)} (${fmtMB(Math.max(0,u.maxBytes-u.bytes))} free). <button class="md-clean" data-clean>Free up space</button>`;$("[data-clean]").onclick=cleanupAssets;}}catch(e){}}
/* the big viewer */
function mvOpen(id){if(!MC)return;const lk=MC.d.items.find(x=>x.id===id);if(lk&&lk.url){openLink(lk.url);return;}const list=MC.d.items.filter(i=>!i.url&&(!MC.q||(i.name||"").toLowerCase().includes(MC.q)));let i=list.findIndex(x=>x.id===id);if(i<0)return;mvClose();
  const root=document.createElement("div");root.className="mv";root.id="mv";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");document.body.appendChild(root);
  const show=()=>{const it=list[i],src=mdSrc(it);
    if((it.parts||it.b64)&&!src){root.innerHTML=`<div class="mv-top"><b class="mv-name" style="border:0">${esc(it.name)}</b><span class="spacer"></span><button class="btn mv-b btn-icon" data-mvc aria-label="Close">${SVG(I.x)}</button></div><div class="mv-stage"><div class="mv-load">${mdPoster(it)?`<img src="${esc(mdPoster(it))}" alt="">`:""}<div><span class="spin"></span><b id="mvPct">Loading video… 0%</b><small>${fmtMB(it.size||0)} · big videos load fully before they play</small></div></div></div>`;
      $("[data-mvc]",root).onclick=mvClose;mdLoadParts(it,f=>{const x=$("#mvPct");if(x)x.textContent="Loading video… "+Math.round(f*100)+"%";}).then(()=>{if($("#mv")===root&&list[i]===it)show();}).catch(()=>{const x=$("#mvPct");if(x)x.textContent="Couldn't load this video";});return;}
    root.innerHTML=`<div class="mv-top"><input class="mv-name" value="${esc(it.name)}" aria-label="Name" spellcheck="false"><span class="mv-n">${i+1} / ${list.length}</span><span class="spacer"></span>
      <button class="btn mv-b" data-mvd title="Download">${SVG(DWI.dl)}<span class="desk-only">Download</span></button><button class="btn mv-b btn-icon" data-mvx title="Delete" aria-label="Delete">${SVG(I.trash)}</button><button class="btn mv-b btn-icon" data-mvc title="Close (Esc)" aria-label="Close">${SVG(I.x)}</button></div>
      <div class="mv-stage" data-mvs>${MC.vid?`<video src="${esc(src)}" controls autoplay playsinline ${mdPoster(it)?`poster="${esc(mdPoster(it))}"`:""}></video>`:`<img src="${esc(src)}" alt="${esc(it.name)}">`}</div>
      ${list.length>1?`<button class="mv-arrow l" data-mvp aria-label="Previous">${SVG(MDI.prev)}</button><button class="mv-arrow r" data-mvn aria-label="Next">${SVG(MDI.next)}</button>`:""}`;
    const nm=$(".mv-name",root);nm.oninput=()=>{it.name=nm.value;mchg();const c=$(`.md-c[data-m="${it.id}"] [data-mn]`);if(c)c.value=nm.value;};nm.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"||e.key==="Escape"){e.preventDefault();nm.blur();}};
    $("[data-mvc]",root).onclick=mvClose;$("[data-mvd]",root).onclick=()=>mdDownload(it);
    const vv=$(".mv-stage video",root);if(vv)vv.addEventListener("loadedmetadata",()=>{if(vv.duration===Infinity){const was=vv.autoplay;vv.currentTime=1e101;vv.addEventListener("durationchange",function f(){vv.removeEventListener("durationchange",f);vv.currentTime=0;if(was)vv.play().catch(()=>{});},{once:false});}});
    $("[data-mvx]",root).onclick=()=>{mdDelete(it);list.splice(i,1);if(!list.length){mvClose();return;}i=Math.min(i,list.length-1);show();};
    const pv=$("[data-mvp]",root),nx=$("[data-mvn]",root);if(pv)pv.onclick=()=>{i=(i-1+list.length)%list.length;show();};if(nx)nx.onclick=()=>{i=(i+1)%list.length;show();};
    $("[data-mvs]",root).onclick=e=>{if(e.target===e.currentTarget)mvClose();};};
  root._k=e=>{if(e.target.closest&&e.target.closest(".mv-name"))return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();mvClose();}else if(e.key==="ArrowLeft"&&list.length>1){i=(i-1+list.length)%list.length;show();}else if(e.key==="ArrowRight"&&list.length>1){i=(i+1)%list.length;show();}};
  addEventListener("keydown",root._k,true);show();}
function mvClose(){const r=$("#mv");if(!r)return;removeEventListener("keydown",r._k,true);r.remove();}
addEventListener("hashchange",mvClose);
document.addEventListener("paste",e=>{if(!MC||!$("#md")||MC.vid)return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA/.test(a.tagName)))return;const fs=e.clipboardData?[...e.clipboardData.files].filter(f=>f.type.startsWith("image/")):[];if(fs.length){e.preventDefault();mdUpload(fs);}});

/* ======================= DOWNLOAD ALL — every file of an Images or Videos page in one .zip ======================= */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
async function crcBlob(b,onp){let c=0xFFFFFFFF;const step=8*1048576;for(let o=0;o<b.size;o+=step){const u=new Uint8Array(await b.slice(o,o+step).arrayBuffer());for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);if(onp)onp(Math.min(1,(o+step)/b.size));}return(c^0xFFFFFFFF)>>>0;}
async function zipStore(files,onp){const parts=[],cen=[];let off=0;const enc=new TextEncoder();
  for(let i=0;i<files.length;i++){const f=files[i],name=enc.encode(f.name),crc=await crcBlob(f.blob,x=>onp&&onp((i+x)/files.length)),sz=f.blob.size;
    if(sz>=0xFFFFFFFF||off>=0xFFFFFFFF)throw new Error("too_big");
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,sz,true);h.setUint32(22,sz,true);h.setUint16(26,name.length,true);
    parts.push(h.buffer,name,f.blob);
    const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);c.setUint16(28,name.length,true);c.setUint32(42,off,true);
    cen.push(c.buffer,name);off+=30+name.length+sz;}
  const cs=cen.reduce((s,x)=>s+(x.byteLength||x.length),0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cen,e.buffer],{type:"application/zip"});}
async function mdDownloadAll(){if(!MC)return;const its=MC.d.items.filter(i=>!TMPIMG[i.id]);if(!its.length){toast("Nothing to download yet");return;}
  const W=MC.vid?"videos":"images",title=(MC.p.name+" - "+MC.pg.title).replace(/[\\/:*?"<>|]/g,"").trim(),files=[],used=new Set(),links=[];
  const cover=document.createElement("div");cover.className="pdf-cover";cover.innerHTML=`<div><span class="spin"></span><span id="zipT">Getting your ${W} ready…</span></div>`;document.body.appendChild(cover);const T=t=>{const x=$("#zipT");if(x)x.textContent=t;};
  try{for(let i=0;i<its.length;i++){const it=its[i];if(it.url){links.push(it.name+"\t"+it.url);continue;}T(`Getting ${i+1} of ${its.length}: ${it.name}`);
      if((it.parts||it.b64)&&!PARTURL[it.id])await mdLoadParts(it,f=>T(`Getting ${i+1} of ${its.length}: ${it.name} (${Math.round(f*100)}%)`));
      const r=await fetch(mdSrc(it));if(!r.ok)continue;const b=await r.blob();
      const ext=({"image/jpeg":"jpg","image/png":"png","image/gif":"gif","image/webp":"webp","video/webm":"webm","video/mp4":"mp4"})[b.type]||(MC.vid?"mp4":"jpg");
      let base=((it.name||"file").replace(/[\\/:*?"<>|]/g,"").trim()||"file"),n=base+"."+ext,k=2;while(used.has(n.toLowerCase()))n=base+" ("+(k++)+")."+ext;used.add(n.toLowerCase());files.push({name:n,blob:b});}
    if(links.length)files.push({name:"Links.txt",blob:new Blob([links.join("\r\n")+"\r\n"],{type:"text/plain"})});
    if(!files.length){cover.remove();toast("Nothing to download");return;}
    T("Packing the .zip file…");const zip=await zipStore(files,f=>T(`Packing the .zip file… ${Math.round(f*100)}%`));cover.remove();
    savePdf(zip,title+".zip","Zip file");}
  catch(e){cover.remove();toast(e&&e.message==="too_big"?"That's over 4 GB — download the videos one by one":"Couldn't prepare the download");}}


/* ======================= VOICE NOTES page — record or upload, name, play with a waveform =======================
   doc: {items:[{id,name,aid|parts,mt,dur,peaks:[0..1],note,added,size}]} */
const VI={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
  stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" stroke="none"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'};
KINDS.voice={coll:"voice",letter:"a",label:"Voice notes",sub:"Record and play voice memos",icon:VI.mic,blank:()=>({items:[]})};LETTER.a="voice";
let VC=null,VREC=null;const VURL={};let VAUD=null,VPLAY=null;
const vnSpeed=()=>{const v=+lsGet("kw2:vspeed");return [1,1.25,1.5,2].includes(v)?v:1;};
async function assetPut(a,blob,type,label,tries=3){for(let t=0;t<tries;t++){try{const r=await a.upload(blob,{type});return r.id;}catch(e){const c=e&&e.code;
  if((c==="store_unavailable"||c==="rate_limited"||c==="upstream_error")&&t<tries-1){await new Promise(r=>setTimeout(r,1200*(t+1)));continue;}
  toast(c==="quota_or_state"?"Storage is full — free some space first":"Couldn't save “"+label+"”"+(c?" ("+c+")":""));return null;}}return null;}
function renderVoice(p,pg,d){if(!Array.isArray(d.items))d.items=[];VC={p,pg,path:pathOf(pg),d};vnStopPlay();
  $("#pbody").innerHTML=`<div class="vnp"><div class="vn-bar" id="vnBar"></div><div id="vnList"></div><p class="md-foot" id="vnFoot"></p></div>`;
  vnBarIdle();vnDraw();
  const box=$(".vnp");box.addEventListener("dragover",e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files"))e.preventDefault();});
  box.addEventListener("drop",e=>{const fs=e.dataTransfer?[...e.dataTransfer.files].filter(f=>/^audio\//.test(f.type)||/\.(m4a|mp3|wav|ogg|opus|webm|aac)$/i.test(f.name)):[];if(!fs.length)return;e.preventDefault();vnUpload(fs);});
  if(JUMP&&JUMP.media){const id=JUMP.media;JUMP=null;requestAnimationFrame(()=>{const r=$(`.vn[data-v="${id}"]`);if(r)flash(r);});}JUMP=null;}
const vchg=()=>{if(!VC)return;save(VC.path);touch(VC.p.id);};
function vnBarIdle(){const b=$("#vnBar");if(!b)return;b.className="vn-bar";
  b.innerHTML=`<button class="vn-rec" id="vnGo">${SVG(VI.mic)}<span><b>Record a voice note</b><small>Uses your microphone</small></span></button><button class="btn btn-outline" id="vnUp">${SVG(VI.up)}Upload audio</button><span style="flex:1"></span>${VC.d.items.length?`<button class="btn btn-ghost" id="vnAll">${SVG(DWI.dl)}<span class="desk-only">Download all</span></button>`:""}`;
  $("#vnGo").onclick=vnRecord;$("#vnUp").onclick=()=>{const i=document.createElement("input");i.type="file";i.multiple=true;i.accept="audio/*,.m4a,.mp3,.wav,.ogg,.opus,.aac,.webm";i.onchange=()=>{if(i.files&&i.files.length)vnUpload([...i.files]);};i.click();};
  const al=$("#vnAll");if(al)al.onclick=vnDownloadAll;}
function vnBars(it){const P=it.peaks&&it.peaks.length?it.peaks:Array.from({length:64},(_,i)=>.25+.2*Math.abs(Math.sin(i*1.7)));return P.map(v=>`<i style="height:${Math.max(8,Math.round(v*100))}%"></i>`).join("");}
function vnDraw(){const L=$("#vnList");if(!L||!VC)return;const its=VC.d.items;
  L.innerHTML=its.length?its.map(it=>`<div class="vn${TMPIMG[it.id]?" up":""}${it.note?" has-note":""}" data-v="${it.id}"><button class="vn-play" data-vp aria-label="Play">${SVG(VI.play)}</button>
      <div class="vn-id"><input class="vn-name" value="${esc(it.name)}" aria-label="Name" spellcheck="false" data-vn><span class="vn-meta">${TMPIMG[it.id]?`<span class="spin"></span>Saving…`:fmtDate(it.added)}</span></div>
      <div class="vn-wave" data-vw title="Click to jump">${vnBars(it)}</div><b class="vn-time" data-vt>${fmtDur(it.dur)||"0:00"}</b>
      <button class="btn btn-ghost vn-sp" data-vs title="Playback speed">${vnSpeed()}×</button><button class="btn btn-ghost btn-icon" data-vm aria-label="Options">${SVG(I.dots)}</button>
      <div class="vn-note" data-vnote data-ph="Add a note…">${esc(it.note||"")}</div></div>`).join("")
    :`<div class="empty"><div>${SVG(VI.mic,"ico")}</div><h2>No voice notes yet</h2><p>Record a thought, a brief for your team or a call summary, and keep it with this project. You can also upload memos from your phone (M4A, MP3, WAV…).</p></div>`;
  $$(".vn",L).forEach(r=>{const it=its.find(x=>x.id===r.dataset.v);
    $("[data-vp]",r).onclick=()=>vnToggle(it);
    $("[data-vw]",r).onclick=e=>{const rc=e.currentTarget.getBoundingClientRect();vnToggle(it,(e.clientX-rc.left)/rc.width);};
    const nm=$("[data-vn]",r);nm.oninput=()=>{it.name=nm.value;vchg();};nm.onkeydown=e=>{if(e.key==="Enter"||e.key==="Escape"){e.preventDefault();nm.blur();}};nm.onblur=()=>{if(!nm.value.trim()){it.name="Voice note";nm.value=it.name;vchg();}};
    const no=$("[data-vnote]",r);editable(no);no.oninput=()=>{it.note=readText(no);vchg();};no.onblur=()=>{if(!(it.note||"").trim()){r.classList.remove("has-note");delete it.note;}};
    $("[data-vs]",r).onclick=()=>{const S=[1,1.25,1.5,2],n=S[(S.indexOf(vnSpeed())+1)%S.length];lsSet("kw2:vspeed",n);$$("[data-vs]").forEach(x=>x.textContent=n+"×");if(VAUD)VAUD.playbackRate=n;};
    $("[data-vm]",r).onclick=e=>menu(e.currentTarget,[{group:it.name||"Voice note"},{k:"rn",label:"Rename",icon:I.edit,run:()=>{nm.focus();nm.select();}},{k:"nt",label:it.note?"Edit note":"Add a note",icon:I.text,run:()=>{r.classList.add("has-note");no.focus();}},{k:"dl",label:"Download",icon:DWI.dl,run:()=>vnDownload(it)},"-",
      {k:"del",label:"Delete voice note",icon:I.trash,danger:true,run:()=>{if(VPLAY===it.id)vnStopPlay();const _i=its.indexOf(it),_vc=VC;its.splice(_i,1);vnDraw();vnBarIdle();vchg();toast("Deleted",{label:"Undo",run:()=>{if(VC!==_vc)return;its.splice(_i,0,it);vnDraw();vchg();}});}}]);});
  vnUsage();}
async function vnUsage(){const f=$("#vnFoot");if(!f)return;const a=await assetsNS();if(!a){f.textContent="Voice notes save only when this page is opened from your Claude account.";return;}if(!VC.d.items.length){f.textContent="";return;}
  const tot=VC.d.items.reduce((s,x)=>s+(x.dur||0),0);f.textContent=`${VC.d.items.length} voice note${VC.d.items.length===1?"":"s"} · ${fmtDur(tot)||"0:00"} in total`;}
/* playback — one player for the page */
async function vnUrl(it){if(TMPIMG[it.id])return TMPIMG[it.id];if(VURL[it.id])return VURL[it.id];let b;
  if(it.b64)b=new Blob(await b64Load(it.b64),{type:it.mt||"audio/webm"});
  else if(it.parts){const n=it.parts.length,bl=new Array(n);let i=0;const w=async()=>{while(i<n){const k=i++;const r=await fetch("/_blob/"+it.parts[k]);if(!r.ok)throw 0;bl[k]=(await r.blob()).slice(4);}};await Promise.all([w(),w(),w()]);b=new Blob(bl,{type:it.mt||"audio/webm"});}
  else{const r=await fetch(it.aid?"/_blob/"+it.aid:it.src);if(!r.ok)throw 0;b=new Blob([await r.blob()],{type:it.mt||"audio/webm"});}
  return VURL[it.id]=URL.createObjectURL(b);}
function vnRow(id){return $(`.vn[data-v="${id}"]`);}
function vnPaint(id,f){const r=vnRow(id);if(!r)return;const bars=$$(".vn-wave i",r),k=Math.round(f*bars.length);bars.forEach((x,i)=>x.classList.toggle("on",i<k));}
function vnStopPlay(){if(VAUD){VAUD.pause();VAUD.src="";}const r=VPLAY&&vnRow(VPLAY);if(r){r.classList.remove("playing");$("[data-vp]",r).innerHTML=SVG(VI.play);vnPaint(VPLAY,0);}VPLAY=null;}
async function vnToggle(it,at){if(TMPIMG[it.id]&&!VAUD){}
  if(VPLAY===it.id&&VAUD&&at==null){if(VAUD.paused)VAUD.play().catch(()=>{});else VAUD.pause();return;}
  if(VPLAY!==it.id){vnStopPlay();VPLAY=it.id;const r=vnRow(it.id);if(r){r.classList.add("playing","loading");}
    let url;try{url=await vnUrl(it);}catch(e){if(r)r.classList.remove("loading","playing");VPLAY=null;toast("Couldn't load that voice note");return;}if(VPLAY!==it.id)return;if(r)r.classList.remove("loading");
    if(!VAUD){VAUD=new Audio();VAUD.preload="auto";}
    const A=VAUD;A.src=url;A.playbackRate=vnSpeed();
    const dur=()=>isFinite(A.duration)&&A.duration?A.duration:(it.dur||0);
    A.ontimeupdate=()=>{if(VPLAY!==it.id)return;const d=dur();vnPaint(it.id,d?A.currentTime/d:0);const t=$(`.vn[data-v="${it.id}"] [data-vt]`);if(t)t.textContent=(fmtDur(A.currentTime)||"0:00")+" / "+fmtDur(d);};
    A.onplay=A.onpause=()=>{const x=vnRow(it.id);if(x)$("[data-vp]",x).innerHTML=SVG(A.paused?VI.play:VI.pause);};
    A.onended=()=>{const x=vnRow(it.id);if(x){$("[data-vp]",x).innerHTML=SVG(VI.play);vnPaint(it.id,0);const t=$("[data-vt]",x);if(t)t.textContent=fmtDur(it.dur);}};
    if(at!=null){A.addEventListener("loadedmetadata",()=>{const d=dur();if(d)A.currentTime=at*d;},{once:true});}
    A.play().catch(()=>{});return;}
  if(at!=null&&VAUD){const d=isFinite(VAUD.duration)&&VAUD.duration?VAUD.duration:it.dur;if(d)VAUD.currentTime=at*d;if(VAUD.paused)VAUD.play().catch(()=>{});}}
addEventListener("hashchange",()=>{vnStopPlay();if(VREC)VREC.cancel();});
/* recording */
function vnBlocked(){dialog(`<h2>Microphone isn't available here</h2><p>Your browser blocked the microphone inside this page. Record with your phone's voice memo app (or your computer's) and use <b>Upload audio</b> — or drop the file onto this page.</p><div class="acts"><button class="btn btn-primary" data-x>OK</button></div>`,d=>{$("[data-x]",d).onclick=closeDlg;});}
async function vnRecord(){if(VREC||!VC)return;const a=await assetsNS();if(!a){toast("Voice notes save only when this page is opened from your Claude account");return;}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){vnBlocked();return;}
  try{const fp=document.featurePolicy||document.permissionsPolicy;if(fp&&fp.allowsFeature&&!fp.allowsFeature("microphone")){vnBlocked();return;}}catch(e){}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});}
  catch(e){const m=(e&&e.message)||"";if(e&&e.name==="NotAllowedError"&&!/policy|system/i.test(m)){toast("Microphone permission was refused");return;}if(e&&e.name==="NotFoundError"){toast("No microphone found");return;}vnBlocked();return;}
  vnStopPlay();const target={p:VC.p,pg:VC.pg,path:VC.path,d:VC.d};
  const mt=["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg;codecs=opus"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||"";
  let rec;try{rec=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:64000}:{});}catch(e){st.getTracks().forEach(t=>t.stop());vnBlocked();return;}
  let ac=null,an=null;try{ac=new AudioContext();an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(st).connect(an);}catch(e){}
  const chunks=[];let acc=0,since=Date.now(),cancelled=false,raf=0;const el=()=>acc+(rec.state==="recording"?Date.now()-since:0);
  const b=$("#vnBar");b.className="vn-bar rec";b.innerHTML=`<span class="rdot"></span><b class="vn-t" id="vnT">0:00</b><canvas class="vn-meter" id="vnM" width="600" height="56"></canvas>
    <button class="btn btn-outline" id="vnPause">${SVG(VI.pause)}Pause</button><button class="btn btn-ghost" id="vnCancel">Cancel</button><button class="btn btn-danger" id="vnStop">${SVG(VI.stop)}Stop &amp; save</button>`;
  const cv=$("#vnM"),g=cv.getContext("2d"),hist=[],buf=new Uint8Array(512);
  const loop=()=>{raf=requestAnimationFrame(loop);const t=$("#vnT");if(t)t.textContent=fmtDur(el()/1000)||"0:00";if(!an||!cv.isConnected)return;
    if(rec.state==="recording"){an.getByteTimeDomainData(buf);let pk=0;for(let i=0;i<buf.length;i++)pk=Math.max(pk,Math.abs(buf[i]-128));hist.push(Math.min(1,pk/90));if(hist.length>120)hist.shift();}
    g.clearRect(0,0,cv.width,cv.height);const w=cv.width/120;hist.forEach((v,i)=>{const h=Math.max(3,v*cv.height);g.fillStyle="#ef4444";g.fillRect(i*w+1,(cv.height-h)/2,Math.max(1,w-2),h);});};loop();
  const done=()=>{cancelAnimationFrame(raf);st.getTracks().forEach(t=>t.stop());if(ac)try{ac.close();}catch(e){}VREC=null;vnBarIdle();};
  $("#vnPause").onclick=()=>{if(rec.state==="recording"){rec.pause();acc+=Date.now()-since;$("#vnPause").innerHTML=SVG(VI.mic)+"Resume";$("#vnBar").classList.add("paused");}else if(rec.state==="paused"){rec.resume();since=Date.now();$("#vnPause").innerHTML=SVG(VI.pause)+"Pause";$("#vnBar").classList.remove("paused");}};
  const cancel=()=>{cancelled=true;if(rec.state!=="inactive")rec.stop();else done();};
  $("#vnCancel").onclick=cancel;$("#vnStop").onclick=()=>{if(rec.state!=="inactive"){if(rec.state==="recording")acc+=Date.now()-since;since=Date.now();rec.stop();}};
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  rec.onstop=async()=>{const secs=acc/1000;done();if(cancelled)return;const type=(rec.mimeType||mt||"audio/webm").split(";")[0],blob=new Blob(chunks,{type});if(!blob.size){toast("Nothing was recorded");return;}
    const n=target.d.items.length+1,now=new Date(),f=new File([blob],"voice."+(type.includes("mp4")?"m4a":"webm"),{type});f._name="Voice note "+n+" - "+now.getDate()+" "+MN[now.getMonth()].slice(0,3)+" "+p2(now.getHours())+":"+p2(now.getMinutes());f._dur=secs;
    vnUpload([f],target);};
  VREC={rec,cancel};rec.start(1000);}
/* saving recordings and uploads */
async function vnPeaks(blob){try{const C=window.AudioContext||window.webkitAudioContext,ac=new C(),buf=await ac.decodeAudioData(await blob.arrayBuffer());try{ac.close();}catch(e){}
  const ch=buf.getChannelData(0),N=72,step=Math.max(1,Math.floor(ch.length/N)),out=[];let mx=0;for(let i=0;i<N;i++){let s=0;const o=i*step;for(let j=0;j<step;j+=8){const v=Math.abs(ch[o+j]||0);if(v>s)s=v;}out.push(s);if(s>mx)mx=s;}
  return{dur:buf.duration,peaks:out.map(v=>Math.round((mx?Math.pow(v/mx,.7):0)*100)/100)};}catch(e){return{};}}
async function vnUpload(files,target){const T=target||(VC&&{p:VC.p,pg:VC.pg,path:VC.path,d:VC.d});if(!T)return;const a=await assetsNS();if(!a){toast("Voice notes save only when this page is opened from your Claude account");return;}const jobs=[];
  for(const f of files){if(!(/^audio\//.test(f.type)||/^video\/webm/.test(f.type)||/\.(m4a|mp3|wav|ogg|opus|webm|aac)$/i.test(f.name))){toast("“"+f.name+"” isn't an audio file");continue;}
    const it={id:uid(),name:f._name||f.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim()||"Voice note",added:Date.now(),size:f.size,mt:f.type||({m4a:"audio/mp4",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",opus:"audio/ogg",aac:"audio/aac",webm:"audio/webm"})[(f.name.split(".").pop()||"").toLowerCase()]||"audio/mpeg"};
    TMPIMG[it.id]=URL.createObjectURL(f);T.d.items.unshift(it);jobs.push([it,f]);}
  if(!jobs.length)return;if(VC&&VC.d===T.d){vnDraw();vnBarIdle();}let nOk=0;
  for(const [it,f] of jobs){const m=await vnPeaks(f);it.dur=(m.dur&&isFinite(m.dur)?m.dur:0)||f._dur||0;if(m.peaks)it.peaks=m.peaks;
    let ok=false;try{it.b64=await b64Parts(a,f);ok=true;}catch(c){toast(upErr(c,it.name));}if(ok)nOk++;
    const url=TMPIMG[it.id];delete TMPIMG[it.id];
    if(!ok){const i=T.d.items.indexOf(it);if(i>=0)T.d.items.splice(i,1);URL.revokeObjectURL(url);}else VURL[it.id]=url;
    save(T.path);touch(T.p.id);if(VC&&VC.d===T.d){vnDraw();vnBarIdle();}}
  if(nOk)toast(nOk===1?"Voice note saved":"Saved "+nOk+" voice notes");}
const AUDEXT={"audio/webm":"webm","audio/mp4":"m4a","audio/mpeg":"mp3","audio/wav":"wav","audio/x-wav":"wav","audio/ogg":"ogg","audio/aac":"aac"};
async function vnFile(it){const u=await vnUrl(it),b=await (await fetch(u)).blob();return{blob:b,ext:AUDEXT[(it.mt||"").split(";")[0]]||"webm"};}
async function vnDownload(it){let f;try{f=await vnFile(it);}catch(e){toast("Couldn't get that voice note");return;}const name=((it.name||"Voice note").replace(/[\\/:*?"<>|]/g,"").trim()||"Voice note");
  if(f.ext==="webm"){savePdf(f.blob,name+".webm","Voice note");return;}
  const z=await zipStore([{name:name+"."+f.ext,blob:f.blob}]);savePdf(z,name+".zip","Voice note");}
async function vnDownloadAll(){if(!VC)return;const its=VC.d.items.filter(i=>!TMPIMG[i.id]);if(!its.length)return;toast("Getting your voice notes ready…");const files=[],used=new Set();
  for(const it of its){try{const f=await vnFile(it);let base=((it.name||"Voice note").replace(/[\\/:*?"<>|]/g,"").trim()||"Voice note"),n=base+"."+f.ext,k=2;while(used.has(n.toLowerCase()))n=base+" ("+(k++)+")."+f.ext;used.add(n.toLowerCase());files.push({name:n,blob:f.blob});}catch(e){}}
  if(!files.length){toast("Couldn't get the voice notes");return;}const z=await zipStore(files);savePdf(z,(VC.p.name+" - "+VC.pg.title).replace(/[\\/:*?"<>|]/g,"").trim()+".zip","Zip file");}
document.addEventListener("keydown",e=>{if(!VC||!$(".vnp")||e.key!==" "||!VPLAY||!VAUD)return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA|SELECT|BUTTON/.test(a.tagName)))return;e.preventDefault();if(VAUD.paused)VAUD.play().catch(()=>{});else VAUD.pause();});


/* ---- Drawing sheet (v54) ---- */
/* ======================= DRAWING — free sketch sheets, not inside a project =======================
   S.meta.drawings=[{id,title}]; each sheet is doc draw/<id> = {items:[...],bg,view}
   items: pen|hl {pts:[x,y,x,y…],c,sw} · line|arrow {x1,y1,x2,y2,c,sw} · rect|ell {x,y,w,h,c,sw,fill} · text {x,y,text,fs,c,f} · img {x,y,w,h,aid|src} */
const DWI={select:MI.select,hand:MI.hand,laser:'<circle cx="12" cy="12" r="2.6" fill="currentColor"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  pen:'<path d="M4 20c2.6 0 3.6-.9 4.6-2.6L18.2 7.8a2.1 2.1 0 0 0-3-3L5.6 14.4C4 16 4 17.4 4 20z"/><path d="m13.6 6.4 3 3"/>',
  hl:'<path d="m9 11-5 5v4h4l5-5"/><path d="m9 11 6-6 4 4-6 6z"/><path d="M14 20h6"/>',
  eraser:'<path d="M7 21h13"/><path d="M5.5 15.5 14.6 6.4a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 19H8.5z"/><path d="m10 11 5 5"/>',
  line:'<path d="M5 19 19 5"/>',arrow:'<path d="M5 19 19 5M10 5h9v9"/>',rect:'<rect x="4" y="5" width="16" height="14" rx="2"/>',ell:'<ellipse cx="12" cy="12" rx="9" ry="7"/>',
  text:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',group:'<rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke-dasharray="3 2.6"/><rect x="6.5" y="6.5" width="6" height="6" rx="1.2"/><rect x="11.5" y="11.5" width="6" height="6" rx="1.2"/>',ungroup:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',bg:'<circle cx="7" cy="7" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="17" cy="7" r="1"/><circle cx="7" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="17" cy="12" r="1"/><circle cx="7" cy="17" r="1"/><circle cx="12" cy="17" r="1"/><circle cx="17" cy="17" r="1"/>',
  front:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',back:'<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M8 16v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-3"/>'};
const DTOOLS=[["select","Select","V"],["hand","Move around","H"],["laser","Presenter pointer: point at things while you explain (nothing is drawn)","K"],"-",["pen","Pen","P"],["hl","Highlighter","M"],["eraser","Eraser","E"],"-",["line","Line","L"],["arrow","Arrow","A"],["rect","Rectangle","R"],["ell","Circle","O"],["text","Text","T"]];
const DPAL=["#18181b","#71717a","#dc2626","#ea580c","#eab308","#16a34a","#2563eb","#7c3aed","#db2777","#ffffff"];
const DSIZES=[2,4,7,12],DFS=[16,24,36,56],DBGS=[["dots","Dots"],["grid","Grid"],["lines","Lines"],["none","Plain"]];
const DFONT={sans:"Inter, system-ui, sans-serif",hand:"Caveat, cursive"};
let DW=null,DG=null,DCLIP=null,DSPACE=false;
const DUI=(()=>{const v=lsGet("kw2:drawui")||{};return{tool:v.tool||"pen",c:v.c||"#18181b",sw:v.sw||4,fs:v.fs||24,fill:!!v.fill,font:v.font||"sans",emode:v.emode==="whole"?"whole":"part",last:v.last||null};})();
const saveDUI=()=>lsSet("kw2:drawui",DUI);
function drawList(){if(!Array.isArray(S.meta.drawings))S.meta.drawings=[];return S.meta.drawings;}
const r1=v=>Math.round(v*10)/10;
function dPath(P){const n=P.length/2;if(n<2)return `M${P[0]} ${P[1]}l.01 0`;let s=`M${P[0]} ${P[1]}`;if(n===2)return s+`L${P[2]} ${P[3]}`;
  for(let i=1;i<n-1;i++){const x=P[i*2],y=P[i*2+1];s+=`Q${x} ${y} ${r1((x+P[i*2+2])/2)} ${r1((y+P[i*2+3])/2)}`;}return s+`L${P[n*2-2]} ${P[n*2-1]}`;}
function dHead(x1,y1,x2,y2,sw){const a=Math.atan2(y2-y1,x2-x1),L=Math.max(12,sw*3.4);return `M${r1(x2-L*Math.cos(a-.45))} ${r1(y2-L*Math.sin(a-.45))}L${x2} ${y2}L${r1(x2-L*Math.cos(a+.45))} ${r1(y2-L*Math.sin(a+.45))}`;}
const nb=it=>({x:Math.min(it.x,it.x+it.w),y:Math.min(it.y,it.y+it.h),w:Math.abs(it.w),h:Math.abs(it.h)});
function dSVG(it){const c=esc(it.c||"#18181b"),st=`stroke="${c}" stroke-width="${it.sw}" stroke-linecap="round" stroke-linejoin="round"`;
  switch(it.t){
    case "pen":return `<path data-i="${it.id}" d="${dPath(it.pts)}" fill="none" ${st}/>`;
    case "hl":return `<path data-i="${it.id}" d="${dPath(it.pts)}" fill="none" ${st} stroke-opacity=".36"/>`;
    case "line":return `<path data-i="${it.id}" d="M${it.x1} ${it.y1}L${it.x2} ${it.y2}" fill="none" ${st}/>`;
    case "arrow":return `<g data-i="${it.id}"><path d="M${it.x1} ${it.y1}L${it.x2} ${it.y2}" fill="none" ${st}/><path d="${dHead(it.x1,it.y1,it.x2,it.y2,it.sw)}" fill="none" ${st}/></g>`;
    case "rect":{const b=nb(it);return `<rect data-i="${it.id}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${Math.min(10,b.w/4,b.h/4)}" fill="${it.fill?c:"none"}" fill-opacity=".16" ${st}/>`;}
    case "ell":{const b=nb(it);return `<ellipse data-i="${it.id}" cx="${b.x+b.w/2}" cy="${b.y+b.h/2}" rx="${b.w/2}" ry="${b.h/2}" fill="${it.fill?c:"none"}" fill-opacity=".16" ${st}/>`;}
    case "text":return `<text data-i="${it.id}" x="${it.x}" y="${it.y+it.fs}" font-size="${it.fs}" fill="${c}" font-family="${DFONT[it.f]||DFONT.sans}" font-weight="${it.f==="hand"?600:500}" style="white-space:pre">${String(it.text).split("\n").map((l,i)=>`<tspan x="${it.x}"${i?` dy="1.25em"`:""}>${esc(l)||" "}</tspan>`).join("")}</text>`;
    case "img":{const src=imgSrc(it);return `<g data-i="${it.id}">${src?`<image href="${esc(src)}" x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" preserveAspectRatio="none"/>`:""}${!src||TMPIMG[it.id]?`<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" fill="#f4f4f5" fill-opacity="${src?.5:1}" stroke="#d4d4d8"/>`:""}</g>`;}}
  return "";}
function dBox(it){
  if(it.pts){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<it.pts.length;i+=2){const x=it.pts[i],y=it.pts[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}const h=it.sw/2;return{x:x0-h,y:y0-h,w:x1-x0+2*h,h:y1-y0+2*h};}
  if("x1" in it){const h=it.sw/2+(it.t==="arrow"?it.sw*2:0);return{x:Math.min(it.x1,it.x2)-h,y:Math.min(it.y1,it.y2)-h,w:Math.abs(it.x2-it.x1)+2*h,h:Math.abs(it.y2-it.y1)+2*h};}
  if(it.t==="text"){const el=DW&&$(`#dworld [data-i="${it.id}"]`);if(el){try{const b=el.getBBox();if(b.width||b.height)return{x:b.x,y:b.y,w:b.width,h:b.height};}catch(e){}}const L=String(it.text).split("\n");return{x:it.x,y:it.y,w:Math.max(...L.map(l=>l.length))*it.fs*.55,h:L.length*it.fs*1.25};}
  const b=nb(it);if(it.t==="rect"||it.t==="ell"){const h=it.sw/2;return{x:b.x-h,y:b.y-h,w:b.w+2*h,h:b.h+2*h};}return b;}
function segD(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(ax+t*dx-px,ay+t*dy-py);}
function dHit(it,x,y,tol){
  if(it.pts){const r=it.sw/2+tol,P=it.pts;if(P.length===2)return Math.hypot(P[0]-x,P[1]-y)<=r;for(let i=0;i<P.length-2;i+=2)if(segD(x,y,P[i],P[i+1],P[i+2],P[i+3])<=r)return true;return false;}
  if("x1" in it)return segD(x,y,it.x1,it.y1,it.x2,it.y2)<=it.sw/2+tol;
  if(it.t==="rect"){const b=nb(it),r=it.sw/2+tol,inn=x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h;if(it.fill&&inn)return true;if(x<b.x-r||x>b.x+b.w+r||y<b.y-r||y>b.y+b.h+r)return false;return Math.min(Math.abs(x-b.x),Math.abs(x-b.x-b.w),Math.abs(y-b.y),Math.abs(y-b.y-b.h))<=r;}
  if(it.t==="ell"){const b=nb(it),rx=b.w/2||1,ry=b.h/2||1,k=Math.hypot((x-b.x-rx)/rx,(y-b.y-ry)/ry);if(it.fill&&k<=1)return true;return Math.abs(k-1)*Math.min(rx,ry)<=it.sw/2+tol;}
  const b=dBox(it);return x>=b.x-tol&&x<=b.x+b.w+tol&&y>=b.y-tol&&y<=b.y+b.h+tol;}
function dTop(x,y,tol){const a=DW.d.items;for(let i=a.length-1;i>=0;i--)if(dHit(a[i],x,y,tol))return a[i];return null;}
function dMove(it,dx,dy){if(it.pts){for(let i=0;i<it.pts.length;i+=2){it.pts[i]=r1(it.pts[i]+dx);it.pts[i+1]=r1(it.pts[i+1]+dy);}}else if("x1" in it){it.x1=r1(it.x1+dx);it.y1=r1(it.y1+dy);it.x2=r1(it.x2+dx);it.y2=r1(it.y2+dy);}else{it.x=r1(it.x+dx);it.y=r1(it.y+dy);}}
function dScale(it,o,ox,oy,s){const X=v=>r1(ox+(v-ox)*s),Y=v=>r1(oy+(v-oy)*s);
  if(o.pts)it.pts=o.pts.map((v,i)=>i%2?Y(v):X(v));else if("x1" in o){it.x1=X(o.x1);it.y1=Y(o.y1);it.x2=X(o.x2);it.y2=Y(o.y2);}
  else if(o.t==="text"){it.x=X(o.x);it.y=Y(o.y);it.fs=Math.max(6,Math.round(o.fs*s*10)/10);}else{it.x=X(o.x);it.y=Y(o.y);it.w=r1(o.w*s);it.h=r1(o.h*s);}}
const dItem=id=>DW.d.items.find(x=>x.id===id);
const dEl=id=>$(`#dworld [data-i="${id}"]`);
function dRedraw(it){const el=dEl(it.id),t=document.createElementNS("http://www.w3.org/2000/svg","g");t.innerHTML=dSVG(it);const n=t.firstElementChild;if(!n)return;if(el)el.replaceWith(n);else $("#dworld").appendChild(n);}
function dDrawAll(){$("#dworld").innerHTML=DW.d.items.map(dSVG).join("");dEmpty();}
const dEmpty=()=>{const e=$("#dwEmpty");if(e)e.hidden=!!DW.d.items.length;};
const dSave=()=>{save(DW.path);dEmpty();};
const toWD=(cx,cy)=>{const r=$("#dw").getBoundingClientRect(),v=DW.d.view;return{x:(cx-r.left-v.x)/v.z,y:(cy-r.top-v.y)/v.z};};

async function renderDraw(){
  const L=drawList();let sh=L.find(x=>x.id===view.drawId)||L.find(x=>x.id===DUI.last)||L[0];
  if(!sh){H.mute=true;sh={id:uid(),title:"Sheet 1"};L.push(sh);saveMeta();H.mute=false;H.base["app/meta"]=H.cur("app/meta");renderSide();}
  const path="draw/"+sh.id;view.path=path;view.drawId=sh.id;DUI.last=sh.id;saveDUI();
  $("#panel").innerHTML=topBar(`<a data-go="draw">Drawing</a><span class="muted">/</span><b>${esc(sh.title)}</b>`)+`<div class="ptabs dtabs" role="tablist">${L.map(x=>`<button class="ptab${x===sh?" on":""}" data-sheet="${x.id}" role="tab" aria-selected="${x===sh}" title="Double-click to rename">${SVG(DWI.pen)}<span>${esc(x.title)}</span>${sheetProjs(x.id).length?`<small class="dlink" title="Also a page in ${esc(sheetProjs(x.id).map(p=>p.name).join(", "))}">${esc(sheetProjs(x.id)[0].name)}${sheetProjs(x.id).length>1?" +"+(sheetProjs(x.id).length-1):""}</small>`:""}</button>`).join("")}
    <button class="ptab-add" id="addSheet">${SVG(I.plus)}New sheet</button><span class="spacer"></span>
    <button class="btn btn-ghost" id="dBg" title="Background">${SVG(DWI.bg)}<span class="tl desk-only">Background</span></button><button class="btn btn-outline" id="dPng" title="Download as a PNG image">${SVG(DWI.dl)}<span class="desk-only">Download PNG</span></button><button class="btn btn-ghost btn-icon" id="shMenu" aria-label="Sheet options" title="Sheet options">${SVG(I.dots)}</button></div>
    <div class="body" id="pbody"><div class="loading">Opening…</div></div>`;
  wireTop();
  $$("[data-sheet]").forEach(b=>{b.onclick=()=>{if(b.dataset.sheet!==sh.id)go("draw-"+b.dataset.sheet);};b.ondblclick=()=>sheetRename(L.find(x=>x.id===b.dataset.sheet));});
  $("#addSheet").onclick=()=>{const id=uid();L.push({id,title:"Sheet "+(L.length+1)});saveMeta();go("draw-"+id);};
  $("#shMenu").onclick=e=>menu(e.currentTarget,[{k:"rn",label:"Rename sheet",icon:I.edit,run:()=>sheetRename(sh)},{k:"ap",label:sheetProjs(sh.id).length?"Projects: add or remove…":"Add to a project…",icon:I.home,sub:sheetProjs(sh.id).length?"In "+sheetProjs(sh.id).map(p=>p.name).join(", "):"Shows up there as a page",run:()=>sheetToProject($("#shMenu"),sh)},{k:"dup",label:"Duplicate sheet",icon:I.copy,run:()=>sheetDup(sh)},{k:"png",label:"Download PNG",icon:DWI.dl,run:dPng},"-",
    {k:"clr",label:"Clear this sheet",icon:DWI.eraser,run:()=>{if(!DW||!DW.d.items.length)return;confirmDlg("Clear this sheet?","Everything on “"+sh.title+"” will be removed. You can undo it.","Clear",()=>{DW.d.items=[];DW.sel.clear();dDrawAll();dSel();dSave();});}},
    {k:"del",label:"Delete sheet",icon:I.trash,danger:true,run:()=>{const ps=sheetProjs(sh.id);confirmDlg(ps.length?"Remove from Drawing?":"Delete this sheet?",ps.length?"“"+sh.title+"” stays as a page in "+ps.map(p=>p.name).join(", ")+". It's only taken out of this list.":"“"+sh.title+"” and everything drawn on it will be deleted. You can undo it right after.",ps.length?"Remove":"Delete",()=>{const i=L.indexOf(sh);L.splice(i,1);saveMeta();if(!ps.length)delDoc(path);const nx=L[Math.max(0,i-1)];go(nx?"draw-"+nx.id:"draw");});}}]);
  $("#dBg").onclick=e=>dBgMenu(e.currentTarget);
  $("#dPng").onclick=dPng;
  let d=await getDoc(path);if(view.path!==path)return;
  if(!d){d=S.docs[path]={items:[],bg:"dots",view:{x:0,y:0,z:1},viewSet:true};H.base[path]=JSON.stringify(d);}
  dMount(sh,path,d,false);}
/* a sketch sheet shown as a page inside a project (same sheet as in Drawing) */
function renderSketch(p,pg,d){const sh=drawList().find(x=>x.id===pg.id)||{id:pg.id,title:pg.title};dMount(sh,pathOf(pg),d,true);if(innerWidth<860&&d.items.length&&!d.lock)requestAnimationFrame(dFitPhone);}
/* phone: show the whole drawing when a sheet opens (the view is only saved with the next change) */
function dFitPhone(){if(!DW||!$("#dw")||!DW.d.items.length)return;const r=$("#dw").getBoundingClientRect(),v=DW.d.view,B=dUnion(DW.d.items);if(r.width<50)return;
  const z=Math.max(.1,Math.min(1,Math.min((r.width-28)/Math.max(B.w,1),(r.height-230)/Math.max(B.h,1))));v.z=z;v.x=(r.width-B.w*z)/2-B.x*z;v.y=(r.height-B.h*z)/2-B.y*z+26;dView();}
function dBgMenu(btn){menu(btn,DBGS.map(([k,l])=>({k,label:l+((DW&&DW.d.bg||"dots")===k?"  ✓":""),run:()=>{if(!DW)return;DW.d.bg=k;$("#dw").className=$("#dw").className.replace(/bg-\w+/,"bg-"+k);dView();dSave();}})));}
const sheetProjs=id=>S.meta.projects.filter(p=>p.pages.some(x=>x.kind==="drawing"&&x.id===id));
function sheetToProject(anchor,sh){const L=live();if(!L.length){toast("Make a project first");return;}const add=L.filter(p=>!p.pages.some(x=>x.id===sh.id)),rm=sheetProjs(sh.id);
  menu(anchor,[...(add.length?[{group:"Add “"+sh.title+"” to"},...add.map(p=>({k:"a"+p.id,label:p.name,icon:I.home,run:()=>{p.pages.push({id:sh.id,kind:"drawing",title:sh.title});p.open=true;touch(p.id);renderSide();toast("Added to "+p.name+" as a page");if(DW&&DW.sh===sh)renderPanel();}}))]:[]),
    ...(rm.length?[...(add.length?["-"]:[]),{group:"Remove from"},...rm.map(p=>({k:"r"+p.id,label:p.name,sub:"The sheet stays in Drawing",icon:I.x,run:()=>removeSheetPage(p,p.pages.find(x=>x.kind==="drawing"&&x.id===sh.id))}))]:[])]);}
/* take a sketch page out of a project; the sheet itself stays in Drawing */
function removeSheetPage(p,pg){const i=p.pages.indexOf(pg);if(i<0)return;p.pages.splice(i,1);if(!drawList().some(x=>x.id===pg.id))drawList().push({id:pg.id,title:pg.title});touch(p.id);
  toastUndo("Removed from "+p.name+" · still in Drawing");if(view.pg===pg){const nx=p.pages[Math.min(i,p.pages.length-1)];go(nx?hashOf(p,nx):"p-"+p.id);}else refresh();}
function dMount(sh,path,d,inProj){
  if(!Array.isArray(d.items))d.items=[];if(!d.view)d.view={x:0,y:0,z:1};
  DW={sh,path,d,sel:new Set(),pt:new Map(),edit:null,inProj};DG=null;
  $("#pbody").innerHTML=`<div class="dw bg-${d.bg||"dots"} tool-${DUI.tool}${d.lock?" dlock":""}" id="dw"><svg id="dsv" xmlns="http://www.w3.org/2000/svg"><g id="dvp"><g id="dworld"></g><g id="dlive"></g><g id="dlas" class="dlas"></g></g></svg><div class="dlasdot" id="dlasdot" hidden></div>
    <div class="marq" id="dmarq" hidden></div><div class="dselbox" id="dselbox" hidden><span class="rs nw" data-dh="nw"></span><span class="rs ne" data-dh="ne"></span><span class="rs sw" data-dh="sw"></span><span class="rs se" data-dh="se"></span></div>
    <div class="dsbar" id="dsbar" hidden><button class="btn btn-ghost" data-sa="group" title="Group: they move and resize together (${KEY}G)">${SVG(DWI.group)}Group</button><button class="btn btn-ghost" data-sa="ungroup" title="Ungroup (${KEY}Shift+G)">${SVG(DWI.ungroup)}Ungroup</button><button class="btn btn-ghost btn-icon" data-sa="dup" title="Duplicate (${KEY}D)">${SVG(I.copy)}</button><button class="btn btn-ghost btn-icon" data-sa="front" title="Bring to front">${SVG(DWI.front)}</button><button class="btn btn-ghost btn-icon" data-sa="back" title="Send to back">${SVG(DWI.back)}</button><button class="btn btn-ghost btn-icon" data-sa="del" title="Delete" style="color:var(--danger)">${SVG(I.trash)}</button></div>
    <div class="dercur" id="dercur" hidden></div><div class="dstyle" id="dstyle"></div>
    <div class="dw-empty" id="dwEmpty"><div>${SVG(DWI.pen,"ico")}<h3>A free sketch space</h3><p>Pick a pen and draw anywhere. Add arrows, shapes, text and pictures to explain an idea. Paste or drop an image to draw on it.</p></div></div>
    <div class="tool dtool" id="dtool">${DTOOLS.map(t=>t==="-"?`<span class="vsep"></span>`:`<button class="btn btn-ghost btn-icon${DUI.tool===t[0]?" on":""}" data-dt="${t[0]}" title="${t[1]} (${t[2]})" aria-label="${t[1]}">${SVG(DWI[t[0]])}</button>`).join("")}
      <button class="btn btn-ghost btn-icon" id="dImg" title="Picture (or paste / drop one)" aria-label="Add a picture">${SVG(I.image)}</button><span class="vsep"></span>
      <button class="btn btn-ghost btn-icon" id="dzOut" title="Zoom out" aria-label="Zoom out">${SVG(I.minus)}</button><span class="zl" id="dzl"></span><button class="btn btn-ghost btn-icon" id="dzIn" title="Zoom in" aria-label="Zoom in">${SVG(I.plus)}</button><button class="btn btn-ghost btn-icon" id="dzFit" title="Fit drawing to screen" aria-label="Fit to screen">${SVG(I.fit)}</button><span class="vsep"></span><button class="btn btn-ghost btn-icon${d.lock?" on":""}" id="dLock" data-dlok title="${d.lock?"Unlock the sheet":"Lock the sheet: nothing can be drawn, moved or zoomed"}" aria-label="${d.lock?"Unlock the sheet":"Lock the sheet"}" aria-pressed="${!!d.lock}">${SVG(EI.lock)}</button></div>
    ${inProj?`<div class="dtop"><button class="btn btn-outline btn-icon" id="dBg2" title="Background" aria-label="Background">${SVG(DWI.bg)}</button><button class="btn btn-outline" id="dPng2" title="Download as a PNG image">${SVG(DWI.dl)}<span class="desk-only">PNG</span></button></div>`:""}</div>`;
  if(inProj){$("#dBg2").onclick=e=>dBgMenu(e.currentTarget);$("#dPng2").onclick=dPng;$("#dPng2").setAttribute("data-dlok","");}
  dLockWire();dDrawAll();dView();dStyle();dWire();
  if(d.items.length&&!d.viewSet)requestAnimationFrame(dFit);
}
/* lock the sheet: d.lock = nothing can change and the view stays in place (PNG download still works) */
function dLockWire(){const W=$("#dw");if(!W)return;
  const stop=e=>{if(!DW||!DW.d.lock||(e.target.closest&&e.target.closest("[data-dlok]")))return;e.stopImmediatePropagation();e.stopPropagation();if(e.type!=="wheel")e.preventDefault();};
  ["pointerdown","pointermove","pointerup","mousedown","click","dblclick","wheel","drop","dragover","contextmenu","touchstart"].forEach(t=>W.addEventListener(t,stop,{capture:true,passive:false}));
  $("#dLock").onclick=()=>{const d=DW.d;if(DW.edit&&DW.edit.done)DW.edit.done();DW.sel.clear();DG=null;
    if(d.lock)delete d.lock;else{d.lock=true;d.viewSet=true;}const on=!!d.lock,b=$("#dLock");
    W.classList.toggle("dlock",on);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.title=on?"Unlock the sheet":"Lock the sheet: nothing can be drawn, moved or zoomed";b.setAttribute("aria-label",on?"Unlock the sheet":"Lock the sheet");
    dSel();dStyle();save(DW.path,300);toast(on?"Sheet locked: nothing can change, it stays in place":"Sheet unlocked");};}
function sheetRename(sh){if(!sh)return;renameDlg("Rename sheet",sh.title,v=>{sh.title=v;sheetProjs(sh.id).forEach(p=>p.pages.forEach(x=>{if(x.id===sh.id&&x.kind==="drawing")x.title=v;}));saveMeta();renderSide();if(DW&&DW.sh===sh){$$(`[data-sheet="${sh.id}"] span`).forEach(s=>s.textContent=v);const b=$(".crumbs b");if(b)b.textContent=v;}else route();});}
async function sheetDup(sh){const L=drawList(),src=await getDoc("draw/"+sh.id),id=uid();L.splice(L.indexOf(sh)+1,0,{id,title:sh.title+" copy"});S.docs["draw/"+id]=src?clone(src):{items:[],bg:"dots",view:{x:0,y:0,z:1}};H.known("draw/"+id,null);save("draw/"+id);saveMeta();go("draw-"+id);}
function dView(){if(!DW||!$("#dw"))return;const v=DW.d.view,w=$("#dw");$("#dvp").setAttribute("transform",`translate(${r1(v.x)} ${r1(v.y)}) scale(${v.z})`);
  const g=(DW.d.bg==="lines"?32:24)*v.z;w.style.backgroundSize=DW.d.bg==="grid"?`${g}px ${g}px, ${g}px ${g}px`:`${g}px ${g}px`;w.style.backgroundPosition=DW.d.bg==="grid"?`${v.x}px ${v.y}px, ${v.x}px ${v.y}px`:`${v.x}px ${v.y}px`;
  $("#dzl").textContent=Math.round(v.z*100)+"%";dSel(true);if(DW.edit)DW.edit.place();}
let dvT;const dViewSave=()=>{DW.d.viewSet=true;clearTimeout(dvT);const p=DW.path;dvT=setTimeout(()=>save(p,600),400);};
function dZoom(f,cx,cy){const v=DW.d.view,r=$("#dw").getBoundingClientRect();if(cx==null){cx=r.left+r.width/2;cy=r.top+r.height/2;}const z=Math.max(.1,Math.min(8,v.z*f)),wx=(cx-r.left-v.x)/v.z,wy=(cy-r.top-v.y)/v.z;v.x=cx-r.left-wx*z;v.y=cy-r.top-wy*z;v.z=z;dView();dViewSave();}
function dFit(){if(!DW)return;const r=$("#dw").getBoundingClientRect(),v=DW.d.view;if(!DW.d.items.length){v.x=0;v.y=0;v.z=1;dView();dViewSave();return;}const B=dUnion(DW.d.items);
  const z=Math.max(.1,Math.min(2,Math.min((r.width-120)/Math.max(B.w,1),(r.height-200)/Math.max(B.h,1))));v.z=z;v.x=(r.width-B.w*z)/2-B.x*z;v.y=(r.height-B.h*z)/2-B.y*z+20;dView();dViewSave();}
function dUnion(list){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;list.forEach(it=>{const b=dBox(it);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h);});return{x:x0,y:y0,w:x1-x0,h:y1-y0};}
const dSelItems=()=>DW.d.items.filter(it=>DW.sel.has(it.id));
function dSel(placeOnly){if(!DW||!$("#dselbox"))return;const box=$("#dselbox"),bar=$("#dsbar"),its=dSelItems();
  if(!its.length||DUI.tool!=="select"){box.hidden=bar.hidden=true;if(!placeOnly)dStyle();return;}
  const B=dUnion(its),v=DW.d.view,P=6,x=B.x*v.z+v.x-P,y=B.y*v.z+v.y-P,w=B.w*v.z+2*P,h=B.h*v.z+2*P;
  Object.assign(box.style,{left:x+"px",top:y+"px",width:w+"px",height:h+"px"});box.hidden=false;
  const gs=new Set(its.map(i=>i.g||"·"+i.id)),grouped=its.some(i=>i.g);box.classList.toggle("grp",grouped&&gs.size===1);
  $('[data-sa="group"]',bar).hidden=gs.size<2;$('[data-sa="ungroup"]',bar).hidden=!grouped;
  const W=$("#dw").clientWidth;bar.hidden=!!DG&&(DG.k==="move"||DG.k==="scale");bar.style.left=Math.max(90,Math.min(W-90,x+w/2))+"px";bar.style.top=(y>52?y-46:y+h+10)+"px";
  if(!placeOnly)dStyle();}
/* colors and sizes for the tool in hand (or for what is selected) */
function dStyle(){const el=$("#dstyle");if(!el)return;const t=DUI.tool,its=t==="select"?dSelItems():[];
  if(t==="hand"||t==="laser"||(t==="select"&&!its.length)){el.hidden=true;return;}el.hidden=false;
  const hasTxt=t==="text"||its.some(i=>i.t==="text"),hasStroke=["pen","hl","eraser","line","arrow","rect","ell"].includes(t)||its.some(i=>i.t!=="text"&&i.t!=="img"),hasShape=t==="rect"||t==="ell"||its.some(i=>i.t==="rect"||i.t==="ell");
  const cur=its[0]||null,c=cur&&cur.c?cur.c:DUI.c,sw=cur&&cur.sw?(cur.t==="hl"?cur.sw/4:cur.sw):DUI.sw,fs=cur&&cur.t==="text"?cur.fs:DUI.fs,fill=cur&&(cur.t==="rect"||cur.t==="ell")?!!cur.fill:DUI.fill,font=cur&&cur.t==="text"?cur.f||"sans":DUI.font;
  el.innerHTML=(t==="eraser"?"":`<span class="lb">Color</span><div class="dcols">${DPAL.map(x=>`<button class="dcol${x===c?" on":""}" data-dc="${x}" style="background:${x}" aria-label="Color ${x}"></button>`).join("")}</div>`)+
    (hasStroke?`<span class="lb">${t==="eraser"?"Eraser size":"Thickness"}</span><div class="dszs">${DSIZES.map(s=>`<button class="${s===sw?"on":""}" data-ds="${s}" title="${s}px" aria-label="Thickness ${s}"><i style="width:${Math.min(20,s*(t==="eraser"?1.6:1)+2)}px;height:${Math.min(20,s*(t==="eraser"?1.6:1)+2)}px"></i></button>`).join("")}</div>`:"")+
    (t==="eraser"?`<span class="lb">Erase</span><div class="dseg"><button class="${DUI.emode==="part"?"on":""}" data-dem="part" title="Erase only where you rub">Part</button><button class="${DUI.emode==="whole"?"on":""}" data-dem="whole" title="Remove a whole line or shape with one touch">Whole</button></div>`:"")+
    (hasShape?`<div class="dseg"><button class="${fill?"":"on"}" data-df="0">Outline</button><button class="${fill?"on":""}" data-df="1">Filled</button></div>`:"")+
    (hasTxt?`<span class="lb">Text</span><div class="dszs">${DFS.map(s=>`<button class="${s===fs?"on":""}" data-dfs="${s}" aria-label="Text size ${s}"><b>${s}</b></button>`).join("")}</div><div class="dseg"><button class="${font==="sans"?"on":""}" data-dfo="sans">Clean</button><button class="${font==="hand"?"on":""}" data-dfo="hand" style="font-family:Caveat,cursive;font-size:16px">Handwritten</button></div>`:"");
  const apply=(k,val)=>{DUI[k]=val;saveDUI();if(its.length){its.forEach(it=>{if(k==="c"&&it.t!=="img")it.c=val;if(k==="sw"&&it.sw!=null&&it.t!=="text")it.sw=it.t==="hl"?val*4:val;if(k==="fs"&&it.t==="text")it.fs=val;if(k==="fill"&&(it.t==="rect"||it.t==="ell"))it.fill=val;if(k==="font"&&it.t==="text")it.f=val;dRedraw(it);});dSave();dSel();}else dStyle();};
  $$("[data-dc]",el).forEach(b=>b.onclick=()=>apply("c",b.dataset.dc));$$("[data-ds]",el).forEach(b=>b.onclick=()=>apply("sw",+b.dataset.ds));
  $$("[data-df]",el).forEach(b=>b.onclick=()=>apply("fill",b.dataset.df==="1"));$$("[data-dfs]",el).forEach(b=>b.onclick=()=>apply("fs",+b.dataset.dfs));$$("[data-dfo]",el).forEach(b=>b.onclick=()=>apply("font",b.dataset.dfo));
  $$("[data-dem]",el).forEach(b=>b.onclick=()=>{DUI.emode=b.dataset.dem;saveDUI();dStyle();});}
function dTool(t){if(DW&&DW.edit)DW.edit.ta.blur();DUI.tool=t;saveDUI();const w=$("#dw");if(!w)return;w.className=w.className.replace(/tool-\w+/,"tool-"+t);$$("[data-dt]").forEach(b=>b.classList.toggle("on",b.dataset.dt===t));if(t!=="select")DW.sel.clear();$("#dercur").hidden=true;$("#dlasdot").hidden=true;dSel();}
function dWire(){const W=$("#dw");
  $$("[data-dt]").forEach(b=>b.onclick=()=>dTool(b.dataset.dt));
  $("#dImg").onclick=()=>pickImage(f=>dAddImage(f));
  $("#dzIn").onclick=()=>dZoom(1.25);$("#dzOut").onclick=()=>dZoom(.8);$("#dzFit").onclick=dFit;
  $$("[data-sa]").forEach(b=>{b.onpointerdown=e=>e.stopPropagation();b.onclick=()=>dSelAct(b.dataset.sa);});
  W.addEventListener("pointerdown",dDown);W.addEventListener("pointermove",dMoveP);W.addEventListener("pointerup",dUp);W.addEventListener("pointercancel",dUp);
  W.addEventListener("pointerleave",()=>{$("#dercur").hidden=true;$("#dlasdot").hidden=true;});
  W.addEventListener("wheel",e=>{if(e.target.closest(".dstyle,.dtool"))return;e.preventDefault();if(e.ctrlKey||e.metaKey)dZoom(Math.exp(-Math.max(-50,Math.min(50,e.deltaY))*.01),e.clientX,e.clientY);else{const v=DW.d.view;v.x-=e.deltaX;v.y-=e.deltaY;dView();dViewSave();}},{passive:false});
  W.addEventListener("dblclick",e=>{if(DUI.tool!=="select"||e.target.closest(".dstyle,.dtool,.dsbar"))return;const p=toWD(e.clientX,e.clientY),it=dTop(p.x,p.y,6/DW.d.view.z);if(it&&it.t==="text"){DW.sel.clear();dSel();dText(it,false);}});
  W.addEventListener("dragover",e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes("Files"))e.preventDefault();});
  W.addEventListener("drop",e=>{const f=e.dataTransfer&&[...e.dataTransfer.files].find(f=>f.type.startsWith("image/"));if(!f)return;e.preventDefault();dAddImage(f,toWD(e.clientX,e.clientY));});
  W.addEventListener("contextmenu",e=>{if(!e.target.closest(".dstyle,.dtool"))e.preventDefault();});}
function dCancelLive(){if(DG&&(DG.k==="pen"||DG.k==="shape"))$("#dlive").innerHTML="";if(DG&&DG.k==="marq")$("#dmarq").hidden=true;DG=null;}
function dDown(e){if(!DW||e.target.closest(".dstyle,.dtool,.dsbar,.dtext-ed"))return;e.preventDefault();
  if(DW.edit){DW.edit.ta.blur();if(DUI.tool==="text")return;}
  const W=$("#dw");try{W.setPointerCapture(e.pointerId);}catch(_){}DW.pt.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(DW.pt.size===2){const keep=DG&&(DG.k==="move"||DG.k==="scale"||DG.k==="erase")&&DG.moved;if(!keep){dCancelLive();const [a,b]=[...DW.pt.values()];DG={k:"pinch",d0:Math.hypot(a.x-b.x,a.y-b.y)||1,c0:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},v0:{...DW.d.view}};}return;}
  if(DW.pt.size>2||e.button===2)return;
  const v=DW.d.view,p=toWD(e.clientX,e.clientY),t=DUI.tool;
  if(e.button===1||t==="hand"||DSPACE){DG={k:"pan",sx:e.clientX,sy:e.clientY,v0:{...v}};W.classList.add("panning");return;}
  H.commit();
  if(t==="select"){
    const h=e.target.closest("[data-dh]");
    if(h&&DW.sel.size){const B=dUnion(dSelItems()),c=h.dataset.dh,ox=c.includes("w")?B.x+B.w:B.x,oy=c.includes("n")?B.y+B.h:B.y,gx=c.includes("w")?B.x:B.x+B.w,gy=c.includes("n")?B.y:B.y+B.h;
      DG={k:"scale",ox,oy,d0:Math.hypot(gx-ox,gy-oy)||1,orig:new Map(dSelItems().map(it=>[it.id,clone(it)]))};return;}
    const sel=DW.sel.size?dUnion(dSelItems()):null,pad=8/v.z;
    if(sel&&!e.shiftKey&&p.x>=sel.x-pad&&p.x<=sel.x+sel.w+pad&&p.y>=sel.y-pad&&p.y<=sel.y+sel.h+pad){dStartMove(p);return;}
    const it=dTop(p.x,p.y,(TOUCH?12:7)/v.z);
    if(it){const gi=dExpand(new Set([it.id]));if(e.shiftKey){const on=DW.sel.has(it.id);gi.forEach(i=>on?DW.sel.delete(i):DW.sel.add(i));dSel();return;}DW.sel=gi;dSel();dStartMove(p);return;}
    if(!e.shiftKey){DW.sel.clear();dSel();}DG={k:"marq",x0:e.clientX,y0:e.clientY,base:new Set(DW.sel)};return;}
  if(t==="laser"){DG={k:"laser"};lasPush(e.clientX,e.clientY);return;}
  if(t==="eraser"){DG={k:"erase",last:p,gone:0};dErase(p,p);return;}
  if(t==="text"){const hit=dTop(p.x,p.y,6/v.z);if(hit&&hit.t==="text"){dText(hit,false);return;}const fs=DUI.fs;dText({id:uid(),t:"text",x:r1(p.x),y:r1(p.y-fs*.62),fs,c:DUI.c,f:DUI.font,text:""},true);return;}
  if(t==="pen"||t==="hl"){DG={k:"pen",it:{id:uid(),t,c:DUI.c,sw:t==="hl"?DUI.sw*4:DUI.sw,pts:[r1(p.x),r1(p.y)]}};$("#dlive").innerHTML=dSVG(DG.it);return;}
  const it={id:uid(),t,c:DUI.c,sw:DUI.sw};if(t==="line"||t==="arrow")Object.assign(it,{x1:r1(p.x),y1:r1(p.y),x2:r1(p.x),y2:r1(p.y)});else Object.assign(it,{x:r1(p.x),y:r1(p.y),w:0,h:0,fill:DUI.fill});
  DG={k:"shape",p0:p,it};}
function dStartMove(p){DG={k:"move",p0:p,moved:false,orig:new Map(dSelItems().map(it=>[it.id,clone(it)]))};}
function dMoveP(e){if(!DW)return;
  if(DUI.tool==="laser"){const c=$("#dlasdot"),r=$("#dw").getBoundingClientRect();if(e.target.closest(".dtool"))c.hidden=true;else{c.style.left=e.clientX-r.left+"px";c.style.top=e.clientY-r.top+"px";c.hidden=false;}if(DG&&DG.k==="laser"){(e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(ce=>lasPush(ce.clientX,ce.clientY));return;}}
  if(DUI.tool==="eraser"&&!e.target.closest(".dstyle,.dtool")){const c=$("#dercur"),r=$("#dw").getBoundingClientRect(),s=dEraseR()*2;Object.assign(c.style,{left:e.clientX-r.left+"px",top:e.clientY-r.top+"px",width:s+"px",height:s+"px"});c.hidden=false;}
  if(DW.pt.has(e.pointerId))DW.pt.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!DG)return;const v=DW.d.view;
  switch(DG.k){
    case "pinch":{if(DW.pt.size<2)return;const [a,b]=[...DW.pt.values()],r=$("#dw").getBoundingClientRect(),z=Math.max(.1,Math.min(8,DG.v0.z*Math.hypot(a.x-b.x,a.y-b.y)/DG.d0)),c={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
      const wx=(DG.c0.x-r.left-DG.v0.x)/DG.v0.z,wy=(DG.c0.y-r.top-DG.v0.y)/DG.v0.z;v.z=z;v.x=c.x-r.left-wx*z;v.y=c.y-r.top-wy*z;dView();return;}
    case "pan":v.x=DG.v0.x+e.clientX-DG.sx;v.y=DG.v0.y+e.clientY-DG.sy;dView();return;
    case "pen":{const P=DG.it.pts,evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];(evs.length?evs:[e]).forEach(ce=>{const q=toWD(ce.clientX,ce.clientY),n=P.length;if(Math.hypot(q.x-P[n-2],q.y-P[n-1])>=1.6/v.z)P.push(r1(q.x),r1(q.y));});$("#dlive").innerHTML=dSVG(DG.it);return;}
    case "shape":{const p=toWD(e.clientX,e.clientY),it=DG.it,p0=DG.p0;let dx=p.x-p0.x,dy=p.y-p0.y;
      if(it.t==="line"||it.t==="arrow"){if(e.shiftKey){const a=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*(Math.PI/4),l=Math.hypot(dx,dy);dx=l*Math.cos(a);dy=l*Math.sin(a);}it.x2=r1(p0.x+dx);it.y2=r1(p0.y+dy);}
      else{if(e.shiftKey){const m=Math.max(Math.abs(dx),Math.abs(dy));dx=Math.sign(dx||1)*m;dy=Math.sign(dy||1)*m;}it.w=r1(dx);it.h=r1(dy);}
      $("#dlive").innerHTML=dSVG(it);return;}
    case "erase":{const p=toWD(e.clientX,e.clientY);dErase(DG.last,p);DG.last=p;return;}
    case "move":{const p=toWD(e.clientX,e.clientY),dx=p.x-DG.p0.x,dy=p.y-DG.p0.y;if(!DG.moved&&Math.hypot(dx,dy)*v.z<3)return;DG.moved=true;
      DG.orig.forEach((o,id)=>{const it=dItem(id);if(!it)return;Object.assign(it,clone(o));dMove(it,dx,dy);dRedraw(it);});dSel(true);return;}
    case "scale":{const p=toWD(e.clientX,e.clientY),s=Math.max(.05,Math.hypot(p.x-DG.ox,p.y-DG.oy)/DG.d0);DG.moved=true;
      DG.orig.forEach((o,id)=>{const it=dItem(id);if(!it)return;dScale(it,o,DG.ox,DG.oy,s);dRedraw(it);});dSel(true);return;}
    case "marq":{const r=$("#dw").getBoundingClientRect(),x=Math.min(DG.x0,e.clientX),y=Math.min(DG.y0,e.clientY),w=Math.abs(e.clientX-DG.x0),h=Math.abs(e.clientY-DG.y0),m=$("#dmarq");
      Object.assign(m.style,{left:x-r.left+"px",top:y-r.top+"px",width:w+"px",height:h+"px"});m.hidden=w<3&&h<3;
      const a=toWD(x,y),b=toWD(x+w,y+h),S2=new Set(DG.base);DW.d.items.forEach(it=>{const B=dBox(it);if(B.x<=b.x&&B.x+B.w>=a.x&&B.y<=b.y&&B.y+B.h>=a.y)S2.add(it.id);});
      const S3=dExpand(S2);if(S3.size!==DW.sel.size||[...S3].some(i=>!DW.sel.has(i))){DW.sel=S3;dSel();}return;}}}
/* a group always gets picked as a whole */
function dExpand(set){const gs=new Set();DW.d.items.forEach(i=>{if(i.g&&set.has(i.id))gs.add(i.g);});if(gs.size)DW.d.items.forEach(i=>{if(i.g&&gs.has(i.g))set.add(i.id);});return set;}
function dUp(e){if(!DW)return;DW.pt.delete(e.pointerId);if(!DG)return;const k=DG.k,W=$("#dw");
  if(k==="pinch"){if(DW.pt.size<2){DG=null;dViewSave();}return;}
  if(e.type==="pointercancel"&&(k==="pen"||k==="shape")){dCancelLive();return;}
  if(k==="pan"){W.classList.remove("panning");dViewSave();}
  else if(k==="pen"){$("#dlive").innerHTML="";DW.d.items.push(DG.it);dRedraw(DG.it);dSave();}
  else if(k==="shape"){$("#dlive").innerHTML="";const it=DG.it,v=DW.d.view,big=("x1" in it)?Math.hypot(it.x2-it.x1,it.y2-it.y1)*v.z>4:Math.abs(it.w)*v.z>4&&Math.abs(it.h)*v.z>4;
    if(big){if(!("x1" in it)){const b=nb(it);Object.assign(it,{x:b.x,y:b.y,w:b.w,h:b.h});}DW.d.items.push(it);dRedraw(it);dSave();}}
  else if(k==="erase"){if(DG.gone)dSave();}
  else if(k==="move"||k==="scale"){DG.moved?(DG=null,dSave(),dSel()):null;}
  else if(k==="marq")$("#dmarq").hidden=true;
  DG=null;dSel(true);}
const dEraseR=()=>Math.max(6,DUI.sw*2.4);
function dErase(a,b){const v=DW.d.view,r=dEraseR()/v.z,part=DUI.emode==="part",n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/(r/(part?3:2))));
  for(let i=0;i<=n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n,its=DW.d.items;
    for(let j=its.length-1;j>=0;j--){const it=its[j];if(it.t==="img")continue;if(!dHit(it,x,y,r))continue;
      if(part&&it.t!=="text"){const pcs=dCut(it,x,y,r);its.splice(j,1,...pcs);const el=dEl(it.id);
        if(el){const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.innerHTML=pcs.map(dSVG).join("");el.replaceWith(...g.childNodes);}DW.sel.delete(it.id);DG.gone++;continue;}
      its.splice(j,1);const el=dEl(it.id);if(el)el.remove();DW.sel.delete(it.id);DG.gone++;}}}
/* any line or shape as plain point runs (pen strokes), so a part of it can be rubbed out */
function dPolys(it){if(it.pts)return[it.pts];if(it.t==="line")return[[it.x1,it.y1,it.x2,it.y2]];
  if(it.t==="arrow"){const h=dHead(it.x1,it.y1,it.x2,it.y2,it.sw).match(/-?[\d.]+/g).map(Number);return[[it.x1,it.y1,it.x2,it.y2],h];}
  const b=nb(it);if(it.t==="rect")return[[b.x,b.y,b.x+b.w,b.y,b.x+b.w,b.y+b.h,b.x,b.y+b.h,b.x,b.y]];
  const o=[];for(let k=0;k<=72;k++){const a=k/72*Math.PI*2;o.push(r1(b.x+b.w/2+Math.cos(a)*b.w/2),r1(b.y+b.h/2+Math.sin(a)*b.h/2));}return[o];}
function dDense(P,st){const o=[P[0],P[1]];for(let i=2;i<P.length;i+=2){const px=P[i-2],py=P[i-1],x=P[i],y=P[i+1],m=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)/st));for(let k=1;k<=m;k++)o.push(r1(px+(x-px)*k/m),r1(py+(y-py)*k/m));}return o;}
function dCut(it,x,y,r){const out=[],rr=r+it.sw*.35,st=Math.max(.8,r/3);
  dPolys(it).forEach(P0=>{const P=dDense(P0,st);let run=[];const end=()=>{if(run.length>=4)out.push({id:uid(),t:it.t==="hl"?"hl":"pen",c:it.c,sw:it.sw,pts:run,...(it.g?{g:it.g}:{})});run=[];};
    for(let i=0;i<P.length;i+=2){if(Math.hypot(P[i]-x,P[i+1]-y)<=rr)end();else run.push(P[i],P[i+1]);}end();});
  return out;}
function dSelAct(a){if(!DW)return;const its=dSelItems();if(!its.length)return;const A=DW.d.items;
  if(a==="del"){DW.d.items=A.filter(it=>!DW.sel.has(it.id));DW.sel.clear();}
  else if(a==="group"){if(its.length<2)return;const g=uid();its.forEach(it=>it.g=g);toast("Grouped · they move together now");}
  else if(a==="ungroup"){its.forEach(it=>delete it.g);toast("Ungrouped");}
  else if(a==="dup"){const gm={};const cp=its.map(it=>{const c=clone(it);c.id=uid();if(c.g)c.g=gm[c.g]=gm[c.g]||uid();dMove(c,24,24);return c;});A.push(...cp);DW.sel=new Set(cp.map(c=>c.id));}
  else if(a==="front"){DW.d.items=A.filter(it=>!DW.sel.has(it.id)).concat(its);}
  else if(a==="back"){DW.d.items=its.concat(A.filter(it=>!DW.sel.has(it.id)));}
  dDrawAll();dSel();dSave();}
/* type on the sheet: a plain text box sits over the drawing while you write */
const DMC=document.createElement("canvas").getContext("2d");
function dText(it,isNew){if(!DW)return;if(DW.edit)DW.edit.ta.blur();const ta=document.createElement("textarea"),el=dEl(it.id);if(el)el.style.opacity="0";
  ta.className="dtext-ed";ta.value=it.text||"";ta.spellcheck=false;ta.setAttribute("aria-label","Text");
  const place=()=>{const v=DW.d.view,fs=it.fs*v.z,fam=DFONT[it.f]||DFONT.sans,wt=it.f==="hand"?600:500;DMC.font=`${wt} ${fs}px ${fam}`;const L=ta.value.split("\n");
    Object.assign(ta.style,{left:it.x*v.z+v.x+"px",top:it.y*v.z+v.y+"px",fontSize:fs+"px",color:it.c,fontFamily:fam,fontWeight:wt,width:Math.max(fs,...L.map(l=>DMC.measureText(l).width))+fs+"px",height:L.length*fs*1.25+4+"px"});};
  const commit=()=>{if(!DW||DW.edit!==E)return;DW.edit=null;const t=ta.value.replace(/\s+$/,"");ta.remove();const A=DW.d.items,i=A.indexOf(it);
    if(!t){if(i>=0){A.splice(i,1);const x=dEl(it.id);if(x)x.remove();dSave();}return;}
    const ch=t!==it.text;it.text=t;if(i<0)A.push(it);dRedraw(it);if(ch||i<0)dSave();};
  const E={ta,it,place,commit};DW.edit=E;
  ta.oninput=place;ta.onblur=commit;ta.onpointerdown=e=>e.stopPropagation();
  ta.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape"||(e.key==="Enter"&&(e.ctrlKey||e.metaKey))){e.preventDefault();ta.blur();}};
  $("#dw").appendChild(ta);place();requestAnimationFrame(()=>{ta.focus();if(!isNew)ta.select();});setTimeout(()=>{if(document.activeElement!==ta&&DW&&DW.edit===E)ta.focus();},0);}
async function dAddImage(file,at){if(!DW)return;const d=DW.d,path=DW.path,v=d.view,r=$("#dw").getBoundingClientRect(),p=at||toWD(r.left+r.width/2,r.top+r.height/2);
  const url=URL.createObjectURL(file);let im;try{im=await loadImg(url);}catch(e){URL.revokeObjectURL(url);toast("That file isn't an image we can read");return;}
  const ar=im.naturalHeight/im.naturalWidth,w=Math.min(im.naturalWidth,460/v.z),h=w*ar,id=uid(),it={id,t:"img",x:r1(p.x-w/2),y:r1(p.y-h/2),w:r1(w),h:r1(h)};
  TMPIMG[id]=url;d.items.push(it);if(DW&&DW.d===d){dRedraw(it);dEmpty();dTool("select");DW.sel=new Set([id]);dSel();}
  const res=await storeImage(file);delete TMPIMG[id];
  if(!res){const i=d.items.indexOf(it);if(i>=0)d.items.splice(i,1);if(DW&&DW.d===d){const x=dEl(id);if(x)x.remove();DW.sel.delete(id);dSel();dEmpty();}URL.revokeObjectURL(url);return;}
  if(res.aid)it.aid=res.aid;else it.src=res.src;save(path);if(DW&&DW.d===d)dRedraw(it);setTimeout(()=>URL.revokeObjectURL(url),3000);}
/* download the whole sheet as a picture */
async function dPng(){if(!DW)return;const its=DW.d.items;if(!its.length){toast("Nothing on this sheet yet");return;}
  const B=dUnion(its),M=40,x0=B.x-M,y0=B.y-M,W=B.w+2*M,Hh=B.h+2*M,k=Math.max(.25,Math.min(2,8000/Math.max(W,Hh))),c=document.createElement("canvas");c.width=Math.ceil(W*k);c.height=Math.ceil(Hh*k);
  const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.scale(k,k);g.translate(-x0,-y0);
  const bg=DW.d.bg||"dots";if(bg!=="none"){const s=bg==="lines"?32:24;g.save();
    for(let x=Math.floor(x0/s)*s;x<x0+W;x+=s)for(let y=Math.floor(y0/s)*s;y<y0+Hh;y+=s){if(bg==="dots"){g.fillStyle="#d4d4d8";g.beginPath();g.arc(x,y,1.2,0,7);g.fill();}}
    g.strokeStyle=bg==="grid"?"#ececef":"#dfe6f0";g.lineWidth=1;if(bg!=="dots"){g.beginPath();for(let y=Math.floor(y0/s)*s;y<y0+Hh;y+=s){g.moveTo(x0,y-.5);g.lineTo(x0+W,y-.5);}if(bg==="grid")for(let x=Math.floor(x0/s)*s;x<x0+W;x+=s){g.moveTo(x-.5,y0);g.lineTo(x-.5,y0+Hh);}g.stroke();}g.restore();}
  try{await document.fonts.ready;}catch(e){}
  for(const it of its){g.save();g.strokeStyle=g.fillStyle=it.c||"#18181b";g.lineWidth=it.sw||2;g.lineCap="round";g.lineJoin="round";
    if(it.pts){if(it.t==="hl")g.globalAlpha=.36;g.stroke(new Path2D(dPath(it.pts)));}
    else if("x1" in it){g.stroke(new Path2D(`M${it.x1} ${it.y1}L${it.x2} ${it.y2}`+(it.t==="arrow"?dHead(it.x1,it.y1,it.x2,it.y2,it.sw):"")));}
    else if(it.t==="rect"||it.t==="ell"){const b=nb(it),pa=new Path2D();if(it.t==="ell")pa.ellipse(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2,0,0,7);else{const rr=Math.min(10,b.w/4,b.h/4);pa.roundRect?pa.roundRect(b.x,b.y,b.w,b.h,rr):pa.rect(b.x,b.y,b.w,b.h);}
      if(it.fill){g.globalAlpha=.16;g.fill(pa);g.globalAlpha=1;}g.stroke(pa);}
    else if(it.t==="text"){g.font=`${it.f==="hand"?600:500} ${it.fs}px ${DFONT[it.f]||DFONT.sans}`;String(it.text).split("\n").forEach((l,i)=>g.fillText(l,it.x,it.y+it.fs+i*it.fs*1.25));}
    else if(it.t==="img"){try{const im=await loadImg(imgSrc(it));g.drawImage(im,it.x,it.y,it.w,it.h);}catch(e){}}
    g.restore();}
  let blob;try{blob=await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(),"image/png"));}catch(e){toast("Couldn't make the picture");return;}
  savePdf(blob,(DW.sh.title||"Drawing").replace(/[\\/:*?"<>|]/g,"")+".png","Picture");}
document.addEventListener("paste",e=>{if(!DW||!$("#dw")||DW.d.lock)return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA/.test(a.tagName)))return;
  const f=e.clipboardData&&[...e.clipboardData.files].find(f=>f.type.startsWith("image/"));if(f){e.preventDefault();dAddImage(f);return;}
  if(DCLIP){e.preventDefault();H.commit();const gm={},cp=DCLIP.map(it=>{const c=clone(it);c.id=uid();if(c.g)c.g=gm[c.g]=gm[c.g]||uid();dMove(c,24,24);return c;});DCLIP=cp.map(clone);DW.d.items.push(...cp);if(DUI.tool!=="select")dTool("select");DW.sel=new Set(cp.map(c=>c.id));dDrawAll();dSel();dSave();}});
addEventListener("keydown",e=>{if(!DW||!$("#dw")||DW.d.lock)return;const a=document.activeElement;if(a&&(a.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(a.tagName)))return;if($(".scrim-dlg")||!pop.hidden)return;
  const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(k===" "&&!DSPACE){DSPACE=true;$("#dw").classList.add("space");e.preventDefault();return;}
  if(mod&&k==="a"){e.preventDefault();dTool("select");DW.sel=new Set(DW.d.items.map(i=>i.id));dSel();return;}
  if(mod&&k==="d"){e.preventDefault();dSelAct("dup");return;}
  if(mod&&k==="g"){e.preventDefault();if(DW.sel.size){H.commit();dSelAct(e.shiftKey?"ungroup":"group");}return;}
  if(mod&&k==="c"){const its=dSelItems();if(its.length)DCLIP=its.map(clone);return;}
  if(mod&&k==="x"){const its=dSelItems();if(its.length){DCLIP=its.map(clone);H.commit();dSelAct("del");}return;}
  if(mod||e.altKey)return;
  if((k==="delete"||k==="backspace")&&DW.sel.size){e.preventDefault();H.commit();dSelAct("del");return;}
  if(k==="escape"&&DW.sel.size){DW.sel.clear();dSel();return;}
  const T={v:"select",h:"hand",p:"pen",m:"hl",e:"eraser",l:"line",a:"arrow",r:"rect",o:"ell",t:"text",k:"laser"}[k];if(T){e.preventDefault();dTool(T);}
  else if(k==="0"&&e.shiftKey)dFit();else if(k==="="||k==="+")dZoom(1.25);else if(k==="-")dZoom(.8);});
addEventListener("keyup",e=>{if(e.key===" "&&DSPACE){DSPACE=false;const w=$("#dw");if(w)w.classList.remove("space");}});
addEventListener("blur",()=>{DSPACE=false;});

/* ======================= PRESENTER POINTER (drawing) — a glowing trail that fades, nothing is saved ======================= */
let LAS=[],LASRAF=0;
function lasPush(cx,cy){if(!DW)return;const p=toWD(cx,cy);LAS.push({x:p.x,y:p.y,t:performance.now()});if(!LASRAF)LASRAF=requestAnimationFrame(lasTick);}
function lasTick(){LASRAF=0;const g=$("#dlas");if(!g||!DW){LAS=[];return;}const now=performance.now();LAS=LAS.filter(p=>now-p.t<750);
  if(LAS.length<2){g.innerHTML=LAS.length?`<circle cx="${LAS[0].x}" cy="${LAS[0].y}" r="${4/DW.d.view.z}" fill="#ef4444"/>`:"";}
  else{const z=DW.d.view.z;let h="";for(let i=1;i<LAS.length;i++){const a=LAS[i-1],b=LAS[i],k=1-(now-b.t)/750;h+=`<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="#ef4444" stroke-opacity="${Math.max(0,k).toFixed(2)}" stroke-width="${(2+4*k)/z}" stroke-linecap="round" fill="none"/>`;}g.innerHTML=h;}
  if(LAS.length)LASRAF=requestAnimationFrame(lasTick);}

  fbBuild();nbBuild();lcBuild();
  addEventListener("scroll",()=>{const f=$("#fbar");if(f&&!f.hidden)fbPlace();},{passive:true,capture:true});
  return {storeImage,assetsNS,saveFile:savePdf,renderNote,renderSheets,renderBoard,renderMedia,renderVoice,renderSketch,nbHide,fbHide,closePop,closeDlg,
    blank:{diagram:()=>({nodes:[],edges:[],view:{x:60,y:70,z:1}}),images:()=>({items:[],size:"m"}),sheet:()=>({items:[],bg:"dots",view:{x:0,y:0,z:1},viewSet:true}),videos:()=>({items:[],size:"m"}),voice:()=>({items:[]}),note:()=>({blocks:[{id:uid(),type:"text",text:"",html:""}]}),phases:()=>({items:[newPhases()]}),table:()=>({items:[newTable()]})}};
})();

boot();
