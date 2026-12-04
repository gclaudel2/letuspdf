/* Let Us PDF — signature numérique PDF (adbe.pkcs7.detached), 100 % locale.
   - certificat auto-généré (RSA 2048 / SHA-256), clé privée non exportable gardée sur l'appareil
   - signatures successives par mises à jour incrémentales (les signatures précédentes restent valides)
   - vérification locale de l'intégrité (pas de validation de chaîne de confiance) */
(function(root){
'use strict';
const L=root.PDFLib;let api;
const te=new TextEncoder();
const enc=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u};
const cat=arr=>{let n=0;for(const a of arr)n+=a.length;const o=new Uint8Array(n);let p=0;for(const a of arr){o.set(a,p);p+=a.length}return o};
const hex=u=>{let s='';for(let i=0;i<u.length;i++)s+=(u[i]<16?'0':'')+u[i].toString(16);return s};
const unhex=s=>{const u=new Uint8Array(s.length>>1);for(let i=0;i<u.length;i++)u[i]=parseInt(s.substr(i*2,2),16);return u};
const subtle=()=>{const c=root.crypto||(typeof require!=='undefined'&&require('crypto').webcrypto);if(!c||!c.subtle)throw new Error('nocrypto');return c};


/* ---------- secours 100 % JavaScript (contextes sans crypto.subtle, ex. certaines WebViews) ---------- */
const hasSubtle=()=>{if(api._forceJs)return false;try{const c=root.crypto||(typeof require!=='undefined'&&require('crypto').webcrypto);return !!(c&&c.subtle)}catch(e){return false}};
const rnd=n=>{const u=new Uint8Array(n);const c=root.crypto||(typeof require!=='undefined'&&require('crypto').webcrypto);c.getRandomValues(u);return u};
const K256=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
function sha256js(d){
  const l=d.length,nb=((l+9+63)>>6)<<6,m=new Uint8Array(nb);m.set(d);m[l]=0x80;
  const bl=l*8,dv=new DataView(m.buffer);dv.setUint32(nb-8,Math.floor(bl/4294967296));dv.setUint32(nb-4,bl>>>0);
  const H=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]),W=new Uint32Array(64);
  const rr=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<nb;o+=64){
    for(let i=0;i<16;i++)W[i]=dv.getUint32(o+i*4);
    for(let i=16;i<64;i++){const a=W[i-15],b=W[i-2];W[i]=(W[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+W[i-7]+(rr(b,17)^rr(b,19)^(b>>>10)))>>>0}
    let [a,b,c,d_,e,f,g,h]=H;
    for(let i=0;i<64;i++){
      const t1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K256[i]+W[i])>>>0,t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
      h=g;g=f;f=e;e=(d_+t1)>>>0;d_=c;c=b;b=a;a=(t1+t2)>>>0;
    }
    H[0]+=a;H[1]+=b;H[2]+=c;H[3]+=d_;H[4]+=e;H[5]+=f;H[6]+=g;H[7]+=h;
  }
  const out=new Uint8Array(32),ov=new DataView(out.buffer);for(let i=0;i<8;i++)ov.setUint32(i*4,H[i]);return out;
}
const b2i=u=>{let h='';for(let i=0;i<u.length;i++)h+=(u[i]<16?'0':'')+u[i].toString(16);return BigInt('0x'+(h||'0'))};
const i2b=(n,len)=>{let h=n.toString(16);if(h.length%2)h='0'+h;const u=unhex(h);if(len&&u.length<len){const o=new Uint8Array(len);o.set(u,len-u.length);return o}return u};
function mpow(b,e,m){let r=1n;b%=m;while(e>0n){if(e&1n)r=r*b%m;e>>=1n;b=b*b%m}return r}
function egcd(a,b){let [x0,x1,y0,y1]=[1n,0n,0n,1n];while(b){const q=a/b;[a,b]=[b,a%b];[x0,x1]=[x1,x0-q*x1];[y0,y1]=[y1,y0-q*y1]}return [a,x0,y0]}
function minv(a,m){const [g,x]=egcd(((a%m)+m)%m,m);if(g!==1n)throw new Error('inv');return ((x%m)+m)%m}
const SP=[];for(let i=3;i<2000;i+=2){let p=true;for(let j=3;j*j<=i;j+=2)if(i%j===0){p=false;break}if(p)SP.push(BigInt(i))}
function isPrime(n){
  for(const p of SP){if(n===p)return true;if(n%p===0n)return false}
  let d=n-1n,r=0;while(!(d&1n)){d>>=1n;r++}
  for(let k=0;k<12;k++){
    const a=2n+b2i(rnd(32))%(n-4n);let x=mpow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;
    for(let i=1;i<r;i++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}
  return true;
}
function genPrime(bits){for(;;){const u=rnd(bits/8);u[0]|=0xc0;u[u.length-1]|=1;const n=b2i(u);if(isPrime(n))return n}}
async function genJsKey(){
  const e=65537n;let p,q,n,phi;
  for(;;){p=genPrime(1024);q=genPrime(1024);if(p===q)continue;n=p*q;if(n.toString(2).length!==2048)continue;phi=(p-1n)*(q-1n);if(egcd(e,phi)[0]===1n)break}
  const d=minv(e,phi);
  return {n:n.toString(16),e:e.toString(16),d:d.toString(16),p:p.toString(16),q:q.toString(16),dp:(d%(p-1n)).toString(16),dq:(d%(q-1n)).toString(16),qi:minv(q,p).toString(16)};
}
const spkiFromJs=k=>seq(seq(oid(OID.rsa),nul()),der(0x03,cat([Uint8Array.of(0),seq(int(i2b(BigInt('0x'+k.n))),int(i2b(BigInt('0x'+k.e))))])));
const SHA256_PREFIX=unhex('3031300d060960864801650304020105000420');
function rsaSignJs(k,data){
  const h=sha256js(data),n=BigInt('0x'+k.n),len=(n.toString(16).length+1)>>1;
  const T=cat([SHA256_PREFIX,h]),em=new Uint8Array(len);em.fill(0xff);em[0]=0;em[1]=1;em[len-T.length-1]=0;em.set(T,len-T.length);
  const m=b2i(em),p=BigInt('0x'+k.p),q=BigInt('0x'+k.q),dp=BigInt('0x'+k.dp),dq=BigInt('0x'+k.dq),qi=BigInt('0x'+k.qi);
  const m1=mpow(m%p,dp,p),m2=mpow(m%q,dq,q);let hh=(qi*(((m1-m2)%p)+p))%p;
  return i2b(m2+hh*q,len);
}
function rsaVerifyJs(spki,sig,data,alg){
  if(alg!=='SHA-256')return null;
  const sk=kids(parse(spki,0)),bs=sk[1],inner=parse(bs.buf,bs.start+1),ik=kids(inner);
  const n=b2i(bs.buf.slice(ik[0].start,ik[0].end)),e=b2i(bs.buf.slice(ik[1].start,ik[1].end));
  const len=(n.toString(16).length+1)>>1,m=i2b(mpow(b2i(sig),e,n),len);
  const T=cat([SHA256_PREFIX,sha256js(data)]);
  if(m[0]!==0||m[1]!==1)return false;
  let i=2;while(i<m.length&&m[i]===0xff)i++;if(m[i]!==0)return false;
  return cmp(m.slice(i+1),T)===0;
}
async function digest(alg,data){
  if(hasSubtle())return new Uint8Array(await subtle().subtle.digest(alg,data));
  if(alg==='SHA-256')return sha256js(data);
  throw new Error('nosha');
}
async function rsaSign(ident,data){
  if(ident.jsKey)return rsaSignJs(ident.jsKey,data);
  return new Uint8Array(await subtle().subtle.sign({name:'RSASSA-PKCS1-v1_5'},ident.privateKey,data));
}

/* ---------- DER ---------- */
const dlen=n=>n<128?Uint8Array.of(n):n<256?Uint8Array.of(0x81,n):n<65536?Uint8Array.of(0x82,n>>8,n&255):Uint8Array.of(0x83,n>>16,(n>>8)&255,n&255);
const der=(tag,...p)=>{const b=cat(p);return cat([Uint8Array.of(tag),dlen(b.length),b])};
const seq=(...p)=>der(0x30,...p), set=(...p)=>der(0x31,...p);
const oid=s=>{const a=s.split('.').map(Number);const o=[a[0]*40+a[1]];for(let i=2;i<a.length;i++){let v=a[i];const t=[v&127];v=Math.floor(v/128);while(v>0){t.unshift((v&127)|128);v=Math.floor(v/128)}o.push(...t)}return der(0x06,Uint8Array.from(o))};
const nul=()=>Uint8Array.of(5,0);
const int=u=>{let i=0;while(i<u.length-1&&u[i]===0)i++;u=u.slice(i);if(u[0]&128)u=cat([Uint8Array.of(0),u]);return der(0x02,u)};
const octet=u=>der(0x04,u);
const utf8=s=>der(0x0c,te.encode(s));
const ia5=s=>der(0x16,te.encode(s));
const utc=d=>{const p=n=>String(n).padStart(2,'0');return der(0x17,enc(p(d.getUTCFullYear()%100)+p(d.getUTCMonth()+1)+p(d.getUTCDate())+p(d.getUTCHours())+p(d.getUTCMinutes())+p(d.getUTCSeconds())+'Z'))};
const OID={sha256:'2.16.840.1.101.3.4.2.1',rsa:'1.2.840.113549.1.1.1',rsaSha256:'1.2.840.113549.1.1.11',data:'1.2.840.113549.1.7.1',signedData:'1.2.840.113549.1.7.2',
  contentType:'1.2.840.113549.1.9.3',messageDigest:'1.2.840.113549.1.9.4',signingTime:'1.2.840.113549.1.9.5',cn:'2.5.4.3',o:'2.5.4.10',email:'1.2.840.113549.1.9.1',
  keyUsage:'2.5.29.15',basic:'2.5.29.19'};
const cmp=(a,b)=>{const n=Math.min(a.length,b.length);for(let i=0;i<n;i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length};
const sortSet=items=>items.slice().sort(cmp);
const rdn=(o,v,str)=>set(seq(oid(o),str(v)));

/* parseur minimal */
function parse(b,off=0){
  const tag=b[off];let l=b[off+1],h=2;
  if(l&128){const n=l&127;l=0;for(let i=0;i<n;i++)l=l*256+b[off+2+i];h=2+n}
  return {tag,start:off+h,len:l,end:off+h+l,off,buf:b};
}
function kids(n){const o=[];let p=n.start;while(p<n.end){const c=parse(n.buf,p);o.push(c);p=c.end}return o}
const raw=n=>n.buf.slice(n.off,n.end);
const oidStr=n=>{const b=n.buf.slice(n.start,n.end);const a=[Math.floor(b[0]/40),b[0]%40];let v=0;for(let i=1;i<b.length;i++){v=v*128+(b[i]&127);if(!(b[i]&128)){a.push(v);v=0}}return a.join('.')};
const strOf=n=>{const b=n.buf.slice(n.start,n.end);if(n.tag===0x1e){let s='';for(let i=0;i+1<b.length;i+=2)s+=String.fromCharCode(b[i]*256+b[i+1]);return s}return new TextDecoder(n.tag===0x0c?'utf-8':'latin1').decode(b)};
const DIG={'2.16.840.1.101.3.4.2.1':'SHA-256','2.16.840.1.101.3.4.2.2':'SHA-384','2.16.840.1.101.3.4.2.3':'SHA-512','1.3.14.3.2.26':'SHA-1'};

/* ---------- identité (clé + certificat auto-signé) ---------- */
async function makeIdentity(o){
  const name=String(o.name||'').trim();if(!name)throw new Error('name');
  let spki,privateKey=null,jsKey=null;
  if(hasSubtle()){
    const c=subtle();
    const kp=await c.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:Uint8Array.of(1,0,1),hash:'SHA-256'},false,['sign','verify']);
    spki=new Uint8Array(await c.subtle.exportKey('spki',kp.publicKey));privateKey=kp.privateKey;
  }else{jsKey=await genJsKey();spki=spkiFromJs(jsKey)}
  const rdns=[rdn(OID.cn,name,utf8)];
  if(o.org)rdns.push(rdn(OID.o,String(o.org).trim(),utf8));
  if(o.email)rdns.push(rdn(OID.email,String(o.email).trim(),ia5));
  const subject=seq(...rdns);
  const serial=rnd(16);serial[0]&=0x7f;if(serial[0]===0)serial[0]=1;
  const now=new Date(Date.now()-60000),end=new Date(now.getTime()+3650*86400000);
  const sigAlg=seq(oid(OID.rsaSha256),nul());
  const ext=der(0xa3,seq(
    seq(oid(OID.basic),der(0x01,Uint8Array.of(0xff)),octet(seq())),
    seq(oid(OID.keyUsage),der(0x01,Uint8Array.of(0xff)),octet(der(0x03,Uint8Array.of(6,0xc0))))
  ));
  const tbs=seq(der(0xa0,int(Uint8Array.of(2))),int(serial),sigAlg,subject,seq(utc(now),utc(end)),subject,spki,ext);
  const ident={name,org:o.org||'',email:o.email||'',privateKey,jsKey,subjectDer:subject,serialDer:int(serial),created:Date.now()};
  const sig=await rsaSign(ident,tbs);
  ident.cert=seq(tbs,sigAlg,der(0x03,cat([Uint8Array.of(0),sig])));
  return ident;
}

