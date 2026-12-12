(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ic=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const ICONS={
 clip:ic('<path d="M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4l7.7-7.7"/>'),
 doc:ic('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>'),
 open:ic('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
 save:ic('<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>'),
 undo:ic('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
 redo:ic('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
 sidebar:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),
 up:ic('<path d="m6 15 6-6 6 6"/>'), down:ic('<path d="m6 9 6 6 6-6"/>'),
 minus:ic('<path d="M5 12h14"/>'), plus:ic('<path d="M12 5v14M5 12h14"/>'),
 search:ic('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>'),
 rotl:ic('<path d="M4 9a8 8 0 1 1-1 5"/><path d="M4 4v5h5"/>'),
 rotr:ic('<path d="M20 9a8 8 0 1 0 1 5"/><path d="M20 4v5h-5"/>'),
 mvup:ic('<rect x="6" y="11" width="12" height="9" rx="1"/><path d="M12 8V3M9.5 5.5 12 3l2.5 2.5"/>'),
 mvdn:ic('<rect x="6" y="4" width="12" height="9" rx="1"/><path d="M12 16v5M9.5 18.5 12 21l2.5-2.5"/>'),
 blank:ic('<path d="M7 3h7l4 4v14H7z"/><path d="M12 11v6M9 14h6"/>'),
 trash:ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
 cursor:ic('<path d="m5 3 14 8-6 2-2 6z"/>'),
 hand:ic('<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 10.5V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 6a1.5 1.5 0 0 1 3 0v6"/><path d="M17 8.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.5a7 7 0 0 1-5.6-2.8L4 15.5a1.6 1.6 0 0 1 2.4-2L8 15"/>'),
 edit:ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>'),
 type:ic('<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'),
 image:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-9 9"/>'),
 hl:ic('<path d="m4 20 4-1 10-10-3-3L5 16z"/><path d="M4 21h16"/>'),
 rect:ic('<rect x="4" y="6" width="16" height="12" rx="1"/>'),
 pen:ic('<path d="M4 20c3-1 4-5 7-5s2 3 5 2 3-6 4-9"/>'),
 x:ic('<path d="m6 6 12 12M18 6 6 18"/>'),
 saveas:ic('<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h8M17 20h4M19 18v4"/>'),
 font:ic('<path d="M4 18 9 6l5 12M5.8 14h6.4M16 18l2.6-6 2.4 6M16.8 16.5h3.6"/>'),
 gear:ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
 theme:ic('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'),
 print:ic('<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="9" rx="2"/><path d="M7 14h10v7H7z"/>'),
 special:ic('<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>'),
 chev:ic('<path d="m6 9 6 6 6-6"/>'),
 dup:ic('<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
 shot:ic('<path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7l1 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.4"/>'),
 link:ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
 note:ic('<path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-4 4v-4H5a1 1 0 0 1-1-1z"/><path d="M8 8.5h8M8 12h5"/>'),
 merge:ic('<path d="M9 3h6l4 4v9H9z"/><path d="M15 3v4h4"/><path d="M15 21H5V8h4"/><path d="M12 11v4M10 13h4"/>'),
 sign:ic('<path d="M3 16c3-7 5-10 7-7s1 6 4 1 4-4 7 0"/><path d="M3 21h18"/>'),
 stamp:ic('<rect x="4" y="14" width="16" height="6" rx="1"/><path d="M9 14v-3a3 3 0 1 1 6 0v3"/>'),
 paste:ic('<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V4h6v1M9 4h6v3H9z"/><path d="M12 11v6M9 14h6"/>')
};
/* pages copied with "Copier la page", waiting to be pasted into any open tab: {bytes,count,from,pages} */
let pageClip=null;
$$('[data-i]').forEach(e=>{e.innerHTML=ICONS[e.dataset.i]||''});

const DESKTOP=!!window.__DESKTOP__;
/* installable web app (phones/tablets): same bundled libraries as the desktop app, no local backend */
const APP_VER='v77';
const PWA=!!window.__PWA__;
const NATFILES=!!window.__nativeFiles; /* macOS app: real Open / Save panels, recents and in-place save handled by Swift */
const NATIVE=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.letuspdf); /* inside the iPhone app (WKWebView) */
const LOCAL=DESKTOP||PWA;
const COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
/* the leading "./" matters: when the real worker can't start (e.g. too many already running) pdf.js
   falls back to a "fake worker" that dynamic-imports this same path, and a dynamic import() rejects a
   bare "lib/..." specifier outright ("Failed to resolve module specifier") — only a real relative path works */
/* decoders and font data that pdf.js loads on demand: JBIG2 (scanner/copier PDFs), JPEG 2000, colour profiles,
   CJK character maps and the standard 14 fonts. Without them such PDFs render blank or with wrong glyphs. */
const PDFOPTS=LOCAL?(()=>{const b=new URL('./lib/pdfjs/',location.href).href;return{wasmUrl:b+'wasm/',cMapUrl:b+'cmaps/',cMapPacked:true,standardFontDataUrl:b+'standard_fonts/',iccUrl:b+'iccs/'}})():{};
pdfjsLib.GlobalWorkerOptions.workerSrc='./lib/pdf.worker.min.mjs';

const S={pdf:null,bytes:null,name:'document',pages:[],zoom:1,tool:(matchMedia('(pointer:coarse)').matches?'sel':'hand'),annots:[],sel:null,hist:['[]'],hi:0,
  imgs:{},pgUndo:[],cur:1,gen:0,q:'',hits:[],hix:-1,enc:false,dirty:false,pendingImg:null,fonts:[],thSel:new Set(),saveName:null,fileHandle:null,fileToken:null,hinted:{},tabs:[],ti:-1,
  split:false,active:1,zoom2:1,cur2:1,q2:'',hits2:[],hix2:-1,shotSel:null};
const viewer=$('#viewer'), pagesEl=$('#pages');
const viewer2=$('#viewer2'), pagesEl2=$('#pages2');
let _id=0; const uid=()=>'a'+(++_id)+Math.random().toString(36).slice(2,6);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ZSTEPS=[.25,.33,.5,.67,.75,.9,1,1.1,1.25,1.5,1.75,2,2.5,3,4];

let toastT=0;
window.__toast=(m,ms)=>toast(m,ms);
function toast(msg,ms,act){
  const t=$('#toast');t.classList.toggle('act',!!act);t.textContent=msg;
  if(act){const b=document.createElement('button');b.textContent=act.label;b.onclick=()=>{t.hidden=true;clearTimeout(toastT);act.fn()};t.append(' ',b)}
  t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},act?7000:(PWA?3000:(ms||3600)));
}
function busy(on,msg){const b=$('#busy');b.hidden=!on;if(msg)b.textContent=msg}

/* ---------- history ---------- */
function pushHist(){
  const snap=JSON.stringify(S.annots);
  if(S.hist[S.hi]===snap){S.dirty=true;syncUi();return} /* nothing actually changed since the last step - don't pad undo with a no-op */
  S.hist=S.hist.slice(0,S.hi+1);S.hist.push(snap);
  if(S.hist.length>150)S.hist.shift();
  S.hi=S.hist.length-1;S.dirty=true;syncUi();
}
function restoreHist(){
  S.annots=JSON.parse(S.hist[S.hi]);
  if(S.sel&&!S.annots.some(a=>a.id===S.sel))S.sel=null;
  renderAllAnnots();syncUi();
}
function pgSnap(){return {bytes:S.bytes,annots:JSON.stringify(S.annots),cur:S.cur,sel:[...S.thSel]}}
function pgPush(snap,label){
  if(!snap)return;
  (S.pgUndo=S.pgUndo||[]).push(snap);if(S.pgUndo.length>10)S.pgUndo.shift();
  if(label)toast(label,7000,{label:'Annuler',fn:()=>{commitEdit();undo()}});
  syncUi();
}
async function pageUndo(){
  const u=(S.pgUndo||[]).pop();if(!u)return;
  busy(true,'Annulation…');
  try{
    await loadBytes(u.bytes,null,u.cur,JSON.parse(u.annots));
    S.thSel=new Set(u.sel&&u.sel.length?u.sel:[u.cur-1]);
    S.dirty=true;paintThumbSel();syncUi();renderTabs();toast('Action annulée.',2500);
  }catch(e){console.error(e);toast('Impossible d\'annuler cette action.')}
  finally{busy(false)}
}
function undo(){
  if(S.hi>0){S.hi--;S.dirty=true;restoreHist()}
  else if(S.pgUndo&&S.pgUndo.length)pageUndo();
}
function redo(){if(S.hi<S.hist.length-1){S.hi++;S.dirty=true;restoreHist()}}

/* ---------- password dialog ---------- */
function askPw(wrong){
  return new Promise(res=>{
    const m=$('#modal'),i=$('#pwIn');i.value='';m.hidden=false;
    $('#modal h2').textContent=wrong?'Mot de passe incorrect':'Document protégé';
    setTimeout(()=>i.focus(),30);
    const done=v=>{m.hidden=true;$('#pwOk').onclick=$('#pwNo').onclick=i.onkeydown=null;res(v)};
    $('#pwOk').onclick=()=>done(i.value);$('#pwNo').onclick=()=>done(null);
    i.onkeydown=e=>{if(e.key==='Enter')done(i.value);if(e.key==='Escape')done(null)};
  });
}

/* ---------- loading ---------- */
async function openFile(file,handle,noStash){
  if(!file)return;
  try{
    const buf=await file.arrayBuffer();
    const bytes=new Uint8Array(buf),name=file.name.replace(/\.pdf$/i,'')||'document';
    const had=S.ti>=0&&!!S.pdf,prev=S.ti;
    const homeTabs=!had&&S.tabs.length>0&&S.ti<0; /* on est sur l'accueil, avec des documents ouverts en onglets */
    if(had)detachTab();
    const ok=await loadBytes(bytes,name);
    if(ok){
      const t={id:uid(),snap:null};
      if(had){S.tabs.splice(prev+1,0,t);S.ti=prev+1}else if(homeTabs){S.tabs.push(t);S.ti=S.tabs.length-1}else{S.tabs=[t];S.ti=0}
      /* remembered so a plain "Enregistrer" can write straight back into this same file later, with
         no dialog: a string is a backend path-token (desktop app - the most direct route, straight
         to the real file on disk), an object is a browser FileSystemFileHandle (native picker) */
      if(typeof handle==='string'){S.fileToken=handle;S.fileHandle=null}
      else{S.fileToken=null;S.fileHandle=handle||null}
      pushRecent({name:file.name,handle:(typeof handle==='string')?null:(handle||null)});
      /* desktop: a file dropped onto the window (or any open without a real path) has no path the
         backend could remember, so a copy is stored next to the app and listed under "Ouvrir" */
      if(DESKTOP&&!handle&&!noStash){
        try{await fetch('/api/stash?name='+encodeURIComponent(file.name),{method:'POST',headers:{'X-LetUs':'1'},body:bytes})}catch(e){console.error(e)}
      }
    }else if(had)attachTab(prev);
    if(ok)resumePos(name);
    renderTabs();
  }catch(e){console.error(e);toast('Impossible d\'ouvrir ce fichier.')}
}

/* macOS: tell the native panel which kind of file an <input type=file> wants (PDF only for PDF inputs) */
if(NATFILES)document.addEventListener('click',e=>{
  const t=e.target;if(!t||t.tagName!=='INPUT'||t.type!=='file')return;
  const a=(t.getAttribute('accept')||'').toLowerCase();
  window.webkit.messageHandlers.letuspdf.postMessage({type:'filter',kind:/pdf/.test(a)?'pdf':/image/.test(a)?'image':''});
},true);
/* ---------- recent files ---------- */
/* a FileSystemFileHandle is structured-cloneable, so it can be stored directly in IndexedDB -
   that's what lets the desktop app reopen a recent file with one click, no re-picker needed.
   Plain File objects (from <input type=file>, used in the browser artifact) carry no reusable
   handle, so there a recent entry is name-only and clicking it just points to "Parcourir…". */
const RECENT_MAX=10;
let _recentDb=null;
function openRecentDB(){
  if(_recentDb)return _recentDb;
  _recentDb=new Promise((res,rej)=>{
    try{
      const rq=indexedDB.open('letuspdf-recent',1);
      rq.onupgradeneeded=()=>{rq.result.createObjectStore('meta')};
      rq.onsuccess=()=>res(rq.result);
      rq.onerror=()=>rej(rq.error);
    }catch(e){rej(e)}
  });
  return _recentDb;
}
/* macOS app: files go through the native panels; Swift answers a request with window.__nativeResult */
const _nres={};
function nativeCall(type,payload,blob){
  return new Promise(async(res)=>{
    const id=uid();_nres[id]=res;
    let b64;
    if(blob)b64=await new Promise((ok,ko)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=ko;fr.readAsDataURL(blob)});
    window.webkit.messageHandlers.letuspdf.postMessage(Object.assign({type,id,b64},payload));
  });
}
window.__nativeResult=(id,ok,path,msg)=>{const r=_nres[id];delete _nres[id];if(r)r({ok,path,msg})};
window.__nativeMsg=(m)=>toast(m,4500);
async function getRecent(){
  if(NATFILES)return (window.__nativeRecent||[]).map(e=>({name:e.name,path:e.path}));
  if(DESKTOP){
    /* the desktop app keeps its own recent.json next to the executable (see /api/recent) - that
       survives closing and reopening the app, unlike IndexedDB, which is scoped to this browser
       profile/port and was found to not reliably survive a relaunch */
    try{
      const list=await (await fetch('/api/recent',{cache:'no-store'})).json();
      return list.map(e=>({name:e.name,token:e.token||null,copy:!!e.copy}));
    }catch(e){console.error(e);return[]}
  }
  try{
    const db=await openRecentDB();
    return await new Promise((res,rej)=>{
      const tx=db.transaction('meta','readonly'),rq=tx.objectStore('meta').get('list');
      rq.onsuccess=()=>res(rq.result||[]);rq.onerror=()=>rej(rq.error);
    });
  }catch(e){console.error(e);return[]}
}
async function setRecent(list){
  try{
    const db=await openRecentDB();
    await new Promise((res,rej)=>{
      const tx=db.transaction('meta','readwrite');tx.objectStore('meta').put(list,'list');
      tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);
    });
  }catch(e){console.error(e)}
}
async function pushRecent(entry){
  if(DESKTOP)return; /* the backend already records every desktop open/pick in recent.json itself */
  if(!entry||!entry.name)return;
  try{
    const list=(await getRecent()).filter(e=>e.name!==entry.name);
    list.unshift({name:entry.name,handle:entry.handle||null});
    await setRecent(list.slice(0,RECENT_MAX));
  }catch(e){console.error(e)}
}
/* a real, standard "Open" dialog. Desktop app: a genuine native dialog driven by the backend itself
   (not the browser's own, sandboxed picker) - that's what gives us the file's real absolute path, for
   recent.json and for a dialog-free "Enregistrer" later. Browser: the File System Access picker when
   the page is allowed to use it here, else the classic <input type=file>. */
async function pickAndOpen(){
  if(NATFILES){window.webkit.messageHandlers.letuspdf.postMessage({type:'open'});return}
  if(DESKTOP){
    try{
      const j=await (await fetch('/api/pickopen',{cache:'no-store'})).json();
      if(j.cancelled)return;
      if(!j.token){toast('Impossible d\'ouvrir ce fichier.');return}
      const b=await (await fetch('/api/file/'+j.token)).arrayBuffer();
      await tryOpen(new File([b],j.name,{type:'application/pdf'}),j.token);
    }catch(e){console.error(e);toast('Impossible d\'ouvrir le sélecteur de fichier.')}
    return;
  }
  if(window.showOpenFilePicker){
    try{
      const handles=await window.showOpenFilePicker({multiple:true,types:[{description:'Document PDF',accept:{'application/pdf':['.pdf']}}]});
      for(const h of handles){const f=await h.getFile();await tryOpen(f,h)}
      return;
    }catch(e){
      if(e&&e.name==='AbortError')return; /* the person cancelled the dialog */
      console.warn('showOpenFilePicker indisponible ici, retour à la boîte de dialogue classique.',e);
    }
  }
  $('#fPdf').click();
}
async function openRecentEntry(entry){
  if(!entry)return;
  if(NATFILES){window.webkit.messageHandlers.letuspdf.postMessage({type:'openpath',path:entry.path});return}
  if(DESKTOP){
    if(!entry.token){toast('Fichier introuvable : il a peut-être été déplacé ou supprimé.',4500);return}
    try{
      const b=await (await fetch('/api/file/'+entry.token)).arrayBuffer();
      /* a stored copy of a dropped file is not the user's real file: opened without a save-back token */
      if(entry.copy)await openFile(new File([b],entry.name,{type:'application/pdf'}),null,true);
      else await tryOpen(new File([b],entry.name,{type:'application/pdf'}),entry.token);
    }catch(e){console.error(e);toast('Impossible de rouvrir ce fichier.',4500)}
    return;
  }
  if(!entry.handle){toast('Utilisez « Parcourir… » pour rouvrir ce fichier.');return}
  try{
    let perm=await entry.handle.queryPermission({mode:'read'});
    if(perm!=='granted')perm=await entry.handle.requestPermission({mode:'read'});
    if(perm!=='granted'){toast('Autorisation refusée pour ce fichier.');return}
    const f=await entry.handle.getFile();
    await tryOpen(f,entry.handle);
  }catch(e){console.error(e);toast('Impossible de rouvrir ce fichier : il a peut-être été déplacé ou supprimé.',4500)}
}

/* truncated / damaged downloads often lose the catalog and page tree stored at the end of the file: rebuild
   a minimal one from the page objects that are still readable so at least those pages open */
function salvagePdf(bytes){
  let t='';const CH=32768;
  for(let i=0;i<bytes.length;i+=CH)t+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(bytes.length,i+CH)));
  const pages=[];let maxN=0,m;
  const re=/(\d+)\s+(\d+)\s+obj\b/g;
  const starts=[];
  while((m=re.exec(t))){starts.push([+m[1],m.index,re.lastIndex]);if(+m[1]>maxN)maxN=+m[1]}
  for(let i=0;i<starts.length;i++){
    const [n,,a]=starts[i];const e=i+1<starts.length?starts[i+1][1]:t.length;
    const head=t.slice(a,Math.min(e,a+1500));
    if(/\/Type\s*\/Page(?![a-zA-Z])/.test(head))pages.push(n);
  }
  if(!pages.length)return null;
  const eo=t.lastIndexOf('endobj');if(eo>0)bytes=bytes.subarray(0,eo+6);
  const cat=maxN+1,pgs=maxN+2;
  const tail='\n'+cat+' 0 obj\n<</Type/Catalog/Pages '+pgs+' 0 R>>\nendobj\n'
    +pgs+' 0 obj\n<</Type/Pages/Kids['+pages.map(n=>n+' 0 R').join(' ')+']/Count '+pages.length+'>>\nendobj\n'
    +'trailer\n<</Root '+cat+' 0 R/Size '+(pgs+1)+'>>\nstartxref\n0\n%%EOF\n';
  const add=new Uint8Array(tail.length);for(let i=0;i<tail.length;i++)add[i]=tail.charCodeAt(i);
  const out=new Uint8Array(bytes.length+add.length);out.set(bytes);out.set(add,bytes.length);
  return {bytes:out,count:pages.length};
}

async function loadBytes(bytes,name,keepPage,keepAnnots){
  busy(true,'Chargement…');
  try{
    S.enc=false;
    const task=pdfjsLib.getDocument({data:bytes.slice(0),isEvalSupported:false,...PDFOPTS});
    task.onPassword=async(update,reason)=>{
      S.enc=true;busy(false);
      const pw=await askPw(reason===2);
      busy(true,'Chargement…');
      if(pw===null)task.destroy();else update(pw);
    };
    let pdf;
    try{pdf=await task.promise}
    catch(e0){
      if(!(e0&&(e0.name==='InvalidPDFException'||e0.name==='FormatError'))||S.enc)throw e0;
      const sv=salvagePdf(bytes);if(!sv)throw e0;
      pdf=await pdfjsLib.getDocument({data:sv.bytes.slice(0),isEvalSupported:false,...PDFOPTS}).promise;
      bytes=sv.bytes;
      setTimeout(()=>toast('Ce PDF est endommagé ou incomplet : seules les pages lisibles ont été récupérées.',6000),400);
    }
    /* links and sticky notes already inside the file become editable annotations: the file itself is
       reopened without them, so they're neither drawn twice nor impossible to delete */
    let lifted=null;
    if(!S.enc&&!(window.PdfSign&&PdfSign.hasByteRange(bytes))){
      try{lifted=await liftAnnots(pdf,bytes)}
      catch(e){
        console.error(e);
        if(e&&e.liftFail)setTimeout(()=>toast(e.message==='encrypted'
          ?'Ce PDF est chiffré : ses liens et commentaires existants peuvent être suivis mais pas modifiés.'
          :'Les liens ou commentaires existants de ce PDF ne peuvent pas être modifiés (structure du fichier non lisible).',6000),400);
      }
    }
    if(lifted){
      try{await pdf.destroy()}catch(e){}
      pdf=await pdfjsLib.getDocument({data:lifted.bytes.slice(0),isEvalSupported:false,...PDFOPTS}).promise;
      bytes=lifted.bytes;
    }
    /* fully wait for the previous document's worker to shut down before switching to the new one —
       firing this and moving on without waiting let old workers pile up across many opens/page edits
       in a long desktop session, which could eventually starve new documents of resources */
    if(S.pdf){try{await S.pdf.destroy()}catch(e){}}
    S.pdf=pdf;S.bytes=bytes;if(name){S.name=name;S.saveName=null;S.pgUndo=[]}
    const pages=new Array(pdf.numPages);
    /* les pages sont demandées par paquets en parallèle (une par une, un document de 1000 pages attendait 1000 allers-retours) */
    for(let i0=1;i0<=pdf.numPages;i0+=48){
      const ids=[];for(let i=i0;i<Math.min(pdf.numPages,i0+47)+1;i++)ids.push(i);
      const got=await Promise.all(ids.map(i=>pdf.getPage(i)));
      got.forEach((p,k)=>{const i=ids[k];const vp=p.getViewport({scale:1});
        pages[i-1]={n:i,proxy:p,w:vp.width,h:vp.height,vp1:vp,rendered:false,busy:false,task:null,groups:null,fontsDone:false}});
    }
    if(!keepPage||!S.fv)S.fv={};
    await sigScan(bytes);
    S.atts=[];
    S.pages=pages;S.annots=(keepAnnots||[]).concat(lifted?lifted.annots:[]);S.sel=null;S.hist=[JSON.stringify(S.annots)];S.hi=0;S.hits=[];S.hix=-1;
    S.thSel=new Set([(keepPage||1)-1]);
    if(!keepPage){S.dirty=false}
    $('#empty').hidden=true;
    if(!keepPage)S.zoom=fitWidthValue(pages[0],1.5);
    if(!keepPage){const z0=S.zoom;[250,700].forEach(ms=>setTimeout(()=>{if(S.pages===pages&&Math.abs(S.zoom-z0)<1e-6){const z=fitWidthValue(pages[0],1.5);if(Math.abs(z-z0)>0.01){setZoom(z,true,true);S.zoom=z;}}},ms));}
    S.cur=keepPage||1;
    buildPages();buildThumbs();renderAllAnnots();
    goto(keepPage||1);
    syncUi();
    detectScanned(pdf);
    /* les pièces jointes sont cherchées après l'affichage : elles ne retardent plus l'ouverture */
    setTimeout(async()=>{
      try{
        const atts=await attScan(pdf,bytes);
        if(S.pages===pages){S.atts=atts;updateAttBar()}
        else{const t=S.tabs.find(t=>t.snap&&t.snap.pages===pages);if(t)t.snap.atts=atts}
      }catch(e){console.warn('attachments',e)}
    },60);
    if(S.q)runSearch(S.q);
    return true;
  }catch(e){
    console.error(e);
    const nm=e&&e.name;
    if(nm==='PasswordException')toast('Ouverture annulée.');
    else if(nm==='InvalidPDFException'||nm==='MissingPDFException'||nm==='UnexpectedResponseException')
      toast('Impossible d\'ouvrir ce fichier : est-il bien un PDF valide ?');
    else
      /* not a PDF-structure problem — surface the real cause instead of a misleading "invalid PDF" message
         (e.g. the local renderer ran out of memory or workers after many documents open at once) */
      toast('Impossible d\'ouvrir ce fichier ('+(e&&e.message||nm||'erreur inconnue')+'). Si cela persiste après avoir ouvert plusieurs documents, fermez quelques onglets ou redémarrez l\'application.',7000);
    return false;
  }finally{busy(false)}
}

/* ---------- tabs: one document per tab, each with its own state ---------- */
const DOCKEYS=['pdf','bytes','name','pages','zoom','annots','sel','hist','hi','imgs','cur','enc','dirty','saveName','fileHandle','fileToken','thSel','fv','scanned','signed','sigFields','sigList','pgUndo','atts'];
const blankDoc=()=>({pdf:null,bytes:null,name:'document',pages:[],zoom:1,annots:[],sel:null,hist:['[]'],hi:0,imgs:{},cur:1,enc:false,dirty:false,saveName:null,fileHandle:null,fileToken:null,thSel:new Set(),pgUndo:[],atts:[]});
function resetPageFlags(){
  for(const pg of S.pages){
    if(pg.task){try{pg.task.cancel()}catch(e){}}
    if(pg.task2){try{pg.task2.cancel()}catch(e){}}
    Object.assign(pg,{rendered:false,busy:false,task:null,tlBuilt:false,tlBusy:false,editing:false,
      rendered2:false,busy2:false,task2:null,tlBuilt2:false,tlBusy2:false,llBuilt:false,llBuilt2:false});
  }
}
function clearActive(){
  if(S.split)toggleSplit(false);
  resetPageFlags();S.gen++;
  Object.assign(S,blankDoc());S.hits=[];S.hix=-1;
  pagesEl.innerHTML='';$('#thumbs').innerHTML='';
}
/* park the active document in its tab and leave the workspace blank */
function detachTab(){
  commitEdit();
  const t=S.tabs[S.ti];
  if(t){const snap={};for(const k of DOCKEYS)snap[k]=S[k];snap.scroll=viewer.scrollTop;t.snap=snap}
  clearActive();S.ti=-1;
}
function attachTab(i){
  const t=S.tabs[i];if(!t||!t.snap)return;
  const sc=t.snap.scroll;
  for(const k of DOCKEYS)S[k]=t.snap[k];
  t.snap=null;S.ti=i;
  resetPageFlags();S.gen++;S.hits=[];S.hix=-1;
  $('#empty').hidden=true;
  buildPages();buildThumbs();paintThumbSel();renderAllAnnots();
  viewer.scrollTop=sc||0;
  syncUi();renderVisible();
  if(S.q&&!$('#search').hidden)runSearch(S.q);
}

/* ---------- split view: a second, independent pane on the same document ---------- */
function setActive(pane){
  S.active=pane;
  $('#stage').classList.toggle('act',S.split&&pane===1);
  $('#stage2').classList.toggle('act',S.split&&pane===2);
  refreshToolbarForActive();
}
function refreshToolbarForActive(){
  const n=S.pages.length;
  const v=(S.split&&S.active===2)?{cur:S.cur2,zoom:S.zoom2}:{cur:S.cur,zoom:S.zoom};
  $('#pgIn').value=v.cur;$('#pgTot').textContent='/ '+n;
  $('#zLbl').textContent=Math.round(v.zoom*100)+' %';
  syncUi();
}
function toggleSplit(on){
  if(on&&!S.pdf){toast('Ouvrez un document avant d\'activer la vue partagée.');return}
  if(on===S.split)return;
  S.split=on;
  $('#main').classList.toggle('split',on);
  $('#stage2').hidden=!on;
  if(on){
    S.cur2=S.cur;S.q2='';S.hits2=[];S.hix2=-1;
    buildPages2();renderAllAnnots();
    fitPage();fitPage2();/* same zoom as clicking "Page", for each view */
    goto(S.cur);goto2(S.cur2);renderVisible2();
    setActive(1);
    toast('Vue partagée activée : chaque vue défile, zoome et recherche indépendamment.');
  }else{
    closeSearch2();
    if(io2)io2.disconnect();io2=null;
    for(const pg of S.pages){if(pg.task2){try{pg.task2.cancel()}catch(e){}}}
    pagesEl2.innerHTML='';
    for(const pg of S.pages)Object.assign(pg,{el2:null,cv2:null,tl2:null,al2:null,rendered2:false,busy2:false,task2:null,tlBuilt2:false,tlBusy2:false});
    setActive(1);
  }
  syncUi();
}
function switchTab(i){
  if(i===S.ti||!S.tabs[i])return;
  detachTab();attachTab(i);renderTabs();
}
/* clic sur le logo : retour à la page d'accueil (le document reste ouvert dans son onglet) */
function goHome(){
  if(!S.pdf||S.ti<0)return;
  detachTab();
  $('#empty').hidden=false;
  syncUi();renderTabs();
  try{renderHomeRecent()}catch(_){}
}
async function closeTab(i){
  const t=S.tabs[i];if(!t)return;
  const act=i===S.ti,d=act?S:t.snap;
  if(act)commitEdit();
  if(d.dirty){
    $('#cfMsg').textContent='« '+d.name+' » contient des modifications non enregistrées. Les fermer les fera perdre.';
    if(!await confirmDiscard(true))return;
  }
  const pdf=d.pdf;
  if(act)clearActive();
  try{if(pdf)await pdf.destroy()}catch(e){}
  S.tabs.splice(i,1);
  if(act){
    S.ti=-1;
    if(S.tabs.length)attachTab(Math.min(i,S.tabs.length-1));
    else{$('#empty').hidden=false;syncUi();if(S.q)runSearch(S.q)}
  }else if(i<S.ti)S.ti--;
  renderTabs();
}
let tabSig='';
function renderTabs(){
  const box=$('#tabs');
  const show=S.tabs.length>1||(S.tabs.length>0&&S.ti<0);
  box.hidden=!show;
  const items=S.tabs.map((t,i)=>{const d=i===S.ti?S:t.snap;return {i,name:d.name,dirty:d.dirty}});
  const sig=show+'|'+S.ti+'|'+items.map(x=>x.name+(x.dirty?'*':'')).join('\u0001');
  if(sig===tabSig)return;tabSig=sig;
  if(!show){box.innerHTML='';return}
  const e=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  box.innerHTML=items.map(x=>'<div class="tab'+(x.i===S.ti?' on':'')+'" role="tab" tabindex="0" aria-selected="'+(x.i===S.ti)+'" data-i="'+x.i+'" title="'+e(x.name)+'.pdf">'
    +(x.dirty?'<i class="d" title="Modifications non enregistrées"></i>':'')+'<span class="t">'+e(x.name)+'</span>'
    +'<button class="x" data-x="'+x.i+'" aria-label="Fermer l\'onglet" title="Fermer">'+ICONS.x+'</button></div>').join('')
    +'<button class="plus" id="tabPlus" title="Ouvrir un autre PDF dans un nouvel onglet" aria-label="Nouvel onglet">+</button>';
  const on=box.querySelector('.tab.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'nearest'});
}
$('#tabs').addEventListener('click',e=>{
  if(Date.now()-tabJustDragged<250){e.stopPropagation();return}
  const x=e.target.closest('[data-x]');
  if(x){e.stopPropagation();closeTab(+x.dataset.x);return}
  if(e.target.closest('#tabPlus')){$('#fPdf').click();return}
  if(Date.now()-tabJustDragged<250)return;
  const t=e.target.closest('.tab');if(t)switchTab(+t.dataset.i);
});
/* drag a tab to put it somewhere else */
let tabDrag=-1;
function clearTabMarks(){$$('#tabs .tab').forEach(t=>t.classList.remove('dropL','dropR','dragging'))}
function moveTab(from,pos){
  if(from===pos||from<0||pos<0||from>=S.tabs.length||pos>=S.tabs.length)return;
  const cur=S.tabs[S.ti],t=S.tabs.splice(from,1)[0];
  S.tabs.splice(pos,0,t);S.ti=S.tabs.indexOf(cur);
  tabSig='';renderTabs();
}
/* réorganisation à la souris : on saisit un onglet et on le glisse (pointer events : même comportement partout, sans la
   glisser-déposer HTML5 qui est capricieux dans les vues web des applications) */
let tabPtr=null,tabJustDragged=0;
function tabTarget(x){
  const ts=[...$('#tabs').querySelectorAll('.tab')];
  for(let k=0;k<ts.length;k++){const r=ts[k].getBoundingClientRect();if(x<r.left+r.width/2)return k}
  return ts.length;
}
$('#tabs').addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch'||e.target.closest('[data-x],#tabPlus'))return;
  const t=e.target.closest('.tab');if(!t)return;
  tabPtr={from:+t.dataset.i,x0:e.clientX,on:false,el:t,id:e.pointerId,to:-1};
});
window.addEventListener('pointermove',e=>{
  const d=tabPtr;if(!d||e.pointerId!==d.id)return;
  if(!d.on){
    if(Math.abs(e.clientX-d.x0)<6)return;
    d.on=true;d.el.classList.add('dragging');document.body.classList.add('tabdrag');
    try{d.el.setPointerCapture(e.pointerId)}catch(_){}
  }
  const box=$('#tabs'),br=box.getBoundingClientRect();
  if(e.clientX<br.left+36)box.scrollLeft-=14;else if(e.clientX>br.right-36)box.scrollLeft+=14;
  const k=tabTarget(e.clientX);d.to=k;
  const ts=[...box.querySelectorAll('.tab')];
  ts.forEach(x=>x.classList.remove('dropL','dropR'));
  if(k<ts.length)ts[k].classList.add('dropL');else if(ts.length)ts[ts.length-1].classList.add('dropR');
});
function endTabDrag(e,cancel){
  const d=tabPtr;if(!d||(e&&e.pointerId!==d.id))return;
  tabPtr=null;document.body.classList.remove('tabdrag');
  if(d.on){
    tabJustDragged=Date.now();
    clearTabMarks();
    if(!cancel&&d.to>=0){let pos=d.to;if(d.from<pos)pos--;moveTab(d.from,pos)}
  }
}
window.addEventListener('pointerup',e=>endTabDrag(e,false));
window.addEventListener('pointercancel',e=>endTabDrag(e,true));
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&tabPtr&&tabPtr.on)endTabDrag(null,true)});
{const br=$('#topbar .brand');
  if(br){br.setAttribute('role','button');br.tabIndex=0;br.title='Page d\'accueil';br.setAttribute('aria-label','Page d\'accueil');
    br.addEventListener('click',goHome);br.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goHome()}})}}
$('#tabs').addEventListener('auxclick',e=>{
  if(e.button!==1)return;const t=e.target.closest('.tab');if(t){e.preventDefault();closeTab(+t.dataset.i)}
});

/* ---------- pages, rendering ---------- */
let io=null,zT=0;
function buildPages(){
  if(io)io.disconnect();
  pagesEl.innerHTML='';S.gen++;
  pagesEl.style.setProperty('--z',S.zoom);
  $('#zLbl').textContent=Math.round(S.zoom*100)+' %';
  io=new IntersectionObserver(es=>{
    for(const e of es){
      const pg=S.pages[+e.target.dataset.n-1];if(!pg)continue;
      if(e.isIntersecting)renderPage(pg);else releasePage(pg);
    }
  },{root:viewer,rootMargin:'100% 0px'});
  for(const pg of S.pages){
    const el=document.createElement('div');el.className='page';el.dataset.n=pg.n;
    el.style.width='calc('+pg.w+'px*var(--z))';el.style.height='calc('+pg.h+'px*var(--z))';
    const cv=document.createElement('canvas');cv.className='cv';
    const tl=document.createElement('div');tl.className='tl';
    const ll=document.createElement('div');ll.className='ll';
    const al=document.createElement('div');al.className='al';
    for(const l of [tl,ll,al]){l.style.width=pg.w+'px';l.style.height=pg.h+'px'}
    el.append(cv,tl,ll,al);pagesEl.append(el);
    pg.el=el;pg.cv=cv;pg.tl=tl;pg.ll=ll;pg.al=al;
    bindLayers(pg);
    buildLinkLayer(pg,1);
    io.observe(el);
  }
}
function nearViewport(pg){
  const r=pg.el.getBoundingClientRect(),v=viewer.getBoundingClientRect();
  return r.bottom>v.top-v.height&&r.top<v.bottom+v.height;
}
function renderVisible(){for(const pg of S.pages)if(nearViewport(pg))renderPage(pg)}
async function renderPage(pg){
  if(pg.rendered||pg.busy)return;
  pg.busy=true;const gen=S.gen;
  try{
    const dpr=Math.min(window.devicePixelRatio||1,2);
    let scale=S.zoom*dpr;
    const px=pg.w*pg.h*scale*scale;if(px>16e6)scale*=Math.sqrt(16e6/px);
    const vp=pg.proxy.getViewport({scale});
    const off=document.createElement('canvas');
    off.width=Math.max(1,Math.floor(vp.width));off.height=Math.max(1,Math.floor(vp.height));
    const ctx=off.getContext('2d',{alpha:false});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,off.width,off.height);
    pg.task=pg.proxy.render({canvasContext:ctx,viewport:vp});
    await pg.task.promise;
    if(gen!==S.gen)return;
    off.className='cv';pg.cv.replaceWith(off);pg.cv=off; /* on échange le canevas au lieu de recopier des millions de pixels */
    pg.rendered=true;
    await buildTextLayer(pg);
  }catch(e){
    if(!(e&&e.name==='RenderingCancelledException'))console.error(e);
  }finally{
    pg.busy=false;pg.task=null;
    if(gen!==S.gen)renderVisible();
  }
}
function releasePage(pg){
  if(pg.task){try{pg.task.cancel()}catch(e){}}
  if(!pg.rendered&&!pg.tlBuilt)return;
  pg.cv.width=pg.cv.height=0;pg.rendered=false;
  if(!pg.editing){pg.tl.textContent='';pg.tlBuilt=false}
}
function rerender(){
  S.gen++;
  for(const pg of S.pages){if(pg.task){try{pg.task.cancel()}catch(e){}}pg.rendered=false}
  renderVisible();
}

/* ---------- pane 2 (split view): independent render/scroll/zoom, same pages ---------- */
let io2=null,zT2=0;
function buildPages2(){
  if(io2)io2.disconnect();
  pagesEl2.innerHTML='';
  pagesEl2.style.setProperty('--z',S.zoom2);
  io2=new IntersectionObserver(es=>{
    for(const e of es){
      const pg=S.pages[+e.target.dataset.n-1];if(!pg)continue;
      if(e.isIntersecting)renderPage2(pg);else releasePage2(pg);
    }
  },{root:viewer2,rootMargin:'100% 0px'});
  for(const pg of S.pages){
    const el=document.createElement('div');el.className='page';el.dataset.n=pg.n;
    el.style.width='calc('+pg.w+'px*var(--z))';el.style.height='calc('+pg.h+'px*var(--z))';
    const cv=document.createElement('canvas');cv.className='cv';
    const tl=document.createElement('div');tl.className='tl';
    const ll=document.createElement('div');ll.className='ll2';
    const al=document.createElement('div');al.className='al';
    for(const l of [tl,ll,al]){l.style.width=pg.w+'px';l.style.height=pg.h+'px'}
    el.append(cv,tl,ll,al);pagesEl2.append(el);
    pg.el2=el;pg.cv2=cv;pg.tl2=tl;pg.ll2=ll;pg.al2=al;
    buildLinkLayer(pg,2);
    io2.observe(el);
  }
}
function nearViewport2(pg){
  if(!pg.el2)return false;
  const r=pg.el2.getBoundingClientRect(),v=viewer2.getBoundingClientRect();
  return r.bottom>v.top-v.height&&r.top<v.bottom+v.height;
}
function renderVisible2(){for(const pg of S.pages)if(nearViewport2(pg))renderPage2(pg)}
async function renderPage2(pg){
  if(pg.rendered2||pg.busy2)return;
  pg.busy2=true;const gen=S.gen;
  try{
    const dpr=Math.min(window.devicePixelRatio||1,2);
    let scale=S.zoom2*dpr;
    const px=pg.w*pg.h*scale*scale;if(px>16e6)scale*=Math.sqrt(16e6/px);
    const vp=pg.proxy.getViewport({scale});
    const off=document.createElement('canvas');
    off.width=Math.max(1,Math.floor(vp.width));off.height=Math.max(1,Math.floor(vp.height));
    const ctx=off.getContext('2d',{alpha:false});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,off.width,off.height);
    pg.task2=pg.proxy.render({canvasContext:ctx,viewport:vp});
    await pg.task2.promise;
    if(gen!==S.gen||!pg.cv2)return;
    off.className='cv';pg.cv2.replaceWith(off);pg.cv2=off;
    pg.rendered2=true;
    await buildTextLayer2(pg);
  }catch(e){
    if(!(e&&e.name==='RenderingCancelledException'))console.error(e);
  }finally{
    pg.busy2=false;pg.task2=null;
    if(gen!==S.gen)renderVisible2();
  }
}
function releasePage2(pg){
  if(pg.task2){try{pg.task2.cancel()}catch(e){}}
  if(!pg.rendered2&&!pg.tlBuilt2)return;
  if(pg.cv2)pg.cv2.width=pg.cv2.height=0;pg.rendered2=false;
  if(pg.tl2){pg.tl2.textContent='';pg.tlBuilt2=false}
}
function rerender2(){
  for(const pg of S.pages){if(pg.task2){try{pg.task2.cancel()}catch(e){}}pg.rendered2=false}
  renderVisible2();
}

/* ---------- links embedded in the PDF itself (table of contents, cross-references, web links) ----------
   Separate from .al/.al2 (the user's own added annotations) : these come from the PDF's own Link
   annotations and only ever navigate or open a URL, they're never edited. Built once per page right
   after its layer exists - cheap (a handful of absolutely-positioned divs), so there's no need to tie
   it to the render/release visibility cycle the way the canvas and text layer are. */
async function buildLinkLayer(pg,pane){
  const layer=pane===2?pg.ll2:pg.ll;
  const builtKey=pane===2?'llBuilt2':'llBuilt';
  if(!layer||pg[builtKey])return;
  pg[builtKey]=true;
  try{
    const annots=await pg.proxy.getAnnotations({intent:'display'});
    const links=annots.filter(a=>a.subtype==='Link'&&(a.url||a.unsafeUrl||(a.dest&&a.dest.length!==0)));
    buildFormFields(pg,layer,annots);
    const clips=annots.filter(a=>a.subtype==='FileAttachment'&&a.file&&a.rect);
    if(!links.length&&!clips.length)return;
    const frag=document.createDocumentFragment();
    for(const a of clips){
      const p1=pg.vp1.convertToViewportPoint(a.rect[0],a.rect[1]),p2=pg.vp1.convertToViewportPoint(a.rect[2],a.rect[3]);
      const x=Math.min(p1[0],p2[0]),y=Math.min(p1[1],p2[1]),w=Math.max(18,Math.abs(p2[0]-p1[0])),h=Math.max(18,Math.abs(p2[1]-p1[1]));
      const fn=safeFn(a.file.filename||a.file.rawFilename);
      const hit=document.createElement('div');
      hit.className='lnkhit clip';hit.setAttribute('role','button');hit.tabIndex=0;
      hit.style.left=x+'px';hit.style.top=y+'px';hit.style.width=w+'px';hit.style.height=h+'px';
      hit.title='Ouvrir la pièce jointe « '+fn+' »';
      const go=ev=>{ev.preventDefault();ev.stopPropagation();openClip(fn,pg.n)};
      hit.addEventListener('pointerdown',e=>e.stopPropagation());hit.addEventListener('click',go);
      hit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});
      frag.append(hit);
    }
    for(const a of links){
      const p1=pg.vp1.convertToViewportPoint(a.rect[0],a.rect[1]),p2=pg.vp1.convertToViewportPoint(a.rect[2],a.rect[3]);
      const x=Math.min(p1[0],p2[0]),y=Math.min(p1[1],p2[1]),w=Math.abs(p2[0]-p1[0]),h=Math.abs(p2[1]-p1[1]);
      const hit=document.createElement('div');
      hit.className='lnkhit';
      hit.style.left=x+'px';hit.style.top=y+'px';hit.style.width=w+'px';hit.style.height=h+'px';
      hit.title=a.url||a.unsafeUrl||'Aller à la page liée';
      hit.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();followLink(a,pane)});
      frag.append(hit);
    }
    layer.append(frag);
  }catch(e){console.error(e)}
}
/* ---------- form fields (AcroForm): filled on top of the page, written into the PDF on save ---------- */
function buildFormFields(pg,layer,annots){
  if(window.PdfSign&&S.sigFields&&S.sigFields.length){
    for(const a of annots){
      if(a.subtype!=='Widget'||a.fieldType!=='Sig'||!a.fieldName)continue;
      const sf=S.sigFields.find(f=>f.name===a.fieldName&&!f.signed);if(!sf)continue;
      const p1=pg.vp1.convertToViewportPoint(a.rect[0],a.rect[1]),p2=pg.vp1.convertToViewportPoint(a.rect[2],a.rect[3]);
      const x=Math.min(p1[0],p2[0]),y=Math.min(p1[1],p2[1]),w=Math.abs(p2[0]-p1[0]),h=Math.abs(p2[1]-p1[1]);
      if(w<8||h<8)continue;
      const b=document.createElement('div');b.className='sigfld';b.setAttribute('role','button');b.tabIndex=0;
      b.textContent='✍ Cliquer pour signer';b.title='Signer ici avec une signature numérique';
      b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;font-size:'+Math.max(7,Math.min(h*0.5,13))+'px';
      const go=()=>startSign({fieldName:sf.name,page:sf.page,rect:sf.rect});
      b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',go);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
      layer.append(b);
    }
  }
  const ws=annots.filter(a=>a.subtype==='Widget'&&a.fieldName&&!a.pushButton&&!a.readOnly&&(a.fieldType==='Tx'||a.fieldType==='Btn'||a.fieldType==='Ch'));
  if(!ws.length)return;
  const frag=document.createDocumentFragment();
  const cur=(a)=>S.fv[a.fieldName]!==undefined?S.fv[a.fieldName]:a.fieldValue;
  const set=(name,v)=>{S.fv[name]=v;S.dirty=true;syncUi();renderTabs()};
  for(const a of ws){
    const p1=pg.vp1.convertToViewportPoint(a.rect[0],a.rect[1]),p2=pg.vp1.convertToViewportPoint(a.rect[2],a.rect[3]);
    const x=Math.min(p1[0],p2[0]),y=Math.min(p1[1],p2[1]),w=Math.abs(p2[0]-p1[0]),h=Math.abs(p2[1]-p1[1]);
    if(w<3||h<3)continue;
    let el;
    if(a.fieldType==='Tx'){
      el=document.createElement(a.multiLine?'textarea':'input');
      if(!a.multiLine)el.type=a.password?'password':'text';
      el.value=Array.isArray(cur(a))?cur(a).join('\n'):(cur(a)||'');
      if(a.maxLen)el.maxLength=a.maxLen;
      el.style.fontSize=(a.multiLine?Math.min(12,h/3):Math.max(6,Math.min(h*0.7,14)))+'px';
      el.addEventListener('input',()=>set(a.fieldName,el.value));
    }else if(a.fieldType==='Btn'&&a.checkBox){
      el=document.createElement('input');el.type='checkbox';
      const v=cur(a);el.checked=!!v&&v!=='Off';
      el.addEventListener('change',()=>set(a.fieldName,el.checked));
    }else if(a.fieldType==='Btn'&&a.radioButton){
      el=document.createElement('input');el.type='radio';el.name='fr_'+a.fieldName+'_'+pg.n;
      const bv=a.buttonValue;el.checked=cur(a)===bv;el.dataset.fr=a.fieldName;
      el.addEventListener('change',()=>{set(a.fieldName,bv);document.querySelectorAll('input[data-fr]').forEach(r=>{if(r!==el&&r.dataset.fr===a.fieldName)r.checked=false})});
    }else if(a.fieldType==='Ch'){
      el=document.createElement('select');
      if(a.multiSelect)el.multiple=true;
      const v=cur(a),vs=Array.isArray(v)?v:[v];
      if(!a.multiSelect)el.append(new Option('',''));
      for(const o of a.options||[]){const op=new Option(o.displayValue||o.exportValue,o.exportValue);if(vs.includes(o.exportValue))op.selected=true;el.append(op)}
      el.style.fontSize=Math.max(6,Math.min(h*0.7,13))+'px';
      el.addEventListener('change',()=>set(a.fieldName,a.multiSelect?el.value:el.value));
    }else continue;
    el.className='fld';el.setAttribute('aria-label',a.alternativeText||a.fieldName);
    Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
    frag.append(el);
  }
  layer.append(frag);
}
async function followLink(a,pane){
  try{
    if(a.url||a.unsafeUrl){openExternal(a.url||a.unsafeUrl);return}
    let dest=a.dest;
    if(typeof dest==='string')dest=await S.pdf.getDestination(dest);
    if(!dest||!dest.length){toast('Ce lien ne pointe vers rien de reconnu.');return}
    const idx=await S.pdf.getPageIndex(dest[0]);
    if(pane===2)goto2(idx+1);else goto(idx+1);
  }catch(e){console.error(e);toast('Impossible de suivre ce lien.')}
}
async function buildTextLayer2(pg){
  if(pg.tlBuilt2||pg.tlBusy2||!pg.tl2)return;
  pg.tlBusy2=true;
  try{
    const groups=await getGroups(pg);
    if(!pg.rendered2)return;
    fillFonts(pg);
    pg.tl2.textContent='';
    const frag=document.createDocumentFragment();
    groups.forEach((g,i)=>{const sp=document.createElement('span');sp.dataset.g=i;setSpan(sp,g);frag.append(sp)});
    pg.tl2.append(frag);pg.tlBuilt2=true;
    paintMarks2(pg);
  }finally{pg.tlBusy2=false}
}

/* ---------- text extraction, grouping, text layer ---------- */
function cssFont(k){
  if(typeof k==='string'&&k.startsWith('u:')){
    const fam=k.slice(2),f=S.fonts.find(x=>x.family===fam);
    return (f?f.cssFam+',':'')+'Helvetica,Arial,"Liberation Sans",sans-serif';
  }
  return k==='times'?'"Times New Roman",Times,"Liberation Serif",serif'
    :k==='cour'?'"Courier New",Courier,"Liberation Mono",monospace'
    :'Helvetica,Arial,"Liberation Sans",sans-serif';
}
const mctx=document.createElement('canvas').getContext('2d');
function natW(str,kind,bold,italic){
  mctx.font=(italic?'italic ':'')+(bold?'bold ':'')+'100px '+cssFont(kind);
  return mctx.measureText(str).width/100;
}
function kindFrom(name,fam){
  const isSerif=/serif/.test(fam||'')&&!/sans-serif/.test(fam||'');
  if(/arial|helvet|sans|calibri|verdana|tahoma|segoe|roboto|inter|gothic|open ?sans|lato/i.test(name))return 'helv';
  if(/mono|courier|consol|typewriter/i.test(name)||/monospace/.test(fam||''))return 'cour';
  if(/times|georgia|garamond|palatino|minion|cambria|bookman|century|serif|roman|baskerville|didot/i.test(name)||isSerif)return 'times';
  return 'helv';
}
function fontInfo(pg,id){
  let name='',bold=false,italic=false,known=false;
  try{
    if(pg.proxy.commonObjs.has(id)){
      const f=pg.proxy.commonObjs.get(id);known=true;
      name=f.name||'';bold=!!f.bold;italic=!!f.italic;
    }
  }catch(e){}
  if(/bold|black|heavy|semibold|demi/i.test(name))bold=true;
  if(/italic|oblique/i.test(name))italic=true;
  const fam=((pg.styles||{})[id]||{}).fontFamily||'';
  return {kind:kindFrom(name,fam),bold,italic,name,known};
}
function getGroups(pg){
  if(pg.groups)return Promise.resolve(pg.groups);
  if(pg.gp)return pg.gp;
  pg.gp=(async()=>{
    const tc=await pg.proxy.getTextContent();
    pg.styles=tc.styles;
    const out=[];let prev=null;
    for(const it of tc.items){
      if(!('str' in it)||!it.str.trim())continue;
      const tx=pdfjsLib.Util.transform(pg.vp1.transform,it.transform);
      const size=Math.hypot(tx[2],tx[3]);
      if(!(size>0.5))continue;
      const st=tc.styles[it.fontName]||{};
      const wd=(Number.isFinite(it.width)&&it.width>0)?it.width:size*0.5*it.str.length; /* fonts with missing/invalid metrics */
      if(!Number.isFinite(tx[4])||!Number.isFinite(tx[5]))continue;
      const cur={str:it.str,x:tx[4],y:tx[5],w:wd,size,ang:Math.atan2(tx[1],tx[0]),font:it.fontName,
        asc:clamp(Number.isFinite(st.ascent)?st.ascent:0.85,0.6,1.1),desc:clamp(Number.isFinite(st.descent)?st.descent:-0.2,-0.4,-0.05), /* Type 3 fonts (e.g. PDFs saved from Chrome) report no ascent/descent */
        kind:kindFrom('',st.fontFamily),bold:false,italic:false};
      if(prev&&Math.abs(cur.ang)<1e-3&&Math.abs(prev.ang)<1e-3&&cur.font===prev.font&&
         Math.abs(size-prev.size)<0.6&&Math.abs(cur.y-prev.y)<0.25*size){
        const gap=cur.x-(prev.x+prev.w);
        if(gap>-0.6*size&&gap<0.9*size){
          const sp=(gap>0.17*size&&!/\s$/.test(prev.str)&&!/^\s/.test(cur.str))?' ':'';
          prev.str+=sp+cur.str;prev.w=Math.max(prev.w,cur.x+cur.w-prev.x);continue;
        }
      }
      if(!cur.str.trim())continue;
      out.push(cur);prev=cur;
    }
    for(const g of out)g.str=g.str.replace(/\s+$/,'');
    pg.groups=out;return out;
  })();
  return pg.gp;
}
function fillFonts(pg){
  if(pg.fontsDone||!pg.groups)return;
  const cache={};let all=true;
  for(const g of pg.groups){
    let fi=cache[g.font];if(!fi){fi=cache[g.font]=fontInfo(pg,g.font);if(!fi.known)all=false}
    g.kind=fi.kind;g.bold=fi.bold;g.italic=fi.italic;g.fname=fi.name;
    if(fi.known&&fi.name&&!cache['b'+g.font]){cache['b'+g.font]=1;const bf=bundledFor(parseFontName(fi.name).key);if(bf&&!findUserFamily(parseFontName(fi.name).key))wantBundled(bf)}
  }
  pg.fontsDone=all;
}
function setSpan(sp,g){
  sp.textContent=g.str;
  const nw=natW(g.str,g.kind,g.bold,g.italic)*g.size;
  const r=nw>0?clamp(g.w/nw,0.2,5):1;
  sp.style.fontFamily=cssFont(g.kind);sp.style.fontSize=g.size+'px';
  sp.style.fontWeight=g.bold?'bold':'normal';sp.style.fontStyle=g.italic?'italic':'normal';
  sp.style.transform='translate('+g.x+'px,'+g.y+'px) rotate('+g.ang+'rad) translateY('+(-g.asc*g.size)+'px) scaleX('+r+')';
}
async function buildTextLayer(pg){
  if(pg.tlBuilt||pg.tlBusy)return;
  pg.tlBusy=true;
  try{
    const groups=await getGroups(pg);
    if(!pg.rendered)return;
    fillFonts(pg);
    pg.tl.textContent='';
    const frag=document.createDocumentFragment();
    groups.forEach((g,i)=>{const sp=document.createElement('span');sp.dataset.g=i;setSpan(sp,g);frag.append(sp)});
    pg.tl.append(frag);pg.tlBuilt=true;
    detectAutoLinks(pg);
    paintMarks(pg);
  }finally{pg.tlBusy=false}
}

/* ---------- thumbnails ---------- */
let tio=null,tq=[],tbusy=false;
function buildThumbs(){
  const box=$('#thumbs');box.innerHTML='';
  if(tio)tio.disconnect();tq=[];
  if(S.thumbsOpen===undefined)S.thumbsOpen=innerWidth>700&&!document.documentElement.classList.contains('phone');
  box.hidden=!S.thumbsOpen;$('#bThumbs').classList.toggle('on',S.thumbsOpen);
  tio=new IntersectionObserver(es=>{
    for(const e of es)if(e.isIntersecting){tio.unobserve(e.target);tq.push(S.pages[+e.target.dataset.n-1])}
    pumpThumbs();
  },{root:box,rootMargin:'300px 0px'});
  for(const pg of S.pages){
    const d=document.createElement('div');d.className='th';d.dataset.n=pg.n;
    d.draggable=true;
    d.innerHTML='<div class="box" style="width:118px;height:'+Math.round(118*pg.h/pg.w)+'px"></div><span>'+pg.n+'</span>'
      +'<div class="acts"><button data-a="up" title="Monter">'+ICONS.up+'</button><button data-a="down" title="Descendre">'+ICONS.down+'</button><button data-a="rotr" title="Pivoter">'+ICONS.rotr+'</button><button data-a="del" title="Supprimer">'+ICONS.trash+'</button></div>';
    d.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')d._enter=performance.now()});
    d.addEventListener('click',e=>thClick(e,pg));
    d.addEventListener('contextmenu',e=>thMenu(e,pg));
    d.addEventListener('dragstart',e=>thDragStart(e,pg));
    d.addEventListener('dragover',e=>thDragOver(e,pg));
    d.addEventListener('drop',e=>thDrop(e,pg));
    d.addEventListener('dragend',clearDrag);
    box.append(d);tio.observe(d);pg.th=d;
  }
}
/* right-click menus (thumbnails, gaps between thumbnails, annotations): our own, never the browser's one */
let pgCtx={};
function closePgMenu(){$('#pgMenu').hidden=true}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#pgMenu').hidden){closePgMenu()}});
function showCtx(e,items){
  const m=$('#pgMenu');
  m.innerHTML=items.map(it=>'<button class="mi" role="menuitem" data-pg="'+it[0]+'"'+(it[2]?' disabled':'')+'>'+it[1]+'</button>').join('');
  m.hidden=false;
  m.style.left=Math.max(8,Math.min(e.clientX,innerWidth-m.offsetWidth-8))+'px';
  m.style.top=Math.max(8,Math.min(e.clientY,innerHeight-m.offsetHeight-8))+'px';
}
function thMenu(e,pg){
  e.preventDefault();e.stopPropagation();
  const i=S.pages.indexOf(pg);
  if(!S.thSel.has(i)){S.thSel=new Set([i]);paintThumbSel();syncUi()}
  const sel=selIdx();
  pgCtx={mode:'th',first:sel[0],last:sel[sel.length-1]};
  const no=!pageClip;
  showCtx(e,[['blank','Ajouter une page vide après'],['copy',sel.length>1?'Copier les pages':'Copier la page'],['pbefore','Coller avant'+(sel.length>1?' la sélection':' cette page'),no],['pafter','Coller après'+(sel.length>1?' la sélection':' cette page'),no]]);
}
$('#pgMenu').addEventListener('click',e=>{
  const b=e.target.closest('[data-pg]');if(!b||b.disabled)return;closePgMenu();
  const k=b.dataset.pg,c=pgCtx;
  if(k==='blank')pageOp('blank',c.mode==='gap'?[c.at]:undefined);
  else if(k==='copy')copyPagesToClip();
  else if(k==='pbefore')insertPagesFrom(pageClip.bytes,c.first,'collée');
  else if(k==='pafter')insertPagesFrom(pageClip.bytes,c.last+1,'collée');
  else if(k==='phere')insertPagesFrom(pageClip.bytes,c.at+1,'collée');
  else if(k==='delann')removeAnn(c.id,true);
  else viewerMenuAction(k,c);
});
function boxOfRange(rng){
  let pg=null,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const r of rng.getClientRects()){
    if(r.width<1||r.height<2)continue;
    const p=pageAtXY(r.left+r.width/2,r.top+r.height/2);if(!p||(pg&&p!==pg))continue;pg=p;
    const a=ptInPage(p,r.left,r.top),b=ptInPage(p,r.right,r.bottom);
    x0=Math.min(x0,a.x);y0=Math.min(y0,a.y);x1=Math.max(x1,b.x);y1=Math.max(y1,b.y);
  }
  return pg?{pg,x:x0,y:y0,w:x1-x0,h:y1-y0}:null;
}
function viewerMenuAction(k,c){
  if(k==='tcopy')copyText(c.sel.text);
  else if(k==='tfind'){$('#sIn').value=c.sel.text;openSearch();runSearch(c.sel.text)}
  else if(k==='thl'||k==='tul'||k==='tst')highlightSelection(c.sel.rng,k==='thl'?'hl':k==='tul'?'ul':'st');
  else if(k==='tnote'){const b=boxOfRange(c.sel.rng);if(b){createNote(b.pg,{x:b.x+b.w,y:b.y});const sel=getSelection();if(sel)sel.removeAllRanges()}}
  else if(k==='tlink'){
    const b=boxOfRange(c.sel.rng);if(!b)return;
    const a={id:uid(),type:'link',n:b.pg.n,x:b.x,y:b.y,w:Math.max(b.w,8),h:Math.max(b.h,8),url:''};
    S.annots.push(a);pushHist();renderOne(a);selectAnn(a.id);
    const sel=getSelection();if(sel)sel.removeAllRanges();
    setTimeout(()=>{const i=$('#propbar [data-k="url"]');if(i)i.focus()},30);
  }
  else if(k==='tshare'){try{navigator.share({text:c.sel.text}).catch(()=>{})}catch(_){}}
  else if(k==='aprop'){const a=findAnn(c.id);if(!a)return;selectAnn(a.id);if(a.type==='text'||a.type==='edit'||a.type==='note'){const f=findAnn(a.id);try{if(a.type!=='note')editText(f)}catch(_){}}}
  else if(k==='acopy'){const a=findAnn(c.id);if(a){annClip=JSON.parse(JSON.stringify(a));toast('Copié.',1800)}}
  else if(k==='adup'){selectAnn(c.id);dupAnn()}
  else if(k==='apaste'&&annClip&&c.pg){
    const b=JSON.parse(JSON.stringify(annClip));b.id=uid();b.n=c.pg.n;
    if(b.type==='edit'){b.type='text';delete b.cx;delete b.cy;delete b.cw;delete b.ch;delete b.bg;delete b.orig}
    const pt=c.pt||{x:20,y:20};
    if(b.pts){let mx=1e9,my=1e9;for(const p of b.pts){mx=Math.min(mx,p[0]);my=Math.min(my,p[1])}b.pts=b.pts.map(p=>[p[0]-mx+pt.x,p[1]-my+pt.y])}
    else{b.x=Math.max(0,Math.min(pt.x,c.pg.w-(b.w||20)));b.y=Math.max(0,Math.min(pt.y,c.pg.h-(b.h||20)))}
    S.annots.push(b);pushHist();renderOne(b);selectAnn(b.id);
  }
  else if(k==='atext'&&c.pg)createText(c.pg,c.pt);
  else if(k==='anote'&&c.pg)createNote(c.pg,c.pt);
  else if(k==='ocrimg'&&c.pg&&c.img)ocrRegion(c.pg,c.img);
  else if(k.startsWith('mode-'))setTool(k.slice(5));
  else if(k==='save')$('#bSave').click();
  else if(k==='print')printPdf();
  else if(k==='sign'&&c.el)c.el.click();
  else if(k==='sigs')showSigDetails();
  else if(k==='lopen')openExternal(c.href);
  else if(k==='lcopy')copyText(c.href);
}

/* right-click between two thumbnails: add or paste a page right there */
$('#thumbs').addEventListener('contextmenu',e=>{
  if(e.target.closest('.th')||!S.pages.length)return;
  e.preventDefault();
  let at=-1;S.pages.forEach((p,i)=>{if(p.th&&p.th.getBoundingClientRect().top<e.clientY)at=i});
  pgCtx={mode:'gap',at};
  showCtx(e,[['blank','Ajouter une page vide ici'],['phere','Coller ici',!pageClip]]);
});
/* ---------- context menu (right click on Mac / Windows, long press on a phone or tablet) ---------- */
let annClip=null;
const pageAtXY=(x,y)=>S.pages.find(p=>{const b=p.el.getBoundingClientRect();return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom});
function ptInPage(pg,x,y){const pr=pg.al.getBoundingClientRect(),k=pr.width/pg.w;return {x:(x-pr.left)/k,y:(y-pr.top)/k}}
function viewerSel(){const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount||!viewer.contains(s.anchorNode))return null;const rng=s.getRangeAt(0).cloneRange();const text=s.toString().replace(/\s+/g,' ').trim();return text?{rng,text}:null}
function selHit(sel,x,y){return sel&&[...sel.rng.getClientRects()].some(r=>x>=r.left-3&&x<=r.right+3&&y>=r.top-3&&y<=r.bottom+3)}
async function copyText(t){
  try{await navigator.clipboard.writeText(t)}
  catch(e){const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.append(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove()}
  toast('Copié.',1800);
}
const MODE_ITEMS=()=>[['mode-hand','Lecture'],['mode-sel','Sélection'],['mode-edit','Modification']].map(([k,l])=>[k,(S.tool===k.slice(5)?'✓ ':'')+'Mode '+l.toLowerCase()]);
function openViewerMenu(x,y,target,selOv){
  if(!S.pdf)return false;
  const pg=pageAtXY(x,y),ev={clientX:x,clientY:y};
  const sf=target&&target.closest?target.closest('.sigfld'):null;
  if(sf){pgCtx={mode:'v',el:sf};showCtx(ev,[['sign','Signer ici…'],['sigs','Signatures du document']]);return true}
  const sel=selOv||viewerSel();
  if(sel&&selHit(sel,x,y)){
    const q=sel.text.length>28?sel.text.slice(0,28)+'…':sel.text;
    pgCtx={mode:'v',sel,pg};
    const it=[['tcopy','Copier'],['tfind','Rechercher « '+q+' »'],['thl','Surligner'],['tul','Souligner'],['tst','Barrer'],['tnote','Ajouter un commentaire'],['tlink','Créer un lien…']];
    if(navigator.share)it.push(['tshare','Partager…']);
    it.push(...MODE_ITEMS());
    showCtx(ev,it);return true;
  }
  let hit=null;
  for(const n of viewer.querySelectorAll('.a[data-id]')){
    const r=n.getBoundingClientRect();
    if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)hit=n;
  }
  if(hit){
    const a=findAnn(hit.dataset.id);
    if(a){
      pgCtx={mode:'ann',id:a.id};
      showCtx(ev,[['aprop',a.type==='text'||a.type==='edit'||a.type==='note'?'Modifier':'Propriétés'],['acopy','Copier'],['adup','Dupliquer'],['delann','Supprimer'],...MODE_ITEMS()]);
      return true;
    }
  }
  const lk=target&&target.closest?target.closest('.lnkhit[data-href]'):null;
  if(lk){pgCtx={mode:'v',href:lk.dataset.href};showCtx(ev,[['lopen','Ouvrir le lien'],['lcopy','Copier l\'adresse du lien']]);return true}
  const pt0=pg?ptInPage(pg,x,y):null;let img0=pg&&pg.imgs&&LOCAL&&!S.enc?imageAt(pg,pt0):null;
  if(img0&&textInRect(pg,img0)>=8)img0=null;
  pgCtx={mode:'v',pg,pt:pt0,img:img0};
  const it=[];
  if(img0)it.push(['ocrimg','Reconnaître le texte de l\'image (OCR)']);
  it.push(['apaste','Coller',!annClip||!pg]);
  if(pg)it.push(['atext','Ajouter un texte ici'],['anote','Ajouter une note ici']);
  it.push(...MODE_ITEMS(),['save','Enregistrer'],['print','Imprimer…']);
  showCtx(ev,it);return true;
}
viewer.addEventListener('contextmenu',e=>{
  if(e.target.closest('input,textarea,[contenteditable="true"]'))return;
  {const pg0=S.pdf&&!e.target.closest('.a,.lnkhit,.sigfld')?pageAtXY(e.clientX,e.clientY):null;
   if(pg0&&!pg0.imgs){const x=e.clientX,y=e.clientY,tg=e.target;e.preventDefault();e.stopPropagation();Promise.all([getImages(pg0),getGroups(pg0)]).then(()=>openViewerMenu(x,y,tg));return}}
  if(openViewerMenu(e.clientX,e.clientY,e.target)){e.preventDefault();e.stopPropagation()}
});
/* phone / tablet: a long press on something selected (text, annotation, signature field, link) opens the same menu */
if(COARSE){
  let lpT=0,lpX=0,lpY=0,lpOn=false;
  const lpOff=()=>{clearTimeout(lpT);lpT=0};
  viewer.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'||e.target.closest('input,textarea,[contenteditable="true"]'))return;
    lpOff();lpX=e.clientX;lpY=e.clientY;const tg=e.target,snap=viewerSel();
    lpT=setTimeout(()=>{
      lpT=0;
      const sel=snap;
      let ok=!!tg.closest('.sigfld')||!!tg.closest('.lnkhit[data-href]')||selHit(sel,lpX,lpY);
      if(!ok&&S.sel){const n=viewer.querySelector('.a[data-id="'+S.sel+'"]');if(n){const r=n.getBoundingClientRect();ok=lpX>=r.left&&lpX<=r.right&&lpY>=r.top&&lpY<=r.bottom}}
      if(ok&&openViewerMenu(lpX,lpY,tg,snap)){lpOn=true;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}}
    },550);
  },true);
  viewer.addEventListener('pointermove',e=>{if(lpT&&Math.hypot(e.clientX-lpX,e.clientY-lpY)>9)lpOff()},true);
  for(const ev of ['pointerup','pointercancel'])viewer.addEventListener(ev,lpOff,true);
  viewer.addEventListener('click',e=>{if(lpOn){lpOn=false;e.preventDefault();e.stopPropagation()}},true);
}
document.addEventListener('pointerdown',e=>{if(!$('#pgMenu').hidden&&!e.target.closest('#pgMenu'))closePgMenu()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePgMenu()});
/* no browser context menu anywhere (it only offered "Reload"), except in text fields */
document.addEventListener('contextmenu',e=>{const t=e.target;if(t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]'))return;e.preventDefault()});
async function pumpThumbs(){
  if(tbusy)return;tbusy=true;
  while(tq.length){
    const pg=tq.shift();
    if(!pg||!pg.th||pg.th.dataset.done)continue;
    try{
      const dpr=Math.min(devicePixelRatio||1,2);
      const vp=pg.proxy.getViewport({scale:118*dpr/pg.w});
      const c=document.createElement('canvas');c.width=Math.max(1,Math.floor(vp.width));c.height=Math.max(1,Math.floor(vp.height));
      const tctx=c.getContext('2d',{alpha:false});tctx.fillStyle='#fff';tctx.fillRect(0,0,c.width,c.height);
      c.style.width='118px';c.style.height=Math.round(118*pg.h/pg.w)+'px';
      await pg.proxy.render({canvasContext:tctx,viewport:vp}).promise;
      pg.th.dataset.done=1;pg.th.querySelector('.box').replaceWith(c);
    }catch(e){}
  }
  tbusy=false;
}

/* ---------- navigation and zoom ---------- */
function setCur(n){
  S.cur=n;$('#pgIn').value=n;$('#pgTot').textContent='/ '+S.pages.length;
  if(S.thSel.size<=1)S.thSel=new Set([n-1]);
  paintThumbSel();
  $$('.th.cur').forEach(t=>t.classList.remove('cur'));
  const pg=S.pages[n-1];
  if(pg&&pg.th){
    pg.th.classList.add('cur');
    const t=$('#thumbs');
    if(!t.hidden&&(pg.th.offsetTop<t.scrollTop||pg.th.offsetTop+pg.th.offsetHeight>t.scrollTop+t.clientHeight))t.scrollTop=pg.th.offsetTop-24;
  }
  syncUi();
}
function goto(n){
  n=clamp(Math.round(n)||1,1,S.pages.length||1);
  const pg=S.pages[n-1];if(!pg)return;
  viewer.scrollTop=pg.el.offsetTop-12;setCur(n);
}
let sraf=0;
viewer.addEventListener('scroll',()=>{if(sraf)return;sraf=requestAnimationFrame(()=>{sraf=0;updateCur()})});
function updateCur(){
  if(!S.pages.length)return;
  const y=viewer.scrollTop+viewer.clientHeight*0.35;let lo=0,hi=S.pages.length-1;
  while(lo<hi){const m=(lo+hi+1)>>1;if(S.pages[m].el.offsetTop<=y)lo=m;else hi=m-1}
  if(S.cur!==lo+1)setCur(lo+1);
}
const ZMIN=0.5; /* manual zoom-out stops at 50 % ; the 'fit' commands may go lower for very large pages */
function setZoom(z,noAnchor,free){
  z=clamp(z,free?0.05:ZMIN,4);
  let anchor=null;
  if(!noAnchor&&S.pages.length&&S.pages[S.cur-1]&&S.pages[S.cur-1].el){
    const pg=S.pages[S.cur-1];anchor={n:S.cur,f:(viewer.scrollTop-pg.el.offsetTop)/pg.el.offsetHeight};
  }
  S.zoom=z;pagesEl.style.setProperty('--z',z);$('#zLbl').textContent=Math.round(z*100)+' %';
  if(anchor){const pg=S.pages[anchor.n-1];viewer.scrollTop=pg.el.offsetTop+anchor.f*pg.el.offsetHeight}
  clearTimeout(zT);zT=setTimeout(rerender,140);
}
function stepZoom(dir){
  const z=S.zoom;
  if(dir>0){const n=ZSTEPS.find(s=>s>z*1.02);setZoom(n||4)}
  else{const n=[...ZSTEPS].reverse().find(s=>s<z/1.02);setZoom(n||0.1)}
}
function fitWidthValue(pg,cap,ve){
  const gut=innerWidth<=700?18:36;
  return clamp(((ve||viewer).clientWidth-gut)/pg.w,0.05,cap||4);
}
function fitWidth(){const pg=S.pages[S.cur-1]||S.pages[0];if(pg)setZoom(fitWidthValue(pg),true,true)}
function fitPage(){
  const pg=S.pages[S.cur-1]||S.pages[0];if(!pg)return;
  setZoom(Math.min(fitWidthValue(pg),(viewer.clientHeight-30)/pg.h),false,true);
}
viewer.addEventListener('wheel',e=>{
  if(!(e.ctrlKey||e.metaKey)||!S.pages.length)return;
  e.preventDefault();setZoom(S.zoom*Math.exp(-e.deltaY*0.0022));
},{passive:false});

/* ---------- pane 2: independent navigation and zoom ---------- */
function setCur2(n){
  S.cur2=n;refreshToolbarForActive();
}
function goto2(n){
  n=clamp(Math.round(n)||1,1,S.pages.length||1);
  const pg=S.pages[n-1];if(!pg||!pg.el2)return;
  viewer2.scrollTop=pg.el2.offsetTop-12;setCur2(n);
}
let sraf2=0;
viewer2.addEventListener('scroll',()=>{if(sraf2)return;sraf2=requestAnimationFrame(()=>{sraf2=0;updateCur2()})});
function updateCur2(){
  if(!S.pages.length||!S.split)return;
  const y=viewer2.scrollTop+viewer2.clientHeight*0.35;let lo=0,hi=S.pages.length-1;
  while(lo<hi){const m=(lo+hi+1)>>1;if(S.pages[m].el2&&S.pages[m].el2.offsetTop<=y)lo=m;else hi=m-1}
  if(S.cur2!==lo+1)setCur2(lo+1);
}
function setZoom2(z,noAnchor,free){
  z=clamp(z,free?0.05:ZMIN,4);
  let anchor=null;
  if(!noAnchor&&S.pages.length&&S.pages[S.cur2-1]&&S.pages[S.cur2-1].el2){
    const pg=S.pages[S.cur2-1];anchor={n:S.cur2,f:(viewer2.scrollTop-pg.el2.offsetTop)/pg.el2.offsetHeight};
  }
  S.zoom2=z;pagesEl2.style.setProperty('--z',z);refreshToolbarForActive();
  if(anchor){const pg=S.pages[anchor.n-1];viewer2.scrollTop=pg.el2.offsetTop+anchor.f*pg.el2.offsetHeight}
  clearTimeout(zT2);zT2=setTimeout(rerender2,140);
}
function stepZoom2(dir){
  const z=S.zoom2;
  if(dir>0){const n=ZSTEPS.find(s=>s>z*1.02);setZoom2(n||4)}
  else{const n=[...ZSTEPS].reverse().find(s=>s<z/1.02);setZoom2(n||0.1)}
}
function fitWidth2(){const pg=S.pages[S.cur2-1]||S.pages[0];if(pg)setZoom2(fitWidthValue(pg,4,viewer2),true,true)}
function fitPage2(){
  const pg=S.pages[S.cur2-1]||S.pages[0];if(!pg)return;
  setZoom2(Math.min(fitWidthValue(pg,4,viewer2),(viewer2.clientHeight-30)/pg.h),false,true);
}
viewer2.addEventListener('wheel',e=>{
  if(!(e.ctrlKey||e.metaKey)||!S.pages.length)return;
  e.preventDefault();setZoom2(S.zoom2*Math.exp(-e.deltaY*0.0022));
},{passive:false});

/* ---------- search: find / replace ---------- */
S.so={cs:false,ww:false,acc:true,re:false};S.trunc=false;
S.so2={cs:false,ww:false,acc:true,re:false};S.trunc2=false;
function fold(s,o){
  let r='';
  for(let i=0;i<s.length;i++){
    let c=s[i];
    if(o.acc){const d=c.normalize('NFD')[0];if(d)c=d}
    if(!o.cs&&!o.re){const l=c.toLowerCase();if(l.length===1)c=l}
    r+=c;
  }
  return r;
}
const isWordCh=c=>!!c&&/[\p{L}\p{N}_]/u.test(c);
/* the annotation that currently replaces a text group, if any */
function editOf(pg,g){
  return S.annots.find(a=>a.type==='edit'&&a.n===pg.n&&a.orig===g.str&&Math.abs(a.x-g.x)<0.6&&(a.gy==null||Math.abs(a.gy-g.y)<0.6))||null;
}
async function pageCorpus(pg){
  const gs=await getGroups(pg);
  const segs=[];let text='';
  gs.forEach((g,gi)=>{
    const ea=editOf(pg,g);
    const str=ea?String(ea.text||''):g.str;
    if(gi)text+=' ';
    segs.push({g:gi,start:text.length,len:str.length,ea:!!ea});
    text+=str.replace(/[\r\n]/g,' ');
  });
  return {text,segs};
}
function paintMarks(pg){
  if(!pg.tlBuilt||!pg.groups)return;
  const by={};
  for(const h of S.hits)if(h.n===pg.n)for(const p of h.parts)if(!p.ea)(by[p.g]=by[p.g]||[]).push({h,p});
  const cur=S.hits[S.hix];
  pg.tl.querySelectorAll('span').forEach(sp=>{
    const gi=sp.dataset.g,g=pg.groups[+gi],hs=by[gi];
    if(!hs){if(sp.firstElementChild)sp.textContent=g.str;return}
    sp.textContent='';let pos=0;
    for(const {h,p} of hs){
      if(p.s>pos)sp.append(g.str.slice(pos,p.s));
      const m=document.createElement('mark');m.textContent=g.str.slice(p.s,p.s+p.l);
      if(h===cur)m.className='cur';sp.append(m);pos=p.s+p.l;
    }
    if(pos<g.str.length)sp.append(g.str.slice(pos));
  });
}
function paintMarks2(pg){
  if(!pg.tlBuilt2||!pg.groups||!pg.tl2)return;
  const by={};
  for(const h of S.hits2)if(h.n===pg.n)for(const p of h.parts)if(!p.ea)(by[p.g]=by[p.g]||[]).push({h,p});
  const cur=S.hits2[S.hix2];
  pg.tl2.querySelectorAll('span').forEach(sp=>{
    const gi=sp.dataset.g,g=pg.groups[+gi],hs=by[gi];
    if(!hs){if(sp.firstElementChild)sp.textContent=g.str;return}
    sp.textContent='';let pos=0;
    for(const {h,p} of hs){
      if(p.s>pos)sp.append(g.str.slice(pos,p.s));
      const m=document.createElement('mark');m.textContent=g.str.slice(p.s,p.s+p.l);
      if(h===cur)m.className='cur';sp.append(m);pos=p.s+p.l;
    }
    if(pos<g.str.length)sp.append(g.str.slice(pos));
  });
}
let sTok=0;
async function runSearch(q,keepIdx){
  if(q===undefined)q=S.q;
  const tok=++sTok;S.q=q;S.hits=[];S.hix=-1;S.trunc=false;
  const o=S.so;
  if(!q||!q.trim()){S.pages.forEach(paintMarks);renderList();updateCnt();return}
  let re=null,needle='';
  if(o.re){
    try{re=new RegExp(fold(q,{...o,cs:true}),'gu'+(o.cs?'':'i'))}
    catch(e){S.pages.forEach(paintMarks);renderList();$('#sCnt').textContent='Expression invalide';return}
  }else needle=fold(q,o);
  $('#sCnt').textContent='…';
  outer:for(const pg of S.pages){
    const {text,segs}=await pageCorpus(pg);
    if(tok!==sTok)return;
    const hay=fold(text,o),found=[];
    if(re){
      re.lastIndex=0;let m;
      while((m=re.exec(hay))){
        if(!m[0]){re.lastIndex++;continue}
        found.push([m.index,m[0].length]);
      }
    }else{
      let p=0;
      while((p=hay.indexOf(needle,p))>=0){found.push([p,needle.length]);p+=Math.max(1,needle.length)}
    }
    for(const [s,l] of found){
      if(o.ww&&(isWordCh(hay[s-1])||isWordCh(hay[s+l])))continue;
      const parts=[];
      for(const sg of segs){
        const a=Math.max(s,sg.start),b=Math.min(s+l,sg.start+sg.len);
        if(b>a)parts.push({g:sg.g,s:a-sg.start,l:b-a,ea:sg.ea});
      }
      if(!parts.length)continue;
      S.hits.push({n:pg.n,parts,text:text.slice(s,s+l),
        c0:(s>28?'…':'')+text.slice(Math.max(0,s-28),s),c2:text.slice(s+l,s+l+45)});
      if(S.hits.length>=3000){S.trunc=true;break outer}
    }
  }
  if(tok!==sTok)return;
  if(S.hits.length){
    let k=keepIdx!=null?Math.min(keepIdx,S.hits.length-1):S.hits.findIndex(h=>h.n>=S.cur);
    if(k<0)k=0;S.hix=k;
  }
  renderList();
  if(S.hits.length)focusHit();else{S.pages.forEach(paintMarks);updateCnt()}
}
function updateCnt(){
  const el=$('#sCnt');
  if(!S.q||!S.q.trim()){el.textContent='';return}
  el.textContent=S.hits.length?(S.hix+1)+' / '+S.hits.length+(S.trunc?'+':''):'Aucun résultat';
}
function renderList(){
  const box=$('#sList');
  if(!S.hits.length){
    box.innerHTML=(S.q&&S.q.trim()&&!/xpression/i.test($('#sCnt').textContent))?'<div class="sn">Aucun résultat.</div>':'';
    return;
  }
  const per={};for(const h of S.hits)per[h.n]=(per[h.n]||0)+1;
  const max=Math.min(S.hits.length,500);let html='',last=0;
  for(let i=0;i<max;i++){
    const h=S.hits[i];
    if(h.n!==last){last=h.n;html+='<div class="sg">Page '+h.n+' · '+per[h.n]+' résultat'+(per[h.n]>1?'s':'')+'</div>'}
    html+='<button class="si" role="option" data-i="'+i+'">'+esc(h.c0)+'<b>'+esc(h.text)+'</b>'+esc(h.c2)+'</button>';
  }
  if(S.hits.length>max)html+='<div class="sn">'+(S.hits.length-max)+(S.trunc?'+':'')+' autres résultats : affinez la recherche pour les lister. Les boutons ↑ ↓ les parcourent tous.</div>';
  box.innerHTML=html;markCur();
}
function markCur(){
  const box=$('#sList');
  box.querySelectorAll('.si.cur').forEach(n=>n.classList.remove('cur'));
  const it=box.querySelector('.si[data-i="'+S.hix+'"]');
  if(it){it.classList.add('cur');it.scrollIntoView({block:'nearest'})}
}
function focusHit(){
  const h=S.hits[S.hix];if(!h)return;
  const pg=S.pages[h.n-1],g=pg.groups[h.parts[0].g];
  viewer.scrollTop=Math.max(0,pg.el.offsetTop+g.y*S.zoom-viewer.clientHeight/3);
  S.pages.forEach(paintMarks);updateCnt();markCur();
}
function stepHit(d){
  if(!S.hits.length)return;
  S.hix=(S.hix+d+S.hits.length)%S.hits.length;focusHit();
}
async function ensureRendered(pg){
  for(let i=0;i<60&&!pg.rendered;i++){
    if(!pg.busy)await renderPage(pg);else await new Promise(r=>setTimeout(r,50));
  }
}
function expandRep(h,rep){
  const o=S.so;
  if(!o.re)return rep;
  try{return h.text.replace(new RegExp(S.q,(o.cs?'':'i')+'u'),rep)}catch(e){return rep}
}
async function doReplace(all){
  if(!S.hits.length)return;
  commitEdit();
  const rep=$('#rIn').value,list=all?S.hits.slice():[S.hits[S.hix]];
  const jobs=new Map();let skipped=0;
  for(const h of list){
    if(!h||h.parts.length!==1){skipped++;continue}
    const p=h.parts[0],pg=S.pages[h.n-1],g=pg.groups[p.g];
    if(!g||Math.abs(g.ang)>1e-3){skipped++;continue}
    const k=h.n+':'+p.g;
    if(!jobs.has(k))jobs.set(k,{pg,g,items:[]});
    jobs.get(k).items.push({h,p});
  }
  if(!jobs.size){toast('Ce résultat ne peut pas être remplacé automatiquement (texte sur plusieurs lignes ou pivoté).',4500);return}
  busy(true,'Remplacement…');
  let count=0;const idx=S.hix;
  try{
    for(const j of jobs.values()){
      let a=editOf(j.pg,j.g);
      if(!a){
        await ensureRendered(j.pg);fillFonts(j.pg);
        a=createEditAnn(j.pg,j.g);
      }
      let t=String(a.text||'');
      for(const it of j.items.sort((x,y)=>y.p.s-x.p.s)){
        t=t.slice(0,it.p.s)+expandRep(it.h,rep)+t.slice(it.p.s+it.p.l);count++;
      }
      a.text=t;renderOne(a);
      if(!nearViewport(j.pg))releasePage(j.pg);
    }
    pushHist();
  }finally{busy(false)}
  await runSearch(S.q,all?0:idx);
  toast(count+' remplacement'+(count>1?'s':'')+' effectué'+(count>1?'s':'')+(skipped?' · '+skipped+' ignoré'+(skipped>1?'s':'')+' (texte sur plusieurs lignes ou pivoté)':'')+'.',skipped?5000:2500);
}

/* ---------- pane 2: independent search (view-only, no replace) ---------- */
let sTok2=0;
async function runSearch2(q,keepIdx){
  if(q===undefined)q=S.q2;
  const tok=++sTok2;S.q2=q;S.hits2=[];S.hix2=-1;S.trunc2=false;
  const o=S.so2;
  if(!q||!q.trim()){S.pages.forEach(paintMarks2);renderList2();updateCnt2();return}
  let re=null,needle='';
  if(o.re){
    try{re=new RegExp(fold(q,{...o,cs:true}),'gu'+(o.cs?'':'i'))}
    catch(e){S.pages.forEach(paintMarks2);renderList2();$('#sCnt2').textContent='Expression invalide';return}
  }else needle=fold(q,o);
  $('#sCnt2').textContent='…';
  outer:for(const pg of S.pages){
    const {text,segs}=await pageCorpus(pg);
    if(tok!==sTok2)return;
    const hay=fold(text,o),found=[];
    if(re){
      re.lastIndex=0;let m;
      while((m=re.exec(hay))){
        if(!m[0]){re.lastIndex++;continue}
        found.push([m.index,m[0].length]);
      }
    }else{
      let p=0;
      while((p=hay.indexOf(needle,p))>=0){found.push([p,needle.length]);p+=Math.max(1,needle.length)}
    }
    for(const [s,l] of found){
      if(o.ww&&(isWordCh(hay[s-1])||isWordCh(hay[s+l])))continue;
      const parts=[];
      for(const sg of segs){
        const a=Math.max(s,sg.start),b=Math.min(s+l,sg.start+sg.len);
        if(b>a)parts.push({g:sg.g,s:a-sg.start,l:b-a,ea:sg.ea});
      }
      if(!parts.length)continue;
      S.hits2.push({n:pg.n,parts,text:text.slice(s,s+l),
        c0:(s>28?'…':'')+text.slice(Math.max(0,s-28),s),c2:text.slice(s+l,s+l+45)});
      if(S.hits2.length>=3000){S.trunc2=true;break outer}
    }
  }
  if(tok!==sTok2)return;
  if(S.hits2.length){
    let k=keepIdx!=null?Math.min(keepIdx,S.hits2.length-1):S.hits2.findIndex(h=>h.n>=S.cur2);
    if(k<0)k=0;S.hix2=k;
  }
  renderList2();
  if(S.hits2.length)focusHit2();else{S.pages.forEach(paintMarks2);updateCnt2()}
}
function updateCnt2(){
  const el=$('#sCnt2');
  if(!S.q2||!S.q2.trim()){el.textContent='';return}
  el.textContent=S.hits2.length?(S.hix2+1)+' / '+S.hits2.length+(S.trunc2?'+':''):'Aucun résultat';
}
function renderList2(){
  const box=$('#sList2');
  if(!S.hits2.length){
    box.innerHTML=(S.q2&&S.q2.trim()&&!/xpression/i.test($('#sCnt2').textContent))?'<div class="sn">Aucun résultat.</div>':'';
    return;
  }
  const per={};for(const h of S.hits2)per[h.n]=(per[h.n]||0)+1;
  const max=Math.min(S.hits2.length,500);let html='',last=0;
  for(let i=0;i<max;i++){
    const h=S.hits2[i];
    if(h.n!==last){last=h.n;html+='<div class="sg">Page '+h.n+' · '+per[h.n]+' résultat'+(per[h.n]>1?'s':'')+'</div>'}
    html+='<button class="si" role="option" data-i="'+i+'">'+esc(h.c0)+'<b>'+esc(h.text)+'</b>'+esc(h.c2)+'</button>';
  }
  if(S.hits2.length>max)html+='<div class="sn">'+(S.hits2.length-max)+(S.trunc2?'+':'')+' autres résultats : affinez la recherche pour les lister.</div>';
  box.innerHTML=html;markCur2();
}
function markCur2(){
  const box=$('#sList2');
  box.querySelectorAll('.si.cur').forEach(n=>n.classList.remove('cur'));
  const it=box.querySelector('.si[data-i="'+S.hix2+'"]');
  if(it){it.classList.add('cur');it.scrollIntoView({block:'nearest'})}
}
function focusHit2(){
  const h=S.hits2[S.hix2];if(!h)return;
  const pg=S.pages[h.n-1],g=pg.groups[h.parts[0].g];
  if(pg.el2)viewer2.scrollTop=Math.max(0,pg.el2.offsetTop+g.y*S.zoom2-viewer2.clientHeight/3);
  S.cur2=h.n;
  S.pages.forEach(paintMarks2);updateCnt2();markCur2();refreshToolbarForActive();
}
function stepHit2(d){
  if(!S.hits2.length)return;
  S.hix2=(S.hix2+d+S.hits2.length)%S.hits2.length;focusHit2();
}

/* ---------- thumbnail selection, actions and drag and drop ---------- */
let thAnchor=0,dragIdx=null;
function selIdx(){
  const s=[...S.thSel].filter(i=>i>=0&&i<S.pages.length).sort((a,b)=>a-b);
  return s.length?s:[Math.max(0,S.cur-1)];
}
function paintThumbSel(){
  S.pages.forEach((p,i)=>{if(p.th)p.th.classList.toggle('sel',S.thSel.has(i))});
}
function thClick(e,pg){
  const i=pg.n-1,btn=e.target.closest('.acts button');
  $('#thumbs').focus({preventScroll:true});
  if(btn){
    e.stopPropagation();
    /* the action bar pops up under the mouse: a click that lands within a split second of the pointer arriving on the thumbnail was aimed at the page, not at a button */
    if(!COARSE&&performance.now()-(pg.th&&pg.th._enter||0)<260)return;
    if(!S.thSel.has(i)){S.thSel=new Set([i]);paintThumbSel()}
    pageOp(btn.dataset.a,selIdx());return;
  }
  if(e.shiftKey){
    const a=Math.min(thAnchor,i),b=Math.max(thAnchor,i);S.thSel=new Set();
    for(let k=a;k<=b;k++)S.thSel.add(k);
  }else if(e.ctrlKey||e.metaKey){
    if(S.thSel.has(i)&&S.thSel.size>1)S.thSel.delete(i);else S.thSel.add(i);
    thAnchor=i;
  }else{S.thSel=new Set([i]);thAnchor=i;goto(pg.n)}
  paintThumbSel();syncUi();
}
function clearDrag(){
  dragIdx=null;
  document.querySelectorAll('.th').forEach(t=>t.classList.remove('drag','ins-b','ins-a'));
}
function thDragStart(e,pg){
  const i=pg.n-1;
  if(!S.thSel.has(i)){S.thSel=new Set([i]);paintThumbSel()}
  dragIdx=i;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','pages');
  S.thSel.forEach(j=>{if(S.pages[j]&&S.pages[j].th)S.pages[j].th.classList.add('drag')});
}
function thDragOver(e,pg){
  if(dragIdx==null)return;
  e.preventDefault();e.dataTransfer.dropEffect='move';
  const r=pg.th.getBoundingClientRect(),before=e.clientY<r.top+r.height/2;
  document.querySelectorAll('.th').forEach(t=>t.classList.remove('ins-b','ins-a'));
  pg.th.classList.add(before?'ins-b':'ins-a');pg.th._before=before;
}
function thDrop(e,pg){
  if(dragIdx==null)return;
  e.preventDefault();
  const gap=pg.n-1+(pg.th._before?0:1),sel=selIdx();
  clearDrag();pageOp('move',sel,gap);
}

/* ---------- annotations: model, DOM, interaction ---------- */
S.def={
  text:{size:14,kind:'helv',bold:false,italic:false,color:'#000000'},
  rect:{fill:'#ffffff',stroke:'#1a2230',sw:1.5},
  hl:{color:'#ffe45c',mode:'hl'},
  pen:{color:'#d4380d',w:2}
};
const findAnn=id=>S.annots.find(a=>a.id===id);
const pageOf=a=>S.pages[a.n-1];
const isTextual=a=>a&&(a.type==='text'||a.type==='edit');
function layerEl(a){const pg=pageOf(a);return pg&&pg.al?pg.al.querySelector('[data-id="'+a.id+'"]'):null}
function ptOf(pg,e){
  const r=pg.al.getBoundingClientRect();const k=r.width/pg.w||1;
  return {x:(e.clientX-r.left)/k,y:(e.clientY-r.top)/k};
}
function styleText(el,a){
  el.style.fontFamily=cssFont(a.kind);el.style.fontSize=a.size+'px';
  el.style.fontWeight=a.bold?'bold':'normal';el.style.fontStyle=a.italic?'italic':'normal';
  el.style.color=a.color;el.style.lineHeight='1.2';
  el.style.left=a.x+'px';el.style.top=a.y+'px';
}
function penBounds(a){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const p of a.pts){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}
  return {x:x0,y:y0,w:x1-x0,h:y1-y0};
}
function makeEls(a){
  const out=[];const pg=pageOf(a);
  if(a.type==='nolink')return out;
  const sel=S.sel===a.id;
  if(a.type==='edit'){
    const c=document.createElement('div');c.className='a-cover';c.dataset.cid=a.id;
    Object.assign(c.style,{position:'absolute',left:a.cx+'px',top:a.cy+'px',width:a.cw+'px',height:a.ch+'px',background:a.bg,pointerEvents:'none'});
    out.push(c);
  }
  let el;
  if(a.type==='text'||a.type==='edit'){
    el=document.createElement('div');el.className='a '+(a.type==='text'?'a-text':'a-edit');
    styleText(el,a);el.textContent=a.text;
  }else if(a.type==='image'){
    el=document.createElement('div');el.className='a a-img';
    const im=document.createElement('img');im.src=(S.imgs[a.img]||{}).url||'';im.alt='';el.append(im);
    Object.assign(el.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px'});
  }else if(a.type==='rect'||a.type==='hl'){
    el=document.createElement('div');el.className='a '+(a.type==='rect'?'a-rect':'a-hl');
    Object.assign(el.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px'});
    if(a.type==='hl'){
      if(a.mode==='ul'){el.style.background='transparent';el.style.borderBottom='1.6px solid '+a.color;el.style.boxSizing='border-box'}
      else if(a.mode==='st'){el.style.background='linear-gradient(transparent calc(50% - .8px),'+a.color+' calc(50% - .8px),'+a.color+' calc(50% + .8px),transparent calc(50% + .8px))'}
      else{el.style.background=a.color;el.style.opacity='.42'}
    }
    else{
      el.style.background=a.fill||'transparent';
      el.style.border=a.stroke?(a.sw+'px solid '+a.stroke):'0';
      el.style.boxSizing='border-box';
    }
  }else if(a.type==='link'){
    el=document.createElement('div');el.className='a a-link';
    Object.assign(el.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px'});
    el.title=linkTitle(a);
  }else if(a.type==='note'){
    el=document.createElement('div');el.className='a a-note';
    Object.assign(el.style,{left:a.x+'px',top:a.y+'px'});
    el.title=a.text||'Commentaire vide';el.innerHTML=NOTE_SVG;
    if(sel)out.push(notePop(a,pg));
  }else if(a.type==='pen'){
    const ns='http://www.w3.org/2000/svg';
    el=document.createElementNS(ns,'svg');el.setAttribute('class','a a-pen');
    el.setAttribute('width',pg.w);el.setAttribute('height',pg.h);el.setAttribute('viewBox','0 0 '+pg.w+' '+pg.h);
    const d=a.pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join(' ')+(a.pts.length===1?' l0.01 0':'');
    const hit=document.createElementNS(ns,'path');hit.setAttribute('d',d);hit.setAttribute('fill','none');
    hit.setAttribute('stroke','rgba(0,0,0,0)');hit.setAttribute('stroke-width',Math.max(a.w,10));hit.setAttribute('stroke-linecap','round');hit.setAttribute('stroke-linejoin','round');
    const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill','none');
    p.setAttribute('stroke',a.color);p.setAttribute('stroke-width',a.w);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');
    p.style.pointerEvents='none';
    el.append(hit,p);
  }
  el.dataset.id=a.id;
  if(sel){
    el.classList.add('sel');
    if(a.type==='image'||a.type==='rect'||a.type==='hl'||a.type==='link'){
      for(const h of ['nw','ne','sw','se']){
        const d=document.createElement('div');d.className='hd '+h;d.dataset.h=h;
        d.style.left=h[1]==='w'?'0':'100%';d.style.top=h[0]==='n'?'0':'100%';el.append(d);
      }
    }
    if(a.type==='pen'){
      const b=penBounds(a);const o=document.createElementNS('http://www.w3.org/2000/svg','rect');
      o.setAttribute('x',b.x-4);o.setAttribute('y',b.y-4);o.setAttribute('width',b.w+8);o.setAttribute('height',b.h+8);
      o.setAttribute('fill','none');o.setAttribute('stroke','var(--accent)');o.setAttribute('stroke-width','1');o.setAttribute('stroke-dasharray','4 3');
      o.style.pointerEvents='none';el.append(o);
    }
  }
  out.push(el);return out;
}
/* pane 2 (split view) mirrors the same annotations, read-only */
function annLayers(pg){return pg.al2?[pg.al,pg.al2]:[pg.al]}
function renderAnnots(pg){
  if(S.editing){const ea=findAnn(S.editing);if(ea&&ea.n===pg.n)return}
  for(const al of annLayers(pg)){
    al.textContent='';
    for(const a of S.annots)if(a.n===pg.n)al.append(...makeEls(a));
  }
  refreshLinkHits(pg);
}
function renderAllAnnots(){S.pages.forEach(renderAnnots)}
function renderOne(a){
  const pg=pageOf(a);if(!pg)return;
  for(const al of annLayers(pg)){
    al.querySelectorAll('[data-id="'+a.id+'"],[data-cid="'+a.id+'"]').forEach(n=>n.remove());
    al.append(...makeEls(a));
  }
  if(a.type==='link')refreshLinkHits(pg);
}
function claimSel(id){
  const prev=S.sel;S.sel=id;
  if(prev&&prev!==id){const p=findAnn(prev);if(p)renderOne(p)}
}
function selectAnn(id){
  const prev=S.sel;S.sel=id;
  if(prev&&prev!==id){const p=findAnn(prev);if(p)renderOne(p)}
  if(id){
    const a=findAnn(id);
    if(a){const i=S.annots.indexOf(a);S.annots.splice(i,1);S.annots.push(a);renderOne(a)}
  }
  renderProps(true);
}
function removeAnn(id,hist){
  const a=findAnn(id);if(!a)return;
  S.annots=S.annots.filter(x=>x.id!==id);
  if(a.type==='link')suppressAuto(a);
  if(S.sel===id)S.sel=null;
  const pg=pageOf(a);
  if(pg)annLayers(pg).forEach(al=>al.querySelectorAll('[data-id="'+id+'"],[data-cid="'+id+'"]').forEach(n=>n.remove()));
  if(a.type==='link')refreshLinkHits(pg);
  if(hist)pushHist();
  renderProps(true);
}
function dupAnn(){
  const a=findAnn(S.sel);if(!a)return;
  const b=JSON.parse(JSON.stringify(a));b.id=uid();
  if(b.type==='edit'){b.type='text';delete b.cx;delete b.cy;delete b.cw;delete b.ch;delete b.bg;delete b.orig}
  if(b.pts)b.pts=b.pts.map(p=>[p[0]+12,p[1]+12]);else{b.x+=12;b.y+=12}
  S.annots.push(b);pushHist();selectAnn(b.id);renderOne(b);
}

/* drag and resize */
function startDrag(pg,a,e,mode,wasSel){
  const p0=ptOf(pg,e);const orig=JSON.parse(JSON.stringify(a));let moved=false;
  const mv=ev=>{
    const p=ptOf(pg,ev);const dx=p.x-p0.x,dy=p.y-p0.y;
    if(!moved&&Math.hypot(dx,dy)*S.zoom<3)return;
    moved=true;applyDrag(a,orig,mode,dx,dy,pg);renderOne(a);
  };
  const up=()=>{
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    if(moved)pushHist();
    else if(wasSel&&isTextual(a)&&mode==='move')editText(a);
  };
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}
function applyDrag(a,o,mode,dx,dy,pg){
  if(mode==='move'){
    if(a.type==='pen'){a.pts=o.pts.map(p=>[p[0]+dx,p[1]+dy]);return}
    a.x=o.x+dx;a.y=o.y+dy;
    if(a.type==='note'){a.x=clamp(a.x,0,pg.w-NOTE_SIZE);a.y=clamp(a.y,0,pg.h-NOTE_SIZE);return}
    if(a.w!=null){a.x=clamp(a.x,10-a.w,pg.w-10);a.y=clamp(a.y,10-a.h,pg.h-10)}
    return;
  }
  const MIN=6;const left=mode[1]==='w',top=mode[0]==='n';
  if(a.type==='image'){
    /* the corner opposite the grabbed one stays fixed; the grabbed corner follows the pointer,
       projected on the image's diagonal so the ratio is kept and both axes count */
    const sx=left?-1:1,sy=top?-1:1;
    const ax=left?o.x+o.w:o.x,ay=top?o.y+o.h:o.y;
    const vx=(left?o.x:o.x+o.w)+dx-ax,vy=(top?o.y:o.y+o.h)+dy-ay;
    const t=(vx*sx*o.w+vy*sy*o.h)/(o.w*o.w+o.h*o.h);
    const k=Math.max(t,Math.max(12/o.w,12/o.h));
    const w=o.w*k,h=o.h*k;
    a.w=w;a.h=h;a.x=left?ax-w:ax;a.y=top?ay-h:ay;return;
  }
  let x=o.x,y=o.y,w=o.w,h=o.h;
  if(left){x=o.x+dx;w=o.w-dx}else w=o.w+dx;
  if(top){y=o.y+dy;h=o.h-dy}else h=o.h+dy;
  if(w<MIN){if(left)x=o.x+o.w-MIN;w=MIN}
  if(h<MIN){if(top)y=o.y+o.h-MIN;h=MIN}
  a.x=x;a.y=y;a.w=w;a.h=h;
}

/* layer events */
function bindLayers(pg){
  pg.al.addEventListener('pointerdown',e=>onAlDown(pg,e));
  pg.al.addEventListener('dblclick',e=>{
    const el=e.target.closest&&e.target.closest('[data-id]');if(!el)return;
    const a=findAnn(el.dataset.id);if(a&&isTextual(a))editText(a);
  });
  pg.tl.addEventListener('click',e=>onTlClick(pg,e));
}
function onAlDown(pg,e){
  if(e.button!==undefined&&e.button!==0)return;
  const t=e.target;
  const hd=t.closest&&t.closest('.hd');
  const el=t.closest&&t.closest('[data-id]');
  if(el){
    const a=findAnn(el.dataset.id);if(!a)return;
    if(S.editing===a.id)return;
    commitEdit();
    const was=S.sel===a.id;
    e.preventDefault();
    selectAnn(a.id);
    startDrag(pg,findAnn(a.id),e,hd?hd.dataset.h:'move',was);
    return;
  }
  if(t!==pg.al)return;
  commitEdit();
  if(S.tool==='text'){e.preventDefault();createText(pg,ptOf(pg,e))}
  else if(S.tool==='rect'){e.preventDefault();drawRect(pg,e)}
  else if(S.tool==='pen'){e.preventDefault();drawPen(pg,e)}
  else if(S.tool==='shot'){e.preventDefault();drawShot(pg,e)}
  else if(S.tool==='link'){e.preventDefault();const au=autoLinkAt(pg,ptOf(pg,e));if(au)convertAuto(pg,au);else drawLink(pg,e)}
  else if(S.tool==='note'){e.preventDefault();createNote(pg,ptOf(pg,e))}
  else if(S.tool==='sigpick'){e.preventDefault();drawSigPick(pg,e)}
}
/* capture a rectangular zone of the rendered page as a PNG (main view only) */
function drawShot(pg,e){
  const p0=ptOf(pg,e);
  const box=document.createElement('div');box.className='shot-box';
  const upd=(x,y,w,h)=>Object.assign(box.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  upd(p0.x,p0.y,0,0);pg.al.appendChild(box);
  const mv=ev=>{
    const p=ptOf(pg,ev);
    upd(Math.min(p0.x,p.x),Math.min(p0.y,p.y),Math.abs(p.x-p0.x),Math.abs(p.y-p0.y));
  };
  const up=ev=>{
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);
    const p=ptOf(pg,ev);
    const x=Math.min(p0.x,p.x),y=Math.min(p0.y,p.y),w=Math.abs(p.x-p0.x),h=Math.abs(p.y-p0.y);
    box.remove();
    if(w<6||h<6)return;
    captureRegion(pg,x,y,w,h);
  };
  const cancel=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);box.remove()};
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);
}
async function captureRegion(pg,x,y,w,h){
  busy(true,'Capture…');
  try{
    if(!pg.rendered)await ensureRendered(pg);
    const cv=pg.cv,k=cv.width/pg.w;
    const sx=Math.max(0,Math.round(x*k)),sy=Math.max(0,Math.round(y*k));
    const sw=Math.min(cv.width-sx,Math.round(w*k)),sh=Math.min(cv.height-sy,Math.round(h*k));
    if(sw<2||sh<2){toast('Zone trop petite.');return}
    const out=document.createElement('canvas');out.width=sw;out.height=sh;
    out.getContext('2d').drawImage(cv,sx,sy,sw,sh,0,0,sw,sh);
    out.toBlob(blob=>{
      if(!blob){toast('La capture a échoué.');return}
      if(S.shotUrl)URL.revokeObjectURL(S.shotUrl);
      S.shotUrl=URL.createObjectURL(blob);S.shotBlob=blob;
      $('#shotImg').src=S.shotUrl;$('#shotBar').hidden=false;
    },'image/png');
  }finally{busy(false)}
}
function createText(pg,p){
  const d=S.def.text;
  const a={id:uid(),type:'text',n:pg.n,x:p.x,y:p.y-d.size*0.6,size:d.size,kind:d.kind,bold:d.bold,italic:d.italic,color:d.color,text:''};
  S.annots.push(a);S.newId=a.id;
  claimSel(a.id);renderOne(a);renderProps(true);editText(a);
}
function drawRect(pg,e){
  const p0=ptOf(pg,e);const d=S.def.rect;
  const a={id:uid(),type:'rect',n:pg.n,x:p0.x,y:p0.y,w:0,h:0,fill:d.fill,stroke:d.stroke,sw:d.sw};
  S.annots.push(a);
  const mv=ev=>{
    const p=ptOf(pg,ev);
    a.x=Math.min(p0.x,p.x);a.y=Math.min(p0.y,p.y);a.w=Math.abs(p.x-p0.x);a.h=Math.abs(p.y-p0.y);renderOne(a);
  };
  const up=()=>{
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    if(a.w<4||a.h<4){removeAnn(a.id,false);return}
    pushHist();selectAnn(a.id);
  };
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}
function drawPen(pg,e){
  const p0=ptOf(pg,e);const d=S.def.pen;
  const a={id:uid(),type:'pen',n:pg.n,pts:[[p0.x,p0.y]],color:d.color,w:d.w};
  S.annots.push(a);renderOne(a);
  const mv=ev=>{
    const p=ptOf(pg,ev),l=a.pts[a.pts.length-1];
    if(Math.hypot(p.x-l[0],p.y-l[1])*S.zoom<1.5)return;
    a.pts.push([p.x,p.y]);renderOne(a);
  };
  const up=()=>{
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    pushHist();
  };
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}

/* inline text editing */
const PLAIN=(()=>{const d=document.createElement('div');try{d.contentEditable='plaintext-only';return d.contentEditable==='plaintext-only'}catch(e){return false}})();
function editText(a){
  commitEdit();
  S.editing=a.id;
  armEditor(a);
}
function currentEditText(a){
  const el=layerEl(a);
  return el?el.innerText.replace(/\u00a0/g,' ').replace(/\r/g,'').replace(/\n+$/,''):a.text;
}
/* Make the annotation element editable. Editing only ends on commitEdit(): Escape, or a click elsewhere in the document. */
let lastTap=null;
addEventListener('pointerdown',e=>{lastTap={x:e.clientX,y:e.clientY,t:Date.now()}},true);
function armEditor(a){
  const el=layerEl(a);if(!el)return;
  el.contentEditable=PLAIN?'plaintext-only':'true';
  el.spellcheck=false;
  /* keep the view exactly where it is (focus() / the iOS keyboard would otherwise scroll it, e.g. back to the
     start of the line when zoomed) and put the caret where the finger tapped */
  const vs=[viewer,viewer2].map(v=>[v,v.scrollLeft,v.scrollTop]);
  const keep=()=>vs.forEach(([v,l,t])=>{if(v.scrollLeft!==l)v.scrollLeft=l;if(Math.abs(v.scrollTop-t)>1&&!document.documentElement.classList.contains('kb'))v.scrollTop=t});
  el.focus({preventScroll:true});keep();
  let r=null;
  if(lastTap&&Date.now()-lastTap.t<1500){
    try{
      if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(lastTap.x,lastTap.y);if(c&&el.contains(c.offsetNode)){r=document.createRange();r.setStart(c.offsetNode,c.offset);r.collapse(true)}}
      else if(document.caretRangeFromPoint){const c=document.caretRangeFromPoint(lastTap.x,lastTap.y);if(c&&el.contains(c.startContainer))r=c}
    }catch(e){}
  }
  if(!r){r=document.createRange();r.selectNodeContents(el);r.collapse(false)}
  const s=getSelection();s.removeAllRanges();s.addRange(r);
  [60,250,600].forEach(ms=>setTimeout(()=>{if(document.activeElement===el)keep()},ms));
  el.onkeydown=ev=>{
    ev.stopPropagation();
    if(ev.key==='Escape'){ev.preventDefault();commitEdit()}
    else if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)){ev.preventDefault();commitEdit()}
  };
  el.onpaste=ev=>{
    ev.preventDefault();
    const t=(ev.clipboardData||window.clipboardData).getData('text');
    document.execCommand('insertText',false,t);
  };
}
function commitEdit(){
  const id=S.editing;if(!id)return;
  S.editing=null;
  const a=findAnn(id);if(!a)return;
  const el=layerEl(a);
  let t=a.text;
  if(el){
    t=el.innerText.replace(/\u00a0/g,' ').replace(/\r/g,'').replace(/\n+$/,'');
    el.onblur=el.onkeydown=el.onpaste=null;el.removeAttribute('contenteditable');
  }
  const isNew=S.newId===id;S.newId=null;
  if(a.type==='text'){
    if(!t.trim()){removeAnn(id,!isNew&&a.text!=='');return}
    const changed=t!==a.text;a.text=t;renderOne(a);
    if(changed||isNew)pushHist();
  }else if(a.type==='edit'){
    /* only drop the annotation when NEITHER the text NOR the formatting (font, size, bold, italic, colour)
       differs from what was originally on the page - a font/size-only change must still be kept even
       though the text itself came back unchanged */
    const fmtChanged=a.kind!==a.okind||a.bold!==a.obold||a.italic!==a.oitalic||a.size!==a.osize||a.color!==a.ocolor;
    if(t===a.orig&&!fmtChanged){removeAnn(id,!isNew);return}
    const changed=t!==a.text||fmtChanged;a.text=t;renderOne(a);
    if(changed||isNew)pushHist();
  }
}

/* edit existing text from the text layer */
function sampleColors(pg,g){
  const cv=pg.cv;
  if(!cv.width)return {bg:'#ffffff',fg:'#000000'};
  const k=cv.width/pg.w,ctx=cv.getContext('2d');
  const top=g.y-Math.min(g.asc,.95)*g.size,hh=(Math.min(g.asc,.95)+Math.min(-g.desc,.25))*g.size;
  let x0=Math.floor(g.x*k)-3,y0=Math.floor(top*k)-3,w=Math.ceil(g.w*k)+6,h=Math.ceil(hh*k)+6;
  x0=Math.max(0,x0);y0=Math.max(0,y0);w=Math.min(cv.width-x0,w);h=Math.min(cv.height-y0,h);
  if(w<4||h<4)return {bg:'#ffffff',fg:'#000000'};
  const d=ctx.getImageData(x0,y0,w,h).data;
  const buckets=new Map();
  const ring=2;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(x>=ring&&x<w-ring&&y>=ring&&y<h-ring)continue;
    const i=(y*w+x)*4,key=((d[i]>>4)<<8)|((d[i+1]>>4)<<4)|(d[i+2]>>4);
    const b=buckets.get(key)||[0,0,0,0];b[0]++;b[1]+=d[i];b[2]+=d[i+1];b[3]+=d[i+2];buckets.set(key,b);
  }
  let best=null;for(const b of buckets.values())if(!best||b[0]>best[0])best=b;
  const bg=best?[best[1]/best[0],best[2]/best[0],best[3]/best[0]]:[255,255,255];
  let far=0,fg=[0,0,0];
  for(let y=ring;y<h-ring;y++)for(let x=ring;x<w-ring;x++){
    const i=(y*w+x)*4,dr=d[i]-bg[0],dg=d[i+1]-bg[1],db=d[i+2]-bg[2],dist=dr*dr+dg*dg+db*db;
    if(dist>far){far=dist;fg=[d[i],d[i+1],d[i+2]]}
  }
  const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
  return {bg:hex(bg),fg:far<1600?'#000000':hex(fg)};
}
/* builds (and registers) an "edit" annotation covering a text group; used by clicking and by Replace */
function createEditAnn(pg,g){
  const c=sampleColors(pg,g);
  const ca=Math.min(g.asc,.95),cd=Math.min(-g.desc,.25);
  const kind=matchKind({name:g.fname||'',kind:g.kind});
  const a={id:uid(),type:'edit',n:pg.n,cx:g.x-1.5,cy:g.y-ca*g.size,cw:g.w+3,ch:(ca+cd)*g.size,
    x:g.x,y:0,size:+g.size.toFixed(2),kind,bold:g.bold,italic:g.italic,color:c.fg,bg:c.bg,text:g.str,orig:g.str,gy:g.y,fname:g.fname||''};
  a.y=g.y-baseOff(kind,g.bold,g.italic)*g.size;
  /* the formatting pdf-lib detected for the original text, so commitEdit() can tell a pure font/size/style
     change (nothing to discard) apart from an edit session that really changed nothing at all */
  a.okind=a.kind;a.obold=a.bold;a.oitalic=a.italic;a.osize=a.size;a.ocolor=a.color;
  S.annots.push(a);
  return a;
}
function onTlClick(pg,e){
  if(S.tool!=='edit')return;
  const sp=e.target.closest&&e.target.closest('span');if(!sp||!pg.groups)return;
  const sel=getSelection();if(sel&&!sel.isCollapsed)return;
  const g=pg.groups[+sp.dataset.g];if(!g)return;
  if(Math.abs(g.ang)>1e-3){toast('Ce texte est pivoté : sa modification n\'est pas prise en charge.');return}
  commitEdit();
  const a=createEditAnn(pg,g);
  S.newId=a.id;claimSel(a.id);
  renderOne(a);renderProps(true);editText(a);
}

/* highlight from text selection */
function highlightSelection(rng,force){
  if(!force&&S.tool!=='hl')return;
  setTimeout(()=>{
    const sel=getSelection();if(!rng&&(!sel||sel.isCollapsed||!sel.rangeCount))return;
    const rects=[...(rng||sel.getRangeAt(0)).getClientRects()];
    const boxes=[];
    for(const r of rects){
      if(r.width<1||r.height<2)continue;
      const cx=r.left+r.width/2,cy=r.top+r.height/2;
      const pg=S.pages.find(p=>{const b=p.el.getBoundingClientRect();return cx>=b.left&&cx<=b.right&&cy>=b.top&&cy<=b.bottom});
      if(!pg)continue;
      const pr=pg.al.getBoundingClientRect(),k=pr.width/pg.w;
      boxes.push({n:pg.n,x:(r.left-pr.left)/k,y:(r.top-pr.top)/k,w:r.width/k,h:r.height/k});
    }
    boxes.sort((a,b)=>a.n-b.n||a.y-b.y||a.x-b.x);
    const merged=[];
    for(const b of boxes){
      const m=merged.find(q=>q.n===b.n&&Math.min(q.y+q.h,b.y+b.h)-Math.max(q.y,b.y)>0.6*Math.min(q.h,b.h)&&b.x<=q.x+q.w+3&&b.x+b.w>=q.x-3);
      if(m){const x1=Math.max(m.x+m.w,b.x+b.w),y1=Math.max(m.y+m.h,b.y+b.h);m.x=Math.min(m.x,b.x);m.y=Math.min(m.y,b.y);m.w=x1-m.x;m.h=y1-m.y}
      else merged.push({...b});
    }
    if(!merged.length)return;
    for(const m of merged){
      const a={id:uid(),type:'hl',n:m.n,x:m.x,y:m.y,w:m.w,h:m.h,color:S.def.hl.color,mode:force||S.def.hl.mode||'hl'};
      S.annots.push(a);renderOne(a);
    }
    if(sel)sel.removeAllRanges();pushHist();
  },10);
}
document.addEventListener('pointerup',()=>highlightSelection());
/* touch screens: the selection is finished with the handles (no pointerup afterwards), so wait until it settles */
let selT=0;
document.addEventListener('selectionchange',()=>{
  if(!COARSE||S.tool!=='hl')return;
  clearTimeout(selT);selT=setTimeout(()=>{const sel=getSelection();if(sel&&!sel.isCollapsed)highlightSelection()},700);
});
/* touch highlighter: long-press on text, then drag to extend (own selection, native iOS selection is disabled in this tool) */
if(COARSE){
  const cfp=(x,y)=>{if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);const p=document.caretPositionFromPoint&&document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);r.collapse(true);return r};
  const inText=n=>n&&n.nodeType===3&&n.parentElement&&n.parentElement.closest('.tl');
  const wordStart=(n,o)=>{const t=n.nodeValue;while(o>0&&!/\s/.test(t[o-1]))o--;return o};
  const wordEnd=(n,o)=>{const t=n.nodeValue;while(o<t.length&&!/\s/.test(t[o]))o++;return o};
  let timer=0,act=false,a0=null,x0=0,y0=0,prev=[];
  const clearPrev=()=>{prev.forEach(e=>e.remove());prev=[]};
  const build=(ra,rb)=>{
    if(!ra||!rb||!inText(ra.startContainer)||!inText(rb.startContainer))return null;
    const r=document.createRange();
    const cmp=ra.startContainer===rb.startContainer?ra.startOffset-rb.startOffset:(ra.compareBoundaryPoints?ra.compareBoundaryPoints(Range.START_TO_START,rb):0);
    const first=cmp<=0?ra:rb,last=cmp<=0?rb:ra;
    r.setStart(first.startContainer,wordStart(first.startContainer,first.startOffset));
    r.setEnd(last.startContainer,wordEnd(last.startContainer,last.startOffset));
    return r;
  };
  const show=r=>{clearPrev();if(!r)return;for(const q of r.getClientRects()){if(q.width<1)continue;const d=document.createElement('div');d.className='hlprev';d.style.cssText='left:'+q.left+'px;top:'+q.top+'px;width:'+q.width+'px;height:'+q.height+'px';document.body.appendChild(d);prev.push(d)}};
  document.addEventListener('touchstart',e=>{
    if(S.tool!=='hl'||e.touches.length!==1){clearTimeout(timer);return}
    const t=e.touches[0];if(!document.elementFromPoint(t.clientX,t.clientY)?.closest('.page'))return;
    x0=t.clientX;y0=t.clientY;act=false;clearTimeout(timer);
    timer=setTimeout(()=>{const r=cfp(x0,y0);if(r&&inText(r.startContainer)){act=true;a0=r;show(build(a0,a0));navigator.vibrate&&navigator.vibrate(15)}},320);
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    const t=e.touches[0];
    if(!act){if(Math.hypot(t.clientX-x0,t.clientY-y0)>8)clearTimeout(timer);return}
    e.preventDefault();
    const r=cfp(t.clientX,t.clientY);if(r)show(build(a0,r));
  },{passive:false});
  const end=e=>{
    clearTimeout(timer);
    if(!act)return;act=false;
    const t=e.changedTouches&&e.changedTouches[0];const r=t&&cfp(t.clientX,t.clientY);
    const rg=build(a0,r||a0);clearPrev();if(rg)highlightSelection(rg);
  };
  document.addEventListener('touchend',end);document.addEventListener('touchcancel',()=>{clearTimeout(timer);act=false;clearPrev()});
}

/* ---------- fonts: detection, matching, import ---------- */
let fontSeq=0;
const normKey=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STD_NAME={helv:'Helvetica',times:'Times',cour:'Courier'};

/* "ABCDEF+Calibri-BoldItalic" -> {family:'Calibri', key:'calibri', bold, italic} */
function parseFontName(raw){
  const n=String(raw||'').replace(/^[A-Z]{6}\+/,'');
  const m=/^([^,-]+)[,-](.+)$/.exec(n);
  let base=m?m[1]:n;const st=m?m[2]:'';
  base=base.replace(/(PSMT|PS|MT)$/,'');
  const all=(base+' '+st).toLowerCase();
  const bold=/bold|black|heavy|semibold|demi/.test(all);
  const italic=/italic|oblique/.test(all);
  const family=base.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_]+/g,' ').trim();
  return {family,key:normKey(base),bold,italic};
}
const _pc=document.createElement('canvas').getContext('2d');
function isInstalled(fam){
  if(!fam)return false;
  const f=fam.replace(/"/g,'');
  for(const b of ['monospace','serif','sans-serif']){
    _pc.font='72px '+b;const w0=_pc.measureText('mmmmmmmmmmlli').width;
    _pc.font='72px "'+f+'",'+b;if(_pc.measureText('mmmmmmmmmmlli').width!==w0)return true;
  }
  return false;
}
function userFamilies(){return [...new Set(S.fonts.filter(f=>!f.bundled).map(f=>f.family))].sort((a,b)=>a.localeCompare(b))}
/* free fonts shipped with the app (fonts/ folder), loaded on demand: [family, file prefix] */
const BUNDLED=[['Liberation Sans','LiberationSans'],['Liberation Serif','LiberationSerif'],['Liberation Mono','LiberationMono'],['Carlito','Carlito'],['Caladea','Caladea'],['Gelasio','Gelasio'],['Open Sans','OpenSans'],['Roboto','Roboto'],['Source Sans 3','SourceSans3'],['DejaVu Sans','DejaVuSans'],['DejaVu Serif','DejaVuSerif'],['DejaVu Sans Mono','DejaVuSansMono']];
/* original font family (normalized) -> closest bundled family; Arial, Helvetica, Times and Courier keep the standard PDF fonts */
const BUNDLE_AL={calibri:'Carlito',carlito:'Carlito',cambria:'Caladea',caladea:'Caladea',georgia:'Gelasio',gelasio:'Gelasio',
  verdana:'DejaVu Sans',dejavusans:'DejaVu Sans',dejavuserif:'DejaVu Serif',dejavusansmono:'DejaVu Sans Mono',
  consolas:'DejaVu Sans Mono',lucidaconsole:'DejaVu Sans Mono',lucidasans:'DejaVu Sans',menlo:'DejaVu Sans Mono',monaco:'DejaVu Sans Mono',
  tahoma:'Open Sans',segoeui:'Open Sans',opensans:'Open Sans',trebuchetms:'Open Sans',trebuchet:'Open Sans',
  roboto:'Roboto',sourcesanspro:'Source Sans 3',sourcesans3:'Source Sans 3',sourcesans:'Source Sans 3',
  liberationsans:'Liberation Sans',liberationserif:'Liberation Serif',liberationmono:'Liberation Mono',
  arimo:'Liberation Sans',tinos:'Liberation Serif',cousine:'Liberation Mono',lato:'Carlito',
  palatinolinotype:'Gelasio',bookantiqua:'Gelasio',garamond:'Liberation Serif',centuryschoolbook:'Caladea',constantia:'Caladea'};
function bundledFor(key){
  if(!key)return null;
  if(BUNDLE_AL[key])return BUNDLE_AL[key];
  for(const [fam] of BUNDLED)if(normKey(fam)===key)return fam;
  for(const k in BUNDLE_AL)if(k.length>=5&&key.startsWith(k))return BUNDLE_AL[k];
  return null;
}
const bundledLoaded=fam=>S.fonts.some(f=>f.family===fam&&f.bundled);
const isBundledFam=fam=>BUNDLED.some(b=>b[0]===fam);
const bundleP={};
function ensureBundled(fam){
  if(bundledLoaded(fam))return Promise.resolve(true);
  const b=BUNDLED.find(x=>x[0]===fam);if(!b)return Promise.reject(new Error('unknown font'));
  return bundleP[fam]||(bundleP[fam]=(async()=>{
    await loadFontkit();
    const parts=await Promise.all(['Regular','Bold','Italic','BoldItalic'].map(async st=>{
      const r=await fetch('fonts/'+b[1]+'-'+st+'.ttf');if(!r.ok)throw new Error('font '+st);
      return [st,new Uint8Array(await r.arrayBuffer())];
    }));
    const ents=[];
    for(const [st,bytes] of parts){const e=registerFontBytes(bytes,b[1]+'-'+st);if(e){e.bundled=true;ents.push(e)}}
    await Promise.all(ents.map(e=>e.ready));
    return true;
  })().catch(e=>{delete bundleP[fam];throw e}));
}
function wantBundled(fam){
  if(!fam||bundledLoaded(fam)||bundleP[fam])return;
  ensureBundled(fam).then(()=>afterFontsChanged()).catch(e=>console.warn('bundled font',fam,e));
}
function findUserFamily(key){
  if(!key||!S.fonts.length)return null;
  return S.fonts.find(f=>{
    const k=normKey(f.family);
    return k===key||(k.length>=4&&key.length>=4&&(k.startsWith(key)||key.startsWith(k)));
  })||null;
}
/* Best font for an original PDF font: an added font with the same family, otherwise the closest standard one. */
function matchKind(info){
  const p=parseFontName(info.name);
  const f=findUserFamily(p.key);
  if(f)return 'u:'+f.family;
  const bf=bundledFor(p.key);
  if(bf){if(bundledLoaded(bf))return 'u:'+bf;wantBundled(bf)}
  return info.kind;
}
function pickFont(family,bold,italic){
  let best=null,bs=-1;
  for(const f of S.fonts){
    if(f.family!==family)continue;
    const s=(f.italic===!!italic?2:0)+(f.bold===!!bold?1:0);
    if(s>bs){bs=s;best=f}
  }
  return best;
}
/* baseline position inside a 1.2 line-height box, as a fraction of the font size */
let _bo={};
function baseOff(kind,bold,italic){
  const key=kind+'|'+(bold?1:0)+(italic?1:0);
  if(_bo[key]!=null)return _bo[key];
  mctx.font=(italic?'italic ':'')+(bold?'bold ':'')+'100px '+cssFont(kind);
  const m=mctx.measureText('Hx');
  let asc=m.fontBoundingBoxAscent,desc=m.fontBoundingBoxDescent;
  if(!(asc>0)){asc=90;desc=22}
  return _bo[key]=((120-(asc+desc))/2+asc)/100;
}
function fontLabel(kind){return String(kind).startsWith('u:')?String(kind).slice(2):(STD_NAME[kind]||'Helvetica')}
function fontChip(a){
  if(a.type!=='edit'||!a.fname)return '';
  const p=parseFontName(a.fname);
  const st=(p.bold?' gras':'')+(p.italic?' italique':'');
  const bfam=String(a.kind).startsWith('u:')&&S.fonts.some(f=>f.family===String(a.kind).slice(2)&&f.bundled)?String(a.kind).slice(2):'';
  const exact=String(a.kind).startsWith('u:')&&!(bfam&&normKey(bfam)!==p.key);
  let tip='Police d\'origine : '+p.family+st+'. ';
  tip+=exact?'Elle est incorporée au PDF modifié.':bfam?'Remplacée par '+bfam+' (police libre intégrée à l\'appli, incorporée au PDF modifié).':'Remplacée par '+fontLabel(a.kind)+'.';
  if(!exact&&isInstalled(p.family))tip+=' Elle est installée sur cet ordinateur : importez son fichier (.ttf ou .otf) pour l\'utiliser.';
  const txt=p.family+st+(exact?' ✓':' → '+fontLabel(a.kind));
  return '<button class="btn chip" data-t="fonts" title="'+esc(tip)+'">'+ICONS.font+'<span>'+esc(txt)+'</span></button>';
}

/* ---------- font loading ---------- */
function loadScript(src){
  return new Promise((res,rej)=>{
    const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));
    document.head.append(s);
  });
}
let fkP=null;
function loadFontkit(){
  if(window.fontkit)return Promise.resolve();
  if(fkP)return fkP;
  const urls=['lib/fontkit.js'];
  fkP=(async()=>{
    for(const u of urls){try{await loadScript(u);if(window.fontkit)return}catch(e){}}
    fkP=null;throw new Error('fontkit');
  })();
  return fkP;
}

/* adds a TrueType/OpenType font to the user fonts (fontkit must be loaded); returns the new entry or null */
function registerFontBytes(bytes,fileName){
  let f=fontkit.create(bytes);if(f.fonts&&f.fonts.length)f=f.fonts[0];
  const family=f.familyName||String(fileName||'font').replace(/\.[^.]+$/,'');
  const sub=(f.subfamilyName||'')+' '+(f.postscriptName||'');
  const bold=/bold|black|heavy|demi/i.test(sub)||((f['OS/2']&&f['OS/2'].usWeightClass)||400)>=600;
  const italic=/italic|oblique/i.test(sub);
  const ps=f.postscriptName||fileName;
  if(S.fonts.some(x=>x.ps===ps))return null;
  const cssFam='ufam-'+normKey(family);
  const ff=new FontFace(cssFam,bytes.slice(0).buffer,{weight:bold?'700':'400',style:italic?'italic':'normal'});
  const ent={id:++fontSeq,family,ps,bold,italic,cssFam,bytes};
  ent.ready=ff.load().then(()=>{document.fonts.add(ff)}).catch(e=>{S.fonts=S.fonts.filter(x=>x!==ent);throw e});
  S.fonts.push(ent);
  return ent;
}
/* fonts fully embedded in the open PDF (not subsets) become usable for editing: the real font, not a look-alike */
const embSeen=new WeakSet();
async function importEmbeddedFonts(){
  if(!S.bytes||embSeen.has(S.bytes))return 0;
  embSeen.add(S.bytes);
  let n=0;
  try{
    await loadFontkit();
    const {PDFDocument,PDFName,PDFDict,PDFRawStream,decodePDFRawStream}=PDFLib;
    if(!decodePDFRawStream)return 0;
    const doc=await PDFDocument.load(S.bytes.slice(0),{ignoreEncryption:true,updateMetadata:false});
    const ents=[];
    for(const [,obj] of doc.context.enumerateIndirectObjects()){
      if(!(obj instanceof PDFDict))continue;
      const ff=obj.get(PDFName.of('FontFile2'))||obj.get(PDFName.of('FontFile3'));
      if(!ff)continue;
      const nm=String(obj.get(PDFName.of('FontName'))||'').replace(/^\//,'');
      if(/^[A-Z]{6}\+/.test(nm))continue;
      const stream=doc.context.lookup(ff);
      if(!(stream instanceof PDFRawStream))continue;
      try{
        const bytes=new Uint8Array(decodePDFRawStream(stream).decode());
        const ent=registerFontBytes(bytes,nm||'embedded');
        if(ent){ent.embedded=true;ents.push(ent);n++}
      }catch(e){console.warn('font',nm,e)}
    }
    await Promise.all(ents.map(e=>e.ready.catch(()=>{})));
    if(n)afterFontsChanged();
  }catch(e){console.warn('embedded fonts',e)}
  return n;
}
/* desktop app: fonts you add are kept in the user's data folder and come back at every launch.
   This no longer checks the DESKTOP flag before trying: it always attempts the backend call and
   simply lets it fail quietly (caught below) when there's no backend to answer (the plain, no-
   install web version) - one less thing that can silently gate this off for the wrong reason. */
const safeFile=n=>String(n||'font').replace(/[^\w.\- ()]+/g,'_').slice(0,120);
/* installable web app: no backend, so imported fonts live in this device's IndexedDB */
let _fontDb=null;
function fontDb(){
  if(_fontDb)return _fontDb;
  return _fontDb=new Promise((res,rej)=>{
    try{const rq=indexedDB.open('letuspdf-fonts',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('fonts');rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error)}catch(e){rej(e)}
  });
}
async function fontDbOp(mode,fn){
  const db=await fontDb();
  return new Promise((res,rej)=>{const tx=db.transaction('fonts',mode),st=tx.objectStore('fonts');const rq=fn(st);tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error)});
}
async function persistFont(ent,name,bytes){
  ent.file=safeFile(name);
  if(PWA){
    try{await fontDbOp('readwrite',st=>st.put(bytes,ent.file));return true}
    catch(e){toast('"'+name+'" ne sera pas conservée sur cet appareil ('+(e&&e.message||e)+').',6000);return false}
  }
  try{
    const r=await fetch('/api/fonts/'+encodeURIComponent(ent.file),{method:'PUT',headers:{'X-LetUs':'1'},body:bytes});
    if(!r.ok){
      const detail=await r.text().catch(()=>'');
      toast('"'+name+'" ne sera pas retrouvée au redémarrage (enregistrement refusé : '+(detail||r.status)+').',6000);
      return false;
    }
    return true;
  }catch(e){toast('"'+name+'" ne sera pas retrouvée au redémarrage (serveur local inaccessible : '+(e&&e.message||e)+').',6000);return false}
}
async function restoreSavedFonts(){
  if(PWA){
    try{
      const names=await fontDbOp('readonly',st=>st.getAllKeys());
      if(!names||!names.length)return;
      await loadFontkit();
      const ents=[];
      for(const name of names){
        try{
          const bytes=await fontDbOp('readonly',st=>st.get(name));
          const ent=bytes&&registerFontBytes(new Uint8Array(bytes),name);
          if(ent){ent.file=name;ents.push(ent)}
        }catch(e){console.warn('font restore',name,e)}
      }
      await Promise.all(ents.map(e=>e.ready.catch(()=>{})));
      if(ents.length)afterFontsChanged();
    }catch(e){console.warn('saved fonts',e)}
    return;
  }
  try{
    const resp=await fetch('/api/fonts',{cache:'no-store'});
    if(!resp.ok)return;
    const list=await resp.json();
    if(!list.length)return;
    await loadFontkit();
    const ents=[];
    for(const name of list){
      try{
        const bytes=new Uint8Array(await (await fetch('/api/fonts/'+encodeURIComponent(name),{cache:'no-store'})).arrayBuffer());
        const ent=registerFontBytes(bytes,name);
        if(ent){ent.file=name;ents.push(ent)}
      }catch(e){console.warn('font restore',name,e)}
    }
    await Promise.all(ents.map(e=>e.ready.catch(()=>{})));
    if(ents.length)afterFontsChanged();
  }catch(e){console.warn('saved fonts',e)}
}
async function addFontFiles(files){
  if(!files.length)return;
  busy(true,'Lecture des polices…');
  let n=0,saved=0,fail=false;
  try{
    await loadFontkit();
    for(const file of files){
      try{
        const bytes=new Uint8Array(await file.arrayBuffer());
        const ent=registerFontBytes(bytes,file.name);
        if(ent){await ent.ready;n++;if(await persistFont(ent,file.name,bytes))saved++}
      }catch(e){console.error(e)}
    }
  }catch(e){fail=true}
  busy(false);
  if(fail){toast('Impossible de charger le module de polices (connexion nécessaire).',5000);return}
  if(n){
    afterFontsChanged();
    /* explicit, unambiguous confirmation of whether this will survive a restart - persistFont
       already toasted the detailed reason for any font that failed to save */
    toast(n+' police'+(n>1?'s':'')+' ajoutée'+(n>1?'s':'')+(saved===n?' (conservée'+(n>1?'s':'')+' au redémarrage).':saved===0?' (ATTENTION : non conservée(s) au redémarrage, voir message ci-dessus).':' ('+saved+'/'+n+' conservée(s) au redémarrage).'),5000);
  }
  else toast('Aucune police valide trouvée (formats acceptés : .ttf et .otf).',4500);
}
let loadingLocalFonts=false;
async function loadLocalFonts(){
  if(!window.queryLocalFonts){toast('Cette fonction n\'est pas disponible dans ce navigateur.');return}
  if(loadingLocalFonts){toast('Import déjà en cours, merci de patienter…',2500);return}
  loadingLocalFonts=true;
  busy(true,'Lecture des polices de l\'ordinateur…');
  try{
    const list=await window.queryLocalFonts();let n=0,saved=0,withBytes=0;
    const todo=[];
    for(const fd of list){
      if(S.fonts.some(x=>x.ps===fd.postscriptName))continue;
      const sty=fd.style||'';
      const ent={id:++fontSeq,family:fd.family,ps:fd.postscriptName,bold:/bold|black|heavy|demi/i.test(sty),italic:/italic|oblique/i.test(sty),
        cssFam:'"'+fd.family.replace(/"/g,'')+'"',fd,local:true};
      S.fonts.push(ent);n++;
      todo.push({ent,fd,sty});
    }
    if(n)afterFontsChanged();
    busy(false);
    /* queryLocalFonts() only hands us a live, in-memory reference to each system font (fd) - it is
       never written to disk by itself, which is why fonts added via this button never survived a
       restart even though the normal file-import path (addFontFiles/persistFont) worked. Pull the
       real font bytes out of fd via blob() and persist them exactly like a manually-imported file,
       so restoreSavedFonts() can rebuild them from disk next time. This runs after the fonts are
       already listed and usable on screen, in the background, one at a time, so a large system
       font catalog doesn't block the UI or make the button look stuck. */
    for(const{ent,fd,sty}of todo){
      try{
        const blob=await fd.blob();
        const bytes=new Uint8Array(await blob.arrayBuffer());
        withBytes++;
        if(await persistFont(ent,fd.family+' - '+(fd.postscriptName||sty||'Regular')+'.ttf',bytes))saved++;
      }catch(e){console.warn('local font persist',fd.family,e)}
    }
    toast(n+' police'+(n>1?'s':'')+' de l\'ordinateur disponible'+(n>1?'s':'')+(!n?'.':withBytes===0?' (lecture du contenu impossible, non conservée(s) au redémarrage).':saved===withBytes?' (conservée'+(withBytes>1?'s':'')+' au redémarrage).':saved===0?' (ATTENTION : non conservée(s) au redémarrage, voir message ci-dessus).':' ('+saved+'/'+withBytes+' conservée(s) au redémarrage).'),5500);
  }catch(e){
    busy(false);
    toast('Accès aux polices refusé ou indisponible dans cette vue. Importez plutôt les fichiers de police.',5500);
  }finally{
    loadingLocalFonts=false;
  }
}
function afterFontsChanged(){
  _bo={};
  let changed=false;
  for(const a of S.annots){
    if(a.type!=='edit'||!a.fname||String(a.kind).startsWith('u:'))continue;
    const k=matchKind({name:a.fname,kind:a.kind});
    if(k!==a.kind){
      const bl=a.y+baseOff(a.kind,a.bold,a.italic)*a.size;
      a.kind=k;a.y=bl-baseOff(k,a.bold,a.italic)*a.size;changed=true;
    }
  }
  if(changed)pushHist();
  renderAllAnnots();renderProps(true);renderFontList();
}
function renderFontList(){
  const box=$('#fnList');if(!box)return;
  const fams=userFamilies();
  $('#fnLocal').hidden=!window.queryLocalFonts;
  if(!fams.length){box.innerHTML='<small>Aucune police ajoutée. Les polices standard (Helvetica, Times, Courier) et les polices libres intégrées (Liberation, Carlito, Caladea, Open Sans, Roboto…) sont toujours disponibles.</small>';return}
  box.innerHTML=fams.map(f=>{
    const n=S.fonts.filter(x=>x.family===f).length,loc=S.fonts.some(x=>x.family===f&&x.local);
    return '<div><span>'+esc(f)+' <small>'+n+' style'+(n>1?'s':'')+(loc?' · ordinateur':'')+'</small></span>'
      +(loc?'':'<button class="btn icon" data-rm="'+esc(f)+'" title="Retirer">'+ICONS.x+'</button>')+'</div>';
  }).join('');
}
let fontsDirShown=false;
async function showFontsDir(){
  if(fontsDirShown)return;
  const el=$('#fnDir');if(!el)return;
  fontsDirShown=true;
  if(PWA){el.textContent='Les polices ajoutées sont conservées sur cet appareil (hors connexion aussi).';return}
  try{
    const r=await fetch('/api/fontsdir',{cache:'no-store'});
    const j=await r.json();
    el.textContent=!j.writable?'Aucun des dossiers de polices n\'est accessible en écriture : les polices ajoutées ne seront pas conservées au redémarrage.'
      :'Enregistrées dans : '+j.dirs.filter(d=>d.writable).map(d=>d.dir).join(' et ');
  }catch(e){el.textContent=''}
}
function openFonts(){renderFontList();showFontsDir();$('#modal4').hidden=false}
$('#bFonts').onclick=openFonts;
$('#fnClose').onclick=()=>{$('#modal4').hidden=true};
$('#fnImp').onclick=()=>$('#fFont').click();
$('#fnLocal').onclick=()=>loadLocalFonts();
if(PWA&&!window.queryLocalFonts)$('#fnLocal').hidden=true;
$('#fFont').onchange=e=>{const fs=[...e.target.files];e.target.value='';addFontFiles(fs)};
$('#fnList').addEventListener('click',e=>{
  const b=e.target.closest('[data-rm]');if(!b)return;
  const fam=b.dataset.rm;
  if(PWA)for(const f of S.fonts)if(f.family===fam&&f.file)fontDbOp('readwrite',st=>st.delete(f.file)).catch(()=>{});
  if(DESKTOP)for(const f of S.fonts)if(f.family===fam&&f.file)fetch('/api/fonts/'+encodeURIComponent(f.file),{method:'DELETE',headers:{'X-LetUs':'1'}}).catch(()=>{});
  S.fonts=S.fonts.filter(f=>f.family!==fam);
  let changed=false;
  for(const a of S.annots)if(a.kind==='u:'+fam){
    const bl=a.y+baseOff(a.kind,a.bold,a.italic)*a.size;a.kind='helv';a.y=bl-baseOff('helv',a.bold,a.italic)*a.size;changed=true;
  }
  _bo={};if(changed)pushHist();
  renderAllAnnots();renderProps(true);renderFontList();
});
restoreSavedFonts();

/* ---------- special functions: Invoice -> CN (credit note) ---------- */
const AMT_CUR='(?:[€$£]\\s*|[A-Z]{3}\\s+)?';
const AMT_RE=new RegExp('^\\s*'+AMT_CUR+'\\d[\\d\\s.,\'’\\u00a0]*(?:\\s*(?:[€$£]|[A-Z]{3}))?\\s*$');
const isAmount=s=>AMT_RE.test(s)&&!/%/.test(s);
function negAmount(s){
  const m=new RegExp('^(\\s*)('+AMT_CUR+')(\\d[\\d\\s.,\'’\\u00a0]*)([\\s\\S]*)$').exec(s);
  if(!m)return null;
  if(/^0*$/.test(m[3].replace(/\D/g,'')))return null;
  return m[1]+'-'+m[2]+m[3]+m[4];
}
/* "Total (net of tax) 1 234.56" in a single block -> negate only the trailing amount */
function negTrailing(s){
  const m=new RegExp('^([\\s\\S]*?\\S)(\\s+)('+AMT_CUR+'\\d[\\d\\s.,\'’\\u00a0]*\\d(?:\\s*(?:[€$£]|[A-Z]{3}))?)\\s*$').exec(s);
  if(!m||/%/.test(m[3]))return null;
  const n=negAmount(m[3]);return n?m[1]+m[2]+n:null;
}
function caseLike(src,w){return src===src.toUpperCase()&&src.length>1?w.toUpperCase():(src===src.toLowerCase()?w.toLowerCase():w)}
const R_COLUP=/U\.?\s?P\.?\s*\(\s*net\s*\)\s*$/i, R_COLTOT=/Total\s*\(?\s*net\s+of\s+tax\s*\)?\s*$/i;
const R_FOOT=/Total\s*\(\s*net\s+of\s+tax\s*\)/i;

/* does this block hug the right edge of other blocks (right aligned), or a neighbour on its right (keep its right edge)? */
function alignOf(pg,g,gs){
  const R=g.x+g.w;let r=0,l=0,abut=false;
  for(const h of gs){
    if(h===g)continue;
    if(Math.abs(h.y-g.y)<0.5*g.size){if(h.x>=R-1&&h.x-R<0.9*g.size)abut=true;continue}
    if(Math.abs(h.x+h.w-R)<1.5)r++;
    if(Math.abs(h.x-g.x)<1.5)l++;
  }
  return abut||r>l||(r===l&&r>0&&g.x>pg.w/2);
}

async function specialCN(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il ne peut pas être modifié.',4500);return}
  busy(true,'Conversion en note de crédit…');
  const emb=await importEmbeddedFonts();
  const st={rep:0,date:0,due:0,amt:0,hdr:false,foot:false,ref:0};
  const edits=[];
  let cols=null,hdrSeen=false;
  try{
    for(const pg of S.pages){
      const gs=await getGroups(pg);
      const cur=g=>{const ea=editOf(pg,g);return ea?String(ea.text||''):g.str};
      const out=new Map(),del=new Set();
      const set=(g,text,right)=>{if(!out.has(g))out.set(g,{text,right:!!right});else out.get(g).text=text};
      const txt=g=>out.has(g)?out.get(g).text:cur(g);
      const ok=g=>Math.abs(g.ang)<1e-3;
      const sameRow=(a,b)=>Math.abs(a.y-b.y)<0.5*Math.max(a.size,b.size);
      /* 1. texts */
      for(const g of gs){
        if(!ok(g))continue;
        let t=cur(g),n=t;
        n=n.replace(/\bInvoice\s+date\b/g,()=>{st.date++;return 'Date'});
        n=n.replace(/\bInvoice\b/g,()=>{st.rep++;return 'CreditNote'});
        /* "Ref. : AI12345" / "Réf : AI-2024-00231" -> same reference, but the AI (invoice) prefix
           becomes CN (credit note); only the two-letter code changes, the rest of the number
           stays. No \b after AI: it's followed by digits most of the time, and \b never matches
           between two "word" characters (letter->digit isn't a boundary), so a boundary there
           would silently fail to match "AI12345". A negative lookahead for another letter avoids
           over-matching some unrelated "AIxxx" word instead. */
        n=n.replace(/\b(R[eé]f\.?)(\s*:?\s*)AI(?![A-Za-z])/gi,(m0,p1,p2)=>{st.ref++;return p1+p2+'CN'});
        if(n!==t)set(g,n,alignOf(pg,g,gs));
      }
      /* 1b. same "Ref." -> "AI..." rewrite, but for PDFs where the label ("Ref. :") and the code
         ("AI12345") are two separate text fragments sitting on the same line - very common since
         the code is usually inserted as separate, dynamically-positioned text in the PDF */
      for(const g of gs){
        if(!ok(g)||del.has(g)||!/^\s*R[eé]f\.?\s*:?\s*$/i.test(txt(g)))continue;
        let best=null,bd=1e9;
        for(const h of gs){
          if(h===g||!ok(h)||!sameRow(g,h)||h.x<g.x)continue;
          const d=h.x-g.x;if(d<bd){bd=d;best=h}
        }
        if(!best)continue;
        const m=/^(\s*)AI(?![A-Za-z])([\s\S]*)$/i.exec(txt(best));
        if(m){set(best,m[1]+'CN'+m[2],false);st.ref++}
      }
      /* 2. "Due Date limit : <date>" line */
      for(const g of gs){
        if(!ok(g)||!/^\s*Due\s*date\s*limit/i.test(txt(g)))continue;
        for(const h of gs)if(ok(h)&&sameRow(g,h)&&h.x>=g.x-1&&txt(h)!==''){set(h,'',false);del.add(h)}
        st.due++;
      }
      /* 3. amount columns */
      let hdrY=-1e9;
      let heads=gs.filter(g=>ok(g)&&!del.has(g)&&(R_COLUP.test(txt(g).trim())||R_COLTOT.test(txt(g).trim()))).sort((a,b)=>a.y-b.y);
      if(heads.length)heads=heads.filter(g=>sameRow(g,heads[0]));
      if(heads.length){
        const h0=heads[0];hdrY=h0.y;hdrSeen=true;st.hdr=true;
        const row=gs.filter(g=>ok(g)&&sameRow(g,h0)&&!del.has(g));
        cols=[...new Set([...row,...heads])].map(g=>({x:g.x,r:g.x+g.w,c:g.x+g.w/2,w:g.w,
          tgt:R_COLUP.test(txt(g).trim())||R_COLTOT.test(txt(g).trim())}));
      }
      /* footer: "Total (net of tax)" below the header, then the next two lines */
      const foots=gs.filter(g=>ok(g)&&!del.has(g)&&R_FOOT.test(txt(g))&&g.y>hdrY+g.size);
      const L=foots[0]||null;
      const footSet=new Set();
      const apply=(g,right)=>{
        if(out.has(g)&&out.get(g).text==='')return false;
        const t=txt(g);
        let n=isAmount(t)?negAmount(t):negTrailing(t);
        if(n==null)return false;
        set(g,n,right);st.amt++;return true;
      };
      const alignRight=g=>{
        if(!cols)return true;
        let best=null,bd=1e9;
        for(const c of cols){const d=Math.min(Math.abs(g.x+g.w/2-c.c),Math.abs(g.x+g.w-c.r),Math.abs(g.x-c.x));if(d<bd){bd=d;best=c}}
        if(best&&bd<10)return Math.abs(g.x+g.w-best.r)<=Math.abs(g.x-best.x);
        return alignOf(pg,g,gs)||true;
      };
      if(L){
        st.foot=true;
        const below=gs.filter(g=>ok(g)&&!del.has(g)&&g.y>L.y+0.5*L.size&&g.x>=L.x-2).sort((a,b)=>a.y-b.y);
        const rows=[];
        for(const g of below){
          const r=rows.find(q=>sameRow(q[0],g));
          if(r)r.push(g);else rows.push([g]);
        }
        const amtRows=[];
        for(const r of rows.slice(0,2)){
          const a=r.filter(g=>g.x>=L.x-2&&isAmount(txt(g))).sort((x,y)=>(y.x+y.w)-(x.x+x.w))[0];
          if(a)amtRows.push(a);
        }
        const row0=gs.filter(g=>ok(g)&&!del.has(g)&&sameRow(g,L));
        const a0=row0.filter(g=>g!==L&&isAmount(txt(g))).sort((x,y)=>(y.x+y.w)-(x.x+x.w))[0];
        for(const g of (a0?[a0]:[L]).concat(amtRows)){footSet.add(g);apply(g,alignRight(g))}
      }
      if(cols){
        const tg=cols.filter(c=>c.tgt);
        for(const g of gs){
          if(!ok(g)||footSet.has(g)||del.has(g)||out.has(g)||g.y<=hdrY+0.5*g.size)continue;
          if(L&&g.y>=L.y-0.5*L.size)continue;
          if(hdrY<-1e8&&!hdrSeen)continue;
          if(!isAmount(txt(g)))continue;
          let best=null,bd=1e9;
          for(const c of cols){const d=Math.min(Math.abs(g.x+g.w/2-c.c),Math.abs(g.x+g.w-c.r),Math.abs(g.x-c.x));if(d<bd){bd=d;best=c}}
          if(best&&best.tgt&&bd<10)apply(g,alignRight(g));
        }
      }
      for(const [g,o] of out)edits.push({pg,g,text:o.text,right:o.right});
    }
    /* apply the edits (pages must be rendered to sample colours and fonts) */
    const byPg=new Map();
    for(const e of edits){if(!byPg.has(e.pg))byPg.set(e.pg,[]);byPg.get(e.pg).push(e)}
    for(const [pg,list] of byPg){
      await ensureRendered(pg);fillFonts(pg);
      for(const e of list){
        let a=editOf(pg,e.g);
        const had=!!a;
        if(!a)a=createEditAnn(pg,e.g);
        a.text=e.text;
        if(!had&&e.text!==''&&(e.right||/^\s*-/.test(e.text))){
          if(e.right)a.x=e.g.x+e.g.w-natW(e.text,a.kind,a.bold,a.italic)*a.size;
        }
        renderOne(a);
      }
      if(!nearViewport(pg))releasePage(pg);
    }
    if(edits.length)pushHist();
  }catch(err){console.error(err);toast('La conversion a échoué : '+(err&&err.message||'erreur inconnue'),5000);return}
  finally{busy(false)}
  if(!edits.length){toast('Rien à convertir : aucun texte « Invoice » ni montant reconnu dans ce document.',5000);return}
  const miss=[];
  if(!st.rep&&!st.date)miss.push('texte « Invoice »');
  if(!st.due)miss.push('ligne « Due Date limit »');
  if(!st.hdr)miss.push('colonnes U.P. (net) / Total (net of tax)');
  if(!st.foot)miss.push('lignes de total en bas du tableau');
  toast('Invoice → CN : '+st.rep+' « CreditNote », '+st.date+' « Date », '+st.due+' ligne supprimée, '+st.amt+' montant'+(st.amt>1?'s':'')+' passé'+(st.amt>1?'s':'')+' en négatif.'
    +(st.ref?' '+st.ref+' « Ref AI » → « Ref CN ».':'')
    +(miss.length?' Introuvable : '+miss.join(', ')+'.':''),miss.length?9000:5000);
}

/* ---------- "Spécial" menu ---------- */
function closeSpecial(){$('#spMenu').hidden=true;$('#bSpecial').classList.remove('on')}
$('#bSpecial').onclick=e=>{
  e.stopPropagation();
  const m=$('#spMenu');
  if(!m.hidden){closeSpecial();return}
  const r=$('#bSpecial').getBoundingClientRect();
  $('#spMenu [data-sp="split"]').classList.toggle('on',S.split);
  m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';m.style.top=(r.bottom+4)+'px';
  m.hidden=false;$('#bSpecial').classList.add('on');
  m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';
};
$('#spMenu').addEventListener('click',e=>{
  const b=e.target.closest('[data-sp]');if(!b)return;
  closeSpecial();
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  if(b.dataset.sp==='cn')specialCN();
  else if(b.dataset.sp==='split')toggleSplit(!S.split);
  else if(b.dataset.sp==='email')emailActive();
  else if(b.dataset.sp==='attach')showAttachments();
  else if(b.dataset.sp==='extimg')extractImages();
  else if(b.dataset.sp==='ocr')runOcr();
});
document.addEventListener('pointerdown',e=>{if(!$('#spMenu').hidden&&!e.target.closest('#spMenu,#bSpecial'))closeSpecial()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#spMenu').hidden)closeSpecial()});

/* ---------- floating properties bar ---------- */
const TOOL_HINT={
  edit:'Touchez un texte du document pour le modifier.',
  text:'Touchez la page à l\'endroit où ajouter du texte.',
  hl:'Touchez longuement un mot puis glissez pour surligner.',
  rect:'Faites glisser sur la page pour dessiner un rectangle.',
  pen:'Dessinez à main levée sur la page.',
  shot:'Faites glisser sur la page pour capturer une zone en image.',
  link:'Faites glisser sur la page pour créer un lien. Cliquez sur un lien existant pour le modifier ou le supprimer.',
  note:'Cliquez sur la page à l\'endroit où ajouter un commentaire. Cliquez sur un commentaire existant pour le modifier ou le supprimer.'
};
const curAnn=()=>S.sel?findAnn(S.sel):null;
const toolType=()=>({text:'text',rect:'rect',hl:'hl',pen:'pen',link:'link',note:'note'})[S.tool]||null;
const opt=(v,l,cur)=>'<option value="'+esc(v)+'"'+(cur===v?' selected':'')+'>'+esc(l)+'</option>';
function fontOptions(cur){
  let h='<optgroup label="Standard (incorporées au PDF)">'+opt('helv','Helvetica / Arial',cur)+opt('times','Times',cur)+opt('cour','Courier',cur)+'</optgroup>';
  const fams=userFamilies();
  h+='<optgroup label="Polices intégrées (incorporées au PDF)">'+BUNDLED.map(b=>opt('u:'+b[0],b[0],cur)).join('')+'</optgroup>';
  if(fams.length)h+='<optgroup label="Polices ajoutées">'+fams.map(f=>opt('u:'+f,f,cur)).join('')+'</optgroup>';
  if(String(cur).startsWith('u:')&&!fams.includes(String(cur).slice(2))&&!isBundledFam(String(cur).slice(2)))h+=opt(cur,String(cur).slice(2)+' (retirée)',cur);
  return h;
}
function renderProps(force){
  const bar=$('#propbar');
  if(!S.pdf){bar.hidden=true;bar.innerHTML='';return}
  if(!force&&bar.contains(document.activeElement))return;
  const a=curAnn();const t=a?a.type:toolType();
  const v=a||(t&&t!=='edit'?S.def[t]:null);
  let h='';
  if(t==='text'||t==='edit'){
    const w=a||S.def.text;
    h+=(a?fontChip(a):'')
      +'<select class="inp" data-k="kind" aria-label="Police">'+fontOptions(w.kind)+'</select>'
      +'<button class="btn icon" data-t="fonts" title="Ajouter ou gérer des polices" data-i="font">'+ICONS.font+'</button>'
      +'<input class="inp num" type="number" min="4" max="200" step="1" data-k="size" value="'+Math.round(w.size*10)/10+'" aria-label="Taille">'
      +'<button class="btn icon'+(w.bold?' on':'')+'" data-t="bold" title="Gras"><b>G</b></button>'
      +'<button class="btn icon'+(w.italic?' on':'')+'" data-t="italic" title="Italique"><i>I</i></button>'
      +'<input type="color" data-k="color" value="'+w.color+'" aria-label="Couleur du texte">';
  }else if(t==='rect'){
    h+='<label class="sw"><input type="checkbox" data-k="fillOn"'+(v.fill?' checked':'')+'>Remplissage</label>'
      +'<input type="color" data-k="fill" value="'+(v.fill||'#ffffff')+'" aria-label="Couleur de remplissage">'
      +'<label class="sw"><input type="checkbox" data-k="strokeOn"'+(v.stroke?' checked':'')+'>Contour</label>'
      +'<input type="color" data-k="stroke" value="'+(v.stroke||'#1a2230')+'" aria-label="Couleur du contour">'
      +'<input class="inp num" type="number" min="0.5" max="20" step="0.5" data-k="sw" value="'+v.sw+'" aria-label="Épaisseur du contour">';
  }else if(t==='hl'){
    h+='<select class="inp" data-k="mode" aria-label="Style">'+opt('hl','Surligner',v.mode||'hl')+opt('ul','Souligner',v.mode||'hl')+opt('st','Barrer',v.mode||'hl')+'</select>'
      +'<span class="sw">Couleur</span><input type="color" data-k="color" value="'+v.color+'" aria-label="Couleur">';
  }else if(t==='pen'){
    h+='<span class="sw">Couleur</span><input type="color" data-k="color" value="'+v.color+'" aria-label="Couleur du stylo">'
      +'<span class="sw">Épaisseur</span><input class="inp num" type="number" min="0.5" max="30" step="0.5" data-k="w" value="'+v.w+'" aria-label="Épaisseur du trait">';
  }
  else if(t==='link'){
    if(a){
      const isPage=a.page!=null;
      h+='<select class="inp" data-k="ltype" aria-label="Type de lien"><option value="url"'+(isPage?'':' selected')+'>Adresse web</option><option value="page"'+(isPage?' selected':'')+'>Page du document</option></select>'
        +(isPage?'<input class="inp num" type="number" min="1" max="'+S.pages.length+'" step="1" data-k="page" value="'+a.page+'" aria-label="Numéro de page">'
                :'<input class="inp" type="text" data-k="url" style="width:min(300px,55vw)" placeholder="https://exemple.com ou adresse e-mail" value="'+esc(a.url||'')+'" aria-label="Adresse du lien" autocomplete="off" spellcheck="false">')
        +'<button class="btn" data-t="gotolink" title="Tester le lien">Tester</button>';
    }else h+='<span class="hint">Faites glisser sur la page pour créer un lien.</span>';
  }else if(t==='note'){
    if(!a)h+='<span class="hint">Cliquez sur la page pour placer un commentaire.</span>';
  }
  if(a&&a.type==='image'){
    const fv=favOf(S.imgs[a.img]);
    h+=(fv?'<button class="btn on" data-t="favdel" title="Retirer cette image des favoris">★<span class="hide-s">Favoris</span></button>':'<button class="btn" data-t="favadd" title="Ajouter cette image aux favoris">☆<span class="hide-s">Favoris</span></button>')
      +'<button class="btn" data-t="allpg" title="Copier cette image au même endroit sur toutes les pages">'+ICONS.dup+'<span class="hide-s">Toutes les pages</span></button>';
  }
  if(a){
    h+='<div class="sep"></div><button class="btn" data-t="dup" title="Dupliquer">'+ICONS.dup+'<span class="hide-s">Dupliquer</span></button>'
      +'<button class="btn" data-t="del" style="color:var(--danger)" title="Supprimer (Suppr)">'+ICONS.trash+'<span class="hide-s">'+(a.type==='edit'?'Rétablir l\'original':'Supprimer')+'</span></button>';
  }
  bar.innerHTML=h;bar.hidden=!h;
}
function setProp(k,v,commit){
  const a=curAnn();const type=a?a.type:toolType();
  const defs=(type&&type!=='edit')?S.def[type]:null;
  const bar=$('#propbar');
  const apply=o=>{
    if(k==='fillOn')o.fill=v?bar.querySelector('[data-k="fill"]').value:null;
    else if(k==='strokeOn')o.stroke=v?bar.querySelector('[data-k="stroke"]').value:null;
    else if(k==='fill'){o.fill=v;const c=bar.querySelector('[data-k="fillOn"]');if(c)c.checked=true}
    else if(k==='stroke'){o.stroke=v;const c=bar.querySelector('[data-k="strokeOn"]');if(c)c.checked=true}
    else if(k==='mode'){o.mode=v;if(v==='hl'&&o.color==='#d4380d')o.color='#ffe45c';else if(v!=='hl'&&o.color==='#ffe45c')o.color='#d4380d'}
    else if(k==='size')o.size=clamp(v,4,200);
    else if(k==='ltype'){if(v==='page'){o.page=o.page||S.cur;delete o.url}else{o.url=o.url||'';delete o.page}}
    else if(k==='page')o.page=clamp(Math.round(v),1,S.pages.length);
    else o[k]=v;
  };
  const editing=!!a&&S.editing===a.id;
  if(editing&&k==='color'){
    a.color=v;const el=layerEl(a);if(el)el.style.color=v;
    if(defs)apply(defs);
    if(commit)pushHist();
    return;
  }
  if(editing)a.text=currentEditText(a);
  if(a){
    const keepBase=a.type==='edit'&&(k==='kind'||k==='bold'||k==='italic'||k==='size');
    const bl=keepBase?a.y+baseOff(a.kind,a.bold,a.italic)*a.size:0;
    apply(a);
    if(keepBase)a.y=bl-baseOff(a.kind,a.bold,a.italic)*a.size;
    renderOne(a);
    if(editing)armEditor(a);
  }
  if(defs)apply(defs);
  if(commit&&a)pushHist();
}
$('#propbar').addEventListener('input',e=>{
  const el=e.target,k=el.dataset.k;if(!k||el.type==='checkbox'||el.type==='number'||el.tagName==='SELECT')return;
  setProp(k,el.value,false);
});
/* select a number field's whole value on focus, so typing replaces it instead of inserting into the existing digits */
$('#propbar').addEventListener('focusin',e=>{
  const el=e.target;if(el.tagName==='INPUT'&&el.type==='number'){try{el.select()}catch(x){}}
});
/* Enter confirms a number field right away, instead of requiring a click elsewhere to commit it */
$('#propbar').addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type==='number'){e.preventDefault();e.target.blur()}
});
$('#propbar').addEventListener('change',async e=>{
  const el=e.target,k=el.dataset.k;if(!k)return;
  let v=el.type==='checkbox'?el.checked:el.type==='number'?parseFloat(el.value):el.value;
  if(el.type==='number'&&!(v>0))return;
  if(k==='kind'&&String(v).startsWith('u:')&&isBundledFam(String(v).slice(2))&&!bundledLoaded(String(v).slice(2))){
    toast('Chargement de la police…',2500);
    try{await ensureBundled(String(v).slice(2))}catch(err){toast('Police intégrée indisponible.',4000);renderProps(true);return}
  }
  setProp(k,v,true);
  if(k==='kind'||k==='ltype')renderProps(true);
});
$('#propbar').addEventListener('click',e=>{
  const b=e.target.closest('[data-t]');if(!b)return;
  const t=b.dataset.t,a=curAnn();
  if(t==='fonts'){openFonts();return}
  if(t==='gotolink'&&a){followAnnLink(a,1);return}
  if(a&&a.type==='image'&&(t==='favadd'||t==='favdel'||t==='allpg')){
    const info=S.imgs[a.img];
    if(t==='allpg'){showAllBar(a);return}
    if(t==='favadd'){favAdd(info).then(()=>renderProps(true))}
    else{const f=favOf(info);if(f)favDel(f.id).then(()=>{toast('Retirée des favoris.');renderProps(true)})}
    return;
  }
  if(t==='del'&&a){commitEdit();removeAnn(a.id,true)}
  else if(t==='dup'&&a){commitEdit();dupAnn()}
  else if(t==='bold'||t==='italic'){
    const o=a||S.def.text;const nv=!o[t];
    setProp(t,nv,true);b.classList.toggle('on',nv);
  }
});

/* ---------- images ---------- */
async function prepareImage(file){
  const u0=URL.createObjectURL(file);
  const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('image'));i.src=u0});
  let w=im.naturalWidth||300,h=im.naturalHeight||300;
  let bytes,type;
  if(file.type==='image/png'&&Math.max(w,h)<=2400){bytes=new Uint8Array(await file.arrayBuffer());type='png'}
  else{
    const k=Math.min(1,2400/Math.max(w,h));
    const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
    const ctx=c.getContext('2d');const jpeg=file.type==='image/jpeg';
    if(jpeg){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height)}
    ctx.drawImage(im,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,jpeg?'image/jpeg':'image/png',0.92));
    bytes=new Uint8Array(await blob.arrayBuffer());type=jpeg?'jpg':'png';
  }
  URL.revokeObjectURL(u0);
  const url=URL.createObjectURL(new Blob([bytes],{type:type==='jpg'?'image/jpeg':'image/png'}));
  return {id:uid(),url,bytes,type,w,h};
}
async function addImageFile(file,at){
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  if(!/^image\//.test(file.type)){toast('Ce fichier n\'est pas une image.');return}
  try{
    busy(true,'Insertion de l\'image…');
    const info=await prepareImage(file);S.imgs[info.id]=info;
    placeImage(info,at);
  }catch(e){console.error(e);toast('Impossible d\'insérer cette image.')}
  finally{busy(false)}
}
/* bring a freshly placed annotation to the middle of the visible area (above the bottom bars) */
function centerAnn(a){
  const go=()=>{
    const el=document.querySelector('[data-id="'+a.id+'"]');if(!el)return;
    const r=el.getBoundingClientRect(),vr=viewer.getBoundingClientRect();
    const ph=document.documentElement.classList.contains('phone');
    const top=vr.top+vr.height*(ph?0.34:0.45);
    viewer.scrollBy({top:r.top+r.height/2-top,left:r.left+r.width/2-(vr.left+vr.width/2),behavior:'smooth'});
  };
  requestAnimationFrame(()=>requestAnimationFrame(go));
}
function placeImage(info,at){
  {
    let pg=S.pages[S.cur-1],cxc,cyc;
    if(at){
      const f=S.pages.find(p=>{const b=p.el.getBoundingClientRect();return at.x>=b.left&&at.x<=b.right&&at.y>=b.top&&at.y<=b.bottom});
      if(f){pg=f;cxc=at.x;cyc=at.y}
    }
    const pr=pg.el.getBoundingClientRect(),vr=viewer.getBoundingClientRect();
    if(cxc==null){
      const t=Math.max(pr.top,vr.top),b=Math.min(pr.bottom,vr.bottom),l=Math.max(pr.left,vr.left),r=Math.min(pr.right,vr.right);
      cyc=(t+b)/2;cxc=(l+r)/2;
    }
    const k=pr.width/pg.w;
    let w=Math.min(info.w,pg.w*0.45),h=w*info.h/info.w;
    if(h>pg.h*0.6){h=pg.h*0.6;w=h*info.w/info.h}
    const a={id:uid(),type:'image',n:pg.n,x:clamp((cxc-pr.left)/k-w/2,0,pg.w-w),y:clamp((cyc-pr.top)/k-h/2,0,pg.h-h),w,h,img:info.id};
    S.annots.push(a);pushHist();renderOne(a);selectAnn(a.id);
    if(IM.all){IM.all=false;showAllBar(a)}
    centerAnn(a);
    return a;
  }
}

/* ---------- favourite images + image on every page ---------- */
const IM={all:false,favs:[],loaded:false,aid:null};
const favKey=i=>{const b=i.bytes,n=b.length;let s=0;for(let k=0;k<n;k+=Math.max(1,(n/97)|0))s=(s*31+b[k])>>>0;return i.type+':'+i.w+'x'+i.h+':'+n+':'+s};
function favDb(){return new Promise((res,rej)=>{try{const rq=indexedDB.open('letuspdf-favs',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('imgs',{keyPath:'id'});rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error)}catch(e){rej(e)}})}
const favTx=async(m,fn)=>{const db=await favDb();return new Promise((res,rej)=>{const tx=db.transaction('imgs',m),st=tx.objectStore('imgs');const r=fn(st);tx.oncomplete=()=>{db.close();res(r&&r.result)};tx.onerror=()=>{db.close();rej(tx.error)}})};
const favMake=f=>({...f,url:URL.createObjectURL(new Blob([f.bytes],{type:f.type==='jpg'?'image/jpeg':'image/png'}))});
async function favLoad(){
  if(IM.loaded)return;
  try{const all=await favTx('readonly',st=>st.getAll());IM.favs=(all||[]).sort((x,y)=>y.ts-x.ts).map(favMake)}catch(e){IM.favs=[]}
  IM.loaded=true;
}
const favOf=info=>info&&IM.favs.find(f=>f.key===favKey(info));
async function favAdd(info){
  await favLoad();
  if(favOf(info)){toast('Cette image est déjà dans vos favoris.');return false}
  if(IM.favs.length>=40){toast('Vous avez atteint 40 favoris : retirez-en un d\'abord.',4000);return false}
  const f={id:uid(),key:favKey(info),bytes:info.bytes,type:info.type,w:info.w,h:info.h,ts:Date.now()};
  try{await favTx('readwrite',st=>st.put(f))}catch(e){toast('Impossible d\'enregistrer ce favori sur cet appareil.',4000);return false}
  IM.favs.unshift(favMake(f));toast('Ajoutée aux favoris.');return true;
}
async function favDel(id){
  try{await favTx('readwrite',st=>st.delete(id))}catch(e){}
  const i=IM.favs.findIndex(f=>f.id===id);if(i>=0){URL.revokeObjectURL(IM.favs[i].url);IM.favs.splice(i,1)}
}
function imgMenuClose(){$('#imgMenu').hidden=true;$('#imgMenu').classList.remove('open');$$('#tools [data-tool="image"]').forEach(b=>b.classList.remove('on'))}
function drawImgMenu(){
  const m=$('#imgMenu');
  m.innerHTML='<div class="imh">'+(IM.all?'Image sur chaque page':'Images')+'</div>'
    +(IM.all?'<div class="imsub">Choisissez l\'image. Placez-la sur cette page, puis appliquez-la aux autres.</div>':'')
    +'<button class="mi" data-im="pick">'+ICONS.image+'Choisir une image…</button>'
    ;
}
async function openImgMenu(){
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  const m=$('#imgMenu');
  if(!m.hidden){imgMenuClose();return}
  await favLoad();drawImgMenu();
  m.hidden=false;m.classList.add('open');
  const btn=$('#tools [data-tool="image"]');if(btn)btn.classList.add('on');
  if(!document.documentElement.classList.contains('phone')&&btn){
    const r=btn.getBoundingClientRect();
    m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';m.style.top=(r.bottom+4)+'px';
  }
}
$('#imgMenu').addEventListener('click',async e=>{
  const b=e.target.closest('[data-im],[data-fav],[data-favdel]');if(!b)return;
  if(b.dataset.favdel){await favDel(b.dataset.favdel);drawImgMenu();return}
  if(b.dataset.fav){
    const f=IM.favs.find(x=>x.id===b.dataset.fav);if(!f)return;
    imgMenuClose();
    const info=S.imgs['fav'+f.id]||(S.imgs['fav'+f.id]={id:'fav'+f.id,url:f.url,bytes:f.bytes,type:f.type,w:f.w,h:f.h,favId:f.id});
    placeImage(info);return;
  }
  if(b.dataset.im==='pick'){imgMenuClose();$('#fImg').click()}
  else if(b.dataset.im==='newfav'){imgMenuClose();IM.all=false;$('#fFav').click()}
});
document.addEventListener('pointerdown',e=>{if(!$('#imgMenu').hidden&&!e.target.closest('#imgMenu,[data-tool="image"],[data-mt="image"]'))imgMenuClose()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#imgMenu').hidden)imgMenuClose()});
$('#fFav').onchange=async e=>{
  const fs=[...e.target.files];e.target.value='';
  for(const f of fs){
    if(!/^image\//.test(f.type)){toast('Ce fichier n\'est pas une image.');continue}
    try{busy(true,'Ajout aux favoris…');const info=await prepareImage(f);await favAdd(info)}catch(err){toast('Impossible de lire cette image.')}finally{busy(false)}
  }
  if(!$('#imgMenu').hidden)drawImgMenu();if(!$('#modal5').hidden)sgSaved();renderProps(true);
};
/* the page-wide bar shown after an image was placed for "every page" */
function showAllBar(a){
  IM.aid=a.id;const b=$('#allBar');b.hidden=false;document.documentElement.classList.add('allbar');
  const an=S.annots.find(x=>x.id===a.id);if(an)setTimeout(()=>centerAnn(an),60);
}
function hideAllBar(){IM.aid=null;$('#allBar').hidden=true;document.documentElement.classList.remove('allbar')}
function applyAllPages(){
  const a=S.annots.find(x=>x.id===IM.aid);
  if(!a){hideAllBar();return}
  const mode=$('#allMode').value,src=S.pages.find(p=>p.n===a.n);if(!src){hideAllBar();return}
  const added=[];
  for(const pg of S.pages){
    if(pg.n===a.n)continue;
    if(mode==='odd'&&pg.n%2===0)continue;
    if(mode==='even'&&pg.n%2===1)continue;
    if(mode==='notfirst'&&pg.n===1)continue;
    const k=pg.w/src.w;let w=a.w*k,h=w*a.h/a.w;
    if(h>pg.h){h=pg.h;w=h*a.w/a.h}
    const x=clamp(a.x/src.w*pg.w,0,pg.w-w),y=clamp(a.y/src.h*pg.h,0,pg.h-h);
    if(S.annots.some(o=>o.type==='image'&&o.n===pg.n&&o.img===a.img&&Math.abs(o.x-x)<1&&Math.abs(o.y-y)<1))continue;
    added.push({id:uid(),type:'image',n:pg.n,x,y,w,h,img:a.img});
  }
  if(!added.length){toast('Rien à ajouter : l\'image est déjà sur ces pages.');hideAllBar();return}
  S.annots.push(...added);pushHist();added.forEach(renderOne);selectAnn(a.id);hideAllBar();
  toast('Image ajoutée sur '+added.length+(added.length>1?' pages ajoutées. Annulation possible (Ctrl+Z).':' page ajoutée. Annulation possible (Ctrl+Z).'),4200);
}
$('#allBar').addEventListener('click',e=>{
  const b=e.target.closest('[data-ab]');if(!b)return;
  if(b.dataset.ab==='apply')applyAllPages();else hideAllBar();
});
function startAllPages(){
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  IM.all=true;openImgMenu();
}

/* ---------- ui state ---------- */
let lastTitle=null;
function syncTitle(){
  const t=S.pdf?'Let Us PDF — '+(S.name||'document')+(S.dirty?' •':''):'Let Us PDF';
  if(t===lastTitle)return;lastTitle=t;
  document.title=t;
  if(DESKTOP&&!window.__nativeFiles){fetch('/api/title',{method:'POST',headers:{'X-LetUs':'1'},body:t}).catch(()=>{})}
}
function syncUi(){
  syncTitle();syncDirtyNative();updateAttBar();
  const has=!!S.pdf,n=S.pages.length;
  $('#bSave').disabled=!has;$('#bPrint').disabled=!has;$('#bOcr').hidden=!(has&&S.scanned);$('#bSaveAs').disabled=!has;
  $('#bUndo').disabled=S.hi<=0&&!(S.pgUndo&&S.pgUndo.length);$('#bRedo').disabled=S.hi>=S.hist.length-1;
  for(const id of ['bPrev','bNext','bZin','bZout','bFitP','bSearch','bRotL','bRotR','bBlank','bThumbs','bMerge','bCopyPg','bSign','bStamp'])$('#'+id).disabled=!has;
  $('#bPastePg').disabled=!has||!pageClip;
  const cur2=(S.split&&S.active===2)?S.cur2:S.cur;
  $('#bPrev').disabled=!has||cur2<=1;$('#bNext').disabled=!has||cur2>=n;
  const sel=has?selIdx():[];
  $('#bDelPg').disabled=!has||sel.length>=n;
  $('#bMvUp').disabled=!has||!sel.length||sel[0]<=0;
  $('#bMvDn').disabled=!has||!sel.length||sel[sel.length-1]>=n-1;
  renderProps(false);renderTabs();
}
const defTool=()=>matchMedia('(pointer:coarse)').matches?'sel':'hand';
function setTool(t){
  if(t==='image'){IM.all=false;openImgMenu();return}
  commitEdit();S.tool=t;viewer.className='tool-'+t;
  $$('#tools [data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t));
  if(S.pdf&&TOOL_HINT[t]&&!S.hinted[t]){S.hinted[t]=1;toast(TOOL_HINT[t],3200)}
  renderProps(true);
}
function showReplace(on){
  $('#sRep').hidden=!on;$('#sRepT').setAttribute('aria-expanded',on?'true':'false');
  $('#sRepT').textContent=(on?'▾':'▸')+' Remplacer';
}
function openSearch(rep){
  if(!S.pdf)return;
  $('#search').hidden=false;$('#bSearch').classList.add('on');
  if(rep)showReplace(true);
  const i=rep&&$('#sIn').value?$('#rIn'):$('#sIn');i.focus();i.select();
  if($('#sIn').value&&!S.q)runSearch($('#sIn').value);
}
function closeSearch(){
  $('#search').hidden=true;$('#bSearch').classList.remove('on');
  runSearch('');
}
function openSearch2(){
  if(!S.pdf||!S.split)return;
  $('#search2').hidden=false;
  const i=$('#sIn2');i.focus();i.select();
  if(i.value&&!S.q2)runSearch2(i.value);
}
function closeSearch2(){
  $('#search2').hidden=true;
  runSearch2('');
}
/* ---------- quitter l'appli (Windows / Mac) : proposer d'enregistrer ---------- */
const anyDirty=()=>!!(S.dirty||(S.tabs||[]).some((t,i)=>i!==S.ti&&t.snap&&t.snap.dirty));
let lastDirtyPost=null,askingClose=false;
function syncDirtyNative(){
  const d=anyDirty();if(d===lastDirtyPost)return;lastDirtyPost=d;
  try{
    if(NATFILES)window.webkit.messageHandlers.letuspdf.postMessage({type:'dirty',value:d});
    else if(DESKTOP)fetch('/api/dirty?v='+(d?1:0),{method:'POST',headers:{'X-LetUs':'1'}}).catch(()=>{});
  }catch(_){}
}
function quitNative(){
  try{
    if(NATFILES)window.webkit.messageHandlers.letuspdf.postMessage({type:'quit'});
    else if(DESKTOP)fetch('/api/quit',{method:'POST',headers:{'X-LetUs':'1'}}).catch(()=>{});
  }catch(_){}
}
window.__askClose=async()=>{
  if(DESKTOP&&!NATFILES){try{fetch('/api/closeack',{method:'POST',headers:{'X-LetUs':'1'}})}catch(_){}}
  if(NATFILES){try{window.webkit.messageHandlers.letuspdf.postMessage({type:'closeack'})}catch(_){}}
  if(askingClose)return;
  askingClose=true;
  try{
    commitEdit();
    for(let guard=0;guard<60;guard++){
      const idx=S.dirty?-1:(S.tabs||[]).findIndex((t,i)=>i!==S.ti&&t.snap&&t.snap.dirty);
      if(!S.dirty&&idx<0)break;
      const d=S.dirty?S:S.tabs[idx].snap;
      const c=await sgDialog('Enregistrer avant de quitter ?','<p style="margin:0">« '+String(d.name||'document').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]))+' » contient des modifications non enregistrées.</p>',
        [{id:'save',label:'Enregistrer',primary:true},{id:'discard',label:'Ne pas enregistrer'},{id:'cancel',label:'Annuler'}]);
      if(c==='save'){
        if(!S.dirty)switchTab(idx);
        await savePdf();
        if(S.dirty)return; /* saving was cancelled or failed: stay open */
      }else if(c==='discard'){d.dirty=false;renderTabs()}
      else return;
    }
    lastDirtyPost=null;syncDirtyNative();
    quitNative();
  }finally{askingClose=false}
};
async function confirmDiscard(force){
  if(!force&&!S.dirty)return true;
  return new Promise(res=>{
    const m=$('#modal2');m.hidden=false;
    const done=v=>{m.hidden=true;res(v)};
    $('#cfOk').onclick=()=>done(true);$('#cfNo').onclick=()=>done(false);
  });
}
async function tryOpen(file,handle){
  if(!file)return;
  if(!/pdf$/i.test(file.type)&&!/\.pdf$/i.test(file.name)){toast('Ce fichier n\'est pas un PDF.');return}
  await openFile(file,handle);
}
function cleanName(v){
  const n=String(v||'').trim().replace(/\.pdf$/i,'').replace(/[\\/:*?"<>|]+/g,'-').trim();
  return n||null;
}
function askName(def){
  return new Promise(res=>{
    const m=$('#modal3'),i=$('#saIn');i.value=def;m.hidden=false;
    setTimeout(()=>{i.focus();i.select()},30);
    const done=v=>{m.hidden=true;$('#saOk').onclick=$('#saNo').onclick=i.onkeydown=null;res(v)};
    $('#saOk').onclick=()=>done(cleanName(i.value));$('#saNo').onclick=()=>done(null);
    i.onkeydown=e=>{if(e.key==='Enter')done(cleanName(i.value));else if(e.key==='Escape')done(null)};
  });
}
async function saveAsNative(bytes,suggested){
  const cur=(typeof S.fileToken==='string'&&S.fileToken.startsWith('native:'))?S.fileToken.slice(7):'';
  const r=await nativeCall('saveas',{name:suggested,dir:cur},new Blob([bytes],{type:'application/pdf'}));
  if(r.msg==='cancel')return;
  if(!r.ok){toast(r.msg||'L\'enregistrement a échoué.',5000);return}
  S.fileToken='native:'+r.path;S.fileHandle=null;S.dirty=false;
  S.saveName=r.path.split('/').pop().replace(/\.pdf$/i,'');renderTabs();toast('Fichier enregistré.');
}
async function saveAs(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il peut être lu, mais pas enregistré après modification.',5000);return}
  const suggested=(S.saveName||S.name.replace(/[\\/:*?"<>|]+/g,'-').replace(/-modifie$/,''))+'.pdf';
  if(NATFILES){
    busy(true,'Préparation du fichier…');
    let bytes;
    try{bytes=await buildPdf()}
    catch(e){busy(false);console.error(e);toast('Impossible de générer le PDF : '+(e&&e.message||'erreur inconnue'),5000);return}
    busy(false);
    return saveAsNative(bytes,suggested);
  }
  /* try a real, standard "Save As" dialog (choose the folder, like "Ouvrir") when the browser allows it here */
  if(window.showSaveFilePicker){
    let bytes;
    busy(true,'Préparation du fichier…');
    try{bytes=await buildPdf()}
    catch(e){busy(false);console.error(e);toast('Impossible de générer le PDF : '+(e&&e.message||'erreur inconnue'),5000);return}
    busy(false);
    try{
      const handle=await window.showSaveFilePicker({suggestedName:suggested,types:[{description:'Document PDF',accept:{'application/pdf':['.pdf']}}]});
      const wr=await handle.createWritable();await wr.write(new Blob([bytes],{type:'application/pdf'}));await wr.close();
      /* this new location becomes the one a plain "Enregistrer" writes straight back into next time */
      S.fileHandle=handle;S.fileToken=null;S.dirty=false;S.saveName=handle.name.replace(/\.pdf$/i,'');renderTabs();toast('Fichier enregistré.');
      return;
    }catch(e){
      if(e&&e.name==='AbortError')return; /* the person cancelled the dialog */
      console.warn('showSaveFilePicker indisponible ici, retour à la boîte de dialogue classique.',e);
      /* falls through to the name-only flow below */
    }
  }
  if(PWA&&COARSE){savePdf();return} /* the phone's save dialog already asks for the name and the place */
  const name=await askName(S.saveName||S.name.replace(/-modifie$/,''));
  if(name)savePdf(name);
}

/* ---------- printing ---------- */
async function printPdf(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il peut être lu, mais pas imprimé après modification.',5000);return}
  busy(true,'Préparation de l\'impression…');
  let bytes;
  try{bytes=await buildPdf()}
  catch(e){console.error(e);busy(false);toast('Impossible de préparer l\'impression.',4500);return}
  /* iPhone / iPad / Mac / Android apps: the system print dialog, through the native bridge */
  if(NATIVE&&window.__nativePrint){
    try{
      const b64=await new Promise((ok,ko)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=ko;fr.readAsDataURL(new Blob([bytes]))});
      busy(false);
      window.webkit.messageHandlers.letuspdf.postMessage({type:'print',name:(S.saveName||S.name||'document')+'.pdf',b64});
      return;
    }catch(e){console.error(e)}
  }
  /* browser, installed web app, Windows app: pages are drawn as pictures in a hidden frame, then window.print() */
  const urls=[];let fr=null;
  try{
    const doc=await pdfjsLib.getDocument({data:bytes.slice(0),isEvalSupported:false,...PDFOPTS}).promise;
    const items=[];
    for(let i=1;i<=doc.numPages;i++){
      busy(true,'Préparation de l\'impression…'+' '+i+'/'+doc.numPages);
      const pg=await doc.getPage(i),v1=pg.getViewport({scale:1});
      let sc=Math.min(2.2,Math.sqrt(5e6/(v1.width*v1.height)));
      const vp=pg.getViewport({scale:sc});
      const c=document.createElement('canvas');c.width=Math.max(1,Math.floor(vp.width));c.height=Math.max(1,Math.floor(vp.height));
      const x=c.getContext('2d',{alpha:false});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
      await pg.render({canvasContext:x,viewport:vp}).promise;
      const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.92));
      c.width=c.height=0;pg.cleanup();
      urls.push(URL.createObjectURL(blob));items.push(v1.width>v1.height?'l':'p');
    }
    try{await doc.destroy()}catch(e){}
    fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');
    fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    document.body.append(fr);
    const d=fr.contentDocument;
    d.open();
    d.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(S.name||'document')+'</title><style>'
      +'@page{margin:0}@page p{size:portrait}@page l{size:landscape}html,body{margin:0;padding:0}'
      +'img{display:block;width:100%;height:auto;max-height:100vh;object-fit:contain;break-after:page;page-break-after:always}'
      +'img.p{page:p}img.l{page:l}img:last-child{break-after:auto;page-break-after:auto}</style></head><body>'
      +urls.map((u,i)=>'<img class="'+items[i]+'" src="'+u+'" alt="">').join('')+'</body></html>');
    d.close();
    await Promise.all([...d.images].map(im=>im.decode().catch(()=>{})));
    busy(false);
    fr.contentWindow.focus();
    fr.contentWindow.print();
    setTimeout(()=>{try{fr.remove()}catch(e){}urls.forEach(u=>URL.revokeObjectURL(u))},120000);
  }catch(e){
    console.error(e);busy(false);
    if(fr)try{fr.remove()}catch(_){}
    urls.forEach(u=>URL.revokeObjectURL(u));
    toast('L\'impression n\'est pas disponible ici. Enregistrez le PDF puis imprimez-le.',5000);
  }
}

/* ---------- signature and stamps: made as a picture, then placed like any image ---------- */
const SIGKEY='letuspdf-sigs';
const sigStore={get(){try{return JSON.parse(localStorage.getItem(SIGKEY)||'[]')}catch(e){return[]}},set(v){try{localStorage.setItem(SIGKEY,JSON.stringify(v.slice(0,8)))}catch(e){}}};
function trimCanvas(c,pad){
  const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height).data;
  let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y++)for(let xx=0;xx<c.width;xx++)if(d[(y*c.width+xx)*4+3]>16){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;
  x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(c.width-1,x1+pad);y1=Math.min(c.height-1,y1+pad);
  const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;
  o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o;
}
const canvasFile=(c,name)=>new Promise(r=>c.toBlob(b=>r(new File([b],name,{type:'image/png'})),'image/png'));
const SG={mode:'draw',color:'#1b2a6b',ink:false,drawing:false,last:null};
function sgSized(){const c=$('#sgCv');const r=c.getBoundingClientRect();return r.width/c.width}
function sgClear(){const c=$('#sgCv');c.getContext('2d').clearRect(0,0,c.width,c.height);SG.ink=false}
function sgRenderType(){
  const c=$('#sgTyped'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
  const t=$('#sgName').value.trim();if(!t)return;
  x.fillStyle=SG.color;x.textBaseline='middle';
  let size=150;const fam=$('#sgFont').value;
  do{x.font='italic '+size+'px '+fam;size-=6}while(x.measureText(t).width>c.width-40&&size>20);
  x.fillText(t,20,c.height/2);
}
function sgShow(mode){
  SG.mode=mode;
  for(const b of document.querySelectorAll('#modal5 [data-sg]'))b.classList.toggle('on',b.dataset.sg===mode);
  $('#sgDraw').hidden=mode!=='draw';$('#sgType').hidden=mode!=='type';$('#sgImg').hidden=mode!=='img';
  const es=mode==='esig';$('#sgEsig').hidden=!es;$('#sgInk').hidden=es;$('#sgKeepRow').hidden=es;$('#sgSaved').hidden=es;$('#sgOk').hidden=es;
}
function sgSaved(){
  const box=$('#sgSaved');box.innerHTML='';
  const hd=document.createElement('div');hd.className='imh2';hd.textContent='Favoris';box.append(hd);
  if(!IM.favs.length){const e=document.createElement('div');e.className='imsub';e.textContent='Aucun favori. Mémorisez votre signature pour la placer en un geste.';box.append(e)}
  else{
    const row=document.createElement('div');row.className='imfav';
    for(const f of IM.favs){
      const w=document.createElement('div');w.className='fv';
      const b=document.createElement('button');b.type='button';b.className='fb';b.title='Placer cette image';
      const im=new Image();im.src=f.url;im.alt='Favori';b.append(im);
      b.onclick=()=>{closeSign();const info=S.imgs['fav'+f.id]||(S.imgs['fav'+f.id]={id:'fav'+f.id,url:f.url,bytes:f.bytes,type:f.type,w:f.w,h:f.h,favId:f.id});placeImage(info)};
      const x=document.createElement('button');x.type='button';x.className='fx';x.textContent='×';x.title='Retirer des favoris';x.setAttribute('aria-label','Retirer des favoris');
      x.onclick=async()=>{await favDel(f.id);sgSaved()};
      w.append(b,x);row.append(w);
    }
    box.append(row);
  }
  const add=document.createElement('button');add.type='button';add.className='btn';add.textContent='Ajouter une image aux favoris…';
  add.onclick=()=>{IM.all=false;$('#fFav').click()};box.append(add);
}
for(const b of document.querySelectorAll('#sgEsig [data-es]'))b.onclick=()=>{closeSign();const k=b.dataset.es;if(k==='sign')specialSign();else if(k==='field')specialSigField();else showSigDetails()};
function closeSign(){$('#modal5').hidden=true}
async function openSign(){
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  await favLoad();
  $('#modal5').hidden=false;sgShow('draw');sgClear();$('#sgName').value='';sgRenderType();sgSaved();
}
async function sgPlace(){
  let src=null;
  if(SG.mode==='draw'){if(!SG.ink){toast('Dessinez d\'abord votre signature.');return}src=$('#sgCv')}
  else if(SG.mode==='type'){if(!$('#sgName').value.trim()){toast('Tapez d\'abord votre nom.');return}src=$('#sgTyped')}
  else{if(!SG.imgCanvas){toast('Choisissez d\'abord une image.');return}src=SG.imgCanvas}
  const t=trimCanvas(src,6);if(!t){toast('La signature est vide.');return}
  const file=await canvasFile(t,'signature.png');
  if($('#sgKeep').checked){try{await favAdd(await prepareImage(file))}catch(e){console.error(e)}}
  closeSign();
  addImageFile(file);
}
(function initSign(){
  const c=$('#sgCv');if(!c)return;
  const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.addEventListener('pointerdown',e=>{e.preventDefault();c.setPointerCapture(e.pointerId);SG.drawing=true;SG.last=pos(e);
    const x=c.getContext('2d');x.fillStyle=SG.color;x.beginPath();x.arc(SG.last[0],SG.last[1],2.2,0,7);x.fill();SG.ink=true});
  c.addEventListener('pointermove',e=>{if(!SG.drawing)return;const p=pos(e),x=c.getContext('2d');
    x.strokeStyle=SG.color;x.lineWidth=4.4;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(SG.last[0],SG.last[1]);x.lineTo(p[0],p[1]);x.stroke();SG.last=p});
  const up=()=>{SG.drawing=false};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  $('#sgClear').onclick=()=>{sgClear();SG.imgCanvas=null};
  for(const b of document.querySelectorAll('#modal5 [data-sg]'))b.onclick=()=>sgShow(b.dataset.sg);
  for(const b of document.querySelectorAll('#modal5 [data-sc]'))b.onclick=()=>{
    SG.color=b.dataset.sc;for(const q of document.querySelectorAll('#modal5 [data-sc]'))q.classList.toggle('on',q===b);
    /* recolour what is already drawn */
    const x=c.getContext('2d');x.globalCompositeOperation='source-in';x.fillStyle=SG.color;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over';
    sgRenderType();
  };
  $('#sgName').oninput=sgRenderType;$('#sgFont').onchange=sgRenderType;
  $('#sgPick').onclick=()=>$('#fSig').click();
  $('#fSig').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{
      const bm=await createImageBitmap(f);const k=Math.min(1,900/Math.max(bm.width,bm.height));
      const o=document.createElement('canvas');o.width=Math.round(bm.width*k);o.height=Math.round(bm.height*k);
      const x=o.getContext('2d');x.drawImage(bm,0,0,o.width,o.height);
      const im=x.getImageData(0,0,o.width,o.height),d=im.data;
      for(let i=0;i<d.length;i+=4){ /* white paper becomes transparent, ink keeps its darkness */
        const lum=0.3*d[i]+0.59*d[i+1]+0.11*d[i+2],a=Math.max(0,Math.min(255,(235-lum)*3));
        if(d[i+3]<255)d[i+3]=Math.min(d[i+3],a);else d[i+3]=a;
        if(a>0){d[i]=27;d[i+1]=42;d[i+2]=107;if(lum<80){d[i]=d[i+1]=d[i+2]=20}}
      }
      x.putImageData(im,0,0);SG.imgCanvas=o;
      const pv=$('#sgPrev'),px=pv.getContext('2d');px.clearRect(0,0,pv.width,pv.height);
      const s=Math.min(pv.width/o.width,pv.height/o.height);px.drawImage(o,0,0,o.width*s,o.height*s);
    }catch(err){console.error(err);toast('Cette image n\'a pas pu être lue.')}
  };
  $('#sgNo').onclick=closeSign;$('#sgOk').onclick=sgPlace;
  $('#bSign').onclick=openSign;
})();

const STAMPS=[['APPROUVÉ','APPROVED','#1a7f37'],['REFUSÉ','REFUSED','#c62828'],['CONFIDENTIEL','CONFIDENTIAL','#c62828'],['BROUILLON','DRAFT','#5b6573'],['PAYÉ','PAID','#1a7f37'],['ORIGINAL','ORIGINAL','#1d5fbf'],['COPIE','COPY','#1d5fbf'],['À SIGNER','TO SIGN','#d97706'],['URGENT','URGENT','#c62828'],['POUR INFORMATION','FOR INFORMATION','#1d5fbf']];
async function makeStamp(text,color,withDate){
  const c=document.createElement('canvas'),x=c.getContext('2d');
  const dateTxt=withDate?new Date().toLocaleDateString((window.__lang||'fr')==='fr'?'fr-FR':'en-GB'):'';
  x.font='bold 96px Helvetica,Arial,sans-serif';
  const w=Math.max(x.measureText(text).width,0)+90,h=dateTxt?250:170;
  c.width=Math.ceil(w);c.height=h;
  x.strokeStyle=color;x.fillStyle=color;x.lineWidth=10;
  x.beginPath();if(x.roundRect)x.roundRect(8,8,c.width-16,c.height-16,22);else x.rect(8,8,c.width-16,c.height-16);x.stroke();
  x.lineWidth=3;x.beginPath();if(x.roundRect)x.roundRect(24,24,c.width-48,c.height-48,14);else x.rect(24,24,c.width-48,c.height-48);x.stroke();
  x.font='bold 96px Helvetica,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillText(text,c.width/2,dateTxt?95:c.height/2+3);
  if(dateTxt){x.font='bold 50px Helvetica,Arial,sans-serif';x.fillText(dateTxt,c.width/2,185)}
  return canvasFile(c,'tampon.png');
}
const STKEY='letuspdf-stamps';
const stampLib={get(){try{return JSON.parse(localStorage.getItem(STKEY)||'[]')}catch(e){return[]}},set(v){try{localStorage.setItem(STKEY,JSON.stringify(v.slice(0,16)))}catch(e){}}};
function renderSavedStamps(){
  const box=$('#stSaved');if(!box)return;box.textContent='';
  const l=stampLib.get();box.hidden=!l.length;
  if(!l.length)return;
  const t=document.createElement('div');t.className='stsh';t.textContent='Mes tampons';box.append(t);
  const row=document.createElement('div');row.id='stSavedRow';box.append(row);
  l.forEach((x,i)=>{
    const w=document.createElement('span');w.className='stchip';
    const b=document.createElement('button');b.type='button';b.className='btn stbtn';b.textContent=x.t;b.style.color=x.c;b.style.borderColor=x.c;
    b.onclick=async()=>{const f=await makeStamp(x.t,x.c,$('#stDate').checked);$('#modal6').hidden=true;addImageFile(f)};
    const d=document.createElement('button');d.type='button';d.className='stdel';d.textContent='×';d.title='Retirer ce tampon de ma bibliothèque';d.setAttribute('aria-label','Retirer le tampon '+x.t);
    d.onclick=()=>{const a=stampLib.get();a.splice(i,1);stampLib.set(a);renderSavedStamps()};
    w.append(b,d);row.append(w);
  });
}
function openStamp(){
  if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}
  renderSavedStamps();
  const box=$('#stList');
  if(!box.dataset.b){
    box.dataset.b=1;
    const en=(window.__lang||'fr')!=='fr';
    for(const [tf,te,col] of STAMPS){
      const t=en?te:tf;
      const b=document.createElement('button');b.type='button';b.className='btn stbtn';b.textContent=t;b.style.color=col;b.style.borderColor=col;
      b.onclick=async()=>{const f=await makeStamp(t,col,$('#stDate').checked);$('#modal6').hidden=true;addImageFile(f)};
      box.append(b);
    }
    $('#stCustom').onclick=async()=>{const t=$('#stText').value.trim().toUpperCase();if(!t){toast('Tapez le texte du tampon.');return}
      if($('#stSave').checked){const a=stampLib.get().filter(x=>!(x.t===t&&x.c===$('#stColor').value));a.unshift({t,c:$('#stColor').value});stampLib.set(a);toast('Tampon ajouté à votre bibliothèque.')}
      const f=await makeStamp(t,$('#stColor').value,$('#stDate').checked);$('#modal6').hidden=true;addImageFile(f)};
    $('#stNo').onclick=()=>{$('#modal6').hidden=true};
  }
  $('#modal6').hidden=false;
}
$('#bStamp').onclick=openStamp;

/* ---------- photo / scan -> PDF -> OCR ---------- */
async function photosToPdf(files){
  const doc=await PDFLib.PDFDocument.create();
  for(const f of files){
    let bmp;
    try{bmp=await createImageBitmap(f,{imageOrientation:'from-image'})}
    catch(e){bmp=await new Promise((ok,ko)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{URL.revokeObjectURL(u);ok(im)};im.onerror=ko;im.src=u})}
    const w0=bmp.width||bmp.naturalWidth,h0=bmp.height||bmp.naturalHeight;
    const k=Math.min(1,3200/Math.max(w0,h0));
    const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w0*k));c.height=Math.max(1,Math.round(h0*k));
    const x=c.getContext('2d',{alpha:false});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
    if(bmp.close)bmp.close();
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.88));
    const img=await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const pw=595,ph=Math.max(40,Math.round(595*c.height/c.width));
    const pg=doc.addPage([pw,ph]);pg.drawImage(img,{x:0,y:0,width:pw,height:ph});
    c.width=c.height=0;
  }
  return await doc.save();
}
async function openPhotos(files){
  files=(files||[]).filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|heic|heif|bmp|gif)$/i.test(f.name));
  if(!files.length)return;
  busy(true,'Préparation de la photo…');
  let bytes;
  try{bytes=await photosToPdf(files)}
  catch(e){console.error(e);busy(false);toast('Cette image n\'a pas pu être lue.',4500);return}
  busy(false);
  const d=new Date(),z=n=>String(n).padStart(2,'0');
  const nm='Photo-'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes())+z(d.getSeconds())+'.pdf';
  await openFile(new File([bytes],nm,{type:'application/pdf'}),null,true);
  if(S.pdf)runOcr();
}
$('#fPhoto').onchange=e=>{const fs=[...e.target.files];e.target.value='';openPhotos(fs)};
$('#fCam').onchange=e=>{const fs=[...e.target.files];e.target.value='';openPhotos(fs)};
const pickPhoto=cam=>{(cam?$('#fCam'):$('#fPhoto')).click()};

/* ---------- wiring ---------- */
$('#bOpen2').onclick=()=>pickAndOpen();
$('#bPhoto2').onclick=()=>pickPhoto(false);
$('#fPdf').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs)await tryOpen(f)};

/* ---------- "Ouvrir" menu (classic open + recent files) ---------- */
let _recentCache=[];
function closeOpenMenu(){$('#openMenu').hidden=true;$('#bOpen').classList.remove('on')}
async function renderOpenMenu(){
  const box=$('#omRecent');box.textContent='';
  _recentCache=await getRecent();
  if(!_recentCache.length){
    const d=document.createElement('div');d.className='mi-empty';d.textContent='Aucun fichier récent';box.append(d);return;
  }
  _recentCache.forEach((entry,i)=>{
    const b=document.createElement('button');
    b.className='mi';b.type='button';b.setAttribute('role','menuitem');b.dataset.omRecent=i;
    const sp=document.createElement('span');sp.innerHTML=ICONS.doc||'';b.append(sp);
    const nm=document.createElement('span');nm.textContent=entry.name;b.append(nm);
    b.title=entry.name+(entry.path?'\n'+entry.path:'');
    box.append(b);
  });
}
$('#bOpen').onclick=async e=>{
  e.stopPropagation();
  const m=$('#openMenu');
  if(!m.hidden){closeOpenMenu();return}
  await renderOpenMenu();
  const r=$('#bOpen').getBoundingClientRect();
  m.hidden=false;$('#bOpen').classList.add('on');
  m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';m.style.top=(r.bottom+4)+'px';
};
$('#openMenu').addEventListener('click',e=>{
  const b=e.target.closest('[data-om],[data-om-recent]');if(!b)return;
  closeOpenMenu();
  if(b.dataset.om==='browse')pickAndOpen();
  else if(b.dataset.om==='photo')pickPhoto(false);
  else if(b.dataset.omRecent!==undefined)openRecentEntry(_recentCache[+b.dataset.omRecent]);
});
document.addEventListener('pointerdown',e=>{if(!$('#openMenu').hidden&&!e.target.closest('#openMenu,#bOpen'))closeOpenMenu()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#openMenu').hidden)closeOpenMenu()});
/* About screen: version, privacy, support and the open-source licences the app has to display */
const SITE='https://gclaudel2.github.io/letuspdf/';
function showAbout(){
  let o=$('#mAbout');if(o)o.remove();
  o=document.createElement('div');o.id='mAbout';
  o.style.cssText='position:fixed;inset:0;z-index:200;background:var(--bg);color:var(--fg,inherit);overflow:auto;-webkit-overflow-scrolling:touch;padding:max(18px,env(safe-area-inset-top)) 18px max(24px,env(safe-area-inset-bottom));font-size:15px;line-height:1.5';
  const MIT=(n)=>'<p><b>'+n+'</b> — MIT License</p>';
  o.innerHTML='<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><button class="btn" id="abX" style="min-height:44px">Fermer</button><h2 style="margin:0;font-size:20px">Let Us PDF <small style="font-weight:400;opacity:.6">'+APP_VER+'</small></h2></div>'
    +'<p>Lire et modifier un PDF. Rien n’est envoyé : tout reste sur votre appareil.</p>'
    +'<p><a href="'+SITE+'privacy.html" target="_blank" rel="noopener">Politique de confidentialité</a><br><a href="'+SITE+'support.html" target="_blank" rel="noopener">Aide et contact</a></p>'
    +'<h3 style="margin:22px 0 6px;font-size:17px">Licences / Open-source licenses</h3>'
    +'<div lang="en" style="font-size:13px;opacity:.9">'
    +'<p>Let Us PDF uses the following open-source software.</p>'
    +'<p><b>PDF.js</b> — Copyright Mozilla Foundation — Apache License 2.0<br>https://github.com/mozilla/pdf.js</p>'
    +'<p><b>pdf-lib</b> — Copyright (c) 2019 Andrew Dillon — MIT License<br>https://github.com/Hopding/pdf-lib<br>(includes tslib, Copyright Microsoft Corporation, Apache License 2.0 / 0BSD, and pako, MIT/Zlib)</p>'
    +'<p><b>fontkit (@pdf-lib/fontkit)</b> — Copyright (c) 2014-present Devon Govett and contributors — MIT License<br>https://github.com/Hopding/fontkit<br>(includes restructure, brotli, unicode-properties, unicode-trie, tiny-inflate, dfa, clone and pako, all MIT)</p>'
    +'<p><b>Bundled fonts</b> — Liberation Fonts (Red Hat), Carlito and Caladea (Łukasz Dziedzic / Google), Open Sans (Steve Matteson), Roboto (Google), Source Sans 3 (Adobe), Gelasio (Eben Sorkin): SIL Open Font License 1.1 (Open Sans and Roboto also under Apache 2.0). DejaVu fonts (Bitstream Vera derivative): free license, see https://dejavu-fonts.github.io/License.html. Subsets of these fonts are embedded in PDFs you edit; the fonts are never sold on their own.</p>'
    +'<p><b>Apache License, Version 2.0</b><br>Licensed under the Apache License, Version 2.0 (the “License”); you may not use these components except in compliance with the License. You may obtain a copy of the License at https://www.apache.org/licenses/LICENSE-2.0. Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an “AS IS” BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.</p>'
    +'<p><b>MIT License</b><br>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>'
    +'</div>';
  document.body.appendChild(o);
  $('#abX').onclick=()=>o.remove();
}
/* hidden specials: "Invoice -> CN" only shows after three right-clicks (or long-presses) on the settings icon */
const cnOn=()=>{try{return localStorage.getItem('lup-cn')==='1'}catch(e){return false}};
const applyCn=()=>document.documentElement.classList.toggle('cn-on',cnOn());
applyCn();
{let n=0,t0=0;
$('#bSettings').addEventListener('contextmenu',e=>{
  e.preventDefault();const now=Date.now();
  n=(now-t0<1500)?n+1:1;t0=now;
  if(n>=3){n=0;const v=!cnOn();try{localStorage.setItem('lup-cn',v?'1':'0')}catch(_){}
    applyCn();toast(v?'Fonction « Invoice → CN » activée.':'Fonction « Invoice → CN » masquée.')}
})}
/* settings popover (theme, language) */
const closeSet=()=>{$('#setMenu').hidden=true;$('#bSettings').classList.remove('on')};
$('#bSettings').onclick=e=>{
  e.stopPropagation();const m=$('#setMenu');
  if(!m.hidden){closeSet();return}
  const r=$('#bSettings').getBoundingClientRect();
  m.hidden=false;$('#bSettings').classList.add('on');
  m.style.left=Math.max(8,Math.min(r.right-m.offsetWidth,innerWidth-m.offsetWidth-8))+'px';m.style.top=(r.bottom+4)+'px';
};
document.addEventListener('pointerdown',e=>{if(!$('#setMenu').hidden&&!e.target.closest('#setMenu,#bSettings'))closeSet()},true);
$('#setAbout').onclick=()=>{closeSet();showAbout()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#setMenu').hidden)closeSet()});
$('#fImg').onchange=e=>{const fs=[...e.target.files];e.target.value='';fs.forEach(f=>addImageFile(f))};
$('#bSave').onclick=()=>savePdf();
$('#bPrint').onclick=()=>{if(!S.pdf){toast('Ouvrez d\'abord un PDF.');return}printPdf()};
$('#bSaveAs').onclick=()=>saveAs();
$('#bUndo').onclick=()=>{commitEdit();undo()};
$('#bRedo').onclick=()=>{commitEdit();redo()};
$('#bThumbs').onclick=()=>{
  S.thumbsOpen=!S.thumbsOpen;$('#thumbs').hidden=!S.thumbsOpen;$('#bThumbs').classList.toggle('on',S.thumbsOpen);
};
const pane2Active=()=>S.split&&S.active===2;
$('#bPrev').onclick=()=>pane2Active()?goto2(S.cur2-1):goto(S.cur-1);
$('#bNext').onclick=()=>pane2Active()?goto2(S.cur2+1):goto(S.cur+1);
$('#pgIn').onchange=e=>{const n=parseInt(e.target.value,10);pane2Active()?goto2(n||S.cur2):goto(n||S.cur)};
$('#pgIn').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('#bZin').onclick=()=>pane2Active()?stepZoom2(1):stepZoom(1);
$('#bZout').onclick=()=>pane2Active()?stepZoom2(-1):stepZoom(-1);
$('#bFitP').onclick=()=>pane2Active()?fitPage2():fitPage();
$('#bSearch').onclick=()=>{
  if(pane2Active()){$('#search2').hidden?openSearch2():closeSearch2();return}
  $('#search').hidden?openSearch():closeSearch();
};
let sT=0;
const reSearch=()=>{clearTimeout(sT);sT=setTimeout(()=>runSearch($('#sIn').value),180)};
$('#sIn').oninput=reSearch;
$('#sIn').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();clearTimeout(sT);if(S.q!==$('#sIn').value)runSearch($('#sIn').value);else stepHit(e.shiftKey?-1:1)}
  else if(e.key==='Escape'){closeSearch()}
};
$('#rIn').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();doReplace(e.ctrlKey||e.metaKey)}
  else if(e.key==='Escape'){closeSearch()}
};
$('#sNext').onclick=()=>stepHit(1);$('#sPrev').onclick=()=>stepHit(-1);$('#sClose').onclick=closeSearch;
for(const [id,k] of [['oCase','cs'],['oWord','ww'],['oAcc','acc'],['oRe','re']]){
  $('#'+id).onclick=()=>{
    S.so[k]=!S.so[k];$('#'+id).classList.toggle('on',S.so[k]);$('#'+id).setAttribute('aria-pressed',S.so[k]);
    if($('#sIn').value)runSearch($('#sIn').value);
  };
}
$('#sRepT').onclick=()=>showReplace($('#sRep').hidden);
$('#rOne').onclick=()=>doReplace(false);
$('#rAll').onclick=()=>doReplace(true);
$('#sList').onclick=e=>{
  const b=e.target.closest('.si');if(!b)return;
  S.hix=+b.dataset.i;focusHit();
};
let sT2=0;
const reSearch2=()=>{clearTimeout(sT2);sT2=setTimeout(()=>runSearch2($('#sIn2').value),180)};
$('#sIn2').oninput=reSearch2;
$('#sIn2').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();clearTimeout(sT2);if(S.q2!==$('#sIn2').value)runSearch2($('#sIn2').value);else stepHit2(e.shiftKey?-1:1)}
  else if(e.key==='Escape'){closeSearch2()}
};
$('#sNext2').onclick=()=>stepHit2(1);$('#sPrev2').onclick=()=>stepHit2(-1);$('#sClose2').onclick=closeSearch2;
for(const [id,k] of [['oCase2','cs'],['oWord2','ww'],['oAcc2','acc'],['oRe2','re']]){
  $('#'+id).onclick=()=>{
    S.so2[k]=!S.so2[k];$('#'+id).classList.toggle('on',S.so2[k]);$('#'+id).setAttribute('aria-pressed',S.so2[k]);
    if($('#sIn2').value)runSearch2($('#sIn2').value);
  };
}
$('#sList2').onclick=e=>{
  const b=e.target.closest('.si');if(!b)return;
  S.hix2=+b.dataset.i;focusHit2();
};
/* which pane keyboard/toolbar actions apply to (only matters once split view is on, and never for clicks on the floating toolbar/modals, so it never steals focus mid-click) */
const PANE_UI_EXCLUDE='#propbar,#modal,#modal2,#modal3,#modal4,#toast';
$('#stage').addEventListener('pointerdown',e=>{if(S.split&&S.active!==1&&!e.target.closest(PANE_UI_EXCLUDE))setActive(1)},true);
$('#stage2').addEventListener('pointerdown',e=>{if(S.split&&S.active!==2&&!e.target.closest(PANE_UI_EXCLUDE))setActive(2)},true);
/* screenshot capture bar */
$('#shotClose').onclick=()=>{
  $('#shotBar').hidden=true;
  if(S.shotUrl){URL.revokeObjectURL(S.shotUrl);S.shotUrl=null}S.shotBlob=null;
};
$('#shotCopy').onclick=async()=>{
  if(!S.shotBlob)return;
  try{
    await navigator.clipboard.write([new ClipboardItem({'image/png':S.shotBlob})]);
    toast('Image copiée dans le presse-papiers.');
  }catch(e){console.error(e);toast('La copie a échoué : votre navigateur ne le permet peut-être pas ici.')}
};
$('#shotSave').onclick=async()=>{
  if(!S.shotBlob||!DL)return;
  try{await DL.save({filename:S.name+'-capture.png',data:S.shotBlob})}
  catch(e){if(e&&e.code!=='declined'){console.error(e);toast('Le téléchargement a échoué.')}}
};
$('#bRotL').onclick=()=>pageOp('rotl');$('#bRotR').onclick=()=>pageOp('rotr');
$('#bMvUp').onclick=()=>pageOp('up');$('#bMvDn').onclick=()=>pageOp('down');
$('#bBlank').onclick=()=>pageOp('blank');$('#bDelPg').onclick=()=>pageOp('del');
$$('#tools [data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));

/* outil Main : glisser avec la souris pour déplacer la page */
(()=>{let d=null;
  viewer.addEventListener('pointerdown',e=>{
    if(S.tool!=='hand'||e.button!==0||e.pointerType==='touch')return;
    if(e.target.closest('input,textarea,select,button,a,.lnkhit,.fld,.sigfld,[contenteditable],[data-id]'))return;
    d={x:e.clientX,y:e.clientY,l:viewer.scrollLeft,t:viewer.scrollTop,id:e.pointerId};
    try{viewer.setPointerCapture(e.pointerId)}catch(_){}
    viewer.classList.add('panning');e.preventDefault();
  });
  viewer.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;viewer.scrollLeft=d.l-(e.clientX-d.x);viewer.scrollTop=d.t-(e.clientY-d.y)});
  const end=e=>{if(!d)return;d=null;viewer.classList.remove('panning');try{viewer.releasePointerCapture(e.pointerId)}catch(_){}};
  viewer.addEventListener('pointerup',end);viewer.addEventListener('pointercancel',end);
})();
viewer.addEventListener('pointerdown',e=>{
  if(!S.sel||e.target.closest('[data-id]')||e.target.closest('.al'))return;
  const a=curAnn();S.sel=null;if(a)renderOne(a);renderProps(true);
});

/* drag and drop, paste */
const dz=$('#drop');
['dragenter','dragover'].forEach(ev=>viewer.addEventListener(ev,e=>{
  if(!e.dataTransfer||![...e.dataTransfer.types].includes('Files'))return;
  e.preventDefault();dz.classList.add('over');
}));
['dragleave','drop'].forEach(ev=>viewer.addEventListener(ev,e=>{if(e.target===viewer||e.target===dz||ev==='drop')dz.classList.remove('over')}));
viewer.addEventListener('drop',e=>{
  const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])];if(!fs.length)return;
  e.preventDefault();
  const pdf=fs.find(f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name));
  if(pdf){(async()=>{for(const f of fs.filter(f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)))await tryOpen(f)})();return}
  fs.filter(f=>/^image\//.test(f.type)).forEach(f=>addImageFile(f,{x:e.clientX,y:e.clientY}));
});
document.addEventListener('paste',e=>{
  const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
  const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.kind==='file'&&/^image\//.test(i.type));
  if(it){e.preventDefault();addImageFile(it.getAsFile())}
});

/* keyboard */
document.addEventListener('keydown',e=>{
  const t=e.target,typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  const mod=e.ctrlKey||e.metaKey,key=e.key.toLowerCase();
  if(mod&&key==='f'){e.preventDefault();pane2Active()?openSearch2():openSearch();return}
  if(mod&&key==='h'){e.preventDefault();openSearch(true);return}
  if(mod&&key==='s'){e.preventDefault();e.shiftKey?saveAs():savePdf();return}
  if(mod&&key==='p'){e.preventDefault();printPdf();return}
  if(typing||!S.pdf)return;
  if((key==='delete'||key==='backspace')&&t&&t.id==='thumbs'){e.preventDefault();pageOp('del');return}
  if(mod&&key==='c'&&t&&t.id==='thumbs'){e.preventDefault();copyPagesToClip();return}
  if(mod&&key==='v'&&t&&t.id==='thumbs'){e.preventDefault();pastePages();return}
  if(mod&&key==='a'&&t&&t.id==='thumbs'){e.preventDefault();S.thSel=new Set(S.pages.map((p,i)=>i));paintThumbSel();syncUi();return}
  if(mod&&key==='z'){e.preventDefault();e.shiftKey?redo():undo();return}
  if(mod&&key==='y'){e.preventDefault();redo();return}
  if(mod&&(key==='+'||key==='=')){e.preventDefault();pane2Active()?stepZoom2(1):stepZoom(1);return}
  if(mod&&key==='-'){e.preventDefault();pane2Active()?stepZoom2(-1):stepZoom(-1);return}
  if(mod&&key==='0'){e.preventDefault();pane2Active()?fitPage2():fitPage();return}
  if(mod)return;
  if(key==='delete'||key==='backspace'){const a=curAnn();if(a){e.preventDefault();removeAnn(a.id,true)}return}
  if(key==='escape'){
    const a=curAnn();
    if(a){S.sel=null;renderOne(a);renderProps(true)}else setTool(defTool());return;
  }
  if(key.startsWith('arrow')){
    const a=curAnn();if(!a)return;
    e.preventDefault();const s=e.shiftKey?10:1;
    const dx=key==='arrowleft'?-s:key==='arrowright'?s:0,dy=key==='arrowup'?-s:key==='arrowdown'?s:0;
    if(a.pts)a.pts=a.pts.map(p=>[p[0]+dx,p[1]+dy]);else{a.x+=dx;a.y+=dy}
    renderOne(a);pushHist();return;
  }
  const map={v:'sel',m:'hand',e:'edit',t:'text',i:'image',h:'hl',r:'rect',p:'pen',c:'shot',l:'link',n:'note'};
  if(map[key]){e.preventDefault();setTool(map[key])}
});
window.addEventListener('beforeunload',e=>{if(S.dirty){e.preventDefault();e.returnValue=''}});
/* keep the text editor focused while using the properties bar; a click elsewhere in the document ends the edit */
$('#propbar').addEventListener('mousedown',e=>{
  if(!S.editing)return;
  if(e.target.closest('button')||(e.target.closest('label')&&!e.target.closest('input')))e.preventDefault();
});
document.addEventListener('pointerdown',e=>{
  if(!S.editing)return;
  const a=findAnn(S.editing),el=a&&layerEl(a);
  if(el&&el.contains(e.target))return;
  if(e.target.closest('#propbar,#mFmt,#modal4,#toast'))return;
  commitEdit();
},true);

/* theme: automatic, light or dark */
const rootEl=document.documentElement,hostTheme=rootEl.getAttribute('data-theme');
function applyTheme(m){
  if(m==='light'||m==='dark')rootEl.setAttribute('data-theme',m);
  else if(hostTheme)rootEl.setAttribute('data-theme',hostTheme);
  else rootEl.removeAttribute('data-theme');
  syncTitleBar();
}
/* Windows app: the window's title bar follows the theme (dark bar in dark mode) */
function syncTitleBar(){
  if(!DESKTOP)return;
  try{
    const cs=getComputedStyle(rootEl),th=rootEl.getAttribute('data-theme');
    const dark=th==='dark'||(th!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
    const hex=v=>{v=(v||'').trim().replace('#','');return /^[0-9a-f]{6}$/i.test(v)?v:''};
    fetch('/api/theme?mode='+(dark?'dark':'light')+'&bg='+hex(cs.getPropertyValue('--panel'))+'&fg='+hex(cs.getPropertyValue('--fg')),{method:'POST',headers:{'X-LetUs':'1'}}).catch(()=>{});
  }catch(e){}
}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncTitleBar)}catch(e){}
let themeMode='auto';
try{themeMode=localStorage.getItem('atelier-theme')||'auto'}catch(e){}
if(!['auto','light','dark'].includes(themeMode))themeMode='auto';
$('#themeSel').value=themeMode;applyTheme(themeMode);
$('#themeSel').onchange=e=>{
  themeMode=e.target.value;applyTheme(themeMode);
  try{localStorage.setItem('atelier-theme',themeMode)}catch(x){}
};
syncUi();

/* ---------- desktop app: files handed over by the launcher, heartbeat, close warning ---------- */
if(DESKTOP){
  const cid=Math.random().toString(36).slice(2);
  const poll=async()=>{
    try{
      const j=await (await fetch('/api/hb?id='+cid,{cache:'no-store'})).json();
      for(const f of j.files||[]){
        const b=await (await fetch('/api/file/'+f.token)).arrayBuffer();
        await tryOpen(new File([b],f.name,{type:'application/pdf'}),f.token);
      }
    }catch(e){}
  };
  poll();setInterval(poll,2000);
  window.addEventListener('beforeunload',e=>{
    if(S.dirty||S.tabs.some(t=>t.snap&&t.snap.dirty)){e.preventDefault();e.returnValue=''}
  });
}

/* ---------- hyperlinks and comments (sticky notes), editable like in Acrobat ----------
   Both live in S.annots like every other annotation: {type:'link',n,x,y,w,h,url|page} and
   {type:'note',n,x,y,text,author,date}. Links and sticky notes that already exist in a PDF are "lifted" out of
   the file when it is opened (see liftAnnots) so they can be edited or deleted; buildPdf writes them back
   as genuine /Link and /Text annotations. */
const NOTE_SIZE=22;
const NOTE_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h15A1.5 1.5 0 0 1 21 4.5v11a1.5 1.5 0 0 1-1.5 1.5H11l-5 4v-4H4.5A1.5 1.5 0 0 1 3 15.5z" fill="#ffd84a" stroke="#9a7b00" stroke-width="1.2" stroke-linejoin="round"/><path d="M7 8h10M7 11.5h7" stroke="#9a7b00" stroke-width="1.3" stroke-linecap="round" fill="none"/></svg>';
function getAuthor(){let v='';try{v=localStorage.getItem('atelier-author')||''}catch(e){}return v||'Utilisateur'}
function setAuthor(v){try{localStorage.setItem('atelier-author',v)}catch(e){}}
function normUrl(u){
  u=String(u||'').trim();if(!u)return '';
  if(/^[a-z][a-z0-9+.-]*:/i.test(u))return /^javascript:/i.test(u)?'':u;
  if(/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(u))return 'mailto:'+u;
  return 'https://'+u;
}
const fmtNoteDate=iso=>{try{const d=new Date(iso);return isNaN(d)?'':d.toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
/* desktop app: the backend hands the address to the default browser / mail client; browser: new tab */
function openExternal(u){
  if(DESKTOP){
    fetch('/api/openurl',{method:'POST',headers:{'X-LetUs':'1'},body:u})
      .then(r=>{if(!r.ok)throw new Error('status '+r.status)})
      .catch(e=>{console.error(e);toast('Impossible d\'ouvrir ce lien.')});
    return;
  }
  window.open(u,'_blank','noopener');
}
function followAnnLink(a,pane){
  if(a.page!=null){pane===2?goto2(a.page):goto(a.page);return}
  const u=normUrl(a.url);
  if(!u){toast('Ce lien n\'a pas encore d\'adresse.');return}
  openExternal(u);
}
function linkTitle(a){return a.page!=null?'Aller à la page '+a.page:(a.url||'Lien sans adresse')}
/* ---------- links that are only text ----------
   Many PDFs hold a web address or e-mail as plain text, with no link annotation at all: Acrobat (and other
   readers) still make it clickable. The same is done here by scanning the text layer. Those auto-detected
   links are clickable in reading mode; with the Lien tool, clicking one turns it into a real, editable
   link annotation. "Deleting" one (or a real link lying on top of one) adds an invisible {type:'nolink'}
   marker so it stops being clickable here. */
const AUTO_RE=/(?:https?:\/\/|www\.)[^\s<>"'`]+|[A-Z0-9._%+\-]+@[A-Z0-9\-]+(?:\.[A-Z0-9\-]+)*\.[A-Z]{2,}/gi;
function detectAutoLinks(pg){
  /* geometry only (pdf.js text groups + canvas font metrics): no dependency on DOM layout,
     so it also works for invisible text and whatever the window/zoom/tab state */
  if(pg.autoDone||!pg.groups)return;
  pg.autoDone=true;
  const out=[];
  try{
    for(const g of pg.groups){
      if(Math.abs(g.ang)>1e-3)continue;
      const s=g.str;AUTO_RE.lastIndex=0;let m;
      const nw=natW(s,g.kind,g.bold,g.italic)*g.size,r=nw>0?clamp(g.w/nw,0.2,5):1;
      while((m=AUTO_RE.exec(s))){
        const t=m[0].replace(/[.,;:!?)\]}>]+$/,'');if(!t)continue;
        const x0=g.x+natW(s.slice(0,m.index),g.kind,g.bold,g.italic)*g.size*r;
        const w=natW(t,g.kind,g.bold,g.italic)*g.size*r;
        out.push({url:normUrl(t),x:x0,y:g.y-g.asc*g.size,w,h:(g.asc-g.desc)*g.size});
      }
    }
  }catch(e){console.error(e)}
  pg.autoLinks=out;
  if(out.length)refreshLinkHits(pg);
}
const rectCenterIn=(r,o)=>{const cx=o.x+o.w/2,cy=o.y+o.h/2;return cx>=r.x&&cx<=r.x+r.w&&cy>=r.y&&cy<=r.y+r.h};
function overlapRatio(a,b){
  const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
  return w>0&&h>0?(w*h)/Math.max(1,b.w*b.h):0;
}
/* an auto-detected link is hidden once a real link or a "nolink" marker already covers it */
function autoCovered(pg,au){
  return S.annots.some(a=>(a.type==='link'||a.type==='nolink')&&a.n===pg.n&&overlapRatio(a,au)>0.4);
}
function autoLinkAt(pg,p){
  return (pg.autoLinks||[]).find(au=>p.x>=au.x&&p.x<=au.x+au.w&&p.y>=au.y&&p.y<=au.y+au.h&&!autoCovered(pg,au))||null;
}
function convertAuto(pg,au){
  const a={id:uid(),type:'link',n:pg.n,x:au.x,y:au.y,w:au.w,h:au.h,url:au.url};
  S.annots.push(a);pushHist();selectAnn(a.id);refreshLinkHits(pg);
  setTimeout(()=>{const i=$('#propbar [data-k="url"]');if(i){i.focus();i.select()}},30);
}
function suppressAuto(a){
  const pg=pageOf(a);if(!pg)return;
  for(const au of pg.autoLinks||[]){
    if(overlapRatio(a,au)>0.5&&!autoCovered(pg,au))S.annots.push({id:uid(),type:'nolink',n:a.n,x:au.x,y:au.y,w:au.w,h:au.h});
  }
}
/* clickable areas (reading mode) for the links stored in S.annots */
function refreshLinkHits(pg){
  if(!pg)return;
  for(const layer of [pg.ll,pg.ll2]){
    if(!layer)continue;
    layer.querySelectorAll('.lnka').forEach(n=>n.remove());
    for(const a of S.annots){
      if(a.type!=='link'||a.n!==pg.n||(a.page==null&&!normUrl(a.url)))continue;
      const hit=document.createElement('div');hit.className='lnkhit lnka';
      Object.assign(hit.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px'});
      hit.title=linkTitle(a);if(a.url)hit.dataset.href=normUrl(a.url)||a.url;
      const pane=layer===pg.ll2?2:1;
      hit.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();followAnnLink(a,pane)});
      layer.append(hit);
    }
    for(const au of pg.autoLinks||[]){
      if(autoCovered(pg,au))continue;
      const hit=document.createElement('div');hit.className='lnkhit lnka lnkauto';
      Object.assign(hit.style,{left:au.x+'px',top:au.y+'px',width:au.w+'px',height:au.h+'px'});
      hit.title=au.url;hit.dataset.href=au.url;
      const pane=layer===pg.ll2?2:1;
      hit.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();followAnnLink({url:au.url},pane)});
      layer.append(hit);
    }
  }
}
function notePop(a,pg){
  const W=250,H=180;
  const p=document.createElement('div');p.className='note-pop';p.dataset.cid=a.id;
  const l=Math.max(4,Math.min(a.x,pg.w-W-4));let t=a.y+NOTE_SIZE+4;if(t+H>pg.h)t=Math.max(4,a.y-H-4);
  Object.assign(p.style,{left:l+'px',top:t+'px',width:W+'px'});
  const h=document.createElement('div');h.className='np-h';
  const au=document.createElement('input');au.className='np-au';au.placeholder='Auteur';au.maxLength=60;au.value=a.author||'';au.setAttribute('aria-label','Auteur du commentaire');
  const d=document.createElement('span');d.className='np-d';d.textContent=fmtNoteDate(a.date);
  const x=document.createElement('button');x.className='np-x';x.type='button';x.title='Supprimer ce commentaire';x.setAttribute('aria-label','Supprimer ce commentaire');x.innerHTML=ICONS.trash;
  h.append(au,d,x);
  const ta=document.createElement('textarea');ta.className='np-t';ta.placeholder='Écrivez votre commentaire…';ta.value=a.text||'';ta.setAttribute('aria-label','Commentaire');
  p.append(h,ta);
  const touch=()=>{a.date=new Date().toISOString();d.textContent=fmtNoteDate(a.date)};
  ta.addEventListener('input',()=>{a.text=ta.value;const ic=layerEl(a);if(ic)ic.title=a.text||'Commentaire vide'});
  ta.addEventListener('change',()=>{touch();pushHist()});
  au.addEventListener('change',()=>{a.author=au.value.trim()||getAuthor();setAuthor(a.author);pushHist()});
  x.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();removeAnn(a.id,true)});
  for(const el of [ta,au])el.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();el.blur();S.sel=null;renderOne(a);renderProps(true)}
  });
  p.addEventListener('pointerdown',e=>e.stopPropagation());
  return p;
}
/* a freshly dropped note: when its yellow panel would not fit on screen (zoomed document), zoom out until it does, then bring it into view */
function fitNote(pg,a){
  const pop=pg.al.querySelector('[data-cid="'+a.id+'"]');if(!pop)return;
  const z=S.zoom,r=pop.getBoundingClientRect();if(!r.width||!z)return;
  const wU=r.width/z,hU=r.height/z,vr=viewer.getBoundingClientRect();
  const kb=COARSE?Math.round(innerHeight*0.42):0;
  const pbH=COARSE?64:0,availW=vr.width-16,availH=Math.max(160,Math.min(vr.height,innerHeight-vr.top-kb)-16-pbH);
  const nz=Math.min(z,availW/wU,availH/hU);
  if(nz<z-0.01){setZoom(Math.max(0.25,nz),true)}
  const r2=pop.getBoundingClientRect();
  if(r2.width<=availW)viewer.scrollLeft+=r2.left-(vr.left+(vr.width-r2.width)/2);
  viewer.scrollTop+=r2.top-(vr.top+8+pbH);
}
function createNote(pg,pt){
  const a={id:uid(),type:'note',n:pg.n,x:clamp(pt.x-NOTE_SIZE/2,0,pg.w-NOTE_SIZE),y:clamp(pt.y-NOTE_SIZE/2,0,pg.h-NOTE_SIZE),text:'',author:getAuthor(),date:new Date().toISOString()};
  S.annots.push(a);pushHist();
  setTool(defTool());
  renderOne(a);selectAnn(a.id);
  try{fitNote(pg,a)}catch(_){}
  /* iOS only raises the keyboard for a focus() made inside a user gesture: focus now, and again on the finger-up / click that ends this tap */
  const foc=()=>{const ta=pg.al.querySelector('[data-cid="'+a.id+'"] textarea');if(ta&&document.activeElement!==ta){try{ta.focus({preventScroll:true})}catch(_){ta.focus()}}};
  foc();
  const evs=['pointerup','touchend','mouseup','click'];
  const off=()=>{evs.forEach(ev=>window.removeEventListener(ev,once,true));clearTimeout(tm)};
  const once=()=>{foc();off()};
  const tm=setTimeout(off,1200);
  evs.forEach(ev=>window.addEventListener(ev,once,true));
}
function drawLink(pg,e){
  const p0=ptOf(pg,e);
  const a={id:uid(),type:'link',n:pg.n,x:p0.x,y:p0.y,w:0,h:0,url:''};
  S.annots.push(a);
  const mv=ev=>{
    const p=ptOf(pg,ev);
    a.x=Math.min(p0.x,p.x);a.y=Math.min(p0.y,p.y);a.w=Math.abs(p.x-p0.x);a.h=Math.abs(p.y-p0.y);renderOne(a);
  };
  const up=()=>{
    window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    if(a.w<6||a.h<6){removeAnn(a.id,false);return}
    pushHist();selectAnn(a.id);
    setTimeout(()=>{const i=$('#propbar [data-k="url"]');if(i)i.focus()},30);
  };
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}

/* ---------- lifting the links / sticky notes already inside a PDF ---------- */
const pdfDateToIso=s=>{
  const m=/^D?:?(\d{4})(\d{2})?(\d{2})?(\d{2})?(\d{2})?(\d{2})?/.exec(String(s||'').replace(/^D:/,'D:'));
  if(!m)return new Date().toISOString();
  const d=new Date(Date.UTC(+m[1],(+m[2]||1)-1,+m[3]||1,+m[4]||0,+m[5]||0,+m[6]||0));
  return isNaN(d)?new Date().toISOString():d.toISOString();
};
const pdfDateStr=iso=>{
  const d=new Date(iso||Date.now()),z=n=>String(n).padStart(2,'0');
  return 'D:'+d.getUTCFullYear()+z(d.getUTCMonth()+1)+z(d.getUTCDate())+z(d.getUTCHours())+z(d.getUTCMinutes())+z(d.getUTCSeconds())+'Z';
};
/* Returns {bytes,annots} (bytes = the PDF without the lifted /Link and /Text annotations) or null when
   there is nothing to lift. Only links with a web address or a resolvable page, and plain sticky notes,
   are lifted - anything else (named actions, replies...) stays in the file untouched. */
async function liftAnnots(pdf,bytes){
  const lifted=[],strip=new Map();
  const objNum=id=>{const m=/^(\d+)R/.exec(String(id||''));return m?+m[1]:null};
  /* an annotation stored as an indirect object is identified by its object number; one written inline in
     the page's /Annots array has none, so it is found again by its subtype and rectangle instead */
  const mark=(i,id,sub,rect)=>{
    if(!strip.has(i))strip.set(i,{nums:new Set(),rects:[]});
    const e=strip.get(i),n=objNum(id);
    if(n!=null)e.nums.add(n);
    else e.rects.push({sub,r:[Math.min(rect[0],rect[2]),Math.min(rect[1],rect[3]),Math.max(rect[0],rect[2]),Math.max(rect[1],rect[3])]});
  };
  for(let i=1;i<=pdf.numPages;i++){
    const page=await pdf.getPage(i),vp=page.getViewport({scale:1});
    let list;try{list=await page.getAnnotations({intent:'display'})}catch(e){continue}
    const rect=r=>{
      const p1=vp.convertToViewportPoint(r[0],r[1]),p2=vp.convertToViewportPoint(r[2],r[3]);
      return {x:Math.min(p1[0],p2[0]),y:Math.min(p1[1],p2[1]),w:Math.abs(p2[0]-p1[0]),h:Math.abs(p2[1]-p1[1])};
    };
    const liftedIds=new Set();
    for(const an of list){
      if(!an.rect)continue;
      if(an.subtype==='Link'){
        let url=an.url||an.unsafeUrl||'',pageNo=null;
        if(/^javascript:/i.test(url))continue;
        if(!url&&an.dest){
          try{
            let d=an.dest;if(typeof d==='string')d=await pdf.getDestination(d);
            if(d&&d.length){
              if(d[0]&&typeof d[0]==='object')pageNo=(await pdf.getPageIndex(d[0]))+1;
              else if(Number.isInteger(d[0]))pageNo=d[0]+1;
            }
          }catch(e){}
        }
        if(!url&&!pageNo)continue;
        const r=rect(an.rect);if(!(r.w>0.2)||!(r.h>0.2))continue;
        const a={id:uid(),type:'link',n:i,...r};
        if(url)a.url=url;else a.page=pageNo;
        lifted.push(a);mark(i-1,an.id,'Link',an.rect);liftedIds.add(an.id);
      }else if(an.subtype==='Text'&&!an.inReplyTo&&!an.parentId){
        const r=rect(an.rect);
        const co=an.contentsObj&&an.contentsObj.str!=null?an.contentsObj.str:(an.contents||'');
        const au=an.titleObj&&an.titleObj.str!=null?an.titleObj.str:(an.title||'');
        lifted.push({id:uid(),type:'note',n:i,x:clamp(r.x,0,vp.width-NOTE_SIZE),y:clamp(r.y,0,vp.height-NOTE_SIZE),text:String(co).replace(/\r\n?/g,'\n'),author:au||'Utilisateur',date:pdfDateToIso(an.modificationDate||an.creationDate)});
        mark(i-1,an.id,'Text',an.rect);liftedIds.add(an.id);
      }
    }
    /* a sticky note's popup window annotation is meaningless once the note is gone */
    for(const an of list)if(an.subtype==='Popup'&&liftedIds.has(an.parentId)&&objNum(an.id)!=null)mark(i-1,an.id,'Popup',an.rect);
  }
  if(!lifted.length)return null;
  const {PDFDocument,PDFName,PDFDict,PDFRef,PDFNumber}=PDFLib;
  let doc;
  try{doc=await PDFDocument.load(bytes.slice(0))}
  catch(e){
    const err=new Error(/encrypt/i.test(String(e&&e.message))?'encrypted':'unreadable');err.liftFail=true;throw err;
  }
  const ctx=doc.context;
  const near=(a,b)=>Math.abs(a-b)<0.75;
  doc.getPages().forEach((p,idx)=>{
    const e=strip.get(idx);if(!e)return;
    const arr=p.node.Annots();if(!arr)return;
    for(let k=arr.size()-1;k>=0;k--){
      const ent=arr.get(k);
      if(ent instanceof PDFRef&&e.nums.has(ent.objectNumber)){arr.remove(k);continue}
      if(!e.rects.length)continue;
      const d=ent instanceof PDFRef?ctx.lookup(ent):ent;
      if(!(d instanceof PDFDict))continue;
      const st=d.get(PDFName.of('Subtype')),ra=ctx.lookup(d.get(PDFName.of('Rect')));
      if(!st||!ra||!ra.size||ra.size()<4)continue;
      const r=[0,1,2,3].map(j=>{const v=ctx.lookup(ra.get(j));return v instanceof PDFNumber?v.asNumber():NaN});
      const n=[Math.min(r[0],r[2]),Math.min(r[1],r[3]),Math.max(r[0],r[2]),Math.max(r[1],r[3])];
      const sub=String(st.toString()).replace('/','');
      const hit=e.rects.findIndex(q=>q.sub===sub&&near(q.r[0],n[0])&&near(q.r[1],n[1])&&near(q.r[2],n[2])&&near(q.r[3],n[3]));
      if(hit>=0){e.rects.splice(hit,1);arr.remove(k)}
    }
  });
  return {bytes:new Uint8Array(await doc.save()),annots:lifted};
}

/* ---------- export (pdf-lib) ---------- */
let DL=null;
/* desktop app: real "save as" dialog (File System Access API) or a plain download */
/* filename extension -> {label, mime} used by the native "Save as" picker so it offers the right
   file type/filter for whatever is actually being saved (PDF, a screenshot, or one of the Office
   export formats below), instead of always assuming PDF. */
const SAVE_TYPES={
  png:['Image PNG','image/png'],
  zip:['Archive ZIP','application/zip'],
  pdf:['Document PDF','application/pdf'],
};
const desktopDL={async save({filename,data}){
  if(window.showSaveFilePicker){
    const m=/\.([a-z0-9]+)$/i.exec(filename||'');
    const ext=(m?m[1]:'').toLowerCase();
    const t=SAVE_TYPES[ext]||[null,data.type];
    const types=t[0]?[{description:t[0],accept:{[t[1]]:['.'+ext]}}]:undefined;
    let h;
    try{h=await window.showSaveFilePicker({suggestedName:filename,types})}
    catch(e){if(e&&e.name==='AbortError'){const d=new Error('declined');d.code='declined';throw d}throw e}
    const wr=await h.createWritable();await wr.write(data);await wr.close();return;
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}};
/* phone / tablet: the share sheet is the way to put a file in "Files", Drive, Mail, WhatsApp... */
const mobileDL={share:true,save({filename,data}){
  const dl=(name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)};
  if(!COARSE){dl(filename);return Promise.resolve()}
  /* phone: a small dialog, so that the share sheet opens from a fresh tap (iOS refuses it otherwise) and
     the person can rename the file; the sheet's "Enregistrer dans Fichiers" lets them pick the folder */
  return new Promise((res,rej)=>{
    const base=filename.replace(/\.pdf$/i,'');
    const ov=document.createElement('div');ov.id='modal';ov.style.zIndex=70;
    const mb=(data.size/1048576).toFixed(data.size>1048576*10?0:1);
    ov.innerHTML='<div class="box savebox"><h2>Enregistrer le fichier</h2><input class="inp" id="svName" aria-label="Nom du fichier" autocapitalize="off" autocomplete="off" spellcheck="false"><small>'+mb+' Mo · PDF</small><div class="row"><button class="btn primary" id="svShare">Choisir l\u2019emplacement…</button></div><div class="row">'+(NATIVE?'':'<button class="btn" id="svDl">Télécharger</button>')+'<button class="btn" id="svNo">Annuler</button></div><small>'+(NATIVE?'Le sélecteur de fichiers de l\u2019iPhone s\u2019ouvre : choisissez le dossier (iCloud Drive, Sur mon iPhone, OneDrive…).':'« Choisir l\u2019emplacement » ouvre le menu du téléphone : choisissez <b>Enregistrer dans Fichiers</b> (iPhone) ou votre application de stockage (Android).')+'</small></div>';
    document.body.append(ov);
    const inp=ov.querySelector('#svName');inp.value=base;
    if(NATIVE){
      /* iPhone app: also offer the system share sheet (Mail, Messages, AirDrop…) */
      const sb=document.createElement('button');sb.className='btn';sb.id='svNat';sb.textContent='Partager…';
      ov.querySelector('.row').appendChild(sb);
      sb.onclick=async()=>{
        const b64=await new Promise((ok,ko)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=ko;fr.readAsDataURL(data)});
        window.webkit.messageHandlers.letuspdf.postMessage({type:'share',name:nm(),b64});
        close();res();
      };
    }
    const nm=()=>(inp.value.trim().replace(/[\\/:*?"<>|]+/g,'-')||base).replace(/\.pdf$/i,'')+'.pdf';
    const close=()=>ov.remove();
    ov.querySelector('#svNo').onclick=()=>{close();const e=new Error('declined');e.code='declined';rej(e)};
    if(!NATIVE)ov.querySelector('#svDl').onclick=()=>{dl(nm());close();res()};
    ov.querySelector('#svShare').onclick=async()=>{
      if(NATIVE){
        const name=nm();
        const b64=await new Promise((ok,ko)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=ko;fr.readAsDataURL(data)});
        window.webkit.messageHandlers.letuspdf.postMessage({type:'save',name,b64});
        close();res();return;
      }
      const file=new File([data],nm(),{type:'application/pdf'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        try{await navigator.share({files:[file]});close();res();return}
        catch(e){if(e&&e.name==='AbortError')return;console.warn('share failed',e)}
      }
      dl(nm());close();res();
    };
  });
}};
(async()=>{try{if(window.claude&&window.claude.use)DL=await window.claude.use('downloads')}catch(e){}if(!DL&&DESKTOP)DL=desktopDL;if(!DL&&PWA)DL=mobileDL})();

const SF=PDFLib.StandardFonts;
const FN={
  helv:[SF.Helvetica,SF.HelveticaBold,SF.HelveticaOblique,SF.HelveticaBoldOblique],
  times:[SF.TimesRoman,SF.TimesRomanBold,SF.TimesRomanItalic,SF.TimesRomanBoldItalic],
  cour:[SF.Courier,SF.CourierBold,SF.CourierOblique,SF.CourierBoldOblique]
};
function hexRgb(h){
  const m=/^#?([0-9a-f]{6})$/i.exec(h||'');const n=m?parseInt(m[1],16):0;
  return PDFLib.rgb(((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255);
}
function encText(font,s,stat){
  const set=font._cs||(font._cs=new Set(font.getCharacterSet()));
  let o='';
  for(const ch of s.replace(/\u00a0/g,' ').replace(/[\u200b-\u200f\u2028\u2029\ufeff]/g,'')){
    const cp=ch.codePointAt(0);
    if(set.has(cp)){o+=ch;continue}
    const d=ch.normalize('NFD')[0];
    stat.n++;
    o+=set.has(d.codePointAt(0))?d:'?';
  }
  return o;
}
async function buildPdf(){
  const {PDFDocument,degrees,LineCapStyle}=PDFLib;
  const doc=await PDFDocument.load(S.bytes.slice(0));
  const fonts={},imgs={},stat={n:0,fb:0};
  const usesUser=S.annots.some(a=>(a.type==='text'||a.type==='edit')&&String(a.kind).startsWith('u:'));
  for(const fam of new Set(S.annots.filter(a=>(a.type==='text'||a.type==='edit')&&String(a.kind).startsWith('u:')).map(a=>String(a.kind).slice(2))))if(isBundledFam(fam)&&!bundledLoaded(fam)){try{await ensureBundled(fam)}catch(e){console.warn(e)}}
  let fkOk=false;
  if(usesUser){
    try{await loadFontkit();doc.registerFontkit(fontkit);fkOk=true}catch(e){console.error(e)}
  }
  const getFont=async(kind,b,i)=>{
    if(String(kind).startsWith('u:')){
      const f=fkOk?pickFont(String(kind).slice(2),b,i):null;
      if(f){
        try{
          const key='u'+f.id;
          if(!fonts[key]){
            if(!f.bytes&&f.fd)f.bytes=new Uint8Array(await (await f.fd.blob()).arrayBuffer());
            fonts[key]=await doc.embedFont(f.bytes,{subset:true});
          }
          return fonts[key];
        }catch(e){console.error(e)}
      }
      stat.fb++;kind='helv';
    }
    const nm=FN[kind||'helv'][(b?1:0)+(i?2:0)];
    return fonts[nm]||(fonts[nm]=await doc.embedFont(nm));
  };
  for(const a of S.annots){
    const pg=S.pages[a.n-1],page=doc.getPage(a.n-1);if(!pg||!page)continue;
    const vp=pg.vp1,R=vp.rotation||0;
    const P=(x,y)=>{const q=vp.convertToPdfPoint(x,y);return {x:q[0],y:q[1]}};
    const box=(x,y,w,h)=>{
      const p1=P(x,y),p2=P(x+w,y+h);
      return {x:Math.min(p1.x,p2.x),y:Math.min(p1.y,p2.y),width:Math.abs(p2.x-p1.x),height:Math.abs(p2.y-p1.y)};
    };
    const drawTxt=async()=>{
      const font=await getFont(a.kind,a.bold,a.italic);
      const lines=String(a.text||'').replace(/\r/g,'').replace(/\t/g,'    ').split('\n');
      const bo=baseOff(a.kind,a.bold,a.italic);
      for(let i=0;i<lines.length;i++){
        const s=encText(font,lines[i],stat);if(!s.trim())continue;
        const p=P(a.x,a.y+bo*a.size+i*1.2*a.size);
        page.drawText(s,{x:p.x,y:p.y,size:a.size,font,color:hexRgb(a.color),rotate:degrees(R)});
      }
    };
    if(a.type==='edit'){
      page.drawRectangle({...box(a.cx,a.cy,a.cw,a.ch),color:hexRgb(a.bg),borderWidth:0});
      await drawTxt();
    }else if(a.type==='text'){
      await drawTxt();
    }else if(a.type==='image'){
      const info=S.imgs[a.img];if(!info)continue;
      let im=imgs[a.img];
      if(!im)im=imgs[a.img]=info.type==='jpg'?await doc.embedJpg(info.bytes):await doc.embedPng(info.bytes);
      const bl=P(a.x,a.y+a.h);
      page.drawImage(im,{x:bl.x,y:bl.y,width:a.w,height:a.h,rotate:degrees(R)});
    }else if(a.type==='rect'){
      if(!a.fill&&!a.stroke)continue;
      const o={...box(a.x,a.y,a.w,a.h),borderWidth:0};
      if(a.fill)o.color=hexRgb(a.fill);
      if(a.stroke){o.borderColor=hexRgb(a.stroke);o.borderWidth=a.sw}
      page.drawRectangle(o);
    }else if(a.type==='hl'&&(a.mode==='ul'||a.mode==='st')){
      const yy=a.mode==='ul'?a.y+a.h-0.8:a.y+a.h/2;
      page.drawLine({start:P(a.x,yy),end:P(a.x+a.w,yy),thickness:1.3,color:hexRgb(a.color)});
    }else if(a.type==='hl'){
      const o={...box(a.x,a.y,a.w,a.h),color:hexRgb(a.color),borderWidth:0};
      if(PDFLib.BlendMode&&PDFLib.BlendMode.Multiply){o.blendMode=PDFLib.BlendMode.Multiply;o.opacity=0.85}
      else o.opacity=0.42;
      page.drawRectangle(o);
    }else if(a.type==='link'){
      const url=a.page!=null?'':normUrl(a.url);
      if(a.page==null&&!url)continue;
      const b=box(a.x,a.y,a.w,a.h),ctx=doc.context;
      const o={Type:'Annot',Subtype:'Link',Rect:[b.x,b.y,b.x+b.width,b.y+b.height],Border:[0,0,0],F:4};
      if(a.page!=null)o.Dest=[doc.getPage(clamp(a.page,1,doc.getPageCount())-1).ref,'Fit'];
      else o.A=ctx.obj({Type:'Action',S:'URI',URI:PDFLib.PDFString.of(url)});
      page.node.addAnnot(ctx.register(ctx.obj(o)));
    }else if(a.type==='note'){
      const b=box(a.x,a.y,NOTE_SIZE,NOTE_SIZE),ctx=doc.context,HS=PDFLib.PDFHexString;
      const o={Type:'Annot',Subtype:'Text',Rect:[b.x,b.y,b.x+b.width,b.y+b.height],Contents:HS.fromText(a.text||''),T:HS.fromText(a.author||''),
        M:PDFLib.PDFString.of(pdfDateStr(a.date)),Name:'Comment',C:[1,0.85,0.2],F:28,Open:false};
      page.node.addAnnot(ctx.register(ctx.obj(o)));
    }else if(a.type==='pen'){
      const pts=a.pts.map(p=>P(p[0],p[1]));
      if(pts.length===1)pts.push({x:pts[0].x+0.01,y:pts[0].y});
      for(let i=0;i<pts.length-1;i++)page.drawLine({start:pts[i],end:pts[i+1],thickness:a.w,color:hexRgb(a.color),lineCap:LineCapStyle.Round});
    }
  }
  if(S.fv&&Object.keys(S.fv).length){
    try{
      const form=doc.getForm(),PL=PDFLib;
      for(const [name,v] of Object.entries(S.fv)){
        try{
          const f=form.getField(name);
          if(f instanceof PL.PDFTextField)f.setText(String(v||''));
          else if(f instanceof PL.PDFCheckBox){if(v)f.check();else f.uncheck()}
          else if(f instanceof PL.PDFRadioGroup){if(v)f.select(v)}
          else if(f instanceof PL.PDFDropdown||f instanceof PL.PDFOptionList){if(v)f.select(v)}
        }catch(e){console.warn('champ',name,e)}
      }
      try{form.updateFieldAppearances(await doc.embedFont(PDFLib.StandardFonts.Helvetica))}catch(e){console.warn(e)}
    }catch(e){console.error(e)}
  }
  if(stat.fb)toast('Une police ajoutée n\'a pas pu être incorporée : la police standard la plus proche a été utilisée.',5500);
  else if(stat.n)toast(stat.n+' caractère'+(stat.n>1?'s':'')+' non pris en charge par la police '+(stat.n>1?'ont':'a')+' été remplacé'+(stat.n>1?'s':'')+'. Ajoutez une police complète pour les conserver.',5500);
  return await doc.save();
}
async function savePdf(name,over){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il peut être lu, mais pas enregistré après modification.',5000);return}
  if(!over&&S.signed&&sigHasEdits()){
    const c=await sgDialog('Document signé','<p style="margin:0">Ce document contient des signatures numériques. Les modifications faites depuis invalideront ces signatures si vous enregistrez.</p>',[{id:'no',label:'Annuler'},{id:'yes',label:'Enregistrer quand même',primary:true}]);
    if(c!=='yes')return;
  }
  busy(true,'Préparation du fichier…');
  let bytes;
  try{bytes=over||(S.signed&&!sigHasEdits()?S.bytes:await buildPdf())}
  catch(e){console.error(e);busy(false);toast('Impossible de générer le PDF : '+(e&&e.message||'erreur inconnue'),5000);return}
  busy(false);
  const blob=new Blob([bytes],{type:'application/pdf'});
  const base=name||S.saveName||(S.name.replace(/[\\/:*?"<>|]+/g,'-').replace(/-modifie$/,''));
  /* a plain "Enregistrer" (no explicit new name) writes straight back into the file the document was
     opened from or last saved to - no dialog, no new name asked. "Enregistrer sous" is what picks one.
     Desktop app, most direct route: the backend already knows this file's real path (opened via the
     native dialog, a recent entry, "Ouvrir avec…" or a double-click) and writes straight to it. */
  if(!name&&NATFILES){
    if(typeof S.fileToken==='string'&&S.fileToken.startsWith('native:')){
      const r=await nativeCall('savepath',{path:S.fileToken.slice(7)},blob);
      if(r.ok){S.dirty=false;renderTabs();toast('Fichier enregistré.');return}
      toast(r.msg||'L\'enregistrement a échoué.',5000);return;
    }
    return saveAsNative(bytes,base+'.pdf'); /* never saved yet: ask where, like "Enregistrer sous" */
  }
  if(!name&&DESKTOP&&S.fileToken){
    try{
      const r=await fetch('/api/savepath?token='+encodeURIComponent(S.fileToken),{method:'POST',headers:{'X-LetUs':'1'},body:blob});
      if(r.ok){S.dirty=false;renderTabs();toast('Fichier enregistré.');return}
      console.warn('L\'enregistrement direct a échoué (statut '+r.status+'), nouvelle tentative via un handle ou le dialogue.');
    }catch(e){console.warn('L\'enregistrement direct est indisponible, nouvelle tentative via un handle ou le dialogue.',e)}
  }
  if(!name&&S.fileHandle){
    try{
      let perm=await S.fileHandle.queryPermission({mode:'readwrite'});
      if(perm!=='granted')perm=await S.fileHandle.requestPermission({mode:'readwrite'});
      if(perm==='granted'){
        const wr=await S.fileHandle.createWritable();await wr.write(blob);await wr.close();
        S.dirty=false;renderTabs();toast('Fichier enregistré.');
        return;
      }
    }catch(e){console.warn('Écriture directe impossible, nouvelle tentative via le dialogue du système.',e)}
  }
  /* no handle yet for this document (opened via « Ouvrir avec… », un glisser-déposer, ou une vue sans
     accès direct au disque) : la première fois, on doit forcément demander où l'écrire - mais le handle
     obtenu est conservé, donc les enregistrements suivants de cette session n'auront plus à le redemander */
  if(!name&&window.showSaveFilePicker){
    try{
      const handle=await window.showSaveFilePicker({suggestedName:base+'.pdf',types:[{description:'Document PDF',accept:{'application/pdf':['.pdf']}}]});
      const wr=await handle.createWritable();await wr.write(blob);await wr.close();
      S.fileHandle=handle;S.fileToken=null;S.dirty=false;S.saveName=handle.name.replace(/\.pdf$/i,'');renderTabs();toast('Fichier enregistré.');
      return;
    }catch(e){
      if(e&&e.name==='AbortError')return;
      console.warn('showSaveFilePicker indisponible ici, retour au téléchargement classique.',e);
    }
  }
  if(!DL){toast('L\'enregistrement n\'est pas disponible dans cette vue.');return}
  try{
    await DL.save({filename:base+'.pdf',data:blob});
    S.dirty=false;S.saveName=base;renderTabs();toast('Fichier enregistré.');
  }catch(e){
    if(e&&e.code==='declined')return;
    if(e&&e.code==='rate_limited'){toast('Une demande d\'enregistrement est déjà ouverte.');return}
    console.error(e);toast('L\'enregistrement a échoué.');
  }
}


/* ---------- Signature électronique (PAdES-like, certificat auto-généré, 100 % local) ---------- */
const PS=window.PdfSign;
function sigDb(){return new Promise((res,rej)=>{try{const rq=indexedDB.open('letuspdf-sign',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('id');rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error)}catch(e){rej(e)}})}
async function sigIdGet(){try{const db=await sigDb();return await new Promise(r=>{const q=db.transaction('id').objectStore('id').get('me');q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
async function sigIdPut(v){try{const db=await sigDb();await new Promise(r=>{const t=db.transaction('id','readwrite');t.objectStore('id').put(v,'me');t.oncomplete=r;t.onerror=r;t.onabort=r})}catch(e){console.warn(e)}}
const sigHasEdits=()=>S.annots.length>0||Object.keys(S.fv||{}).length>0;
const escH=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* generic dialog: resolves with the id of the clicked button ('cancel' on Escape) */
function sgDialog(title,html,buttons,setup){
  return new Promise(res=>{
    const m=$('#modal7');$('#dsT').textContent=title;$('#dsBody').innerHTML=html;
    const bx=$('#dsBtns');bx.innerHTML='';
    const done=v=>{m.hidden=true;document.removeEventListener('keydown',kd,true);res(v)};
    const kd=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done('cancel')}};
    for(const b of buttons){const el=document.createElement('button');el.className='btn'+(b.primary?' primary':'');el.textContent=b.label;el.dataset.id=b.id;el.onclick=()=>{if(b.validate&&!b.validate())return;done(b.id)};bx.append(el)}
    document.addEventListener('keydown',kd,true);
    m.hidden=false;if(setup)setup($('#dsBody'));
  });
}
/* ---------- fichiers joints dans le PDF (comme Acrobat : « Pièces jointes ») ---------- */
const safeFn=n=>String(n||'fichier').split(/[\\/]/).pop().replace(/[\\/:*?"<>|\u0000-\u001f]+/g,'-').trim()||'fichier';
async function attScan(pdf,bytes){
  const out=[],seen=new Set();
  const add=(f,where)=>{
    if(!f||!f.content)return;
    const b=f.content instanceof Uint8Array?f.content:new Uint8Array(f.content);
    const name=safeFn(f.filename||f.name);const key=name+'|'+b.length;
    if(seen.has(key))return;seen.add(key);
    out.push({name,desc:String(f.description||'').trim(),size:b.length,bytes:b,where});
  };
  /* 1) lecteur du PDF (gère aussi les PDF chiffrés) */
  try{const a=await pdf.getAttachments();if(a)for(const k of Object.keys(a))add(a[k],0)}catch(e){console.warn(e)}
  /* 2) lecture directe de la structure : fichiers incorporés (Names/EmbeddedFiles) et trombones sur les pages */
  if(!S.enc&&bytes&&bytes.length<80*1048576&&window.PDFLib){
    try{
      const {PDFDocument,PDFName,PDFDict,PDFArray,PDFRawStream,PDFString,PDFHexString,decodePDFRawStream}=PDFLib;
      const doc=await PDFDocument.load(bytes,{updateMetadata:false,throwOnInvalidObject:false,ignoreEncryption:true});
      const ctx=doc.context;
      const dict=o=>{const v=o&&ctx.lookup(o);return v instanceof PDFDict?v:null};
      const txt=o=>{const v=o&&ctx.lookup(o);return v&&(v instanceof PDFString||v instanceof PDFHexString)?v.decodeText():''};
      const fromSpec=(fs,where)=>{
        fs=dict(fs);if(!fs)return;
        const ef=dict(fs.get(PDFName.of('EF')));if(!ef)return;
        const st=ctx.lookup(ef.get(PDFName.of('UF'))||ef.get(PDFName.of('F')));if(!st)return;
        let content;
        try{content=st instanceof PDFRawStream?decodePDFRawStream(st).decode():st.getContents()}catch(e){console.warn('attachment stream',e);return}
        add({filename:txt(fs.get(PDFName.of('UF')))||txt(fs.get(PDFName.of('F')))||txt(fs.get(PDFName.of('DOS')))||'fichier',description:txt(fs.get(PDFName.of('Desc'))),content},where);
      };
      const walk=(node,depth)=>{
        node=dict(node);if(!node||depth>12)return;
        const nm=ctx.lookup(node.get(PDFName.of('Names')));
        if(nm instanceof PDFArray)for(let k=1;k<nm.size();k+=2)fromSpec(nm.get(k),0);
        const kids=ctx.lookup(node.get(PDFName.of('Kids')));
        if(kids instanceof PDFArray)for(let k=0;k<kids.size();k++)walk(kids.get(k),depth+1);
      };
      const names=dict(doc.catalog.get(PDFName.of('Names')));
      if(names)walk(names.get(PDFName.of('EmbeddedFiles')),0);
      const pages=doc.getPages();
      for(let i=0;i<pages.length;i++){
        const an=ctx.lookup(pages[i].node.get(PDFName.of('Annots')));
        if(!(an instanceof PDFArray))continue;
        for(let k=0;k<an.size();k++){
          const a=dict(an.get(k));if(!a)continue;
          const sub=a.get(PDFName.of('Subtype'));
          if(!sub||String(sub)!=='/FileAttachment')continue;
          const before=out.length;
          fromSpec(a.get(PDFName.of('FS')),i+1);
          if(out.length>before&&!out[out.length-1].desc)out[out.length-1].desc=txt(a.get(PDFName.of('Contents')));
        }
      }
    }catch(e){console.warn('attachments (structure)',e)}
  }
  return out;
}
const attSize=n=>n<1024?n+' o':n<1048576?(n/1024).toFixed(n<10240?1:0)+' Ko':(n/1048576).toFixed(1)+' Mo';
function updateAttBar(){
  const b=$('#bAtt');if(!b)return;
  const n=(S.atts||[]).length;
  if(!S.pdf||!n){b.hidden=true;return}
  b.hidden=false;
  b.querySelector('.cnt').textContent=n;
  b.title=n+(n>1?' pièces jointes dans ce PDF : afficher, ouvrir ou enregistrer':' pièce jointe dans ce PDF : afficher, ouvrir ou enregistrer');
  b.setAttribute('aria-label',b.title);
}
async function saveAtt(a){
  if(!DL){toast('L\'enregistrement n\'est pas disponible dans cette vue.');return false}
  try{await DL.save({filename:a.name,data:new Blob([a.bytes],{type:'application/octet-stream'})});return true}
  catch(e){if(!(e&&e.code==='declined')){console.error(e);toast('Impossible d\'enregistrer « '+a.name+' ».',5000)}return false}
}
async function openAtt(a){
  const f=new File([a.bytes],a.name,{type:'application/pdf'});
  await openFile(f,null,true);
}
const isPdfAtt=a=>/\.pdf$/i.test(a.name)||(a.bytes.length>4&&String.fromCharCode(a.bytes[0],a.bytes[1],a.bytes[2],a.bytes[3])==='%PDF');
/* ouvrir une pièce jointe : un PDF dans un nouvel onglet de Let Us PDF, le reste avec l'application par défaut du système */
const b64of=bytes=>{let s='';const n=bytes.length;for(let i=0;i<n;i+=32768)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+32768));return btoa(s)};
const ATT_MIME={txt:'text/plain',csv:'text/plain',log:'text/plain',md:'text/plain',json:'text/plain',xml:'text/plain',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',mp3:'audio/mpeg',wav:'audio/wav',mp4:'video/mp4',webm:'video/webm'};
async function openAttDefault(a){
  if(isPdfAtt(a)){await openAtt(a);return}
  if(DESKTOP){
    try{
      const r=await fetch('/api/openfile?name='+encodeURIComponent(a.name),{method:'POST',headers:{'X-LetUs':'1'},body:new Blob([a.bytes])});
      if(r.status===403){toast('Pour votre sécurité, « '+a.name+' » (programme ou script) ne s\'ouvre pas directement : enregistrez-le d\'abord.',6000);return}
      if(!r.ok)throw new Error('HTTP '+r.status);
    }catch(e){console.warn('openfile',e);toast('Impossible d\'ouvrir « '+a.name+' » : enregistrez-le puis ouvrez-le.',5000)}
    return;
  }
  if(NATFILES){window.webkit.messageHandlers.letuspdf.postMessage({type:'openfile',name:a.name,b64:b64of(a.bytes)});return}
  const ext=(/\.([a-z0-9]+)$/i.exec(a.name)||[])[1];const mime=ATT_MIME[(ext||'').toLowerCase()];
  if(mime&&!COARSE){const u=URL.createObjectURL(new Blob([a.bytes],{type:mime}));const w=window.open(u,'_blank');setTimeout(()=>URL.revokeObjectURL(u),60000);if(w)return}
  if(await saveAtt(a))toast('« '+a.name+' » enregistré : ouvrez-le avec l\'application de votre choix.',5000);
}
/* clic sur un trombone dans la page : on propose d'ouvrir ou d'enregistrer */
async function openClip(name,page){
  const list=S.atts||[];
  const a=list.find(x=>x.where===page&&x.name===name)||list.find(x=>x.name===name);
  if(!a){toast('Pièce jointe introuvable.');return}
  const c=await sgDialog('Pièce jointe','<div style="font-weight:600;word-break:break-all">'+esc(a.name)+'</div><small style="opacity:.7">'+attSize(a.size)+(a.desc?' · '+esc(a.desc):'')+'</small><p style="margin:10px 0 0">'+(isPdfAtt(a)?'Que voulez-vous faire de ce fichier ? « Ouvrir » l\'affiche dans un nouvel onglet.':'Que voulez-vous faire de ce fichier ? « Ouvrir » le lance avec l\'application par défaut de votre appareil.')+'</p>',
    [{id:'cancel',label:'Annuler'},{id:'save',label:'Enregistrer'},{id:'open',label:'Ouvrir',primary:true}]);
  if(c==='open')await openAttDefault(a);
  else if(c==='save'){if(await saveAtt(a))toast('« '+a.name+' » enregistré.')}
}
async function showAttachments(){
  const list=S.atts||[];
  if(!list.length){toast('Ce PDF ne contient aucune pièce jointe.');return}
  const rows=list.map((a,i)=>'<div class="atrow" style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)">'
    +'<div style="min-width:0;flex:1"><div style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="'+esc(a.name)+'">'+esc(a.name)+'</div>'
    +'<small style="opacity:.7">'+attSize(a.size)+(a.where?' · page '+a.where:'')+(a.desc?' · '+esc(a.desc):'')+'</small></div>'
    +'<button class="btn" data-ao="'+i+'">Ouvrir</button>'
    +'<button class="btn" data-as="'+i+'">Enregistrer</button></div>').join('');
  const btns=[{id:'cancel',label:'Fermer',primary:true}];
  if(list.length>1)btns.unshift({id:'all',label:'Tout enregistrer (zip)'});
  let pendingOpen=null;
  const c=await sgDialog('Pièces jointes ('+list.length+')','<div style="max-height:55vh;overflow:auto">'+rows+'</div>',btns,body=>{
    body.onclick=async ev=>{
      const bo=ev.target.closest('[data-ao]'),bs=ev.target.closest('[data-as]');
      if(bo){pendingOpen=list[+bo.dataset.ao];$('#dsBtns [data-id=cancel]').click()}
      else if(bs){const ok=await saveAtt(list[+bs.dataset.as]);if(ok)toast('« '+list[+bs.dataset.as].name+' » enregistré.')}
    };
  });
  if(pendingOpen){await openAttDefault(pendingOpen);return}
  if(c==='all'){
    const used=new Map();
    const files=list.map(a=>{let n=a.name;const k=n.toLowerCase();const c2=used.get(k)||0;used.set(k,c2+1);if(c2){const m=/^(.*?)(\.[^.]*)?$/.exec(n);n=m[1]+' ('+(c2+1)+')'+(m[2]||'')}return{name:n,data:a.bytes}});
    const base=(S.saveName||S.name.replace(/[\\/:*?"<>|]+/g,'-'))+'-pieces-jointes.zip';
    try{await DL.save({filename:base,data:makeZip(files)});toast(list.length+' fichiers enregistrés dans « '+base+' ».',5000)}
    catch(e){if(!(e&&e.code==='declined')){console.error(e);toast('Impossible d\'enregistrer l\'archive.',5000)}}
  }
}
$('#bAtt').addEventListener('click',showAttachments);
async function sigScan(bytes){
  S.signed=false;S.sigFields=[];S.sigList=[];
  if(!PS)return;
  try{
    S.signed=PS.hasByteRange(bytes);
    S.sigFields=await PS.findFields(bytes);
    if(S.signed)S.sigList=await PS.listSignatures(bytes);
  }catch(e){console.warn('signatures',e)}
  updateSigBar();
}
function sigSummary(){
  const l=S.sigList||[];let ok=0,bad=0,ext=0;
  for(const x of l){if(x.state==='ok')ok++;else if(x.state==='extended')ext++;else bad++}
  return {n:l.length,ok,ext,bad};
}
function updateSigBar(){
  const b=$('#sigBar');if(!b)return;
  if(!S.pdf||!S.signed||!(S.sigList||[]).length){b.hidden=true;return}
  const m=sigSummary();let cls='sg-ok',txt;
  if(m.bad){cls='sg-bad';txt='⚠ '+(m.bad>1?m.bad+' signatures invalides ou illisibles':'Signature invalide ou illisible')}
  else{txt='🔒 '+m.n+(m.n>1?' signatures valides':' signature valide')}
  b.innerHTML='<span class="'+cls+'">'+txt+'</span><button class="btn" id="sgDet">Détails</button>';
  b.hidden=false;$('#sgDet').onclick=showSigDetails;
}
const sigWhen=w=>{try{return PS.humanDate(w instanceof Date?w:new Date(w))}catch(e){return ''}};
async function showSigDetails(){
  if(!S.pdf)return;
  const l=S.sigList||[];
  if(!l.length){await sgDialog('Signatures du document','<p style="margin:0">Ce document ne contient aucune signature numérique.</p>',[{id:'ok',label:'Fermer',primary:true}]);return}
  const msg={ok:['sg-ok','Signature valide : le document n\'a pas été modifié depuis.'],
    extended:['sg-ok','Signature valide pour son contenu. Le document a été complété ensuite (par exemple par une autre signature).'],
    invalid:['sg-bad','Signature INVALIDE : le document a été modifié après la signature.'],
    unsupported:['sg-warn','Format de signature non vérifiable ici.']};
  let h='';
  for(const x of l){
    const mm=msg[x.state]||msg.unsupported;
    h+='<div class="sgl"><b>'+escH(x.name||'(signataire inconnu)')+'</b>'+(x.when?'<span>'+escH(sigWhen(x.when))+'</span>':'')
      +'<span class="'+mm[0]+'">'+mm[1]+'</span>'
      +(x.selfSigned?'<span style="color:var(--muted)">Certificat auto-signé : l\'intégrité du document est vérifiée, mais l\'identité n\'est pas garantie par une autorité de certification.</span>':'')+'</div>';
  }
  await sgDialog('Signatures du document',h,[{id:'ok',label:'Fermer',primary:true}]);
}
/* draw a rectangle on a page and hand it back in PDF coordinates */
function sigPick(hint,cb){
  S.sigPick=cb;setTool('sigpick');toast(hint,4500);
  const kd=e=>{if(e.key==='Escape'&&S.tool==='sigpick'){endSigPick()}};
  S.sigPickKd=kd;document.addEventListener('keydown',kd);
}
function endSigPick(){
  S.sigPick=null;if(S.sigPickKd){document.removeEventListener('keydown',S.sigPickKd);S.sigPickKd=null}
  if(S.tool==='sigpick')setTool(defTool());
}
function drawSigPick(pg,e){
  const p0=ptOf(pg,e);
  const box=document.createElement('div');box.className='shot-box';
  const upd=(x,y,w,h)=>Object.assign(box.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  upd(p0.x,p0.y,0,0);pg.al.appendChild(box);
  const mv=ev=>{const p=ptOf(pg,ev);upd(Math.min(p0.x,p.x),Math.min(p0.y,p.y),Math.abs(p.x-p0.x),Math.abs(p.y-p0.y))};
  const off=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);box.remove()};
  const up=ev=>{
    off();
    const p=ptOf(pg,ev),x=Math.min(p0.x,p.x),y=Math.min(p0.y,p.y),w=Math.abs(p.x-p0.x),h=Math.abs(p.y-p0.y);
    if(w<14||h<10)return;
    const a=pg.vp1.convertToPdfPoint(x,y),b=pg.vp1.convertToPdfPoint(x+w,y+h);
    const rect=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
    const cb=S.sigPick;endSigPick();if(cb)cb({page:pg.n,rect});
  };
  const cancel=()=>off();
  window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);
}
async function sigBase(){
  commitEdit();
  if(S.signed||!sigHasEdits())return S.bytes;
  return await buildPdf();
}
async function sigReload(bytes,page){
  S.fv={};
  await loadBytes(bytes,null,page||S.cur||1,[]);
  S.dirty=true;syncUi();renderTabs();
}
/* entry: from the menu (no target) or from a click on an empty signature field (target) */
async function specialSign(){
  if(!PS){toast('La signature numérique n\'est pas disponible dans cette version.');return}
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il ne peut pas être signé.',5000);return}
  const free=(S.sigFields||[]).filter(f=>!f.signed);
  if(!free.length){sigPick(COARSE?'Faites glisser votre doigt sur la page pour tracer le cadre de la signature.':'Dessinez à la souris le cadre où apposer la signature.',t=>startSign(t));return}
  const btns=free.slice(0,6).map((f,i)=>({id:'f'+i,label:'Champ « '+f.name+' » (page '+f.page+')'}));
  btns.push({id:'free',label:'Dessiner un cadre ailleurs'},{id:'cancel',label:'Annuler'});
  const c=await sgDialog('Où signer ?','<p style="margin:0">Ce document contient des champs de signature à remplir.</p>',btns);
  if(c==='free')sigPick(COARSE?'Faites glisser votre doigt sur la page pour tracer le cadre de la signature.':'Dessinez à la souris le cadre où apposer la signature.',t=>startSign(t));
  else if(c&&c[0]==='f'){const f=free[+c.slice(1)];if(f)startSign({fieldName:f.name,page:f.page,rect:f.rect})}
}
async function startSign(target){
  if(!PS){toast('La signature numérique n\'est pas disponible dans cette version.');return}
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il ne peut pas être signé.',5000);return}
  if(S.signed&&sigHasEdits()){toast('Enregistrez ou annulez d\'abord les modifications faites depuis la dernière signature.',5000);return}
  const id0=await sigIdGet();
  const fv=k=>escH(id0&&id0[k]||'');
  const body='<p style="margin:0;color:var(--muted)">Une signature numérique est ajoutée au PDF : nom, date et heure y sont inscrits, et toute modification ultérieure du document sera détectée.</p>'
    +'<div class="sgf"><label for="dsName">Nom du signataire *</label><input class="inp" id="dsName" autocomplete="name" value="'+fv('name')+'"></div>'
    +'<div class="sgf"><label for="sgOrg">Société (facultatif)</label><input class="inp" id="sgOrg" autocomplete="organization" value="'+fv('org')+'"></div>'
    +'<div class="sgf"><label for="sgMail">E-mail (facultatif)</label><input class="inp" id="sgMail" autocomplete="email" value="'+fv('email')+'"></div>'
    +'<div class="sgf"><label for="sgReason">Motif (facultatif)</label><input class="inp" id="sgReason" placeholder="J\'approuve ce document"></div>'
    +'<div class="sgf"><label for="sgLoc">Lieu (facultatif)</label><input class="inp" id="sgLoc"></div>'
    +'<small style="color:var(--muted)">Le certificat est généré automatiquement sur cet appareil : il garantit l\'intégrité du document, mais n\'est pas émis par une autorité de certification.</small>';
  let vals=null;
  const c=await sgDialog('Signer le document',body,[{id:'cancel',label:'Annuler'},{id:'ok',label:'Signer',primary:true,validate:()=>{
      const n=$('#dsName').value.trim();if(!n){$('#dsName').focus();return false}
      vals={name:n,org:$('#sgOrg').value.trim(),email:$('#sgMail').value.trim(),reason:$('#sgReason').value.trim(),location:$('#sgLoc').value.trim()};return true}}],
    b=>{setTimeout(()=>{const i=$('#dsName');if(i)i.focus()},30)});
  if(c!=='ok'||!vals)return;
  const go=async tgt=>{
    busy(true,'Signature en cours…');
    try{
      let ident=id0&&id0.name===vals.name&&(id0.org||'')===vals.org&&(id0.email||'')===vals.email?id0:null;
      if(!ident){ident=await PS.makeIdentity({name:vals.name,org:vals.org,email:vals.email});await sigIdPut(ident)}
      const base=await sigBase();
      const res=await PS.sign(base,{page:tgt.page,rect:tgt.rect,fieldName:tgt.fieldName,reason:vals.reason||undefined,location:vals.location||undefined},ident);
      await sigReload(res.bytes,tgt.page);
      busy(false);
    }catch(e){busy(false);console.error(e);toast('La signature a échoué : '+(e&&e.message||'erreur inconnue'),6000);return false}
    return true;
  };
  if(!(await go(target)))return;
  afterSign();
}
async function afterSign(){
  const c=await sgDialog('Document signé',
    '<p style="margin:0">La signature a été ajoutée. Toute modification du fichier après cette étape invalidera la signature.</p>'
    +'<p style="margin:0;color:var(--muted)">Que souhaitez-vous faire maintenant ?</p>',
    [{id:'later',label:'Plus tard'},{id:'flat',label:'Copie aplatie (non signée)…'},{id:'save',label:'Enregistrer le PDF signé',primary:true}]);
  if(c==='save')savePdf();
  else if(c==='flat')flattenCopy();
}
async function flattenCopy(){
  if(!S.pdf||!PS)return;
  busy(true,'Création de la copie aplatie…');
  let bytes;
  try{bytes=await PS.flatten(S.signed?S.bytes:await sigBase())}
  catch(e){busy(false);console.error(e);toast('Impossible de créer la copie aplatie.',5000);return}
  busy(false);
  const wasDirty=S.dirty,wasName=S.saveName;
  const base=S.name.replace(/[\\/:*?"<>|]+/g,'-').replace(/-modifie$/,'')+'-aplati';
  await savePdf(base,bytes);
  S.dirty=wasDirty;S.saveName=wasName;renderTabs();
}
async function specialSigField(){
  if(!PS){toast('La signature numérique n\'est pas disponible dans cette version.');return}
  if(S.enc){toast('Ce PDF est protégé par un mot de passe.',5000);return}
  sigPick(COARSE?'Faites glisser votre doigt sur la page pour tracer le champ de signature.':'Dessinez à la souris le cadre du champ de signature.',async t=>{
    busy(true,'Ajout du champ…');
    try{
      const base=await sigBase();
      const res=await PS.addField(base,{page:t.page,rect:t.rect});
      await sigReload(res.bytes,t.page);busy(false);
      toast('Champ de signature ajouté : cliquez dessus pour signer.',4500);
    }catch(e){busy(false);console.error(e);toast('Impossible d\'ajouter le champ : '+(e&&e.message||'erreur'),5000)}
  });
}

/* ---------- "Extraire les images" (Spécial) : every image of the PDF into one zip ---------- */
const CRC_T=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=CRC_T[(c^u8[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
/* minimal "stored" zip: images are already compressed, so no deflate is needed */
function makeZip(files){
  const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  const d=new Date(),dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1)),dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate());
  for(const f of files){
    const nm=enc.encode(f.name),crc=crc32(f.data),sz=f.data.length;
    const lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);lh.setUint16(10,dt,true);lh.setUint16(12,dd,true);
    lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);lh.setUint16(28,0,true);
    parts.push(new Uint8Array(lh.buffer),nm,f.data);
    const ch=new DataView(new ArrayBuffer(46));
    ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);ch.setUint16(12,dt,true);ch.setUint16(14,dd,true);
    ch.setUint32(16,crc,true);ch.setUint32(20,sz,true);ch.setUint32(24,sz,true);ch.setUint16(28,nm.length,true);ch.setUint32(42,off,true);
    cen.push(new Uint8Array(ch.buffer),nm);
    off+=30+nm.length+sz;
  }
  let cl=0;for(const c of cen)cl+=c.length;
  const eo=new DataView(new ArrayBuffer(22));
  eo.setUint32(0,0x06054b50,true);eo.setUint16(8,files.length,true);eo.setUint16(10,files.length,true);eo.setUint32(12,cl,true);eo.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(eo.buffer)],{type:'application/zip'});
}
async function inflateBytes(u8){
  const ds=new DecompressionStream('deflate');
  const w=ds.writable.getWriter();w.write(u8);w.close();
  return new Uint8Array(await new Response(ds.readable).arrayBuffer());
}
function pngUnpredict(raw,w,comps,bpc,colors){
  /* PNG predictors (Flate /Predictor >= 10): one filter byte per row */
  const bpp=Math.max(1,Math.ceil(comps*bpc/8)),rb=Math.ceil(w*comps*bpc/8),rows=Math.floor(raw.length/(rb+1));
  const out=new Uint8Array(rows*rb);
  for(let y=0;y<rows;y++){
    const ft=raw[y*(rb+1)],si=y*(rb+1)+1,di=y*rb;
    for(let x=0;x<rb;x++){
      const v=raw[si+x],a=x>=bpp?out[di+x-bpp]:0,b=y?out[di-rb+x]:0,c=(x>=bpp&&y)?out[di-rb+x-bpp]:0;
      let r;
      if(ft===0)r=v;else if(ft===1)r=v+a;else if(ft===2)r=v+b;else if(ft===3)r=v+((a+b)>>1);
      else{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);r=v+((pa<=pb&&pa<=pc)?a:(pb<=pc?b:c))}
      out[di+x]=r&255;
    }
  }
  return out;
}
async function extractImages(){
  if(!S.pdf)return;
  commitEdit();
  busy(true,'Recherche des images…');
  let files=[],skipped=0,idx=0;
  try{
    const bytes=await buildPdf();
    const {PDFDocument,PDFName,PDFRawStream,PDFRef,PDFArray,PDFNumber,PDFBool,PDFDict}=PDFLib;
    const doc=await PDFDocument.load(bytes,{ignoreEncryption:true,updateMetadata:false});
    const ctx=doc.context;
    const N=n=>PDFName.of(n);
    const nameOf=o=>o&&o.toString?o.toString().replace(/^\//,''):'';
    const num=o=>{o=o&&ctx.lookup(o);return o instanceof PDFNumber?o.asNumber():(o&&o.numberValue!==undefined?o.numberValue:undefined)};
    const masks=new Set();
    const all=[];
    for(const [ref,obj] of ctx.enumerateIndirectObjects()){
      if(!(obj instanceof PDFRawStream))continue;
      const d=obj.dict;
      if(nameOf(d.get(N('Subtype')))!=='Image')continue;
      all.push([ref,obj]);
      for(const k of ['SMask','Mask']){const m=d.get(N(k));if(m instanceof PDFRef)masks.add(m.toString())}
    }
    const cv=document.createElement('canvas');
    for(const [ref,obj] of all){
      if(masks.has(ref.toString()))continue; /* transparency masks are not pictures */
      const d=obj.dict;
      const im=d.lookup(N('ImageMask'));if(im instanceof PDFBool&&im.asBoolean())continue;
      const w=num(d.get(N('Width'))),h=num(d.get(N('Height')));
      if(!w||!h||w<8||h<8)continue;
      let f=d.lookup(N('Filter')),fl=[];
      if(f instanceof PDFArray)fl=f.asArray().map(x=>nameOf(ctx.lookup(x)));else if(f)fl=[nameOf(f)];
      const nn=String(++idx).padStart(3,'0');
      if(fl.length===1&&fl[0]==='DCTDecode'){files.push({name:'image-'+nn+'.jpg',data:obj.getContents()});continue}
      if(fl.length===1&&fl[0]==='JPXDecode'){files.push({name:'image-'+nn+'.jp2',data:obj.getContents()});continue}
      /* raw (Flate) pixels -> PNG, for the common 8-bit gray / RGB cases */
      let cs=d.lookup(N('ColorSpace')),comps=0;
      if(cs instanceof PDFArray){
        const a0=nameOf(cs.lookup(0));
        if(a0==='ICCBased'){const st=cs.lookup(1);comps=st&&st.dict?num(st.dict.get(N('N'))):0}
        else if(a0==='CalRGB')comps=3;else if(a0==='CalGray')comps=1;
      }else{const c=nameOf(cs);comps=c==='DeviceRGB'?3:c==='DeviceGray'?1:0}
      const bpc=num(d.get(N('BitsPerComponent')))||8;
      if(fl.length!==1||fl[0]!=='FlateDecode'||(comps!==1&&comps!==3)||bpc!==8){idx--;skipped++;continue}
      let raw=await inflateBytes(obj.getContents());
      const dp=d.lookup(N('DecodeParms'));
      let pred=0;
      if(dp instanceof PDFDict)pred=num(dp.get(N('Predictor')))||0;
      else if(dp instanceof PDFArray&&dp.size()===1){const p0=dp.lookup(0);if(p0 instanceof PDFDict)pred=num(p0.get(N('Predictor')))||0}
      if(pred>=10)raw=pngUnpredict(raw,w,comps,8);
      if(raw.length<w*h*comps){idx--;skipped++;continue}
      cv.width=w;cv.height=h;const cx=cv.getContext('2d'),id=cx.createImageData(w,h);
      for(let i=0,j=0,n=w*h;i<n;i++,j+=4){
        if(comps===3){id.data[j]=raw[i*3];id.data[j+1]=raw[i*3+1];id.data[j+2]=raw[i*3+2]}
        else{id.data[j]=id.data[j+1]=id.data[j+2]=raw[i]}
        id.data[j+3]=255;
      }
      cx.putImageData(id,0,0);
      const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
      files.push({name:'image-'+nn+'.png',data:new Uint8Array(await blob.arrayBuffer())});
    }
  }catch(e){busy(false);console.error(e);toast('Impossible d\'extraire les images : '+(e&&e.message||'erreur inconnue'),5000);return}
  busy(false);
  if(!files.length){toast(skipped?'Aucune image exploitable : '+skipped+' image'+(skipped>1?'s':'')+' dans un format non pris en charge.':'Ce document ne contient aucune image.',5000);return}
  const zip=makeZip(files);
  const base=(S.saveName||S.name.replace(/[\\/:*?"<>|]+/g,'-').replace(/-modifie$/,''))+'-images.zip';
  if(!DL){toast('L\'enregistrement n\'est pas disponible dans cette vue.');return}
  try{
    await DL.save({filename:base,data:zip});
    toast(files.length+' image'+(files.length>1?'s':'')+' extraite'+(files.length>1?'s':'')+' dans « '+base+' »'+(skipped?' ('+skipped+' non prise'+(skipped>1?'s':'')+' en charge)':'')+'.',5000);
  }catch(e){
    if(e&&e.code==='declined')return;
    console.error(e);toast('L\'enregistrement a échoué.');
  }
}

/* ---------- "Email" (Spécial menu): send the active PDF as an attachment ---------- */
async function emailActive(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Ce PDF est protégé par un mot de passe : il peut être lu, mais pas réenregistré pour l\'envoyer.',5000);return}
  const base=S.saveName||(S.name.replace(/[\\/:*?"<>|]+/g,'-').replace(/-modifie$/,''));
  const filename=base+'.pdf';
  busy(true,'Préparation de l\'e-mail…');
  let bytes;
  try{bytes=await buildPdf()}
  catch(e){busy(false);console.error(e);toast('Impossible de générer le PDF : '+(e&&e.message||'erreur inconnue'),5000);return}
  busy(false);
  if(DESKTOP){
    /* the desktop app opens whatever mail client the computer has registered for e-mail messages,
       with the PDF already attached and the subject set to its name */
    try{
      const r=await fetch('/api/email?name='+encodeURIComponent(filename),{method:'POST',headers:{'X-LetUs':'1'},body:bytes});
      if(!r.ok)throw new Error('status '+r.status);
      toast('Le client e-mail s\'ouvre avec « '+filename+' » en pièce jointe.');
    }catch(e){console.error(e);toast('Impossible d\'ouvrir le client e-mail : '+(e&&e.message||'erreur inconnue'),5000)}
    return;
  }
  /* in the browser, a page can't attach a file to an e-mail by itself : download the PDF, then open a
     blank e-mail with the subject pre-filled so it's ready to attach */
  if(!DL){toast('L\'envoi par e-mail n\'est pas disponible dans cette vue.');return}
  try{
    await DL.save({filename,data:new Blob([bytes],{type:'application/pdf'})});
    if(DL.share)return; /* the share sheet already offers the mail app */
    window.open('mailto:?subject='+encodeURIComponent(base),'_blank');
    toast('« '+filename+' » téléchargé : joignez-le au brouillon qui vient de s\'ouvrir.',6000);
  }catch(e){
    if(e&&e.code==='declined')return;
    console.error(e);toast('L\'envoi par e-mail a échoué.');
  }
}

/* ---------- page operations ---------- */
/* Moving and deleting keep your annotations: they follow their pages. Rotating bakes them into the page. */
function moveOrder(n,sel,gap){
  const rest=[];for(let i=0;i<n;i++)if(!sel.includes(i))rest.push(i);
  const at=rest.filter(i=>i<gap).length;
  return rest.slice(0,at).concat(sel,rest.slice(at));
}
async function pageOp(kind,idxs,gap){
  if(!S.pdf)return;
  commitEdit();
  if(S.split)toggleSplit(false);
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être modifiés.',4500);return}
  const {PDFDocument,degrees}=PDFLib;
  const n=S.pages.length;
  const sel=(idxs&&idxs.length?[...idxs]:selIdx()).sort((a,b)=>a-b);
  let order=null,target=S.cur,newSel=null;
  if(kind==='del'){
    if(sel.length>=n){toast('Impossible de supprimer toutes les pages.');return}
    order=[];for(let i=0;i<n;i++)if(!sel.includes(i))order.push(i);
    target=Math.min(sel[0],order.length-1)+1;
  }else if(kind==='up'||kind==='down'||kind==='move'){
    let g=gap;
    if(kind==='up'){if(sel[0]<=0)return;g=sel[0]-1}
    else if(kind==='down'){if(sel[sel.length-1]>=n-1)return;g=Math.min(n,sel[sel.length-1]+2)}
    order=moveOrder(n,sel,g);
    if(order.every((v,i)=>v===i))return;
    const pos=new Map(order.map((o,i)=>[o,i]));
    newSel=sel.map(i=>pos.get(i));target=pos.get(sel[0])+1;
  }
  const _snap=pgSnap();
  busy(true,'Application…');
  try{
    if(order){
      const src=await PDFDocument.load(S.bytes.slice(0));
      const out=await PDFDocument.create();
      const cps=await out.copyPages(src,order);cps.forEach(p=>out.addPage(p));
      const saved=await out.save();
      const pos=new Map(order.map((o,i)=>[o,i]));
      const ann=S.annots.filter(a=>pos.has(a.n-1)).map(a=>({...a,n:pos.get(a.n-1)+1}));
      await loadBytes(new Uint8Array(saved),null,target,ann);
      S.thSel=new Set(newSel||[target-1]);
    }else if(kind==='blank'){
      const at=sel[sel.length-1];
      const doc=await PDFDocument.load(S.bytes.slice(0));
      const p=doc.getPage(Math.max(0,at)),sz=p.getSize();
      const np=doc.insertPage(at+1,[sz.width,sz.height]);np.setRotation(p.getRotation());
      const saved=await doc.save();
      const ann=S.annots.map(a=>a.n>at+1?{...a,n:a.n+1}:a);
      await loadBytes(new Uint8Array(saved),null,at+2,ann);
      S.thSel=new Set([at+1]);
    }else if(kind==='rotl'||kind==='rotr'){
      const doc=await PDFDocument.load(await buildPdf());
      for(const i of sel){
        const p=doc.getPage(i);
        p.setRotation(degrees(((p.getRotation().angle+(kind==='rotr'?90:-90))%360+360)%360));
      }
      const saved=await doc.save();
      await loadBytes(new Uint8Array(saved),null,S.cur,[]);
      S.thSel=new Set(sel);
    }else return;
    S.dirty=true;paintThumbSel();syncUi();
    const lab={del:sel.length>1?sel.length+' pages supprimées.':'Page supprimée.',up:'Page déplacée.',down:'Page déplacée.',move:'Page déplacée.',rotl:'Page pivotée.',rotr:'Page pivotée.',blank:'Page vierge ajoutée.',dup:'Page dupliquée.'}[kind];
    pgPush(_snap,lab||'Modification effectuée.');
  }catch(e){console.error(e);toast('Cette opération a échoué.')}
  finally{busy(false)}
}


/* a document whose sampled pages carry no text layer is a scan: offer the OCR button */
async function detectScanned(pdf){
  S.scanned=false;syncUi();
  try{
    const n=pdf.numPages,pick=[...new Set([1,Math.ceil(n/2),n])];
    let chars=0;
    for(const i of pick){const tc=await (await pdf.getPage(i)).getTextContent();for(const it of tc.items)chars+=(it.str||'').trim().length}
    if(S.pdf!==pdf)return;
    S.scanned=chars<15*pick.length;syncUi();
  }catch(e){console.error(e)}
}
$('#bOcr').onclick=()=>runOcr();
$('#zLbl').addEventListener('dblclick',()=>{if(S.pdf)pane2Active()?fitPage2():fitPage()});
/* ---------- OCR: reads the text of scanned pages (Tesseract, WebAssembly, fully on this device) ---------- */
let ocrWorker=null,ocrLangs='';
const ocrT=s=>(window.__tr?window.__tr(s):s);
function loadScriptOnce(src){
  return new Promise((res,rej)=>{const e=document.createElement('script');e.src=src;e.onload=res;e.onerror=()=>rej(new Error('cannot load '+src));document.head.append(e)});
}
async function ocrEngine(langs){
  if(!window.Tesseract)await loadScriptOnce('lib/ocr/tesseract.min.js');
  if(ocrWorker&&ocrLangs===langs)return ocrWorker;
  if(ocrWorker){try{await ocrWorker.terminate()}catch(e){}ocrWorker=null}
  const base=new URL('./lib/ocr',location.href).href;
  ocrWorker=await Tesseract.createWorker(langs,1,{workerPath:base+'/worker.min.js',corePath:base,langPath:base+'/lang',gzip:true,workerBlobURL:false,cacheMethod:'none'});
  ocrLangs=langs;return ocrWorker;
}
/* words (with their line) out of a Tesseract result, whatever the library version returns */
function ocrLines(data){
  const lines=[];
  if(data.blocks)for(const b of data.blocks)for(const pa of (b.paragraphs||[]))for(const l of (pa.lines||[]))lines.push(l);
  else if(data.lines)lines.push(...data.lines);
  return lines.map(l=>({bbox:l.bbox,words:(l.words||[]).filter(w=>w&&w.text&&w.text.trim()&&w.bbox&&(w.confidence===undefined||w.confidence>=25))})).filter(l=>l.words.length);
}

/* the OCR engine can be the phone/computer's own (Apple Vision, Google ML Kit, Windows OCR) or the built-in Tesseract */
const OCRPREF='letuspdf-ocr';
let ocrPref='auto';try{ocrPref=localStorage.getItem(OCRPREF)||'auto'}catch(e){}
if(!['auto','native','tess'].includes(ocrPref))ocrPref='auto';
const OCR_NAMES={vision:'Apple Vision',mlkit:'Google ML Kit',windows:'Windows OCR'};
const NATAPP=DESKTOP||!!window.__nativeOcr; /* application Windows / Mac / iPhone / Android : OCR de l'appareil uniquement */
function ocrOptionsHtml(){
  if(NATAPP)return window.__nativeOcr?'<option value="native">Détecté : '+(OCR_NAMES[window.__nativeOcr]||'OCR de l\'appareil')+'</option>':'<option value="auto">Aucun OCR détecté sur cet appareil</option>';
  return '<option value="auto">Automatique</option>'+(window.__nativeOcr?'<option value="native">'+(OCR_NAMES[window.__nativeOcr]||'Natif')+'</option>':'')+(DESKTOP?'':'<option value="tess">Intégré (Tesseract)</option>');
}
function fillOcrSelects(){
  for(const sel of $$('#ocrSel,#mOcr')){
    sel.innerHTML=ocrOptionsHtml();
    if(NATAPP){sel.disabled=true;continue}
    if(ocrPref==='native'&&!window.__nativeOcr)sel.value='auto';else sel.value=ocrPref;
  }
}
function setOcrPref(v){
  ocrPref=v;try{localStorage.setItem(OCRPREF,v)}catch(e){}
  for(const sel of $$('#ocrSel,#mOcr'))sel.value=v;
}
const ocrWait=new Map();let ocrSeq=0;
window.__nativeOcrResult=(id,json)=>{
  const w=ocrWait.get(id);if(!w)return;ocrWait.delete(id);clearTimeout(w.t);
  try{w.res(typeof json==='string'?JSON.parse(json):json)}catch(e){w.rej(e)}
};
function ocrEngineKind(){
  /* les applications (Windows, Mac, iPhone, Android) n'embarquent pas Tesseract : elles utilisent l'OCR de l'appareil */
  if(NATAPP)return window.__nativeOcr?'native':'none';
  let k=ocrPref;
  if(k==='native'&&!window.__nativeOcr)k='tess';
  if(k==='auto')k=window.__nativeOcr?'native':'tess';
  return k;
}
/* sends the page image to the device's own OCR; resolves with {lines:[{words:[{t,x0,y0,x1,y1}]}]} in image pixels */
async function nativeOcr(canvas,lang){
  const blob=await new Promise(res=>canvas.toBlob(res,'image/jpeg',0.92));
  if(!blob)throw new Error('no image');
  if(window.__nativeOcr==='windows'){
    const r=await fetch('/api/ocr?lang='+lang,{method:'POST',headers:{'X-LetUs':'1'},body:blob});
    if(!r.ok){let t='';try{t=(await r.text()).trim()}catch(e){}throw new Error('OCR Windows ('+r.status+') '+t.slice(0,400))}
    return JSON.parse((await r.text()).replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g,' '));
  }
  const b64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]);fr.onerror=rej;fr.readAsDataURL(blob)});
  return new Promise((res,rej)=>{
    const id='o'+(++ocrSeq);
    const t=setTimeout(()=>{ocrWait.delete(id);rej(new Error('timeout'))},180000);
    ocrWait.set(id,{res,rej,t});
    try{window.webkit.messageHandlers.letuspdf.postMessage({type:'ocr',id,b64,lang})}catch(e){ocrWait.delete(id);clearTimeout(t);rej(e)}
  });
}
function nativeLines(r){
  if(!r||r.error)throw new Error((r&&r.error)||'ocr failed');
  return (r.lines||[]).map(l=>{
    const words=(l.words||[]).filter(w=>w&&w.t&&String(w.t).trim()&&isFinite(w.x0+w.y0+w.x1+w.y1)).map(w=>({text:String(w.t),bbox:{x0:w.x0,y0:w.y0,x1:w.x1,y1:w.y1}}));
    if(!words.length)return null;
    const bb={x0:Math.min(...words.map(w=>w.bbox.x0)),y0:Math.min(...words.map(w=>w.bbox.y0)),x1:Math.max(...words.map(w=>w.bbox.x1)),y1:Math.max(...words.map(w=>w.bbox.y1))};
    return {bbox:bb,words};
  }).filter(Boolean);
}

/* OCR engine setting (Réglages) and detection of the desktop app's own OCR */
if($('#ocrSel')){
  fillOcrSelects();
  $('#ocrSel').onchange=e=>setOcrPref(e.target.value);
}
if(DESKTOP&&!window.__nativeOcr)fetch('/api/ocr?ping=1').then(r=>{if(r.ok){window.__nativeOcr='windows';fillOcrSelects()}}).catch(()=>{});
/* OCR helpers shared by the whole-document OCR and the OCR of one image */
function ocrState(){
  const engine=ocrEngineKind();
  if(engine==='none')return null;
  return {engine,w:null,uiFr:(window.__lang||'fr')==='fr',prog:''};
}
async function ocrCanvasLines(c,st){
  let lines=null;
  if(st.engine==='native'){
    try{lines=nativeLines(await nativeOcr(c,st.uiFr?'fr':'en'))}
    catch(e){console.error('native OCR failed',e);if(NATAPP)throw e;st.engine='tess'}
  }
  if(!lines){
    if(!st.w){busy(true,ocrT('Chargement du moteur OCR…'));st.w=await ocrEngine(st.uiFr?'fra+eng':'eng');busy(true,ocrT('Reconnaissance du texte…')+st.prog)}
    const {data}=await st.w.recognize(c,{},{blocks:true});
    lines=ocrLines(data);
  }
  return lines;
}
/* writes the recognised words as invisible text over the pages (results: [{idx,vp,lines}]) */
async function ocrEmbed(results,msg){
  busy(true,'Application…');
  const {PDFDocument,StandardFonts}=PDFLib;
  const doc=await PDFDocument.load(S.bytes.slice(0));
  const font=await doc.embedFont(StandardFonts.Helvetica);
  const okChars=new Set(font.getCharacterSet());
  const clean=t=>{let o='';for(const ch of t.normalize('NFKC')){if(okChars.has(ch.codePointAt(0)))o+=ch}return o};
  const L=PDFLib;
  for(const r of results){
    const page=doc.getPage(r.idx);
    const key=page.node.newFontDictionary(font.name,font.ref);
    const ops=[L.pushGraphicsState(),L.beginText(),L.setTextRenderingMode(3)];
    /* em size of the typical line on this page, used for lines too short to tell (a lone "." or "mm") */
    const ems=[];
    const info=r.lines.map(l=>{
      const txt=l.words.map(x=>x.text).join(' ');
      const asc=/[A-ZÀ-ÖØ-Þbdfhiklt0-9'"!?]/.test(txt),desc=/[gjpqyçÇ,;()\[\]{}\/|]/.test(txt);
      const H=l.bbox.y1-l.bbox.y0;
      const em=H/((asc?0.75:0.5)+(desc?0.22:0));
      if(asc&&desc&&l.words.length>1)ems.push(em);
      return {l,asc,desc,H,em};
    });
    ems.sort((a,b)=>a-b);const medEm=ems.length?ems[ems.length>>1]:null;
    for(const it of info){
      const {l}=it;
      let em=it.em;
      if(medEm&&(!(it.asc||it.desc)||it.H<medEm*0.5||em>medEm*2.2))em=medEm;
      if(!(em>2))continue;
      const base=l.bbox.y1-(it.desc?0.22*em:0);   /* baseline, canvas pixels */
      for(const wd of l.words){
        const t=clean(wd.text.trim());if(!t)continue;
        const bw=wd.bbox.x1-wd.bbox.x0;if(!(bw>1))continue;
        const p0=r.vp.convertToPdfPoint(wd.bbox.x0,base),p1=r.vp.convertToPdfPoint(wd.bbox.x1,base);
        const dx=p1[0]-p0[0],dy=p1[1]-p0[1],wlen=Math.hypot(dx,dy);if(!(wlen>0.5))continue;
        const size=em/r.vp.scale;
        const nat=font.widthOfTextAtSize(t,size);if(!(nat>0))continue;
        const a=Math.max(0.2,Math.min(4,wlen/nat));
        const cs=dx/wlen,sn=dy/wlen;
        ops.push(L.setFontAndSize(key,size),L.setTextMatrix(a*cs,a*sn,-sn,cs,p0[0],p0[1]),L.showText(font.encodeText(t)));
      }
    }
    ops.push(L.endText(),L.popGraphicsState());
    page.pushOperators(...ops);
  }
  const saved=await doc.save();
  await loadBytes(new Uint8Array(saved),null,S.cur,S.annots);
  S.dirty=true;syncUi();
  toast(msg,6000);
}
async function runOcr(){
  if(!S.pdf)return;
  commitEdit();
  if(!LOCAL){toast('La reconnaissance du texte n\'est pas disponible dans cette version.',4500);return}
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être modifiés.',4500);return}
  if(S.split)toggleSplit(false);
  busy(true,'Analyse…');
  try{
    const todo=[];
    for(const pg of S.pages){
      const g=await getGroups(pg);
      if(g.reduce((n,x)=>n+x.str.trim().length,0)<8)todo.push(pg.n-1);
    }
    if(!todo.length){busy(false);toast('Ce document contient déjà du texte : rien à reconnaître.',5000);return}
    const st=ocrState();
    if(!st){busy(false);toast('Aucun moteur de reconnaissance de texte n\'est disponible sur cet appareil.',6000);return}
    const results=[];let nWords=0;
    for(let k=0;k<todo.length;k++){
      busy(true,ocrT('Reconnaissance du texte…')+' '+(k+1)+'/'+todo.length);
      const pg=S.pages[todo[k]];
      let sc=2600/Math.max(pg.w,pg.h);sc=Math.max(1.5,Math.min(sc,6));
      const px=pg.w*pg.h*sc*sc;if(px>16e6)sc*=Math.sqrt(16e6/px);
      const vp=pg.proxy.getViewport({scale:sc});
      const c=document.createElement('canvas');c.width=Math.max(1,Math.floor(vp.width));c.height=Math.max(1,Math.floor(vp.height));
      const ctx=c.getContext('2d',{alpha:false});ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      await pg.proxy.render({canvasContext:ctx,viewport:vp}).promise;
      st.prog=' '+(k+1)+'/'+todo.length;
      const lines=await ocrCanvasLines(c,st);
      c.width=c.height=0;
      for(const l of lines)nWords+=l.words.length;
      results.push({idx:todo[k],vp,lines});
    }
    if(!nWords){busy(false);toast('Aucun texte n\'a pu être reconnu dans ce document.',5000);return}
    await ocrEmbed(results,'Reconnaissance terminée : le texte est maintenant sélectionnable, cherchable et modifiable.');
  }catch(e){console.error(e);toast('La reconnaissance du texte a échoué.'+(NATAPP&&e&&e.message?' '+e.message:''),NATAPP?15000:5000)}
  finally{busy(false)}
}

/* ---------- images of a page: find them, select one, read its text (OCR) ---------- */
/* rectangles (page units, top-left origin) of the bitmaps painted on a page, from the page's operator list */
function getImages(pg){
  if(pg.imgs)return Promise.resolve(pg.imgs);
  if(pg.imgp)return pg.imgp;
  pg.imgp=(async()=>{
    const out=[];
    try{
      const ol=await pg.proxy.getOperatorList(),O=pdfjsLib.OPS,T=pdfjsLib.Util.transform;
      let m=[1,0,0,1,0,0];const stack=[];
      for(let i=0;i<ol.fnArray.length;i++){
        const f=ol.fnArray[i],a=ol.argsArray[i];
        if(f===O.save)stack.push(m);
        else if(f===O.restore){if(stack.length)m=stack.pop()}
        else if(f===O.transform)m=T(m,a);
        else if(f===O.paintFormXObjectBegin){stack.push(m);if(a&&a[0])m=T(m,a[0])}
        else if(f===O.paintFormXObjectEnd){if(stack.length)m=stack.pop()}
        else if(f===O.paintImageXObject||f===O.paintInlineImageXObject||f===O.paintImageMaskXObject||f===O.paintJpegXObject){
          const t=T(pg.vp1.transform,m);
          const xs=[t[4],t[4]+t[0],t[4]+t[2],t[4]+t[0]+t[2]],ys=[t[5],t[5]+t[1],t[5]+t[3],t[5]+t[1]+t[3]];
          const x0=Math.max(0,Math.min(...xs)),x1=Math.min(pg.w,Math.max(...xs)),y0=Math.max(0,Math.min(...ys)),y1=Math.min(pg.h,Math.max(...ys));
          if(x1-x0>=20&&y1-y0>=20&&Number.isFinite(x0+x1+y0+y1))out.push({x:x0,y:y0,w:x1-x0,h:y1-y0});
        }
      }
    }catch(e){console.warn('images',e)}
    pg.imgs=out;return out;
  })();
  return pg.imgp;
}
/* the smallest image that contains the point (page units) */
function imageAt(pg,p){
  let best=null;
  for(const r of pg.imgs||[])if(p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h&&(!best||r.w*r.h<best.w*best.h))best=r;
  return best;
}
/* characters of native text inside a rectangle (page units), from the groups already read */
function textInRect(pg,r,groups){
  let n=0;for(const x of groups||pg.groups||[])if(x.x>=r.x-2&&x.x<=r.x+r.w+2&&x.y>=r.y-2&&x.y<=r.y+r.h+2)n+=x.str.trim().length;
  return n;
}
function clearImgSel(){for(const n of document.querySelectorAll('.imgsel'))n.remove()}
function showImgSel(pg,r){
  clearImgSel();
  const box=document.createElement('div');box.className='imgsel';
  Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
  const b=document.createElement('button');b.type='button';b.className='imgsel-b';b.textContent=ocrT('Reconnaître le texte (OCR)');
  b.addEventListener('pointerdown',e=>e.stopPropagation());
  b.addEventListener('click',e=>{e.stopPropagation();ocrRegion(pg,r)});
  box.append(b);pg.al.appendChild(box);
}
viewer.addEventListener('click',async e=>{
  if(!S.pdf||(S.tool!=='hand'&&S.tool!=='sel'))return;
  if(e.target.closest('.a,.lnkhit,.sigfld,.imgsel,input,button,textarea'))return;
  const sl=getSelection();if(sl&&!sl.isCollapsed)return;
  const pg=pageAtXY(e.clientX,e.clientY);
  if(!pg){clearImgSel();return}
  await getImages(pg);await getGroups(pg);
  const r=imageAt(pg,ptInPage(pg,e.clientX,e.clientY));
  if(r&&textInRect(pg,r)<8)showImgSel(pg,r);else clearImgSel();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearImgSel()});
/* reads the text of one image: it is added as invisible text over the image, so it can be selected, searched and edited */
async function ocrRegion(pg,r){
  if(!S.pdf)return;
  commitEdit();clearImgSel();
  if(!LOCAL){toast('La reconnaissance du texte n\'est pas disponible dans cette version.',4500);return}
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être modifiés.',4500);return}
  busy(true,'Analyse…');
  try{
    if(textInRect(pg,r,await getGroups(pg))>=8){busy(false);toast('Cette image contient déjà du texte sélectionnable.',5000);return}
    const st=ocrState();
    if(!st){busy(false);toast('Aucun moteur de reconnaissance de texte n\'est disponible sur cet appareil.',6000);return}
    busy(true,ocrT('Reconnaissance du texte…'));
    let sc=2600/Math.max(r.w,r.h);sc=Math.max(1.5,Math.min(sc,6));
    const px=r.w*r.h*sc*sc;if(px>16e6)sc*=Math.sqrt(16e6/px);
    const vp=pg.proxy.getViewport({scale:sc,offsetX:-r.x*sc,offsetY:-r.y*sc});
    const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(r.w*sc));c.height=Math.max(1,Math.ceil(r.h*sc));
    const ctx=c.getContext('2d',{alpha:false});ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
    await pg.proxy.render({canvasContext:ctx,viewport:vp}).promise;
    const lines=await ocrCanvasLines(c,st);
    c.width=c.height=0;
    let n=0;for(const l of lines)n+=l.words.length;
    if(!n){busy(false);toast('Aucun texte n\'a pu être reconnu dans cette image.',5000);return}
    await ocrEmbed([{idx:pg.n-1,vp,lines}],'Texte de l\'image reconnu : sélectionnez-le avec l\'outil Sélection ou modifiez-le avec l\'outil Modifier.');
  }catch(e){console.error(e);toast('La reconnaissance du texte a échoué.'+(NATAPP&&e&&e.message?' '+e.message:''),NATAPP?15000:5000)}
  finally{busy(false)}
}

/* ---------- fusion de PDF, copier / coller de pages entre onglets ---------- */
/* Inserts every page of another PDF (srcBytes) into the active document, so that the first inserted
   page ends up at 0-based index `at`. Annotations of the pages that get pushed down are renumbered. */
async function insertPagesFrom(srcBytes,at,verb){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être modifiés.',4500);return}
  if(S.split)toggleSplit(false);
  busy(true,'Fusion…');
  try{
    const {PDFDocument}=PDFLib;
    let src;
    try{src=await PDFDocument.load(srcBytes.slice(0))}
    catch(e){console.error(e);toast('Ce fichier n\'est pas un PDF valide, ou il est protégé par mot de passe.',5000);return}
    let liftedSrc=null;
    try{
      const tmp=await pdfjsLib.getDocument({data:srcBytes.slice(0),isEvalSupported:false,...PDFOPTS}).promise;
      try{liftedSrc=await liftAnnots(tmp,srcBytes)}finally{try{await tmp.destroy()}catch(e){}}
      if(liftedSrc)src=await PDFDocument.load(liftedSrc.bytes.slice(0));
    }catch(e){console.error(e);liftedSrc=null}
    const k=src.getPageCount();
    if(!k){toast('Ce PDF ne contient aucune page.');return}
    const _snap=pgSnap();
    const doc=await PDFDocument.load(S.bytes.slice(0));
    at=Math.max(0,Math.min(at,doc.getPageCount()));
    const cps=await doc.copyPages(src,src.getPageIndices());
    cps.forEach((p,j)=>doc.insertPage(at+j,p));
    const saved=await doc.save();
    const ann=S.annots.map(a=>a.n>at?{...a,n:a.n+k}:a);
    if(liftedSrc)for(const a of liftedSrc.annots)ann.push({...a,id:uid(),n:a.n+at});
    await loadBytes(new Uint8Array(saved),null,at+1,ann);
    S.thSel=new Set(Array.from({length:k},(_,j)=>at+j));
    S.dirty=true;paintThumbSel();syncUi();
    pgPush(_snap);
    toast(k+' page'+(k>1?'s ':' ')+(verb||'ajoutée')+(k>1?'s':'')+'.',3000);
  }catch(e){console.error(e);toast('Cette opération a échoué.')}
  finally{busy(false)}
}
/* Standard "Ouvrir" dialog, but the chosen PDF is only read, never opened as a tab. */
async function pickPdfBytes(){
  if(DESKTOP){
    const j=await (await fetch('/api/pickopen',{cache:'no-store'})).json();
    if(j.cancelled)return null;
    if(!j.token){toast('Impossible d\'ouvrir ce fichier.');return null}
    return {name:j.name,bytes:new Uint8Array(await (await fetch('/api/file/'+j.token)).arrayBuffer())};
  }
  if(window.showOpenFilePicker){
    try{
      const [h]=await window.showOpenFilePicker({multiple:false,types:[{description:'Document PDF',accept:{'application/pdf':['.pdf']}}]});
      const f=await h.getFile();
      return {name:f.name,bytes:new Uint8Array(await f.arrayBuffer())};
    }catch(e){
      if(e&&e.name==='AbortError')return null;
      console.warn('showOpenFilePicker indisponible ici, retour à la boîte de dialogue classique.',e);
    }
  }
  return new Promise(res=>{
    const i=$('#fMerge');
    i.onchange=async()=>{const f=i.files[0];i.value='';res(f?{name:f.name,bytes:new Uint8Array(await f.arrayBuffer())}:null)};
    i.click();
  });
}
async function mergePdf(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être modifiés.',4500);return}
  let f;
  try{f=await pickPdfBytes()}catch(e){console.error(e);toast('Impossible d\'ouvrir le sélecteur de fichier.');return}
  if(!f)return;
  if(!/pdf$/i.test(f.name)&&!(f.bytes[0]===0x25&&f.bytes[1]===0x50)){toast('Ce fichier n\'est pas un PDF.');return}
  await insertPagesFrom(f.bytes,S.pages.length,'ajoutée');
}
/* "Copier" keeps the selected pages (with their edits and annotations baked in) in memory, shared by all
   tabs; "Coller" inserts them after the selected page of whichever tab is active. */
async function copyPagesToClip(){
  if(!S.pdf)return;
  commitEdit();
  if(S.enc){toast('Les PDF protégés par mot de passe ne peuvent pas être copiés.',4500);return}
  const sel=selIdx();
  busy(true,'Copie…');
  try{
    const {PDFDocument}=PDFLib;
    const full=await PDFDocument.load(await buildPdf());
    const out=await PDFDocument.create();
    const cps=await out.copyPages(full,sel);cps.forEach(p=>out.addPage(p));
    pageClip={bytes:new Uint8Array(await out.save()),count:sel.length,from:S.name,pages:sel.map(i=>i+1)};
    syncUi();
    toast((sel.length>1?sel.length+' pages copiées':'Page '+(sel[0]+1)+' copiée')+'. Ouvrez l\'autre document puis cliquez sur « Coller ».',4000);
  }catch(e){console.error(e);toast('La copie a échoué.')}
  finally{busy(false)}
}
async function pastePages(){
  if(!S.pdf)return;
  if(!pageClip){toast('Aucune page copiée : utilisez d\'abord « Copier » sur une page.');return}
  const sel=selIdx();
  await insertPagesFrom(pageClip.bytes,sel[sel.length-1]+1,'collée');
}
$('#bMerge').onclick=()=>mergePdf();
$('#bCopyPg').onclick=()=>copyPagesToClip();
$('#bPastePg').onclick=()=>pastePages();

/* ---------- touch screens: pinch to zoom ---------- */
/* iOS Safari zooms the whole page on pinch (and on double-tap) whatever the viewport says: cancel it,
   the document is zoomed by the handler below and the bars never move */
for(const t of ['gesturestart','gesturechange','gestureend'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||(e.scale&&e.scale!==1))e.preventDefault()},{passive:false});
(function(){
  let d0=0,z0=1,on=false,fx=0,fy=0;
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1;
  const mid=t=>{const r=viewer.getBoundingClientRect();return[(t[0].clientX+t[1].clientX)/2-r.left,(t[0].clientY+t[1].clientY)/2-r.top]};
  /* the point of the document between the two fingers stays between them while zooming */
  viewer.addEventListener('touchstart',e=>{if(e.touches.length===2&&S.pages.length){
    d0=dist(e.touches);z0=S.zoom;on=true;
    const[ox,oy]=mid(e.touches);fx=(viewer.scrollLeft+ox)/(viewer.scrollWidth||1);fy=(viewer.scrollTop+oy)/(viewer.scrollHeight||1);
  }},{passive:true});
  viewer.addEventListener('touchmove',e=>{if(!on||e.touches.length!==2)return;e.preventDefault();
    setZoom(z0*dist(e.touches)/d0,true);
    const[ox,oy]=mid(e.touches);viewer.scrollLeft=fx*viewer.scrollWidth-ox;viewer.scrollTop=fy*viewer.scrollHeight-oy;
  },{passive:false});
  const end=e=>{if(e.touches.length<2)on=false};
  viewer.addEventListener('touchend',end,{passive:true});viewer.addEventListener('touchcancel',end,{passive:true});
})();

/* ---------- installable web app (PWA): offline, "open with / share to", install hint ---------- */
if(PWA){
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('service worker',e));
  /* Android: "Partager > Let Us PDF" posts the file to the service worker, which parks it in a cache and
     reloads the page with ?shared=N so it can be opened here */
  (async()=>{
    const m=/[?&]shared=(\d+)/.exec(location.search);if(!m)return;
    try{
      history.replaceState(null,'',location.pathname);
      const c=await caches.open('letuspdf-share');
      const keys=await c.keys();
      for(const rq of keys){
        const r=await c.match(rq);if(!r)continue;
        const name=decodeURIComponent(r.headers.get('X-Name')||'document.pdf');
        const b=await r.blob();await c.delete(rq);
        await tryOpen(new File([b],name,{type:'application/pdf'}));
      }
    }catch(e){console.error(e)}
  })();
  /* desktop / Android Chrome: PDF opened with the installed app */
  if('launchQueue' in window)launchQueue.setConsumer(async p=>{
    for(const h of (p&&p.files)||[]){try{await tryOpen(await h.getFile(),h)}catch(e){console.error(e)}}
  });
  /* iPhone app: PDF handed over by iOS ("Ouvrir avec", Fichiers, Mail…) */
  window.__nativeOpen=async(name,b64,path)=>{try{const b=await (await fetch('data:application/pdf;base64,'+b64)).blob();await tryOpen(new File([b],name||'document.pdf',{type:'application/pdf'}),path?'native:'+path:undefined)}catch(e){console.error(e);toast('Impossible d\u2019ouvrir ce fichier.')}};
  /* iPhone / iPad: no install prompt exists, so show how once */
  try{
    const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    const standalone=navigator.standalone||(matchMedia&&matchMedia('(display-mode:standalone)').matches);
    if(ios&&!standalone&&!NATIVE&&!localStorage.getItem('letus-ios-hint')){
      const d=document.createElement('div');d.className='ioshint';
      d.innerHTML='<span>Pour installer : touchez <b>Partager</b> puis <b>Sur l’écran d’accueil</b>.</span><button class="btn">OK</button>';
      d.querySelector('button').onclick=()=>{d.remove();try{localStorage.setItem('letus-ios-hint','1')}catch(e){}};
      document.body.append(d);
    }
  }catch(e){}
}

/* ---------- phone layout: header, bottom tool bar and "Plus" sheet (installed web app, small touch screen) ---------- */
if(PWA){
  const root=document.documentElement,mq=matchMedia('(pointer:coarse) and (max-width:700px),(pointer:coarse) and (max-height:500px)');
  const setPhone=()=>root.classList.toggle('phone',mq.matches);
  setPhone();(mq.addEventListener?mq.addEventListener('change',setPhone):mq.addListener(setPhone));
  $$('#mhead [data-i],#mbar [data-i]').forEach(e=>{e.innerHTML=ICONS[e.dataset.i]||''});
  {const hv=$('#homeVer');if(hv)hv.textContent='Let Us PDF · '+APP_VER}
  /* iOS keyboard: it overlays the fixed layout, so lift floating panels above it */
  const vv=window.visualViewport;
  const isEd=e=>e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))&&!e.closest('#modal,#modal2,#modal3,#modal4,#msheet');
  const kbSync=()=>{
    const hh=$('#mhead').getBoundingClientRect().bottom;root.style.setProperty('--hh',Math.round(hh)+'px');const vt=vv?Math.max(0,vv.offsetTop):0;root.style.setProperty('--ptop',Math.round(Math.max(hh,vt)+6)+'px');
    const kb=vv?Math.max(0,Math.round(window.innerHeight-vv.height-vv.offsetTop)):0;
    root.style.setProperty('--kb',kb+'px');
    root.style.setProperty('--vvt',(vv?Math.max(0,Math.round(vv.offsetTop)):0)+'px');root.style.setProperty('--vvh',(vv?Math.round(vv.height):window.innerHeight)+'px');
    root.style.setProperty('--pbot',(kb>80?kb+56:70)+'px');
    root.classList.toggle('kb',kb>80||isEd(document.activeElement));
    if(window.scrollY)window.scrollTo(0,0);
  };
  let rvT;const revSoon=()=>{clearTimeout(rvT);rvT=setTimeout(()=>{try{revealEdit()}catch(_){}},140)};
  if(vv){vv.addEventListener('resize',()=>{kbSync();revSoon()});vv.addEventListener('scroll',kbSync)}
  document.addEventListener('focusin',e=>{if(isEd(e.target)){const t=$('#toast');if(t)t.hidden=true}kbSync();setTimeout(()=>{kbSync();revealEdit()},450)});
  document.addEventListener('focusout',()=>setTimeout(kbSync,150));
  /* phone: the page list is a drawer over the document; a tap on the document closes it */
  viewer.addEventListener('pointerdown',()=>{if(root.classList.contains('phone')&&S.thumbsOpen){S.thumbsOpen=false;$('#thumbs').hidden=true;$('#bThumbs').classList.remove('on')}},true);
  /* tapping outside an edited field: drop its focus first (a focused element that gets removed never fires blur on iOS, which left the app stuck in "keyboard" layout) */
  document.addEventListener('pointerdown',e=>{const a=document.activeElement;if(a&&isEd(a)&&!a.contains(e.target)&&a.closest('.note-pop')&&e.target.closest&&e.target.closest('#pages')&&!e.target.closest('.note-pop'))a.blur();setTimeout(kbSync,60);setTimeout(kbSync,350)},true);
  /* keep the text being edited visible between the floating tool panel (top) and the keyboard */
  /* floating "Aa" button + options panel: placed on the side opposite to the text being edited */
  const fmtEl=()=>{const a=document.activeElement;if(a&&a.isContentEditable)return a;return document.querySelector('#pages .a.sel,#pages .a-edit.sel')};
  function placeFmt(){
    const el=fmtEl(),top=vv?vv.offsetTop:0,h=vv?vv.height:innerHeight;
    let atTop=false;
    if(el){const r=el.getBoundingClientRect();atTop=(r.top+r.height/2)>(top+h/2)}
    root.classList.toggle('fmtTop',atTop);root.classList.toggle('fmtBot',!atTop);
  }
  function revealEdit(){
    const ae=document.activeElement;if(!ae||!isEd(ae))return;
    const isCE=ae.isContentEditable,np=!isCE&&ae.closest&&ae.closest('#pages');
    if(!isCE&&!np)return;
    const el=isCE?ae:(ae.closest('.note-pop')||ae);
    if(isCE)placeFmt();
    const pb=$('#propbar'),v=$('#viewer');
    let top=$('#mhead').getBoundingClientRect().bottom+10,bot=(vv?vv.offsetTop+vv.height:innerHeight)-60;
    if(isCE&&root.classList.contains('fmt')){const r=pb.getBoundingClientRect();if(root.classList.contains('fmtTop'))top=Math.max(top,r.bottom+10);else bot=Math.min(bot,r.top-10)}
    if(!isCE&&root.classList.contains('kb')&&!pb.hidden&&!root.classList.contains('tx'))top=Math.max(top,pb.getBoundingClientRect().bottom+8);
    const r=el.getBoundingClientRect();
    if(r.top<top)v.scrollTop-=top-r.top;else if(r.bottom>bot)v.scrollTop+=Math.min(r.bottom-bot,r.top-top);
    if(!isCE){const vr=v.getBoundingClientRect();if(r.left<vr.left+4)v.scrollLeft-=vr.left+4-r.left;else if(r.right>vr.right-4)v.scrollLeft+=Math.min(r.right-vr.right+4,r.left-vr.left-4);return}
    const sel=getSelection();
    if(sel.rangeCount){const cr=sel.getRangeAt(0).getClientRects()[0];const vr=v.getBoundingClientRect();
      if(cr&&cr.height){if(cr.left<vr.left+12)v.scrollLeft-=vr.left+12-cr.left;else if(cr.right>vr.right-12)v.scrollLeft+=cr.right-vr.right+12}}
  }
  const txSync=()=>{const pb=$('#propbar'),tx=!!pb.querySelector('[data-k="kind"]')&&!pb.hidden;root.classList.toggle('tx',tx);if(!tx)root.classList.remove('fmt');else if(!root.classList.contains('fmtTop')&&!root.classList.contains('fmtBot'))placeFmt()};
  new MutationObserver(txSync).observe($('#propbar'),{childList:true,attributes:true,attributeFilter:['hidden']});
  const fb=$('#mFmt');
  ['mousedown','pointerdown'].forEach(ev=>fb.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
  fb.onclick=()=>{const on=!root.classList.contains('fmt');if(on)placeFmt();root.classList.toggle('fmt',on);if(on)setTimeout(revealEdit,60)};
  kbSync();
  favLoad().then(()=>renderProps(false));
  const q=sel=>document.querySelector(sel);
  const click=sel=>{const e=q(sel);if(e&&!e.disabled)e.click()};
  $('#mSave').onclick=()=>click('#bSave');
  $('#mSign').onclick=()=>click('#bSign');
  $$('#mbar [data-mt]').forEach(b=>b.onclick=()=>click('[data-tool="'+b.dataset.mt+'"]'));
  /* sheet content: [icon, label, selector of the existing control, keep the sheet open] */
  const TABS={
    'Outils':[['search','Rechercher','#bSearch'],['undo','Annuler','#bUndo',1],['redo','Rétablir','#bRedo',1],['pen','Stylo','[data-tool="pen"]'],['hl','Surligner / souligner / barrer','[data-tool="hl"]'],['sign','Signature','#bSign'],['image','Image','[data-tool="image"]'],['stamp','Tampon','#bStamp'],['rect','Rectangle','[data-tool="rect"]'],['link','Lien','[data-tool="link"]'],['note','Note','[data-tool="note"]'],['shot','Capture','[data-tool="shot"]'],['font','Polices','#bFonts']],
    'Pages':[['blank','Page vide','#bBlank'],['rotl','Pivoter à gauche','#bRotL',1],['rotr','Pivoter à droite','#bRotR',1],['mvup','Monter','#bMvUp',1],['mvdn','Descendre','#bMvDn',1],['dup','Copier','#bCopyPg',1],['paste','Coller','#bPastePg'],['trash','Supprimer','#bDelPg'],['sidebar','Miniatures','#bThumbs']],
    'Fichier':[['open','Ouvrir un PDF','#bOpen2'],['image','Photo → texte (OCR)','#bPhoto2'],['merge','Fusionner','#bMerge'],['saveas','Enregistrer sous','#bSaveAs'],['print','Imprimer','#bPrint'],['special','Envoyer par email','[data-sp="email"]'],['special','Extraire les images (zip)','[data-sp="extimg"]'],['special','Invoice → CN','[data-sp="cn"]'],['special','Reconnaître le texte (OCR)','#bOcr']],
    'Affichage':[]
  };
  let tab='Outils',sheetOpen=false;
  const tabItems=()=>TABS[tab].filter(it=>cnOn()||it[2]!=='[data-sp="cn"]');
  const sheet=$('#msheet');
  const close=()=>{sheet.hidden=true;sheetOpen=false};
  const toolOn=sel=>{const e=q(sel);return !!(e&&e.classList.contains('on'))};

  function drawSheet(){
    $('#mTabs').innerHTML=Object.keys(TABS).map(t=>'<button data-t="'+t+'"'+(t===tab?' class="on"':'')+'>'+t+'</button>').join('');
    const body=$('#mBody');
    if(tab==='Affichage'){
      body.innerHTML='<div class="mzoom"><button class="btn" id="zM" aria-label="Zoom arrière">'+ICONS.minus+'</button><span class="zl" id="zL"></span><button class="btn" id="zP" aria-label="Zoom avant">'+ICONS.plus+'</button></div>'
        +'<div class="mgrid"><button id="zFit">'+ICONS.doc+'Ajuster à la page</button></div>'
        +'<div class="mrow"><label for="mPg">Aller à la page</label><input class="inp num" id="mPg" inputmode="numeric" style="width:84px"><span class="lbl" id="mPgT"></span></div>'
        +'<div class="mrow"><label for="mTh">Thème</label><select class="inp" id="mTh"><option value="auto">Automatique</option><option value="light">Clair</option><option value="dark">Sombre</option></select></div>'
        +'<div class="mrow"><label for="mOcr">Moteur OCR</label><select class="inp" id="mOcr"></select></div>'
        +'<div class="mgrid" style="grid-template-columns:1fr"><button id="mAboutB">'+ICONS.doc+'À propos, confidentialité et licences</button></div>';
      $('#mAboutB').onclick=()=>{close();showAbout()};
      fillOcrSelects();$('#mOcr').onchange=e=>setOcrPref(e.target.value);
      $('#zM').onclick=()=>click('#bZout');$('#zP').onclick=()=>click('#bZin');
      $('#zFit').onclick=()=>{click('#bFitP')};
      const pg=$('#mPg');pg.value=$('#pgIn').value;$('#mPgT').textContent=$('#pgTot').textContent;
      pg.onchange=()=>{const t=$('#pgIn');t.value=pg.value;t.dispatchEvent(new Event('change',{bubbles:true}));t.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))};
      const th=$('#mTh');th.value=$('#themeSel').value;th.onchange=()=>{const t=$('#themeSel');t.value=th.value;t.dispatchEvent(new Event('change',{bubbles:true}))};
      syncSheet();return;
    }
    body.innerHTML='<div class="mgrid">'+tabItems().map((it,i)=>'<button data-i2="'+i+'">'+(ICONS[it[0]]||'')+it[1]+'</button>').join('')+'</div>';
    syncSheet();
  }
  function syncSheet(){
    if(!sheetOpen)return;
    if(tab==='Affichage'){const z=$('#zL');if(z)z.textContent=$('#zLbl').textContent;return}
    $$('#mBody [data-i2]').forEach(b=>{
      const it=tabItems()[+b.dataset.i2],e=q(it[2]);
      b.disabled=!e||e.disabled;b.classList.toggle('on',it[2].indexOf('data-tool')>0&&toolOn(it[2]));
    });
  }
  $('#mTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;drawSheet()});
  $('#mBody').addEventListener('click',e=>{
    const b=e.target.closest('[data-i2]');if(!b)return;
    const it=tabItems()[+b.dataset.i2];if(!it[3])close();
    click(it[2]);setTimeout(syncSheet,80);
  });
  const open=t=>{tab=t||tab;sheetOpen=true;sheet.hidden=false;drawSheet()};
  $('#mMore').onclick=()=>open('Outils');
  /* home: a shortcut in the header to open another PDF (or switch / close the open documents) */
  const mh=$('#mHome');mh.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>';
  const home=document.createElement('div');home.id='mhome';home.hidden=true;document.body.append(home);
  const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function drawHome(){
    const items=S.tabs.map((t,i)=>{const d=i===S.ti?S:t.snap;return {i,name:d.name,dirty:d.dirty}});
    home.innerHTML='<h1>Let Us PDF</h1><p>Ouvrez un PDF pour le lire et le modifier. Rien n\u2019est envoy\u00e9 : tout reste sur votre appareil.</p>'
      +'<button class="btn primary big" id="hOpen">'+ICONS.open+'Choisir un PDF</button>'
      +'<button class="btn big" id="hPhoto">'+ICONS.image+'Photo ou scan (OCR)</button>'
      +(items.length?'<h2>Documents ouverts</h2>'+items.map(x=>'<div class="doc'+(x.i===S.ti?' on':'')+'"><button class="nm" data-s="'+x.i+'">'+esc(x.name)+(x.dirty?' \u2022':'')+'.pdf</button><button class="x" data-c="'+x.i+'" aria-label="Fermer ce document">\u00d7</button></div>').join(''):'')
      +(items.length?'<div class="back"><button class="btn big" id="hBack">Retour au document</button></div>':'');
  }
  const closeHome=()=>{home.hidden=true};
  const openHome=()=>{drawHome();home.hidden=false};
  mh.onclick=openHome;
  home.addEventListener('click',e=>{
    if(e.target.closest('#hBack')){closeHome();return}
    if(e.target.closest('#hOpen')){closeHome();$('#bOpen2').click();return}
    if(e.target.closest('#hPhoto')){closeHome();pickPhoto(false);return}
    const s=e.target.closest('[data-s]');if(s){switchTab(+s.dataset.s);closeHome();return}
    const c=e.target.closest('[data-c]');if(c){closeTab(+c.dataset.c).then(()=>{if(!S.pdf)closeHome();else drawHome()});return}
  });
  $('#mTitleBtn').onclick=()=>open('Pages');$('#mPgBtn').onclick=()=>open('Affichage');
  sheet.querySelector('.mback').onclick=close;
  /* swipe the sheet down to close */
  let y0=null;const pnl=sheet.querySelector('.mpanel');
  pnl.addEventListener('touchstart',e=>{if(e.target.closest('#mBody')&&$('#mBody').scrollTop>0)return;y0=e.touches[0].clientY},{passive:true});
  pnl.addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70)close();y0=null},{passive:true});
  /* keep header / bar in step with the (hidden) desktop controls */
  setInterval(()=>{
    if(!root.classList.contains('phone'))return;
    kbSync();
    const on=t=>toolOn('[data-tool="'+t+'"]');
    $$('#mbar [data-mt]').forEach(b=>b.classList.toggle('on',on(b.dataset.mt)));
    const more=!['sel','edit','text'].some(on);$('#mMore').classList.toggle('on',more||sheetOpen);
    for(const [a,b2] of [['#mSave','#bSave'],['#mSign','#bSign']])q(a).disabled=!!q(b2).disabled;
    const tx=!!q('#propbar [data-k="kind"]')&&!q('#propbar').hidden;root.classList.toggle('tx',tx);if(!tx)root.classList.remove('fmt');else if(!root.classList.contains('fmtTop')&&!root.classList.contains('fmtBot'))placeFmt();
    const has=S.pdf;mh.hidden=!has;$('#mhead').classList.toggle('nodoc',!has);if(!has&&!home.hidden)closeHome();
    $('#mTitle').textContent=has?(S.name||'Document')+(S.dirty?' •':''):'Let Us PDF';
    $('#mSub').textContent=has?$('#pgIn').value+' '+$('#pgTot').textContent:'—';
    syncSheet();
  },250);
}
/* =====================================================================================================
   v70 : reprise de lecture, documents récents sur l'accueil, récupération après plantage,
   taille de l'interface, aide-mémoire des raccourcis, accessibilité clavier
   ===================================================================================================== */
const MACOS=/Mac|iPhone|iPad/.test(navigator.platform||'')||NATFILES;
const MODK=MACOS?'⌘':'Ctrl+';

/* ---- reprise : on retient la dernière page lue de chaque document ---- */
const POSKEY='lup-pos';
const posStore={get(){try{return JSON.parse(localStorage.getItem(POSKEY)||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem(POSKEY,JSON.stringify(v))}catch(e){}}};
let posTimer=0;
function savePos(){
  clearTimeout(posTimer);
  posTimer=setTimeout(()=>{
    if(!S.pdf||!S.name||!S.pages.length)return;
    const m=posStore.get();
    if(S.cur<=1)delete m[S.name];else m[S.name]={p:S.cur,n:S.pages.length,t:Date.now()};
    const keys=Object.keys(m);
    if(keys.length>60){keys.sort((a,b)=>m[a].t-m[b].t).slice(0,keys.length-60).forEach(k=>delete m[k])}
    posStore.set(m);
  },700);
}
function resumePos(name){
  const e=posStore.get()[name];
  if(!e||!S.pdf||e.p<2||e.p>S.pages.length||e.n!==S.pages.length)return;
  goto(e.p);
  toast('Reprise à la page '+e.p+'.',6000,{label:'Revenir au début',fn:()=>goto(1)});
}
{const _setCur=setCur;setCur=function(n){_setCur(n);savePos()}}

/* ---- accueil : documents récents ---- */
let homeRecBusy=false,homeRecSig='';
async function renderHomeRecent(){
  const box=$('#homeRecent');if(!box||S.pdf||homeRecBusy)return;
  homeRecBusy=true;
  try{
    const list=(await getRecent()).filter(e=>e.token||e.path||e.handle).slice(0,4);
    const pos=posStore.get();
    const sig=list.map(e=>e.name).join('|');
    if(sig===homeRecSig&&box.childElementCount)return;homeRecSig=sig;
    box.textContent='';box.hidden=!list.length;
    if(!list.length)return;
    const t=document.createElement('div');t.className='hrt';t.textContent='Documents récents';box.append(t);
    list.forEach(en=>{
      const b=document.createElement('button');b.type='button';b.className='hrow';
      const base=en.name.replace(/\.pdf$/i,'');
      const nm=document.createElement('span');nm.className='hn';nm.textContent=en.name;b.title=en.name+(en.path?'\n'+en.path:'');
      const p=pos[base];const sub=document.createElement('span');sub.className='hs';
      sub.textContent=p?'Reprendre à la page '+p.p+' / '+p.n:'Ouvrir';
      b.append(nm,sub);b.onclick=()=>openRecentEntry(en);box.append(b);
    });
  }catch(e){console.warn(e)}finally{homeRecBusy=false}
}

/* ---- récupération après plantage : copie de secours des documents modifiés ---- */
const SESS=Math.random().toString(36).slice(2);
const recov={
  db:null,
  open(){return this.db||(this.db=new Promise((res,rej)=>{
    if(!window.indexedDB){rej(new Error('no idb'));return}
    const r=indexedDB.open('letuspdf-recovery',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('docs');
    r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);
  }))},
  async tx(mode,fn){
    const db=await this.open();
    return new Promise((res,rej)=>{
      const tx=db.transaction('docs',mode);let out;
      const rq=fn(tx.objectStore('docs'));if(rq)rq.onsuccess=()=>{out=rq.result};
      tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error);
    });
  },
  put(k,v){return this.tx('readwrite',st=>st.put(v,k))},
  del(k){return this.tx('readwrite',st=>st.delete(k))},
  get(k){return this.tx('readonly',st=>st.get(k))},
  keys(){return this.tx('readonly',st=>st.getAllKeys())}
};
const recovMine=new Map(); /* tab id -> révision écrite */
let recovBusy=false,recovReady=false;
const docRev=()=>S.hi+'|'+S.hist.length+'|'+(S.hist[S.hi]||'').length+'|'+S.pages.length+'|'+(S.bytes?S.bytes.length:0);
async function recovTick(force){
  if(!recovReady||recovBusy)return;
  recovBusy=true;
  try{
    await recov.put('hb:'+SESS,Date.now());
    const ids=new Set((S.tabs||[]).map(t=>t.id));
    /* documents enregistrés ou fermés : la copie de secours n'a plus lieu d'être */
    for(const id of [...recovMine.keys()]){
      const i=(S.tabs||[]).findIndex(t=>t.id===id);
      const clean=i<0||!((i===S.ti?S:S.tabs[i].snap)||{}).dirty;
      if(clean){await recov.del(id);recovMine.delete(id)}
    }
    const t=S.tabs&&S.tabs[S.ti];
    if(t&&S.pdf&&S.dirty&&!S.enc&&!S.editing&&S.bytes&&S.bytes.length<60*1048576){
      const rev=docRev();
      if(force||recovMine.get(t.id)!==rev){
        const bytes=await buildPdf();
        await recov.put(t.id,{name:S.name,bytes,t:Date.now(),sess:SESS});
        recovMine.set(t.id,rev);
      }
    }
  }catch(e){console.warn('recovery',e)}
  finally{recovBusy=false}
}
async function recovStart(){
  try{
    const keys=await recov.keys();
    const now=Date.now();
    const alive=new Set();
    for(const k of keys)if(String(k).startsWith('hb:')){const ts=await recov.get(k);if(now-ts<90000)alive.add(String(k).slice(3));else await recov.del(k)}
    const found=[];
    for(const k of keys){
      if(String(k).startsWith('hb:'))continue;
      const v=await recov.get(k);
      if(!v||!v.bytes){await recov.del(k);continue}
      if(alive.has(v.sess))continue; /* appartient à une autre fenêtre encore ouverte */
      found.push({k,v});
    }
    if(found.length){
      const when=ts=>new Date(ts).toLocaleString((window.__lang||'fr')==='fr'?'fr-FR':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
      const esc2=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      const c=await sgDialog('Restaurer le travail non enregistré ?','<p style="margin:0 0 8px">L\'application s\'est fermée avant l\'enregistrement de :</p><ul style="margin:0;padding-left:18px">'
        +found.map(f=>'<li><b>'+esc2(f.v.name)+'</b> <small style="opacity:.7">— '+when(f.v.t)+'</small></li>').join('')+'</ul>',
        [{id:'ok',label:'Restaurer',primary:true},{id:'no',label:'Supprimer ces copies'},{id:'cancel',label:'Plus tard'}]);
      if(c==='ok'){
        for(const f of found){
          await openFile(new File([f.v.bytes],f.v.name+'.pdf',{type:'application/pdf'}),null,true);
          if(S.pdf){S.dirty=true;syncUi();renderTabs()}
          await recov.del(f.k);
        }
        toast('Documents restaurés : pensez à les enregistrer.',6000);
      }else if(c==='no'){for(const f of found)await recov.del(f.k)}
    }
  }catch(e){console.warn('recovery start',e)}
  recovReady=true;
  setInterval(()=>recovTick(false),15000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')recovTick(false)});
  window.addEventListener('pagehide',()=>recovTick(false));
}
window.__recov=recovTick;

/* ---- taille de l'interface (accessibilité) ---- */
const UIKEY='lup-ui-size';
function applyUiSize(v){
  v=parseFloat(v)||1;
  document.documentElement.style.setProperty('--ui',String(v));
  document.documentElement.classList.toggle('uibig',v>1);
}
try{applyUiSize(localStorage.getItem(UIKEY)||'1')}catch(e){}
{
  const sel=$('#sizeSel');
  if(sel){try{sel.value=localStorage.getItem(UIKEY)||'1'}catch(e){}
    sel.onchange=()=>{applyUiSize(sel.value);try{localStorage.setItem(UIKEY,sel.value)}catch(e){}}}
}

/* ---- aide-mémoire des raccourcis (mêmes touches sur Mac et Windows : ⌘ ↔ Ctrl) ---- */
function showShortcuts(){
  const M=MODK;
  const g=[
    ['Fichier',[['Enregistrer',M+'S'],['Enregistrer sous…',M+(MACOS?'⇧S':'Maj+S')],['Imprimer',M+'P']]],
    ['Édition',[['Annuler',M+'Z'],['Rétablir',M+(MACOS?'⇧Z':'Y')],['Rechercher',M+'F'],['Rechercher et remplacer',M+'H']]],
    ['Affichage',[['Zoom avant / arrière',M+'+  /  '+M+'−'],['Ajuster à la page',M+'0'],['Page précédente / suivante','PgUp / PgDn']]],
    ['Outils (touche seule)',[['Sélection / Main','V / M'],['Texte / Modifier','T / E'],['Image / Lien / Note','I / L / N'],['Surligner / Rectangle / Stylo','H / R / P'],['Capture','C']]],
    ['Annotations',[['Supprimer','Suppr / ⌫'],['Déplacer (par 10)','Flèches (+ Maj)'],['Quitter l\'outil','Échap']]],
    ['Aide',[['Afficher cette aide','F1  ou  '+M+'/']]]
  ];
  const kbd=x=>'<kbd style="font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;background:var(--panel2);border:1px solid var(--line);border-radius:5px;padding:1px 6px;white-space:nowrap">'+x+'</kbd>';
  const html='<div style="max-height:60vh;overflow:auto">'+g.map(([t,rows])=>'<div style="font-weight:600;margin:10px 0 4px">'+t+'</div>'
    +rows.map(([a,k])=>'<div style="display:flex;justify-content:space-between;gap:12px;padding:3px 0"><span>'+a+'</span>'+kbd(k)+'</div>').join('')).join('')+'</div>';
  return sgDialog('Raccourcis clavier',html,[{id:'cancel',label:'Fermer',primary:true}]);
}
document.addEventListener('keydown',e=>{
  if(e.key==='F1'||((e.ctrlKey||e.metaKey)&&e.key==='/')){e.preventDefault();showShortcuts()}
});
$('#setKeys')&&($('#setKeys').onclick=()=>{closeSet();showShortcuts()});

/* ---- cohérence Mac / Windows : les infobulles disent ⌘ sur Mac ---- */
function macifyTitles(root){
  if(!MACOS)return;
  (root||document).querySelectorAll('[title*="Ctrl+"]').forEach(el=>{
    el.title=el.title.replace(/Ctrl\+Maj\+/g,'⇧⌘').replace(/Ctrl\+Shift\+/g,'⇧⌘').replace(/Ctrl\+/g,'⌘');
  });
}
macifyTitles();

/* ---- accessibilité clavier : onglets atteignables, fenêtres qui piègent le focus ---- */
$('#tabs').addEventListener('keydown',e=>{
  const t=e.target.closest('.tab');if(!t)return;
  if(e.key==='Enter'||e.key===' '){if(e.target.closest('.x'))return;e.preventDefault();t.click()}
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    const l=[...$('#tabs').querySelectorAll('.tab')],i=l.indexOf(t),n=l[i+(e.key==='ArrowRight'?1:-1)];
    if(n){e.preventDefault();n.focus()}
  }
});
const FOCUSABLE='button:not([disabled]),[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const m=[...document.querySelectorAll('[id^="modal"]')].filter(x=>!x.hidden&&x.offsetParent!==null).pop();
  if(!m)return;
  const f=[...m.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent!==null);
  if(!f.length)return;
  const a=document.activeElement;
  if(!m.contains(a)){e.preventDefault();f[0].focus();return}
  if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}
  else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}
});
{
  const lastFocus=new WeakMap();
  const mo=new MutationObserver(ms=>{
    for(const mu of ms){
      const m=mu.target;if(!/^modal/.test(m.id||''))continue;
      if(!m.hidden){
        lastFocus.set(m,document.activeElement);
        m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
        const h=m.querySelector('h2');if(h&&!m.getAttribute('aria-label'))m.setAttribute('aria-label',h.textContent);
        setTimeout(()=>{
          if(m.hidden||m.contains(document.activeElement))return;
          const f=m.querySelector('input:not([type=hidden]),select,textarea')||m.querySelector('.btn.primary,button');
          if(f)f.focus();
        },40);
      }else{
        const p=lastFocus.get(m);lastFocus.delete(m);
        if(p&&p.focus&&document.contains(p))try{p.focus({preventScroll:true})}catch(_){}
      }
    }
  });
  document.querySelectorAll('[id^="modal"]').forEach(m=>mo.observe(m,{attributes:true,attributeFilter:['hidden']}));
}
{const b=$('#busy');if(b){b.setAttribute('role','status');b.setAttribute('aria-live','polite')}}

/* ---- indicateur « modifié » sur le bouton Enregistrer + liseré des tâches longues ---- */
{
  const _sync=syncUi;
  syncUi=function(){_sync();const b=$('#bSave');if(b)b.classList.toggle('dirty',!!(S.pdf&&S.dirty));if(!S.pdf)renderHomeRecent();document.documentElement.classList.toggle('nodoc',!S.pdf);const vw=$('#viewer');if(vw)vw.classList.toggle('noscroll',!S.pdf)};
}
recovStart();
setTimeout(renderHomeRecent,300);

})();

/* ---------- i18n: French (source language) -> English, chosen from the phone's language or the Langue setting ---------- */
(function(){
  'use strict';
  const KEY='letuspdf-lang';
  let pref='auto';try{pref=localStorage.getItem(KEY)||'auto'}catch(e){}
  const sys=((navigator.languages&&navigator.languages[0])||navigator.language||'fr').toLowerCase();
  const LANG=pref==='fr'||pref==='en'?pref:(sys.indexOf('fr')===0?'fr':'en');
  document.documentElement.lang=LANG;
  const DICT={"Accueil": "Home", "Affiche le document deux fois, côte à côte, avec navigation et recherche indépendantes": "Shows the document twice, side by side, with independent navigation and search", "Ajouter du texte (T)": "Add text (T)", "Ajouter du texte, des images, des surlignages": "Add text, images, highlights", "Ajouter ou gérer des polices": "Add or manage fonts", "Ajouter une image (I)": "Add an image (I)", "Ajouter, modifier ou supprimer un commentaire (N)": "Add, edit or delete a comment (N)", "Ajouter, modifier ou supprimer un lien hypertexte (L)": "Add, edit or delete a hyperlink (L)", "Aller à la page": "Go to page", "Annuler": "Undo", "Annuler (Ctrl+Z)": "Undo (Ctrl+Z)", "Automatique": "Automatic", "Capture": "Capture", "Capture d'une zone du document (C)": "Capture an area of the document (C)", "Capture sélectionnée": "Capture selected", "Chargement…": "Loading…", "Choisir un PDF": "Choose a PDF", "Clair": "Light", "Coller les pages copiées après la page sélectionnée (Ctrl+V dans les miniatures)": "Paste the copied pages after the selected page (Ctrl+V in the thumbnails)", "Copier": "Copy", "Copier les pages sélectionnées (Ctrl+C dans les miniatures), pour les coller dans un autre onglet": "Copy the selected pages (Ctrl+C in the thumbnails) to paste them into another tab", "Descendre les pages sélectionnées": "Move the selected pages down", "Document": "Document", "Document protégé": "Protected document", "Documents ouverts": "Open documents", "Email": "Email", "Enregistrer": "Save", "Enregistrer (Ctrl+S)": "Save (Ctrl+S)", "Enregistrer sous": "Save as", "Enregistrer sous… (Ctrl+Maj+S)": "Save as… (Ctrl+Shift+S)", "Expression régulière": "Regular expression", "Expression régulière (équivalent des caractères génériques de Word)": "Regular expression (like Word's wildcards)", "Fermer": "Close", "Fermer (Échap)": "Close (Esc)", "Fermer ce document fera perdre les modifications en cours.": "Closing this document will discard your unsaved changes.", "Fermer sans enregistrer": "Close without saving", "Fonctions spéciales": "Special functions", "Fusionner": "Merge", "Fusionner : choisir un autre PDF et ajouter toutes ses pages à la fin de celui-ci": "Merge: pick another PDF and add all its pages at the end of this one", "Ouvrez un PDF de votre appareil. Rien n'est envoyé.": "Open a PDF from your device. Nothing is uploaded.", "Glissez un fichier ici ou choisissez-le sur votre appareil. Rien n'est envoyé : tout reste dans votre navigateur.": "Drop a file here or choose one on your device. Nothing is uploaded: everything stays on your device.", "Ignorer les accents (é = e)": "Ignore accents (é = e)", "Image": "Image", "Importer des fichiers…": "Import files…", "Insérer une page vide après": "Insert a blank page after", "Invoice → CN": "Invoice → CN", "Le PDF modifié ne peut incorporer que des polices dont le navigateur a le fichier. Ajoutez celles du document pour retrouver exactement le même rendu : les fichiers .ttf ou .otf se trouvent dans le dossier des polices de votre ordinateur. Sinon, la police standard la plus proche est utilisée.": "The edited PDF can only embed fonts whose file is available. Add the document's fonts to get exactly the same look: the .ttf or .otf files are in your computer's font folder. Otherwise the closest standard font is used.", "Le remplacement recouvre le texte d'origine et insère le nouveau (comme « Modifier le texte »). Un résultat réparti sur plusieurs lignes ne peut pas être remplacé.": "Replacing covers the original text and inserts the new one (like “Edit text”). A result spread over several lines cannot be replaced.", "Lecture": "Read", "Lien": "Link", "Lire et modifier un PDF": "Read and edit a PDF", "Menu": "Menu", "Miniatures": "Thumbnails", "Modifications non enregistrées": "Unsaved changes", "Modifier": "Edit", "Modifier le texte existant (E)": "Edit existing text (E)", "Modifier le texte existant d'un clic": "Edit existing text with a click", "Monter les pages sélectionnées": "Move the selected pages up", "Mot": "Word", "Mot de passe": "Password", "Mot entier": "Whole word", "Nom du fichier": "File name", "Note": "Note", "Options du texte": "Text options", "Outils": "Tools", "Ouvre le client e-mail avec le PDF actif en pièce jointe": "Opens your email app with the current PDF attached", "Ouvrir": "Open", "Page": "Page", "Page précédente": "Previous page", "Page suivante": "Next page", "Pages du document": "Document pages", "Parcourir…": "Browse…", "Pivoter les pages sélectionnées à droite": "Rotate the selected pages right", "Pivoter les pages sélectionnées à gauche": "Rotate the selected pages left", "Pivoter, déplacer, supprimer des pages": "Rotate, move, delete pages", "Plus": "More", "Polices": "Fonts", "Rechercher": "Search", "Rechercher (Ctrl+F)": "Search (Ctrl+F)", "Rechercher (deuxième vue)": "Search (second view)", "Rechercher (vue 2)": "Search (view 2)", "Rechercher dans le document": "Search the document", "Rechercher et remplacer": "Find and replace", "Rectangle": "Rectangle", "Rectangle ou masque (R)": "Rectangle or mask (R)", "Remplace Invoice par CreditNote, supprime la date limite et passe les montants en négatif": "Replaces Invoice with CreditNote, removes the due date and turns the amounts negative", "Remplacer": "Replace", "Remplacer par": "Replace with", "Respecter la casse": "Match case", "Rester ici": "Stay here", "Résultat précédent (Maj+Entrée)": "Previous result (Shift+Enter)", "Résultat suivant (Entrée)": "Next result (Enter)", "Résultats": "Results", "Résultats (vue 2)": "Results (view 2)", "Rétablir (Ctrl+Y)": "Redo (Ctrl+Y)", "Saisissez le mot de passe pour ouvrir ce PDF.": "Enter the password to open this PDF.", "Sombre": "Dark", "Spécial": "Special", "Stylo": "Pen", "Stylo (P)": "Pen (P)", "Supprimer les pages sélectionnées": "Delete the selected pages", "Surligner": "Highlight", "Surligner (H)": "Highlight (H)", "Sélection et lecture (V)": "Select and read (V)", "Texte": "Text", "Thème": "Theme", "Réglages": "Settings", "Thème de l'interface": "Interface theme", "Tout remplacer": "Replace all", "Télécharger": "Download", "Utiliser les polices de l'ordinateur": "Use the computer's fonts", "Zoom arrière (Ctrl+-)": "Zoom out (Ctrl+-)", "Zoom avant (Ctrl++)": "Zoom in (Ctrl++)", "▸ Remplacer": "▸ Replace", "Fichier": "File", "Affichage": "View", "Pages": "Pages", "Page vide": "Blank page", "Pivoter à gauche": "Rotate left", "Pivoter à droite": "Rotate right", "Monter": "Move up", "Descendre": "Move down", "Coller": "Paste", "Supprimer": "Delete", "Ouvrir un PDF": "Open a PDF", "Partager / envoyer": "Share / send", "Enregistrer dans Fichiers": "Save to Files", "Rétablir": "Redo", "Ajuster à la page": "Fit to page", "Zoom arrière": "Zoom out", "Zoom avant": "Zoom in", "Choisir l'emplacement…": "Choose location…", "Ouvrir avec": "Open with", "Ouvrir avec…": "Open with…", "Application…": "Application…", "Auteur": "Author", "Utilisateur": "User", "Commentaire vide": "Empty comment", "Lien sans adresse": "Link without address", "Copier la page": "Copy page", "Copie…": "Copying…", "Capture…": "Capturing…", "Fusion…": "Merging…", "Remplacement…": "Replacing…", "Insertion de l'image…": "Inserting image…", "Préparation du fichier…": "Preparing file…", "Préparation de l'e-mail…": "Preparing email…", "Conversion en note de crédit…": "Converting to credit note…", "Lecture des polices…": "Reading fonts…", "Lecture des polices de l'ordinateur…": "Reading the computer's fonts…", "Aucun fichier récent": "No recent files", "Aucun résultat": "No results", "Aucun résultat.": "No results.", "Mot de passe incorrect": "Incorrect password", "Ouverture annulée.": "Opening cancelled.", "Zone trop petite.": "Area too small.", "Fichier enregistré.": "File saved.", "Image copiée dans le presse-papiers.": "Image copied to the clipboard.", "Rétablir l'original": "Restore original", "Supprimer ce commentaire": "Delete this comment", "Aller à la page liée": "Go to linked page", "Écrivez votre commentaire…": "Write your comment…", "Touchez un texte du document pour le modifier.": "Tap text in the document to edit it.", "Touchez la page à l'endroit où ajouter du texte.": "Tap the page where you want to add text.", "Touchez longuement un mot puis glissez pour surligner.": "Long-press a word, then drag to highlight.", "Faites glisser sur la page pour dessiner un rectangle.": "Drag on the page to draw a rectangle.", "Dessinez à main levée sur la page.": "Draw freehand on the page.", "Faites glisser sur la page pour capturer une zone en image.": "Drag on the page to capture an area as an image.", "Faites glisser sur la page pour créer un lien. Cliquez sur un lien existant pour le modifier ou le supprimer.": "Drag on the page to create a link. Tap an existing link to edit or delete it.", "Cliquez sur la page à l'endroit où ajouter un commentaire. Cliquez sur un commentaire existant pour le modifier ou le supprimer.": "Tap the page where you want to add a comment. Tap an existing comment to edit or delete it.", "Cliquez sur la page pour placer un commentaire.": "Tap the page to place a comment.", "Faites glisser sur la page pour créer un lien.": "Drag on the page to create a link.", "Impossible d'ouvrir ce fichier.": "Unable to open this file.", "Impossible d'ouvrir le sélecteur de fichier.": "Unable to open the file picker.", "Fichier introuvable : il a peut-être été déplacé ou supprimé.": "File not found: it may have been moved or deleted.", "Impossible de rouvrir ce fichier.": "Unable to reopen this file.", "Utilisez « Parcourir… » pour rouvrir ce fichier.": "Use “Browse…” to reopen this file.", "Autorisation refusée pour ce fichier.": "Permission denied for this file.", "Impossible de rouvrir ce fichier : il a peut-être été déplacé ou supprimé.": "Unable to reopen this file: it may have been moved or deleted.", "Impossible d'ouvrir ce fichier : est-il bien un PDF valide ?": "Unable to open this file: is it a valid PDF?", "Reconnaître le texte (OCR)": "Recognize text (OCR)", "Moteur OCR": "OCR engine", "Intégré (Tesseract)": "Built-in (Tesseract)", "Rend un document scanné cherchable et modifiable en lisant le texte de l'image. Tout reste sur votre appareil.": "Makes a scanned document searchable and editable by reading the text in the image. Everything stays on your device.", "Reconnaissance du texte…": "Recognizing text…", "Chargement du moteur OCR…": "Loading the OCR engine…", "Analyse…": "Analyzing…", "Ce document contient déjà du texte : rien à reconnaître.": "This document already contains text: nothing to recognize.", "Reconnaissance terminée : le texte est maintenant sélectionnable, cherchable et modifiable.": "Done: the text can now be selected, searched and edited.", "Aucun texte n'a pu être reconnu dans ce document.": "No text could be recognized in this document.", "La reconnaissance du texte a échoué.": "Text recognition failed.", "La reconnaissance du texte n'est pas disponible dans cette version.": "Text recognition isn't available in this version.", "Ce PDF est endommagé ou incomplet : seules les pages lisibles ont été récupérées.": "This PDF is damaged or incomplete: only the readable pages were recovered.", "Ouvrez un document avant d'activer la vue partagée.": "Open a document before turning on the split view.", "Vue partagée activée : chaque vue défile, zoome et recherche indépendamment.": "Split view on: each view scrolls, zooms and searches independently.", "Ce lien ne pointe vers rien de reconnu.": "This link doesn't point to anything recognised.", "Impossible de suivre ce lien.": "Unable to follow this link.", "Ce résultat ne peut pas être remplacé automatiquement (texte sur plusieurs lignes ou pivoté).": "This result can't be replaced automatically (multi-line or rotated text).", "La capture a échoué.": "The capture failed.", "Ce texte est pivoté : sa modification n'est pas prise en charge.": "This text is rotated: editing it is not supported.", "Impossible de charger le module de polices (connexion nécessaire).": "Unable to load the font module (connection needed).", "Aucune police valide trouvée (formats acceptés : .ttf et .otf).": "No valid font found (accepted formats: .ttf and .otf).", "Cette fonction n'est pas disponible dans ce navigateur.": "This feature isn't available in this browser.", "Import déjà en cours, merci de patienter…": "Import already in progress, please wait…", "Accès aux polices refusé ou indisponible dans cette vue. Importez plutôt les fichiers de police.": "Font access denied or unavailable here. Import the font files instead.", "Ce PDF est protégé par un mot de passe : il ne peut pas être modifié.": "This PDF is password-protected: it can't be edited.", "Ce PDF est protégé par un mot de passe : il peut être lu, mais pas enregistré après modification.": "This PDF is password-protected: it can be read, but not saved after editing.", "Ce PDF est protégé par un mot de passe : il peut être lu, mais pas réenregistré pour l'envoyer.": "This PDF is password-protected: it can be read, but not saved again to send it.", "Ce PDF est chiffré : ses liens et commentaires existants peuvent être suivis mais pas modifiés.": "This PDF is encrypted: its existing links and comments can be followed but not edited.", "Les PDF protégés par mot de passe ne peuvent pas être modifiés.": "Password-protected PDFs can't be edited.", "Les PDF protégés par mot de passe ne peuvent pas être copiés.": "Password-protected PDFs can't be copied.", "Les liens ou commentaires existants de ce PDF ne peuvent pas être modifiés (structure du fichier non lisible).": "The existing links or comments in this PDF can't be edited (unreadable file structure).", "La conversion a échoué": "The conversion failed", "Rien à convertir : aucun texte « Invoice » ni montant reconnu dans ce document.": "Nothing to convert: no “Invoice” text or amount found in this document.", "Ouvrez d'abord un PDF.": "Open a PDF first.", "Ce fichier n'est pas une image.": "This file isn't an image.", "Impossible d'insérer cette image.": "Unable to insert this image.", "Ce fichier n'est pas un PDF.": "This file isn't a PDF.", "La copie a échoué : votre navigateur ne le permet peut-être pas ici.": "Copy failed: your browser may not allow it here.", "Le téléchargement a échoué.": "The download failed.", "Impossible d'ouvrir ce lien.": "Unable to open this link.", "Ce lien n'a pas encore d'adresse.": "This link has no address yet.", "Une police ajoutée n'a pas pu être incorporée : la police standard la plus proche a été utilisée.": "An added font couldn't be embedded: the closest standard font was used.", "L'enregistrement n'est pas disponible dans cette vue.": "Saving isn't available in this view.", "Une demande d'enregistrement est déjà ouverte.": "A save request is already open.", "L'enregistrement a échoué.": "Saving failed.", "L'envoi par e-mail n'est pas disponible dans cette vue.": "Sending by email isn't available in this view.", "L'envoi par e-mail a échoué.": "Sending by email failed.", "Impossible de supprimer toutes les pages.": "Can't delete all the pages.", "Cette opération a échoué.": "This operation failed.", "Ce fichier n'est pas un PDF valide, ou il est protégé par mot de passe.": "This file isn't a valid PDF, or it is password-protected.", "Ce PDF ne contient aucune page.": "This PDF has no pages.", "La copie a échoué.": "Copy failed.", "Aucune page copiée : utilisez d'abord « Copier » sur une page.": "No pages copied: use “Copy” on a page first.", "Ouvrez un PDF pour le lire et le modifier. Rien n'est envoyé : tout reste sur votre appareil.": "Open a PDF to read and edit it. Nothing is uploaded: everything stays on your device.", "Retour au document": "Back to document", "Fermer ce document": "Close this document", "Fermer l'onglet": "Close tab", "Le sélecteur de fichiers de l'iPhone s'ouvre : choisissez le dossier (iCloud Drive, Sur mon iPhone, OneDrive…).": "The iPhone file picker opens: choose a folder (iCloud Drive, On My iPhone, OneDrive…).", "« Choisir l'emplacement » ouvre le menu du téléphone : choisissez Enregistrer dans Fichiers (iPhone) ou votre application de stockage (Android).": "“Choose location” opens the phone menu: choose Save to Files (iPhone) or your storage app (Android).", "Ajuster": "Fit", "Adresse web": "Web address", "Page du document": "Document page", "Tester": "Test", "Dupliquer": "Duplicate", "Gras": "Bold", "Italique": "Italic", "Police": "Font", "Polices intégrées (incorporées au PDF)": "Built-in fonts (embedded in the PDF)", "Chargement de la police…": "Loading font…", "Police intégrée indisponible.": "Built-in font unavailable.", "Taille": "Size", "Couleur": "Color", "Épaisseur": "Thickness", "Contour": "Outline", "Remplissage": "Fill", "Type de lien": "Link type", "Adresse du lien": "Link address", "Couleur de remplissage": "Fill color", "Couleur du contour": "Outline color", "Couleur du stylo": "Pen color", "Couleur du surlignage": "Highlight color", "Couleur du texte": "Text color", "Numéro de page": "Page number", "Épaisseur du contour": "Outline thickness", "Épaisseur du trait": "Stroke thickness", "Supprimer (Suppr)": "Delete (Del)", "Tester le lien": "Test link", "https://exemple.com ou adresse e-mail": "https://example.com or email address", "Aa": "Aa", "Langue": "Language", "Choisir la langue": "Choose language", "Écriture directe impossible, nouvelle tentative via le dialogue du système.": "Direct writing isn't possible, trying again through the system dialog.", "Pour installer : touchez": "To install: tap", "Partager": "Share", "puis": "then", "Sur l'écran d'accueil": "Add to Home Screen", "Aucune police ajoutée. Les polices standard (Helvetica, Times, Courier) sont toujours disponibles.": "No fonts added. The standard fonts (Helvetica, Times, Courier) are always available.", "Les polices ajoutées sont conservées sur cet appareil (hors connexion aussi).": "Added fonts are kept on this device (offline too).", "À propos, confidentialité et licences": "About, privacy and licenses", "Politique de confidentialité": "Privacy policy", "Aide et contact": "Help and contact", "Licences / Open-source licenses": "Open-source licenses", "Lire et modifier un PDF. Rien n'est envoyé : tout reste sur votre appareil.": "Read and edit a PDF. Nothing is uploaded: everything stays on your device.", "Rien n'est envoyé : tout reste sur votre appareil.": "Nothing is uploaded: everything stays on your device.", "Partager…": "Share…", "Enregistrer le fichier": "Save file", "Licences": "Licenses", "Licences des composants open source": "Open-source component licenses", "À propos": "About", "Confidentialité": "Privacy"};
  const FRAG=[["Le certificat est généré automatiquement sur cet appareil : il garantit l'intégrité du document, mais n'est pas émis par une autorité de certification.", "The certificate is generated automatically on this device: it guarantees the document's integrity, but is not issued by a certificate authority."], ["Une signature numérique est ajoutée au PDF : nom, date et heure y sont inscrits, et toute modification ultérieure du document sera détectée.", "A digital signature is added to the PDF: name, date and time are written in it, and any later change to the document will be detected."], ["Certificat auto-signé : l'intégrité du document est vérifiée, mais l'identité n'est pas garantie par une autorité de certification.", "Self-signed certificate: the document's integrity is verified, but the identity is not guaranteed by a certificate authority."], ["Ce document contient des signatures numériques. Les modifications faites depuis invalideront ces signatures si vous enregistrez.", "This document contains digital signatures. Changes made since will invalidate them if you save."], ["Signature numérique du fichier : nom, date et heure sont inscrits dans le PDF et toute modification ultérieure est détectée.", "Digital signature of the file: name, date and time are written into the PDF and any later change is detected."], ["). Si cela persiste après avoir ouvert plusieurs documents, fermez quelques onglets ou redémarrez l'application.", "). If this persists after opening several documents, close a few tabs or restart the app."], ["Signature valide pour son contenu. Le document a été complété ensuite (par exemple par une autre signature).", "Valid signature for its content. The document was completed afterwards (for example by another signature)."], ["Que voulez-vous faire de ce fichier ? « Ouvrir » le lance avec l'application par défaut de votre appareil.", "What do you want to do with this file? “Open” launches it with your device's default application."], ["Texte de l'image reconnu : sélectionnez-le avec l'outil Sélection ou modifiez-le avec l'outil Modifier.", "Image text recognised: select it with the Select tool or edit it with the Edit tool."], ["Signe le document avec une signature numérique (nom, date et heure), vérifiable dans les lecteurs PDF", "Signs the document with a digital signature (name, date and time), verifiable in PDF readers"], ["Choisir une image, la placer sur la page active, puis la copier au même endroit sur toutes les pages", "Choose an image, place it on the current page, then copy it to the same spot on every page"], ["La signature a été ajoutée. Toute modification du fichier après cette étape invalidera la signature.", "The signature has been added. Any change to the file after this step will invalidate the signature."], [" autres résultats : affinez la recherche pour les lister. Les boutons ↑ ↓ les parcourent tous.", " more results: refine the search to list them. The ↑ ↓ buttons step through all of them."], ["Ce PDF est protégé par un mot de passe : il peut être lu, mais pas imprimé après modification.", "This PDF is password-protected: it can be read but not printed after changes."], ["Ce document semble scanné : reconnaître le texte pour pouvoir le chercher et le modifier", "This document looks scanned: recognize its text to search and edit it"], ["Enregistrez ou annulez d'abord les modifications faites depuis la dernière signature.", "First save or undo the changes made since the last signature."], ["Que voulez-vous faire de ce fichier ? « Ouvrir » l'affiche dans un nouvel onglet.", "What do you want to do with this file? “Open” shows it in a new tab."], ["Aucun favori. Ajoutez par exemple votre signature pour la placer en un geste.", "No favorites yet. Add your signature, for example, to place it in one tap."], ["Faites glisser votre doigt sur la page pour tracer le cadre de la signature.", "Drag your finger on the page to draw the signature box."], ["Choisissez l'image. Placez-la sur cette page, puis appliquez-la aux autres.", "Choose the image. Place it on this page, then apply it to the others."], ["L'impression n'est pas disponible ici. Enregistrez le PDF puis imprimez-le.", "Printing isn't available here. Save the PDF and print it from there."], ["Aucun moteur de reconnaissance de texte n'est disponible sur cet appareil.", "No text recognition engine is available on this device."], ["Faites glisser votre doigt sur la page pour tracer le champ de signature.", "Drag your finger on the page to draw the signature field."], ["(ATTENTION : non conservée(s) au redémarrage, voir message ci-dessus)", "(WARNING: not kept after restart, see message above)"], [" ne sera pas retrouvée au redémarrage (serveur local inaccessible : ", " won't be found after restart (local server unreachable: "], ["Aucun favori. Mémorisez votre signature pour la placer en un geste.", "No favorites. Save your signature to place it in one tap."], ["Ce PDF est protégé par un mot de passe : il ne peut pas être signé.", "This PDF is password-protected: it cannot be signed."], ["Dessine un cadre de signature à faire signer par quelqu'un d'autre", "Draws a signature box for someone else to sign"], ["Signature INVALIDE : le document a été modifié après la signature.", "INVALID signature: the document was modified after signing."], ["Extrait toutes les images du PDF et les range dans un fichier zip", "Extracts every image in the PDF into a zip file"], [" ne sera pas retrouvée au redémarrage (enregistrement refusé : ", " won't be found after restart (saving refused: "], ["La signature numérique n'est pas disponible dans cette version.", "Digital signature is not available in this version."], [" pièces jointes dans ce PDF : afficher, ouvrir ou enregistrer", " attachments in this PDF: view, open or save"], [" pièce jointe dans ce PDF : afficher, ouvrir ou enregistrer", " attachment in this PDF: view, open or save"], ["Affiche les signatures numériques du document et leur état", "Shows the document's digital signatures and their status"], ["Signature valide : le document n'a pas été modifié depuis.", "Valid signature: the document has not been changed since."], [" autres résultats : affinez la recherche pour les lister.", " more results: refine the search to list them."], ["Copier cette image au même endroit sur toutes les pages", "Copy this image to the same spot on every page"], ["Ce document contient des champs de signature à remplir.", "This document contains signature fields to fill in."], ["Champ de signature ajouté : cliquez dessus pour signer.", "Signature field added: click it to sign."], [". Ouvrez l'autre document puis cliquez sur « Coller ».", ". Open the other document, then tap “Paste”."], ["Dessinez à la souris le cadre où apposer la signature.", "Draw with the mouse the box where the signature goes."], ["L'application s'est fermée avant l'enregistrement de :", "The app closed before these were saved:"], ["Vous avez atteint 40 favoris : retirez-en un d'abord.", "You have reached 40 favorites: remove one first."], ["Impossible d'enregistrer ce favori sur cet appareil.", "Couldn't save this favorite on this device."], ["Dessinez à la souris le cadre du champ de signature.", "Draw with the mouse the box for the signature field."], ["Placez l'image, puis appliquez-la aux autres pages.", "Place the image, then apply it to the other pages."], ["Ce document ne contient aucune signature numérique.", "This document contains no digital signature."], ["Cette image contient déjà du texte sélectionnable.", "This image already contains selectable text."], ["Aucun texte n'a pu être reconnu dans cette image.", "No text could be recognised in this image."], ["Rien à ajouter : l'image est déjà sur ces pages.", "Nothing to add: the image is already on those pages."], ["Lecture : lire et déplacer la page à la main (M)", "Read: view and drag the page by hand (M)"], ["Ajoutez une police complète pour les conserver.", "Add a complete font to keep them."], ["Documents restaurés : pensez à les enregistrer.", "Documents restored: remember to save them."], [" pages ajoutées. Annulation possible (Ctrl+Z).", " pages. You can undo (Ctrl+Z)."], [" page ajoutée. Annulation possible (Ctrl+Z).", " page. You can undo (Ctrl+Z)."], ["Afficher les fichiers incorporés dans ce PDF", "Show the files embedded in this PDF"], ["Ajouter un tampon (Approuvé, Confidentiel…)", "Add a stamp (Approved, Confidential…)"], [" ne sera pas conservée sur cet appareil (", " won't be kept on this device ("], ["Impossible d'ouvrir le client e-mail : ", "Unable to open the email app: "], [" (texte sur plusieurs lignes ou pivoté)", " (multi-line or rotated text)"], ["Signer ici avec une signature numérique", "Sign here with a digital signature"], ["Format de signature non vérifiable ici.", "Signature format cannot be verified here."], ["Ce PDF est protégé par un mot de passe.", "This PDF is password-protected."], ["Ce PDF ne contient aucune pièce jointe.", "This PDF has no attachments."], ["Cette image est déjà dans vos favoris.", "This image is already in your favorites."], ["Ce document ne contient aucune image.", "This document contains no images."], ["Que souhaitez-vous faire maintenant ?", "What would you like to do now?"], ["Impossible de créer la copie aplatie.", "Could not create the flattened copy."], ["Restaurer le travail non enregistré ?", "Restore unsaved work?"], ["Garder ce tampon dans ma bibliothèque", "Keep this stamp in my library"], ["Reconnaître le texte de l'image (OCR)", "Recognise the text of the image (OCR)"], ["Impossible de préparer l'impression.", "Could not prepare printing."], ["Retirer ce tampon de ma bibliothèque", "Remove this stamp from my library"], ["Impossible d'extraire les images : ", "Couldn't extract the images: "], ["Impossible d'enregistrer l'archive.", "Couldn't save the archive."], ["Tampon ajouté à votre bibliothèque.", "Stamp added to your library."], ["Surligner, souligner ou barrer (H)", "Highlight, underline or strike through (H)"], ["Fonction « Invoice → CN » activée.", "“Invoice → CN” feature enabled."], ["Fonction « Invoice → CN » masquée.", "“Invoice → CN” feature hidden."], ["Aucun OCR détecté sur cet appareil", "No OCR detected on this device"], ["Impossible d'annuler cette action.", "Couldn't undo this action."], ["Dessinez d'abord votre signature.", "Draw your signature first."], ["Impossible d'ouvrir ce fichier (", "Unable to open this file ("], ["Cette image n'a pas pu être lue.", "This image could not be read."], ["Impossible de générer le PDF : ", "Unable to generate the PDF: "], ["non conservée(s) au redémarrage", "not kept after restart"], ["Ajouter cette image aux favoris", "Add this image to favorites"], ["Retirer cette image des favoris", "Remove this image from favorites"], ["Impossible de lire cette image.", "Couldn't read this image."], ["Choisir une image de signature…", "Choose a signature image…"], ["Double-clic : ajuster à la page", "Double-click: fit to page"], ["Signature invalide ou illisible", "Invalid or unreadable signature"], ["Lecteur et éditeur local de PDF", "Local PDF reader and editor"], ["Ajouter une image aux favoris…", "Add an image to favorites…"], ["Surligner / souligner / barrer", "Highlight / underline / strike through"], ["Enregistrer avant de quitter ?", "Save before quitting?"], ["lecture du contenu impossible", "content can't be read"], ["Choisissez d'abord une image.", "Choose an image first."], ["Imprimer le document (Ctrl+P)", "Print the document (Ctrl+P)"], ["Ajouter un champ de signature", "Add a signature field"], ["Création de la copie aplatie…", "Creating the flattened copy…"], [" fichiers enregistrés dans « ", " files saved in « "], ["Surligner / Rectangle / Stylo", "Highlight / Rectangle / Pen"], [" de l'ordinateur disponibles", " from the computer available"], ["Préparation de l'impression…", "Preparing to print…"], [" de l'ordinateur disponible", " from the computer available"], ["conservée(s) au redémarrage", "kept after restart"], ["Ajouter une page vide après", "Add a blank page after"], ["Copie aplatie (non signée)…", "Flattened copy (unsigned)…"], ["Détecté : OCR de l'appareil", "Detected: device OCR"], [" pièces jointes dans ce PDF", " attachments in this PDF"], ["Impossible d'enregistrer « ", "Couldn't save « "], ["Mémoriser sur cet appareil", "Remember on this device"], ["Mémoriser dans les favoris", "Save to favorites"], ["Dessiner un cadre ailleurs", "Draw a box elsewhere"], ["Page précédente / suivante", "Previous / next page"], ["Reconnaître le texte (OCR)", "Recognise text (OCR)"], ["La conversion a échoué : ", "The conversion failed: "], ["conservées au redémarrage", "kept after restart"], ["Tapez le texte du tampon.", "Type the stamp text."], ["Supprimer cette signature", "Delete this signature"], ["Extraire les images (zip)", "Extract images (zip)"], ["Ajouter une page vide ici", "Add a blank page here"], ["Coller avant la sélection", "Paste before the selection"], ["Coller après la sélection", "Paste after the selection"], ["Sélectionner le texte (V)", "Select text (V)"], [" pièce jointe dans ce PDF", " attachment in this PDF"], ["Ouvrir la pièce jointe « ", "Open attachment « "], ["Pièce jointe introuvable.", "Attachment not found."], ["conservée au redémarrage", "kept after restart"], ["Préparation de la photo…", "Preparing the photo…"], ["Tapez d'abord votre nom.", "Type your name first."], ["Utiliser cette signature", "Use this signature"], ["Enregistrer le PDF signé", "Save the signed PDF"], ["Copier l'adresse du lien", "Copy link address"], ["Toutes sauf la première", "All except the first"], ["Choisir une photo (OCR)", "Choose a photo (OCR)"], ["Prendre une photo (OCR)", "Take a photo (OCR)"], ["Ajouter la date du jour", "Add today's date"], ["Coller avant cette page", "Paste before this page"], ["Coller après cette page", "Paste after this page"], ["Détecté : Google ML Kit", "Detected: Google ML Kit"], ["Modification effectuée.", "Change applied."], ["Raccourcis clavier (F1)", "Keyboard shortcuts (F1)"], ["La signature est vide.", "The signature is empty."], ["Signatures du document", "Document signatures"], ["Enregistrer quand même", "Save anyway"], ["J'approuve ce document", "I approve this document"], ["Signature électronique", "Electronic signature"], ["Détecté : Apple Vision", "Detected: Apple Vision"], ["Ajouter un commentaire", "Add a comment"], ["Tout enregistrer (zip)", "Save all (zip)"], ["Image sur chaque page", "Image on every page"], ["Ajouter une signature", "Add a signature"], ["À propos · Let Us PDF", "About · Let Us PDF"], ["Recherche des images…", "Looking for images…"], ["Ajouter une page vide", "Add a blank page"], ["✍ Cliquer pour signer", "✍ Click to sign"], ["Détecté : Windows OCR", "Detected: Windows OCR"], ["Taille de l'interface", "Interface size"], ["Outils (touche seule)", "Tools (single key)"], ["Enregistrées dans : ", "Saved in: "], ["Ajoutée aux favoris.", "Added to favorites."], ["Retirée des favoris.", "Removed from favorites."], ["Photo → texte (OCR)…", "Photo → text (OCR)…"], ["(signataire inconnu)", "(unknown signer)"], ["Société (facultatif)", "Company (optional)"], ["Ajouter un texte ici", "Add text here"], ["Ajouter une note ici", "Add a note here"], ["Page vierge ajoutée.", "Blank page added."], ["Reprendre à la page ", "Resume at page "], ["Supprimer ces copies", "Delete these copies"], ["Zoom avant / arrière", "Zoom in / out"], ["Police d'origine : ", "Original font: "], ["Retirer des favoris", "Remove from favorites"], ["Photo → texte (OCR)", "Photo → text (OCR)"], ["Signer le document…", "Sign document…"], ["Nom du signataire *", "Signer's name *"], ["E-mail (facultatif)", "Email (optional)"], ["Signature en cours…", "Signing…"], ["Image / Lien / Note", "Image / Link / Note"], ["Afficher cette aide", "Show this help"], ["Photo ou scan (OCR)", "Photo or scan (OCR)"], ["✓ Mode modification", "✓ Edit mode"], ["Choisir une image…", "Choose an image…"], ["Placer cette image", "Place this image"], ["Ajout aux favoris…", "Adding to favorites…"], ["Image ajoutée sur ", "Image added to "], ["Placer sur la page", "Place on page"], ["Texte personnalisé", "Custom text"], ["Signer le document", "Sign document"], ["Motif (facultatif)", "Reason (optional)"], ["Ne pas enregistrer", "Don't save"], ["Reprise à la page ", "Resumed at page "], ["Raccourcis clavier", "Keyboard shortcuts"], ["Zone de signature", "Signature area"], ["Envoyer par email", "Send by email"], ["Imprimer (Ctrl+P)", "Print (Ctrl+P)"], ["Lieu (facultatif)", "Location (optional)"], ["Documents récents", "Recent documents"], ["Enregistrer sous…", "Save as…"], ["Déplacer (par 10)", "Move (by 10)"], ["Mode modification", "Edit mode"], ["Aller à la page ", "Go to page "], [" ligne supprimée", " line removed"], ["Toutes les pages", "All pages"], ["Pages concernées", "Pages concerned"], ["POUR INFORMATION", "FOR INFORMATION"], ["Copier les pages", "Copy pages"], ["Pièces jointes (", "Attachments ("], ["Revenir au début", "Back to start"], ["Sélection / Main", "Select / Hand"], ["Texte / Modifier", "Text / Edit"], ["✓ Mode sélection", "✓ Select mode"], ["erreur inconnue", "unknown error"], ["Invoice → CN : ", "Invoice → CN: "], ["Ajout du champ…", "Adding the field…"], ["Page supprimée.", "Page deleted."], ["Page dupliquée.", "Page duplicated."], ["Action annulée.", "Action undone."], ["Pièces jointes…", "Attachments…"], ["Flèches (+ Maj)", "Arrows (+ Shift)"], ["Quitter l'outil", "Leave the tool"], ["Introuvable : ", "Not found: "], ["Remplacée par ", "Replaced by "], ["« CreditNote »", "“CreditNote”"], ["Pages impaires", "Odd pages"], ["Document signé", "Document signed"], ["Créer un lien…", "Create a link…"], ["Ouvrir le lien", "Open link"], ["Page déplacée.", "Page moved."], ["Page d'accueil", "Home page"], ["Mode sélection", "Select mode"], ["✓ Mode lecture", "✓ Read mode"], ["Page pivotée.", "Page rotated."], [" ne sera pas", " won't be"], ["Pages paires", "Even pages"], ["Enregistrées", "Saved"], ["CONFIDENTIEL", "CONFIDENTIAL"], [" enregistré.", " saved."], ["Pièce jointe", "Attachment"], ["Mode lecture", "Read mode"], [" en négatif", " made negative"], ["Où signer ?", "Where to sign?"], ["Signer ici…", "Sign here…"], ["Annulation…", "Undoing…"], ["Très grande", "Extra large"], ["Mes tampons", "My stamps"], ["Coller ici", "Paste here"], ["Annotation", "Annotate"], ["Navigation", "Navigate"], ["Propriétés", "Properties"], ["Appliquer", "Apply"], ["Signature", "Signature"], ["Souligner", "Underline"], ["Votre nom", "Your name"], ["Manuscrit", "Handwriting"], ["Classique", "Classic"], ["BROUILLON", "DRAFT"], ["Imprimer…", "Print…"], ["Affichage", "View"], ["Sélection", "Select"], ["Plus tard", "Later"], ["Restaurer", "Restore"], ["« Date »", "“Date”"], ["Dessiner", "Draw"], ["APPROUVÉ", "APPROVED"], ["À SIGNER", "TO SIGN"], ["Imprimer", "Print"], ["Champ « ", "Field « "], ["Afficher", "Show"], [" copiée", " copied"], ["Favoris", "Favorites"], ["Effacer", "Clear"], ["Ajouter", "Add"], ["Accueil", "Home"], ["Fichier", "File"], ["Insérer", "Insert"], ["Détails", "Details"], ["Normale", "Normal"], ["Édition", "Edit"], ["Annuler", "Cancel"], ["Images", "Images"], ["Tampon", "Stamp"], ["Barrer", "Strike through"], ["Cursif", "Cursive"], ["Aperçu", "Preview"], ["REFUSÉ", "REFUSED"], ["Signer", "Sign"], ["Copié.", "Copied."], ["Grande", "Large"], ["Page ", "Page "], ["Style", "Style"], ["Taper", "Type"], ["Encre", "Ink"], ["COPIE", "COPY"], ["Ruban", "Ribbon"], ["page ", "page "], ["Échap", "Esc"], ["PAYÉ", "PAID"], ["Plus", "More"], ["Aide", "Help"]];
  const nrm=s=>s.replace(/’/g,"'").replace(/[  ]/g,' ').replace(/\s+/g,' ').trim();
  const pl=(n,a,b)=>n>1?b:a;
  const PAT=[
    [/^(\d+) remplacements? effectués?(?: · (\d+) ignorés? \(texte sur plusieurs lignes ou pivoté\))?\.$/,(m)=>m[1]+' replacement'+pl(+m[1],'','s')+' made'+(m[2]?' · '+m[2]+' skipped (multi-line or rotated text)':'')+'.'],
    [/^(\d+) polices? ajoutées?(.*)$/,(m)=>m[1]+' font'+pl(+m[1],'','s')+' added'+fr(m[2])],
    [/^(\d+) polices? de l'ordinateur disponibles?(.*)$/,(m)=>m[1]+' font'+pl(+m[1],'','s')+' from the computer available'+fr(m[2])],
    [/^(\d+) caractères? non pris en charge par la police (?:ont|a) été remplacés?\. Ajoutez une police complète pour les conserver\.$/,(m)=>m[1]+' character'+pl(+m[1],'','s')+' not supported by the font '+pl(+m[1],'was','were')+' replaced. Add a complete font to keep them.'],
    [/^(\d+) pages? (ajoutées?|collées?|insérées?|dupliquées?)\.$/,(m)=>m[1]+' page'+pl(+m[1],'','s')+' '+({a:'added',c:'pasted',i:'inserted',d:'duplicated'})[m[2][0]]+'.'],
    [/^(\d+) pages copiées\. Ouvrez l'autre document puis cliquez sur « Coller »\.$/,(m)=>m[1]+' pages copied. Open the other document, then tap “Paste”.'],
    [/^Page (\d+) copiée\. Ouvrez l'autre document puis cliquez sur « Coller »\.$/,(m)=>'Page '+m[1]+' copied. Open the other document, then tap “Paste”.'],
    [/^Invoice → CN : (\d+) « CreditNote », (\d+) « Date », (\d+) ligne supprimée, (\d+) montants? passés? en négatif\.$/,(m)=>'Invoice → CN: '+m[1]+' “CreditNote”, '+m[2]+' “Date”, '+m[3]+' line removed, '+m[4]+' amount'+pl(+m[4],'','s')+' made negative.'],
    [/^Page (\d+) · (\d+) résultats?$/,(m)=>'Page '+m[1]+' · '+m[2]+' result'+pl(+m[2],'','s')],
    [/^Le client e-mail s'ouvre avec « (.+) » en pièce jointe\.$/,(m)=>'The email app opens with “'+m[1]+'” attached.'],
    [/^« (.+) » téléchargé : joignez-le au brouillon qui vient de s'ouvrir\.$/,(m)=>'“'+m[1]+'” downloaded: attach it to the draft that just opened.'],
    [/^« (.+) » contient des modifications non enregistrées\. Les fermer les fera perdre\.$/,(m)=>'“'+m[1]+'” has unsaved changes. Closing will discard them.'],
    [/^(\d+) documents? contien(?:nen|)t des modifications non enregistrées\.?(.*)$/,(m)=>m[1]+' document'+pl(+m[1],' has',' have')+' unsaved changes.'+fr(m[2])],
  ];
  function fr(s){return s?frag(s):''}
  function frag(s){let out=s,hit=false;for(const [a,b] of FRAG){if(out.indexOf(a)>=0){out=out.split(a).join(b);hit=true}}return out}
  function tr(s){
    if(LANG==='fr'||!s)return s;
    const core=nrm(s);if(!core)return s;
    let r=DICT[core];
    if(r===undefined){for(const [re,fn] of PAT){const m=re.exec(core);if(m){r=fn(m);break}}}
    if(r===undefined&&/[a-zà-ÿ]/i.test(core)){const f=frag(core);if(f!==core)r=f}
    if(r===undefined)return s;
    const a=/^\s*/.exec(s)[0],b=/\s*$/.exec(s)[0];
    return a+r+b;
  }
  window.__tr=tr;window.__lang=LANG;
  /* a few things that were compared with the French text */
  if(LANG!=='fr'){
    for(const f of ['alert','confirm','prompt']){const o=window[f];if(o)window[f]=function(m,d){return o.call(window,tr(String(m)),d)}}
  }
  const SKIP='#pages,#pages2,#thumbs,#thumbs2,script,style,textarea,[contenteditable="true"],[contenteditable="plaintext-only"]';
  const skip=el=>!el||(el.closest&&el.closest(SKIP));
  const ATTRS=['title','placeholder','aria-label','alt'];
  function doText(t){const p=t.parentElement;if(skip(p))return;const v=t.nodeValue;if(!v||!v.trim())return;let r=tr(v);if(nrm(v)==='Annuler'&&p.closest('.box,#modal,#modal2,#modal3,#modal4'))r=v.replace('Annuler','Cancel');if(r!==v)t.nodeValue=r}
  function doEl(el){
    if(el.nodeType!==1||skip(el))return;
    for(const a of ATTRS){const v=el.getAttribute(a);if(v){const r=tr(v);if(r!==v)el.setAttribute(a,r)}}
  }
  function walk(root){
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1||skip(root))return;
    doEl(root);
    const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    let n;while((n=w.nextNode())){if(n.nodeType===3)doText(n);else if(n.closest&&n.closest(SKIP))continue;else doEl(n)}
  }
  function langRows(){
    const mk=(id,cls)=>{const s=document.createElement('select');s.id=id;s.className=cls;
      s.innerHTML='<option value="auto">Auto</option><option value="fr">Français</option><option value="en">English</option>';
      s.value=pref;s.setAttribute('aria-label',LANG==='fr'?'Langue':'Language');
      s.onchange=()=>{try{localStorage.setItem(KEY,s.value)}catch(e){}
        const open=document.querySelector('#pages .page,#pages .pg,#pages>*');
        if(open&&typeof window.__toast==='function'){window.__toast(s.value==='fr'||(s.value==='auto'&&sys.indexOf('fr')===0)?'La langue changera au prochain lancement.':'The language will change the next time you open the app.');}
        else location.reload()};
      return s};
    const th=document.getElementById('mTh');
    if(th&&!document.getElementById('mLang')){
      const row=document.createElement('div');row.className='mrow';
      const l=document.createElement('label');l.htmlFor='mLang';l.textContent=LANG==='fr'?'Langue':'Language';
      row.appendChild(l);row.appendChild(mk('mLang','inp'));th.parentElement.insertAdjacentElement('afterend',row);
    }
    const ts=document.getElementById('themeSel');
    if(ts&&!document.getElementById('langSel')){
      const trow=ts.closest('.srow');
      if(trow){const row=document.createElement('div');row.className='srow';
        const l=document.createElement('label');l.htmlFor='langSel';l.textContent=LANG==='fr'?'Langue':'Language';
        row.appendChild(l);row.appendChild(mk('langSel','inp'));trow.insertAdjacentElement('afterend',row)}
      else{const lab=ts.closest('label');const s=mk('langSel','inp');s.style.marginLeft='6px';(lab||ts).insertAdjacentElement('afterend',s)}
    }
  }
  const mo=new MutationObserver(recs=>{
    if(LANG!=='fr')for(const r of recs){
      if(r.type==='characterData')doText(r.target);
      else if(r.type==='attributes')doEl(r.target);
      else r.addedNodes.forEach(walk);
    }
    langRows();
    mo.takeRecords();
  });
  function start(){
    if(LANG!=='fr'){walk(document.body);document.title=tr(document.title)}
    langRows();
    mo.observe(document.body,LANG!=='fr'?{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS}:{subtree:true,childList:true});
  }
  start();
})();