/* ---------- CMS ---------- */
async function cms(ident,hashBytes,when){
  const attrs=sortSet([
    seq(oid(OID.contentType),set(oid(OID.data))),
    seq(oid(OID.signingTime),set(utc(when))),
    seq(oid(OID.messageDigest),set(octet(hashBytes)))
  ]);
  const body=cat(attrs);
  const toSign=der(0x31,body);
  const sig=await rsaSign(ident,toSign);
  const si=seq(int(Uint8Array.of(1)),seq(ident.subjectDer,ident.serialDer),seq(oid(OID.sha256),nul()),der(0xa0,body),seq(oid(OID.rsa),nul()),octet(sig));
  const sd=seq(int(Uint8Array.of(1)),set(seq(oid(OID.sha256),nul())),seq(oid(OID.data)),der(0xa0,ident.cert),set(si));
  return seq(oid(OID.signedData),der(0xa0,sd));
}

/* ---------- textes PDF ---------- */
const pdfStr=s=>{s=String(s==null?'':s);if(/^[\x20-\x7e]*$/.test(s))return '('+s.replace(/[\\()]/g,'\\$&')+')';let h='FEFF';for(let i=0;i<s.length;i++)h+=s.charCodeAt(i).toString(16).padStart(4,'0');return '<'+h+'>'};
const winAnsi=s=>String(s).replace(/[^\x20-\x7e\xa0-\xff]/g,'?').replace(/[\\()]/g,'\\$&');
function pdfDate(d){const p=n=>String(n).padStart(2,'0');const o=-d.getTimezoneOffset(),a=Math.abs(o);
  return 'D:'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())+(o<0?'-':'+')+p(Math.floor(a/60))+"'"+p(a%60)+"'"}
function humanDate(d){const p=n=>String(n).padStart(2,'0');const o=-d.getTimezoneOffset(),a=Math.abs(o);
  return d.getFullYear()+'.'+p(d.getMonth()+1)+'.'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+' '+(o<0?'-':'+')+p(Math.floor(a/60))+':'+p(a%60)}

function appearance(w,h,lines){
  const fsMax=10,pad=4;let maxc=1;for(const l of lines)maxc=Math.max(maxc,l.length);
  const fs=Math.max(4,Math.min(fsMax,(h-2*pad)/(lines.length*1.25),(w-2*pad)/(maxc*0.55)));
  const lead=fs*1.25;let y=h-pad-fs*0.95;
  let c='q 0.97 0.98 0.99 rg 0 0 '+w.toFixed(2)+' '+h.toFixed(2)+' re f Q\nq 0.45 0.5 0.6 RG 0.75 w 0.4 0.4 '+(w-0.8).toFixed(2)+' '+(h-0.8).toFixed(2)+' re S Q\nBT /F1 '+fs.toFixed(2)+' Tf 0.1 0.12 0.2 rg\n';
  lines.forEach((l,i)=>{c+='1 0 0 1 '+pad.toFixed(2)+' '+y.toFixed(2)+' Tm ('+winAnsi(l)+') Tj\n';y-=lead});
  c+='ET\n';return c;
}

/* ---------- lecture de la structure PDF ---------- */
function tailInfo(bytes){
  const n=bytes.length,from=Math.max(0,n-2048);
  const s=new TextDecoder('latin1').decode(bytes.subarray(from));
  const i=s.lastIndexOf('startxref');if(i<0)throw new Error('badpdf');
  const m=/startxref\s+(\d+)/.exec(s.slice(i));if(!m)throw new Error('badpdf');
  const prev=parseInt(m[1],10);
  const head=new TextDecoder('latin1').decode(bytes.subarray(prev,Math.min(n,prev+20)));
  const isTable=/^\s*xref/.test(head);
  /* /Size du dernier trailer : pdf-lib ne garde pas les objets ObjStm/XRef, donc largestObjectNumber peut être trop bas */
  const seg=new TextDecoder('latin1').decode(bytes.subarray(prev,Math.min(n,prev+(isTable?200000:600))));
  let size=0;const ms=/\/Size\s+(\d+)/.exec(isTable?seg.slice(Math.max(0,seg.indexOf('trailer'))):seg);if(ms)size=+ms[1];
  return {prev,isTable,size};
}
async function load(bytes){
  const doc=await L.PDFDocument.load(bytes,{updateMetadata:false,throwOnInvalidObject:false});
  if(doc.isEncrypted)throw new Error('encrypted');
  return doc;
}
function getAcroForm(doc,mod,create){
  const ctx=doc.context,{PDFName,PDFDict,PDFRef}=L;
  const rootRef=ctx.trailerInfo.Root,rootDict=ctx.lookup(rootRef,PDFDict);
  let af=rootDict.get(PDFName.of('AcroForm')),afDict,afRef=null;
  if(af instanceof PDFRef){afRef=af;afDict=ctx.lookup(af,PDFDict)}
  else if(af instanceof PDFDict){afDict=af;mod.add(rootRef)}
  else if(create){afDict=ctx.obj({});rootDict.set(PDFName.of('AcroForm'),afDict);mod.add(rootRef)}
  if(afRef)mod.add(afRef);
  afDict._owner=afRef||rootRef;
  return afDict;
}
function pushTo(doc,holder,key,ref,mod,ownerRef){
  const ctx=doc.context,{PDFName,PDFArray,PDFRef}=L;
  const v=holder.get(PDFName.of(key));
  if(v instanceof PDFRef){const a=ctx.lookup(v,PDFArray);a.push(ref);mod.add(v)}
  else if(v instanceof L.PDFArray){v.push(ref);mod.add(ownerRef)}
  else{holder.set(PDFName.of(key),ctx.obj([ref]));mod.add(ownerRef)}
}
/* liste des champs de signature : [{name,page(1..n),rect,signed}] */
async function findFields(bytes){
  const doc=await load(bytes),out=[];
  let form;try{form=doc.getForm()}catch(e){return out}
  const pages=doc.getPages();
  for(const f of form.getFields()){
    if(!(f instanceof L.PDFSignature))continue;
    const ws=f.acroField.getWidgets();
    ws.forEach(w=>{
      let pi=-1;const pr=w.dict.get(L.PDFName.of('P'));
      if(pr)pi=pages.findIndex(p=>p.ref===pr||(p.ref.objectNumber===pr.objectNumber));
      const r=w.getRectangle();
      out.push({name:f.getName(),page:pi+1,rect:[r.x,r.y,r.x+r.width,r.y+r.height],signed:!!f.acroField.dict.get(L.PDFName.of('V'))});
    });
  }
  return out;
}

/* ---------- écriture de la mise à jour incrémentale ---------- */
function writeUpdate(bytes,objs,trailer,prevInfo,newSize){
  /* objs : [{num,gen,data:Uint8Array}] ; renvoie octets + positions des objets */
  const parts=[bytes];let pos=bytes.length;
  if(bytes[bytes.length-1]!==10&&bytes[bytes.length-1]!==13){parts.push(enc('\n'));pos++}
  const offs=new Map();const where={};
  for(const o of objs){
    const head=enc(o.num+' '+(o.gen||0)+' obj\n'),tail=enc('\nendobj\n');
    offs.set(o.num,pos);where[o.num]=pos+head.length;
    parts.push(head,o.data,tail);pos+=head.length+o.data.length+tail.length;
  }
  const nums=[...offs.keys()].sort((a,b)=>a-b);
  const xrefPos=pos;
  let sx;
  if(prevInfo.isTable){
    let t='xref\n';let i=0;
    while(i<nums.length){let j=i;while(j+1<nums.length&&nums[j+1]===nums[j]+1)j++;
      t+=nums[i]+' '+(j-i+1)+'\n';
      for(let k=i;k<=j;k++)t+=String(offs.get(nums[k])).padStart(10,'0')+' 00000 n \n';
      i=j+1}
    t+='trailer\n<<'+trailer+'/Size '+newSize+'/Prev '+prevInfo.prev+'>>\nstartxref\n'+xrefPos+'\n%%EOF\n';
    sx=enc(t);
  }else{
    /* xref stream : l'objet-flux lui-même porte le prochain numéro libre */
    const xn=newSize-1;nums.push(xn);offs.set(xn,xrefPos);
    let idx='',i=0;const ss=nums.slice();
    while(i<ss.length){let j=i;while(j+1<ss.length&&ss[j+1]===ss[j]+1)j++;idx+=ss[i]+' '+(j-i+1)+' ';i=j+1}
    const rows=new Uint8Array(ss.length*7);
    ss.forEach((n,k)=>{const o=offs.get(n);rows[k*7]=1;rows[k*7+1]=(o>>>24)&255;rows[k*7+2]=(o>>>16)&255;rows[k*7+3]=(o>>>8)&255;rows[k*7+4]=o&255;rows[k*7+5]=0;rows[k*7+6]=0});
    const dict='<</Type/XRef/Size '+newSize+'/W[1 4 2]/Index['+idx.trim()+']'+trailer+'/Prev '+prevInfo.prev+'/Length '+rows.length+'>>';
    sx=cat([enc(xn+' 0 obj\n'+dict+'\nstream\n'),rows,enc('\nendstream\nendobj\nstartxref\n'+xrefPos+'\n%%EOF\n')]);
  }
  parts.push(sx);
  return {bytes:cat(parts),where};
}
function trailerText(doc){
  const ti=doc.context.trailerInfo;let t='/Root '+ti.Root.toString();
  if(ti.Info)t+='/Info '+ti.Info.toString();
  if(ti.ID)t+='/ID '+ti.ID.toString();
  return t;
}
function dictBytes(obj){return enc(obj.toString())}

/* ajoute un champ de signature vide (à faire signer par quelqu'un d'autre) ou signe */
async function build(bytes,opt,ident){
  const doc=await load(bytes),ctx=doc.context,{PDFName,PDFRef,PDFDict}=L;
  const info=tailInfo(bytes),mod=new Set();
  const pageIdx=(opt.page||1)-1,page=doc.getPage(pageIdx);
  let widgetRef=null,fieldRef=null,widgetDict=null,fieldDict=null,rect=opt.rect;
  /* champ existant ? */
  if(opt.fieldName){
    const f=doc.getForm().getFieldMaybe(opt.fieldName);
    if(f&&(f instanceof L.PDFSignature)){
      fieldRef=f.ref;fieldDict=f.acroField.dict;
      const kids=fieldDict.lookup(PDFName.of('Kids'));
      if(kids&&kids.size&&kids.size()){widgetRef=kids.get(0);widgetDict=ctx.lookup(widgetRef,PDFDict)}else{widgetRef=fieldRef;widgetDict=fieldDict}
      const r=f.acroField.getWidgets()[0].getRectangle();rect=[r.x,r.y,r.x+r.width,r.y+r.height];
    }
  }
  const afDictC=getAcroForm(doc,mod,true);
  afDictC.set(PDFName.of('SigFlags'),L.PDFNumber.of(3));
  let nextNum=Math.max(ctx.largestObjectNumber+1,info.size);
  const newRef=()=>PDFRef.of(nextNum++,0);
  const x1=Math.min(rect[0],rect[2]),y1=Math.min(rect[1],rect[3]),w=Math.abs(rect[2]-rect[0]),h=Math.abs(rect[3]-rect[1]);
  const rectTxt='['+[x1,y1,x1+w,y1+h].map(v=>(+v).toFixed(2)).join(' ')+']';
  const extra=[];            /* objets nouveaux {num,data} */
  const fieldNameNew=opt.fieldName&&!widgetRef?opt.fieldName:(opt.fieldName||null);
  let apRef=null,sigRef=null;
  const when=opt.when||new Date();
  if(ident){
    apRef=newRef();sigRef=newRef();
    const lines=['Signé numériquement par',ident.name,'Date : '+humanDate(when)];
    if(opt.reason)lines.push(String(opt.reason));
    const ap=appearance(w,h,lines);const apb=enc(ap);
    extra.push({num:apRef.objectNumber,data:cat([enc('<</Type/XObject/Subtype/Form/BBox[0 0 '+w.toFixed(2)+' '+h.toFixed(2)+']/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>>>>>/Length '+apb.length+'>>\nstream\n'),apb,enc('\nendstream')])});
  }
  if(!widgetRef){
    widgetRef=newRef();fieldRef=widgetRef;
    let nm=fieldNameNew;
    if(!nm){const used=new Set(doc.getForm().getFields().map(f=>f.getName()));let k=1;while(used.has('Signature'+k))k++;nm='Signature'+k}
    let s='<</Type/Annot/Subtype/Widget/FT/Sig/T'+pdfStr(nm)+'/Rect'+rectTxt+'/F 132/P '+page.ref.toString()+'>>';
    widgetDict=ctx.obj({});            /* sera sérialisé à la main ci-dessous */
    extra.push({num:widgetRef.objectNumber,manual:true,base:s});
    pushTo(doc,page.node,'Annots',widgetRef,mod,page.ref);
    pushTo(doc,afDictC,'Fields',widgetRef,mod,afDictC._owner);
    opt._created=nm;
  }
  if(ident){
    if(extra.find(e=>e.manual))extra.find(e=>e.manual).sigRef=sigRef,extra.find(e=>e.manual).apRef=apRef;
    else{
      widgetDict.set(PDFName.of('F'),L.PDFNumber.of(132));
      widgetDict.set(PDFName.of('AP'),ctx.obj({N:apRef}));
      fieldDict.set(PDFName.of('V'),sigRef);
      mod.add(widgetRef);mod.add(fieldRef);
    }
  }
  /* sérialisation */
  const objs=[];
  const SIGBYTES=9000;
  let sigStart=-1;
  for(const e of extra){
    if(e.manual){
      let s=e.base.slice(0,-2);
      if(ident)s+='/V '+e.sigRef.toString()+'/AP<</N '+e.apRef.toString()+'>>';
      s+='>>';objs.push({num:e.num,data:enc(s)});
    }else objs.push({num:e.num,data:e.data});
  }
  if(ident){
    const m=pdfDate(when);
    const sd='<</Type/Sig/Filter/Adobe.PPKLite/SubFilter/adbe.pkcs7.detached/ByteRange[0 0000000000 0000000000 0000000000]/Contents<'+'0'.repeat(SIGBYTES*2)+'>/M('+m+')/Name'+pdfStr(ident.name)+(opt.reason?'/Reason'+pdfStr(opt.reason):'')+(opt.location?'/Location'+pdfStr(opt.location):'')+(ident.email?'/ContactInfo'+pdfStr(ident.email):'')+'>>';
    objs.push({num:sigRef.objectNumber,data:enc(sd)});
  }
  for(const r of mod){const o=ctx.lookup(r);if(o)objs.push({num:r.objectNumber,gen:r.generationNumber,data:dictBytes(o)})}
  const maxNum=Math.max(nextNum-1,ctx.largestObjectNumber,info.size-1);
  const isStream=!info.isTable;
  const newSize=maxNum+1+(isStream?1:0);
  const res=writeUpdate(bytes,objs,trailerText(doc),info,newSize);
  return {bytes:res.bytes,sigNum:sigRef?sigRef.objectNumber:0,where:res.where,created:opt._created||null};
}
async function addField(bytes,opt){
  const r=await build(bytes,{page:opt.page,rect:opt.rect,fieldName:opt.fieldName},null);
  return {bytes:r.bytes,name:r.created};
}
async function sign(bytes,opt,ident){
  const r=await build(bytes,opt,ident);
  let out=r.bytes;
  /* positions du contenu à signer */
  const s=new TextDecoder('latin1').decode(out.subarray(r.where[r.sigNum]));
  const base=r.where[r.sigNum];
  const bi=s.indexOf('/ByteRange[0 ');
  const ci=s.indexOf('/Contents<');
  const cStart=base+ci+9,cEnd=cStart+1+9000*2+1;   /* '<' ... '>' */
  const total=out.length;
  const br='/ByteRange[0 '+String(cStart).padStart(10,'0')+' '+String(cEnd).padStart(10,'0')+' '+String(total-cEnd).padStart(10,'0')+']';
  out.set(enc(br),base+bi);
  const data=cat([out.subarray(0,cStart),out.subarray(cEnd)]);
  const when=opt.when||new Date();
  const h=await digest('SHA-256',data);
  const der_=await cms(ident,h,when);
  if(der_.length>9000)throw new Error('toolarge');
  const hx=hex(der_).padEnd(9000*2,'0');
  out.set(enc(hx),cStart+1);
  return {bytes:out,name:r.created};
}

/* ---------- vérification ---------- */
async function listSignatures(bytes){
  const out=[];
  const s=new TextDecoder('latin1').decode(bytes);
  if(s.indexOf('/ByteRange')<0)return out;
  const re=/\/ByteRange\s*\[\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*\]/g;let m;
  while((m=re.exec(s))){
    const r=[+m[1],+m[2],+m[3],+m[4]];
    const it={range:r,state:'invalid',name:'',when:null,selfSigned:false,coversAll:r[2]+r[3]===bytes.length,order:out.length};
    try{
      if(r[0]!==0||r[1]<=0||r[2]<=r[1]||r[2]+r[3]>bytes.length)throw 0;
      let hx=new TextDecoder('latin1').decode(bytes.subarray(r[1],r[2])).trim();
      if(hx[0]==='<')hx=hx.slice(1);if(hx.endsWith('>'))hx=hx.slice(0,-1);
      hx=hx.replace(/[^0-9a-fA-F]/g,'');if(hx.length%2)hx+='0';
      const c=unhex(hx),ci=parse(c,0),sd=kids(kids(ci)[1])[0],sk=kids(sd);
      const certsNode=sk.find(n=>n.tag===0xa0),si=kids(sk[sk.length-1])[0],sik=kids(si);
      const certs=certsNode?kids(certsNode):[];
      let ix=3;const dalg=DIG[oidStr(kids(sik[2])[0])]||'SHA-256';
      let attrs=null;if(sik[ix].tag===0xa0){attrs=sik[ix];ix++}
      const sigAlgOid=oidStr(kids(sik[ix])[0]);const sig=sik[ix+1];
      /* certificat signataire */
      let cert=certs[0];
      if(certs.length>1){const sidSerial=raw(kids(sik[1])[1]);cert=certs.find(cn=>{const t=kids(kids(cn)[0]);const o=t[0].tag===0xa0?1:0;return cmp(raw(t[o]),sidSerial)===0})||certs[0]}
      if(cert){
        const t=kids(kids(cert)[0]),o=t[0].tag===0xa0?1:0;
        const issuer=raw(t[o+2]),subj=raw(t[o+4]);it.selfSigned=cmp(issuer,subj)===0;
        for(const rd of kids(t[o+4]))for(const av of kids(rd)){const k=kids(av);if(oidStr(k[0])===OID.cn)it.name=strOf(k[1])}
        const spki=raw(t[o+5]);
        /* intégrité */
        const data=cat([bytes.subarray(r[0],r[0]+r[1]),bytes.subarray(r[2],r[2]+r[3])]);
        const hash=await digest(dalg,data);
        let signed=data,mdOk=true;
        if(attrs){
          for(const a of kids(attrs)){const k=kids(a);const o_=oidStr(k[0]);
            if(o_===OID.messageDigest)mdOk=cmp(hash,k[1].buf.slice(kids(k[1])[0].start,kids(k[1])[0].end))===0;
            if(o_===OID.signingTime){const tn=kids(k[1])[0],v=strOf(tn);const mm=(/^\d{14}/.test(v)?/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)/:/^(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)?/).exec(v);if(mm){let y=+mm[1];if(mm[1].length===2)y+=y<50?2000:1900;it.when=new Date(Date.UTC(y,mm[2]-1,mm[3],mm[4],mm[5],mm[6]||0))}}
          }
          signed=der(0x31,attrs.buf.slice(attrs.start,attrs.end));
        }
        if(sigAlgOid.indexOf('1.2.840.113549.1.1')===0||sigAlgOid==='1.2.840.113549.1.1.1'){
          const sg=sig.buf.slice(sig.start,sig.end);let ok;
          if(hasSubtle()){const key=await subtle().subtle.importKey('spki',spki,{name:'RSASSA-PKCS1-v1_5',hash:dalg},false,['verify']);ok=await subtle().subtle.verify({name:'RSASSA-PKCS1-v1_5'},key,sg,signed)}
          else ok=rsaVerifyJs(spki,sg,signed,dalg);
          if(ok===null){it.state='unsupported';throw 'skip'}
          it.state=ok&&mdOk?(it.coversAll?'ok':'extended'):'invalid';
        }else it.state='unsupported';
      }
    }catch(e){if(e!=='skip')it.state='invalid'}
    out.push(it);
  }
  return out;
}


/* copie « aplatie » : les apparences de signature sont dessinées dans la page, les champs deviennent en lecture seule ;
   le fichier n'est PLUS signé numériquement. */
async function flatten(bytes){
  const doc=await L.PDFDocument.load(bytes,{updateMetadata:false});
  const ctx=doc.context,N=L.PDFName.of.bind(L.PDFName);
  const form=doc.getForm();
  for(const f of form.getFields()){
    if(!(f instanceof L.PDFSignature))continue;
    for(const w of f.acroField.getWidgets()){
      try{
        const pref=w.P(),page=pref?doc.getPages().find(p=>p.ref===pref):null;
        const r=w.getRectangle(),apd=w.dict.lookupMaybe(N('AP'),L.PDFDict),n=apd&&apd.get(N('N'));
        if(page&&n){
          const nm=page.node.newXObject('FlatSig',n);
          page.pushOperators(L.pushGraphicsState(),L.concatTransformationMatrix(1,0,0,1,r.x,r.y),L.drawObject(nm),L.popGraphicsState());
        }
      }catch(e){console.warn('sigflat',e)}
    }
    try{form.removeField(f)}catch(e){console.warn(e)}
  }
  for(const f of form.getFields()){try{f.enableReadOnly()}catch(e){}}
  const af=doc.catalog.lookup(N('AcroForm'));
  if(af&&af.delete)af.delete(N('SigFlags'));
  return await doc.save();
}
const hasByteRange=b=>{const p=[47,66,121,116,101,82,97,110,103,101],n=b.length-p.length;for(let i=0;i<=n;i++){if(b[i]===47&&b[i+1]===66){let k=2;while(k<10&&b[i+k]===p[k])k++;if(k===10)return true}}return false};

api=Object.assign(root.PdfSignApi||{},{makeIdentity,sign,addField,flatten,hasByteRange,findFields,listSignatures,humanDate,hasSubtle:()=>hasSubtle(),identFromStore:o=>o,_forceJs:false});
root.PdfSign=api;
if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
