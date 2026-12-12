/* ===== Tiện ích ===== */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const zh=(s,cls='')=>`<span lang="zh-Hant" class="zh ${cls}">${esc(s).replace(/\n/g,'<br>')}</span>`;
const HZ=/[㐀-鿿]/;
const zhDef=(s,cls='')=>`<span lang="zh-Hant" class="zh ${cls}">${Array.from(s).map((c,i,a)=>c==='\n'?'<br>':!HZ.test(c)?esc(c):`<span class="hz" data-a="def" data-t="${esc(a.slice(i,i+5).join(''))}">${esc(c)}</span>`).join('')}</span>`;
function lookupWord(t){for(let n=Math.min(5,t.length);n>=1;n--){const w=t.slice(0,n);if(DICT.has(w))return Object.assign({w},DICT.get(w))}return null}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const isoOf=d=>new Date(d*864e5).toISOString().slice(0,10);
const dayOf=iso=>Math.floor(Date.parse(iso+'T00:00:00Z')/864e5);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const toSimp=s=>Array.from(s).map(c=>T2S[c]||c).join('');
const LET='ABCDEF';

/* ===== Dữ liệu đã xử lý ===== */
const seenT=new Set();
const DECKS=RAW_DECKS.map(([name,note,str],i)=>({i,name,note,cards:str.split(' ').filter(t=>{const k=t[1];if(seenT.has(k))return false;seenT.add(k);return true}).map(t=>({id:'c'+t[1],k:'c',f:t[1],bk:t[0]}))}));
const ALLC=DECKS.flatMap(d=>d.cards);
const MULTIC=MULTI.map(([s,r])=>({id:'m'+s,k:'m',f:s,list:r.split(';').map(x=>x.split('|'))}));
const VOCABC=VOCAB.split('\n').map(l=>{const [cn,tw,vi]=l.split('|');return{id:'w'+tw,k:'w',f:tw,bk:cn,vi}});
const PRONL=PRON.split('\n').map(l=>l.split('|'));
LISTEN.forEach((x,i)=>x.id='l'+i);READ.forEach((x,i)=>x.id='r'+i);GAPS.forEach((x,i)=>x.id='g'+i);
/* ===== Từ điển tra nhanh khi bấm vào chữ (WORDS + từ phụ trong voc của bài đọc) ===== */
const DICT=new Map();
WORDS.forEach(w=>w[0].split('/').forEach(v=>{if(!DICT.has(v))DICT.set(v,{py:w[2],vi:w[3]})}));
READ.forEach(x=>(x.voc||[]).forEach(([w,py,vi])=>{if(!DICT.has(w))DICT.set(w,{py,vi})}));
LISTEN.forEach(x=>(x.voc||[]).forEach(([w,py,vi])=>{if(!DICT.has(w))DICT.set(w,{py,vi})}));

/* ===== Trạng thái, lưu trữ ===== */
const AKEY='tocfl-tai-khoan',ADMKEY='tocfl-quan-tri';
/* Tài khoản đang đăng nhập trên thiết bị này, hoặc null nếu học không đăng nhập */
let AU=null;try{AU=JSON.parse(localStorage.getItem(AKEY)||'null')}catch(e){}
/* Mỗi tài khoản giữ một bản tiến độ riêng trên máy, để hai người dùng chung máy không lẫn nhau */
const dkey=()=>'tocfl-on-thi-v1'+(AU?':'+AU.code:'');
const defaults=()=>({start:isoOf(today()),exam:'',done:{},srs:{},w:{},rt:{},ex:{},dr:{},q:{},hist:[],voice:'auto',rate:1,t:0});
let S=defaults();
/* Đổi tiến độ của cách chia đơn vị cũ sang cách chia hiện tại */
function normalize(o){const s=Object.assign(defaults(),o);if(s.wv!==WV){const v=s.wv||1;
  if(v<3){const nw={};for(const k in s.w){const p2=v===1?MIG1[k]:+k,id=ORD2[p2];if(id!=null)nw[id]=s.w[k]}s.w=nw;
    const rt={},dr={};if(s.rt[0]!=null)rt.k1=s.rt[0];if(s.rt[1]!=null&&v===2)rt.k2=s.rt[1];if(s.dr.d1!=null)dr.k1=s.dr.d1;if(s.dr.d2!=null&&v===2)dr.k2=s.dr.d2;s.rt=rt;s.dr=dr}
  s.wv=WV}return s}
function loadLocal(){try{const raw=localStorage.getItem(dkey());S=raw?normalize(JSON.parse(raw)):Object.assign(defaults(),{wv:WV})}catch(e){S=Object.assign(defaults(),{wv:WV})}}
loadLocal();
let saveTimer=null,writing=false,dirty=false,syncState=AU?'wait':'local',lastPush=0;
const SYNCMSG={ok:()=>`Đã đồng bộ · ${AU.code}`,wait:()=>`Đang đồng bộ · ${AU.code}`,err:()=>'Chưa lên được máy chủ, đang giữ trên máy này',off:()=>'Chưa đăng nhập, tiến độ chỉ ở máy này',local:()=>'Tiến độ đang lưu trên trình duyệt này'};
function setSync(s){syncState=s;const el=$('#sync');if(el)el.textContent=(SYNCMSG[s]||SYNCMSG.local)()}
function save(){S.t=Date.now();try{localStorage.setItem(dkey(),JSON.stringify(S))}catch(e){}
  if(!AU)return;dirty=true;clearTimeout(saveTimer);
  /* giãn nhịp gửi: ít nhất 15 giây một lần, tránh ghi quá nhiều lên máy chủ */
  saveTimer=setTimeout(push,Math.max(2000,15000-(Date.now()-lastPush)))}

const api=(p,o={})=>fetch(API.replace(/\/+$/,'')+p,{...o,headers:{'content-type':'application/json',...(o.headers||{}),...(AU?{authorization:'Bearer '+AU.token}:{})}});
function signOut(msg){AU=null;localStorage.removeItem(AKEY);loadLocal();setSync('off');if(!sub)render();if(msg)toast(msg)}
async function push(){if(!AU||!API||writing||!dirty)return;writing=true;dirty=false;lastPush=Date.now();
  try{const r=await api('/api/progress',{method:'PUT',body:JSON.stringify({json:JSON.stringify(S),t:S.t,words:knownWords(),days:lessonsDone()})});
    if(r.status===401){writing=false;return signOut('Phiên đăng nhập đã hết. Đăng nhập lại để đồng bộ tiếp.')}
    const d=await r.json();
    if(d.stale){writing=false;return pull(true)}
    setSync(r.ok?'ok':'err')}
  catch(e){setSync('err')}
  writing=false;if(dirty){clearTimeout(saveTimer);saveTimer=setTimeout(push,15000)}}
/* Lấy tiến độ trên máy chủ. force: lấy cả khi bản trên máy chủ cũ hơn (dùng khi bị chặn ghi đè) */
async function pull(force){if(!AU||!API)return;
  try{const r=await api('/api/progress');
    if(r.status===401)return signOut('Phiên đăng nhập đã hết. Đăng nhập lại để đồng bộ tiếp.');
    const d=await r.json();
    if(d.json&&(force||d.t>(S.t||0))){S=normalize(JSON.parse(d.json));try{localStorage.setItem(dkey(),JSON.stringify(S))}catch(e){}if(!sub)render()}
    setSync('ok');
    if(!d.json&&S.t)save();                /* máy chủ chưa có gì: đẩy bản trên máy lên */
    api('/api/ping',{method:'POST'}).catch(()=>{})}
  catch(e){setSync('err')}}
const NETERR='Không gọi được máy chủ. Kiểm tra mạng, hoặc địa chỉ máy chủ trong config.js.';
async function doLogin(code,pw){
  const r=await api('/api/login',{method:'POST',body:JSON.stringify({code,pw})}).catch(()=>{throw new Error(NETERR)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.error||'Không đăng nhập được');
  AU={code:d.code,name:d.name||'',token:d.token};localStorage.setItem(AKEY,JSON.stringify(AU));
  loadLocal();setSync('wait');await pull();return d}
/* Bản chạy trong artifact của Claude: đồng bộ theo tài khoản Claude, không cần mã */
async function initCloud(){if(API||AU)return;try{if(!window.claude||!claude.use)return;const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const doc=db.doc('data/users/'+id+'/progress'),snap=await doc.get();
  if(snap.exists){const d=snap.data();if(d&&d.json&&d.t>(S.t||0)){S=normalize(JSON.parse(d.json));try{localStorage.setItem(dkey(),JSON.stringify(S))}catch(e){}if(!sub)render()}}
  setSync('ok');const w=()=>doc.set({json:JSON.stringify(S),t:S.t}).then(()=>setSync('ok'),()=>setSync('err'));
  const base=save;save=function(){base();clearTimeout(saveTimer);saveTimer=setTimeout(w,4000)};w()}catch(e){}}

/* ===== Giọng đọc ===== */
const TTS={cl:null,tok:0};
/* Giọng của iPhone bị méo khi đổi cao độ, nên trên iOS giữ nguyên cao độ */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function voices(){try{return speechSynthesis.getVoices()}catch(e){return[]}}
const twVoice=()=>voices().find(v=>/zh[-_](TW|Hant)/i.test(v.lang))||null;
const zhVoice=()=>voices().find(v=>/^zh/i.test(v.lang))||null;
/* Safari trên iPhone nuốt mất câu đọc nếu vừa cancel() xong đã speak() ngay, nên chỉ huỷ khi thật sự đang đọc */
function stopSpeak(){TTS.tok++;let was=false;try{was=speechSynthesis.speaking||speechSynthesis.pending;if(was)speechSynthesis.cancel()}catch(e){}try{TTS.cl&&TTS.cl.stop()}catch(e){}return was}
function parseLines(l){return l.map(x=>{const m=/^(男|女)：(.*)$/s.exec(x);return m?{t:m[2],s:m[1]==='男'?'m':'f'}:{t:x,s:'n'}})}
function ttsMode(){const tw=twVoice();if(!voices().length&&'speechSynthesis' in window&&!TTS.cl)return 'b';if(S.voice==='browser')return (tw||zhVoice())?'b':TTS.cl?'c':'';if(S.voice==='claude')return TTS.cl?'c':(tw||zhVoice())?'b':'';return tw?'b':TTS.cl?'c':zhVoice()?'b':''}
async function speak(lines){const was=stopSpeak();const my=TTS.tok,mode=ttsMode();
  if(!mode)return false;
  if(mode==='c'){try{await TTS.cl.speak(lines.map(l=>({text:l.t,voice:l.s==='f'?'airy':l.s==='m'?'rounded':'buttery',language:'zh-TW'})),{rate:Math.min(1.5,Math.max(.7,S.rate))});return true}catch(e){return my!==TTS.tok}}
  const v=twVoice()||zhVoice();
  if(was)await sleep(250);
  try{speechSynthesis.resume()}catch(e){}
  for(const l of lines){for(const part of l.t.match(/[^。！？；]+[。！？；]?/g)||[l.t]){if(my!==TTS.tok)return true;
    await new Promise(res=>{const u=new SpeechSynthesisUtterance(part);u.lang=v?v.lang:'zh-TW';if(v)u.voice=v;u.volume=1;u.rate=S.rate;u.pitch=IOS?1:l.s==='f'?1.2:l.s==='m'?.8:1;u.onend=res;u.onerror=res;speechSynthesis.speak(u)})}
    if(my!==TTS.tok)return true;await sleep(400)}
  return true}
const noVoiceMsg='Thiết bị này chưa có giọng đọc tiếng Trung. Hãy mở trang bằng Chrome hoặc Edge trên máy tính, hoặc cài giọng 中文（台灣） trong phần cài đặt giọng nói của máy.';

/* ===== File nghe của sách: nằm trên máy người học, web không chứa sẵn ===== */
const ADB={db:null,keys:new Set(),ready:false};
function adbOpen(){return new Promise(res=>{try{const r=indexedDB.open('hoc-phon-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>{ADB.db=r.result;const q=ADB.db.transaction('f').objectStore('f').getAllKeys();q.onsuccess=()=>{ADB.keys=new Set(q.result);ADB.ready=true;res()};q.onerror=()=>res()};r.onerror=()=>res()}catch(e){res()}})}
const adbPut=(k,blob)=>new Promise((res,rej)=>{const t=ADB.db.transaction('f','readwrite');t.objectStore('f').put(blob,k);t.oncomplete=()=>{ADB.keys.add(k);res()};t.onerror=()=>rej(t.error)});
const adbGet=k=>new Promise(res=>{if(!ADB.db)return res(null);const q=ADB.db.transaction('f').objectStore('f').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)});
const adbClear=()=>new Promise(res=>{const t=ADB.db.transaction('f','readwrite');t.objectStore('f').clear();t.oncomplete=()=>{ADB.keys=new Set();res()}});
/* Chỉ giữ track bài khoá của sách giáo khoa và track nghe hiểu của sách bài tập */
function audKey(name){let m;if((m=/(?:^|\/)((?:B\d-L\d\d-T)|(?:W2-L\d\d)|(?:W[34]-L\d\d-\d))\.mp3$/i.exec(name)))return m[1].toUpperCase();if((m=/B(\d)-L(\d\d)-1-Text\.mp3$/i.exec(name)))return `B${m[1]}-L${m[2]}-T`;if((m=/B2-L(\d\d)-6-Listen[^/]*\.mp3$/i.exec(name)))return `W2-L${m[1]}`;if((m=/B3-L(\d\d)-(\d)-workbook[^/]*\.mp3$/i.exec(name)))return `W3-L${m[1]}-${m[2]}`;if((m=/B4-L(\d\d)-([67])-workbook[^/]*\.mp3$/i.exec(name)))return `W4-L${m[1]}-${m[2]}`;return null}
async function audImport(files,onMsg){let n=0;
  for(const f of files){
    if(/\.mp3$/i.test(f.name)){const k=audKey(f.name);if(k){await adbPut(k,f.slice(0,f.size,'audio/mpeg'));n++;onMsg(`Đã nạp ${n} file…`)}continue}
    if(!/\.zip$/i.test(f.name))continue;
    await new Promise((res,rej)=>{const jobs=[];const uz=new fflate.Unzip();uz.register(fflate.UnzipInflate);
      uz.onfile=e=>{const k=audKey(e.name);if(!k)return;const parts=[];e.ondata=(err,d,fin)=>{if(err)return rej(err);parts.push(d);if(fin)jobs.push(adbPut(k,new Blob(parts,{type:'audio/mpeg'})).then(()=>{n++;onMsg(`Đã nạp ${n} file…`)}))};e.start()};
      const rd=f.stream().getReader();(async()=>{try{for(;;){const {done,value}=await rd.read();if(done){uz.push(new Uint8Array(0),true);break}uz.push(value)}await Promise.all(jobs);res()}catch(e){rej(e)}})()})}
  return n}
const PL={url:null,end:0};
async function playTrack(x){const blob=await adbGet(x.src);if(!blob)return false;stopSpeak();const box=$('#player'),au=$('#pl-audio');
  if(PL.url)URL.revokeObjectURL(PL.url);PL.url=URL.createObjectURL(blob);PL.end=x.t1||0;au.src=PL.url;$('#pl-title').textContent=x.bk;box.hidden=false;
  au.onloadedmetadata=()=>{au.currentTime=x.t0||0;au.playbackRate=S.rate;au.play().catch(()=>{})};
  au.ontimeupdate=()=>{if(PL.end&&au.currentTime>=PL.end){au.pause();PL.end=0}};return true}
function stopTrack(){const au=$('#pl-audio');if(au){au.pause()}const b=$('#player');if(b)b.hidden=true}

/* ===== SRS ===== */
const IV=[0,1,2,4,8,16,32];
function grade(id,ok){const c=S.srs[id];const b=ok?Math.min((c?c[0]:0)+1,6):0;S.srs[id]=[b,today()+IV[b]];save()}
const isDue=id=>S.srs[id]&&S.srs[id][1]<=today();
const isKnown=id=>S.srs[id]&&S.srs[id][0]>=1;
const ALLCARDS=()=>[...ALLC,...MULTIC,...VOCABC];
const dueCards=()=>ALLCARDS().filter(c=>isDue(c.id));
const pct=(a,b)=>b?Math.round(a/b*100):0;
const bar=(a,b)=>`<div class="bar" role="img" aria-label="${a} trên ${b}"><i style="width:${pct(a,b)}%"></i></div>`;

/* ===== Từ vựng theo đơn vị (khoảng 300 từ mỗi ngày) ===== */
/* WID: vị trí trong WORDS -> mã số cố định của từ. Tiến độ S.w lưu theo mã số cố định, nên chia lại đơn vị không làm mất tiến độ. */
const WID=WORDS.map(w=>+w[5]),POS=[];WID.forEach((id,i)=>POS[id]=i);
const wr=i=>S.w[WID[i]];
/* S.w[mã] = [hộp, ngày đến hạn]. Đúng ngay lần đầu vào hộp 3, sai về hộp 0. "Đã nắm" là hộp từ 1 trở lên. */
const unitOf=i=>UNITS.findIndex(u=>i>=u.a&&i<u.z);
function unitStat(u){let k=0,t=0;for(let i=u.a;i<u.z;i++){const r=wr(i);if(r){t++;if(r[0]>=1)k++}}return{n:u.z-u.a,known:k,tested:t,need:Math.ceil((u.z-u.a)*.95)}}
const unitDone=u=>{const s=unitStat(u);return s.known>=s.need};
function dueWords(){const a=[],t=today();for(const k in S.w)if(S.w[k][1]<=t&&POS[k]!=null)a.push(POS[k]);return a}
const knownWords=()=>{let n=0;for(const k in S.w)if(S.w[k][0]>=1)n++;return n};
function gradeW(i,ok){const r=wr(i);const b=!r?(ok?3:0):ok?Math.min(r[0]+1,6):0;S.w[WID[i]]=[b,today()+IV[b]];save()}
const showW=w=>w[0].replace(/\//g,' / ');

/* ===== Bảng phân bổ cũ theo "ngày" — CHỈ dùng nội bộ để biết mỗi bài nghe/đọc thuộc đơn vị nào.
   Giao diện không còn lộ trình theo ngày; người học tự chọn sách, chương, bài (xem phần Sách bên dưới). ===== */
const DAYS=[];
(()=>{const last={};UNITS.forEach((u,i)=>last[u.b]=i);
  UNITS.forEach((u,i)=>{DAYS.push({k:'unit',u:i,b:u.b});
    if(i===last.A)DAYS.push({k:'mock',b:'A'});
    if(i===last.B)DAYS.push({k:'exam',b:'B',id:'B1'});
    if(i===last.C)DAYS.push({k:'exam',b:'C',id:'C1'})});
  UNITS.forEach((u,i)=>{DAYS.push({k:'retest',u:i,b:u.b});if((i+1)%8===0||i===UNITS.length-1)DAYS.push({k:'exam',b:'C',id:'C'+(2+Math.floor(i/8))})})})();
const ND=DAYS.length;
/* Bài ghi d bằng mã đơn vị (vd 'k4') được đổi sang số ngày của đơn vị đó */
const dayOfUnit=uid=>DAYS.findIndex(x=>x.k==='unit'&&UNITS[x.u].id===uid)+1;
[LISTEN,READ,GAPS].forEach(arr=>arr.forEach(x=>{if(typeof x.d==='string')x.d=dayOfUnit(x.d);else if(x.src&&/^[BW]3-/.test(x.src))x.d=dayOfUnit('k3')}));
/* Gắn bài nghe, bài đọc cũ (theo band) vào các ngày học từ của band đó */
(()=>{['B','C'].forEach(b=>{const ds=DAYS.map((x,i)=>x.k==='unit'&&x.b===b&&UNITS[x.u].id[0]!=='k'?i+1:0).filter(Boolean);let n=0;
    [LISTEN,READ,GAPS].forEach(arr=>arr.filter(x=>!x.d&&x.b===b).forEach(x=>{x.d=ds[n++%ds.length]}))});
  const oldA=LISTEN.filter(x=>!x.d&&x.b==='A');oldA.forEach((x,i)=>{x.d=2+Math.floor(i/2);x.t='對話理解'});
  READ.filter(x=>!x.d&&x.b==='A').forEach((x,i)=>{x.d=3+i})})();
/* ===== Sách → chương → bài. Người học tự chọn, không có lịch, không ép tiến độ =====
   Sách 1–4 là Band A, sách 5–6 là Band B (giữ nguyên phân band của bảng từ). Ba "sách" cuối là phần còn lại
   của bảng từ TOCFL theo band, chia thành các phần khoảng 50 từ. */
const UIX={};UNITS.forEach((u,i)=>UIX[u.id]=i);
const BN=['','一','二','三','四','五','六'];
const LESSONS={},BOOKS=[];
(()=>{
  for(let n=1;n<=6;n++){const us=UNITS.map((u,i)=>i).filter(i=>new RegExp('^k'+n).test(UNITS[i].id));const ls=[];
    us.forEach(ui=>{const u=UNITS[ui];u.les.forEach(([a,z],j)=>{const no=j+(u.l0||1),k=`b${n}-${no}`;const L={k,book:'b'+n,no,u:ui,a:u.a+a,z:u.a+z,b:u.b,t:`Bài ${no}`,topic:(typeof LESSON_INFO!=='undefined'&&LESSON_INFO[k])||''};LESSONS[k]=L;ls.push(L)})});
    const ch=us.length>1?us.map(ui=>({t:`Bài ${LESSONS[ls.find(l=>l.u===ui).k].no}–${ls.filter(l=>l.u===ui).slice(-1)[0].no}`,ls:ls.filter(l=>l.u===ui).map(l=>l.k),us:[ui]}))
      :[{t:'Bài 1–5',ls:ls.slice(0,5).map(l=>l.k),us:[]},{t:`Bài 6–${ls.length}`,ls:ls.slice(5).map(l=>l.k),us:[]}];
    ch.forEach((c,i)=>c.t=`Chương ${i+1} · ${c.t}`);
    BOOKS.push({id:'b'+n,n,b:UNITS[us[0]].b,t:`來學華語 第${BN[n]}冊`,sub:`Sách ${n} · Band ${UNITS[us[0]].b}`,us,ch,ls:ls.map(l=>l.k)})}
  [['A','tA','Bảng từ TOCFL bổ sung · Band A','入門級 và 基礎級: các từ chưa có trong sách 1–4'],['B','tB','Bảng từ TOCFL · Band B','進階級 và 高階級: các từ chưa có trong sách 5–6'],['C','tC','Bảng từ TOCFL · Band C','流利級']].forEach(([b,id,t,sub])=>{
    const us=UNITS.map((u,i)=>i).filter(i=>UNITS[i].b===b&&UNITS[i].id[0]!=='k');const ch=[],all=[];
    us.forEach((ui,ci)=>{const u=UNITS[ui],n=Math.max(1,Math.round((u.z-u.a)/50)),step=(u.z-u.a)/n,ls=[];
      for(let j=0;j<n;j++){const a=u.a+Math.round(j*step),z=j===n-1?u.z:u.a+Math.round((j+1)*step),k=`${u.id}-${j+1}`;LESSONS[k]={k,book:id,no:j+1,u:ui,a,z,b,t:`Phần ${u.id.slice(1)}.${j+1}`,topic:`Từ ${WORDS[a][0].split('/')[0]} đến ${WORDS[z-1][0].split('/')[0]}`};ls.push(k);all.push(k)}
      ch.push({t:us.length>1?`Chương ${ci+1} · phần ${u.id.slice(1)}/${us.length}`:'Chương 1',ls,us:[ui]})});
    BOOKS.push({id,b,t,sub,us,ch,ls:all,list:1})})})();
const BOOK=id=>BOOKS.find(b=>b.id===id);
/* Mỗi bài nghe/đọc được gắn về một "nhà": một bài học (khi biết chắc thuộc bài nào: qua trường ls, mã track B5-L03, W3-L02… hoặc tiêu đề "Bài 3 ·")
   hoặc phần luyện tập tổng hợp của đơn vị. ID câu hỏi (l12, r40…) giữ nguyên, nên tiến độ cũ không mất. */
(()=>{const BKRE=/^[BW](\d)-L(\d\d)/;
  [LISTEN,READ,GAPS].forEach(arr=>arr.forEach(x=>{let m;
    if(x.ls&&LESSONS[x.ls])x.home=x.ls;
    else if(x.src&&(m=BKRE.exec(x.src))&&LESSONS[`b${m[1]}-${+m[2]}`])x.home=`b${m[1]}-${+m[2]}`;
    else if(x.d===1&&x.t&&(m=/^Bài (\d+)/.exec(x.t))&&LESSONS['b1-'+(+m[1])])x.home='b1-'+(+m[1]);
    else{const dd=DAYS[x.d-1];x.home='u:'+(dd&&dd.u!=null?UNITS[dd.u].id:'')}}))})();
const homeName=h=>h.startsWith('u:')?(()=>{const u=UNITS[UIX[h.slice(2)]];return u?'Luyện tập tổng hợp · '+u.t:'Luyện tập'})():(()=>{const L=LESSONS[h],B=BOOK(L.book);return `${B.t} · ${L.t}`})();
const setItems=(kind,h)=>kind==='l'?LISTEN.filter(x=>x.home===h):[...READ.filter(x=>x.home===h),...GAPS.filter(x=>x.home===h)];
/* Bài dùng file nghe của sách chỉ tính vào mốc hoàn thành khi thiết bị đã có file đó */
const usable=x=>!x.src||ADB.keys.has(x.src);
function setStat(kind,h,old){const ks=setItems(kind,h).filter(usable).filter(x=>!old||!x.nw).flatMap(x=>(x.qs||[0]).map((_,i)=>x.id+'-'+i+'p'));const done=ks.filter(k=>S.q[k]!=null),ok=done.filter(k=>S.q[k]===0);
  return{n:ks.length,nq:setItems(kind,h).reduce((a,x)=>a+(x.qs||[0]).length,0),done:done.length,ok:ok.length,pass:ks.length>0&&done.length===ks.length&&ok.length>=Math.ceil(ks.length*.8)}}
const bestMock=()=>S.hist.filter(h=>h.k==='A').reduce((b,h)=>!b||Math.min(h.L,h.R)>Math.min(b.L,b.R)?h:b,null);
/* Tiêu chuẩn hoàn thành giữ như cũ: từ vựng nắm 95%, nghe và đọc đúng 80% */
function rangeStat(a,z){let k=0,t=0;for(let i=a;i<z;i++){const r=wr(i);if(r){t++;if(r[0]>=1)k++}}return{n:z-a,known:k,tested:t,need:Math.ceil((z-a)*.95)}}
function lessonStat(k){const L=LESSONS[k],v=rangeStat(L.a,L.z),l=setStat('l',k),r=setStat('r',k);
  const vOk=v.known>=v.need,done=vOk&&(!l.n||l.pass)&&(!r.n||r.pass);
  /* Bài đọc bổ sung sau (x.nw) làm bài đã hoàn thành trước đó chưa đạt lại. "was": đã đạt mốc với bộ câu cũ */
  let was=false;if(!done&&vOk&&(!l.n||l.pass)&&READ.some(x=>x.nw&&x.home===k)){const ro=setStat('r',k,1);was=!ro.n||ro.pass}
  const need=[];if(!vOk)need.push(`từ vựng: nắm thêm ${v.need-v.known} từ`);
  [['bài nghe',l],['bài đọc',r]].forEach(([n,x])=>{if(!x.n||x.pass)return;const left=x.n-x.done,more=Math.max(0,Math.ceil(x.n*.8)-x.ok);
    need.push(left?`${n}: còn ${left} câu chưa làm${more>left?`, cần đúng thêm ${more} câu`:''}`:`${n}: đúng ${x.ok}/${x.n}, cần ${Math.ceil(x.n*.8)} — làm lại các câu sai`)});
  const parts=[pct(v.known,v.need)].concat(l.n?[pct(l.ok,Math.ceil(l.n*.8))]:[],r.n?[pct(r.ok,Math.ceil(r.n*.8))]:[]);
  return{v,l,r,vOk,done,was,need,pc:Math.round(parts.reduce((s,p)=>s+Math.min(100,p),0)/parts.length),started:v.tested>0||l.done>0||r.done>0}}
const lessonsDone=()=>Object.keys(LESSONS).filter(k=>lessonStat(k).done).length;
function bookStat(B){let d=0,s=0;B.ls.forEach(k=>{const st=lessonStat(k);if(st.done)d++;else if(st.started)s++});const v=rangeStat(LESSONS[B.ls[0]].a,LESSONS[B.ls[B.ls.length-1]].z);return{n:B.ls.length,done:d,started:s,v}}
/* ===== Điều hướng ===== */
const NAV=[['hom-nay','Tổng quan'],['sach','Học theo sách'],['ngu-phap','Ngữ pháp'],['tu-vung','Từ vựng TOCFL'],['on-tap','Ôn tập'],['chu-phon','Chữ Phồn thể'],['dai-loan','Từ riêng Đài Loan'],['thi-thu','Thi thử'],['cam-nang','Cẩm nang kỳ thi'],['tai-khoan','Tài khoản'],['quan-tri','Quản trị']];
/* Mục Quản trị chỉ hiện sau khi đã nhập đúng mật khẩu quản trị một lần trên máy này */
const navShown=()=>NAV.filter(([h])=>h!=='quan-tri'||localStorage.getItem(ADMKEY));
let sub=null;      /* phiên học thẻ, trắc nghiệm hoặc bài thi đang mở */
let ui={unit:null,gloss:{},shown:{},vq:'',gq:'',def:null,wd:null,tab:{}};
const ORD={};const ord=(k,n)=>ORD[k]||(ORD[k]=shuffle([...Array(n).keys()]));
/* Đường dẫn: #sach, #sach/b5 (một cuốn), #bai/b5-3 (một bài). Đường dẫn cũ #lo-trinh chuyển sang #sach. */
const routeArgs=()=>{const p=location.hash.slice(1).split('/').map(decodeURIComponent);if(p[0]==='lo-trinh')p[0]='sach';return p};
const route=()=>{const h=routeArgs()[0];if(h==='bai'&&LESSONS[routeArgs()[1]])return 'bai';return NAV.some(n=>n[0]===h)?h:'hom-nay'};
const navOf=r=>r==='bai'?'sach':r;
function render(){const r=route();
  const dw=dueWords().length,dc=dueCards().length;
  $('#nav').innerHTML=navShown().map(([h,t])=>{const n=h==='on-tap'?dw:h==='chu-phon'?dc:0;return `<a href="#${h}" ${h===navOf(r)?'aria-current="page"':''}>${t}${n?`<b>${n}</b>`:''}</a>`}).join('');
  const m=$('#main');
  m.innerHTML=sub?({mock:vMock,quiz:vQuiz,study:vStudy,wt:vWT,set:vSet})[sub.type]():({'hom-nay':vToday,'sach':vBooks,'bai':vLesson,'ngu-phap':vGrammar,'tu-vung':vUnits,'on-tap':vReview,'chu-phon':vChars,'dai-loan':vVocab,'thi-thu':vMockHome,'cam-nang':vGuide,'tai-khoan':vAccount,'quan-tri':vAdmin})[r]();
  if(!sub&&r==='ngu-phap'&&ui.gq)filterGram();
  setSync(syncState)}
addEventListener('hashchange',()=>{if(sub&&sub.type==='mock'&&sub.stage!=='done'&&sub.stage!=='intro'){/* giữ bài thi */}else sub=null;ui.unit=null;ui.wd=null;renderWD();stopSpeak();
  if(route()==='bai'){const k=routeArgs()[1];if(S.last!==k){S.last=k;save()}}
  render();scrollTo(0,0)});

/* ===== Khung chung: danh sách việc có thanh tiến độ ===== */
const chip=t=>t.done?'<span class="chip ok">Hoàn thành</span>':t.was?'<span class="chip mid" title="Đã từng hoàn thành, nay có bài đọc mới">Có bài mới</span>':t.pc>0?`<span class="chip mid">Đang học ${Math.min(99,t.pc)}%</span>`:'<span class="chip">Chưa học</span>';
/* t.x là HTML đã an toàn (tự escape khi tạo), t.p là chữ thường */
function taskList(T){return `<ul class="tasks">${T.map(t=>`<li class="${t.done?'done':''}"><div class="tk"><b>${t.x}</b><span class="muted small">${esc(t.p)}</span>${bar(Math.min(t.pc,100),100)}</div>
   <div class="tkr">${chip(t)}${t.a?`<button class="btn sm ${t.done?'ghost':''}" data-a="${t.a}" data-arg="${esc(t.arg??'')}">${t.done?'Xem lại':t.btn}</button>`:''}</div></li>`).join('')}</ul>`}
const setTask=(kd,name,h,st)=>({x:`${name}: ${st.nq} câu`,done:st.pass,p:st.n?`Đã làm ${st.done}/${st.n}, đúng ${st.ok}. Mốc hoàn thành: đúng ${Math.ceil(st.n*.8)} câu (80%).`:'Phần này dùng file nghe của sách mà thiết bị chưa có, nên chưa tính điểm. Vẫn làm thử được.',pc:st.n?pct(st.ok,Math.ceil(st.n*.8)):0,a:'set',arg:kd+'|'+h,btn:st.done?'Làm tiếp':'Bắt đầu'});
function lessonTasks(k){const s=lessonStat(k),T=[];
  T.push({x:`Từ vựng: ${s.v.n} từ`,done:s.vOk,p:`${s.v.known}/${s.v.n} từ đã nắm. Mốc hoàn thành: ${s.v.need} từ (95%).`,pc:pct(s.v.known,s.v.need),a:'lwt',arg:k,btn:s.v.tested?'Kiểm tra tiếp':'Kiểm tra từ'});
  if(s.l.nq)T.push(setTask('l','Luyện nghe',k,s.l));
  if(s.r.nq)T.push(setTask('r','Luyện đọc',k,s.r));
  return T}
function unitTasks(ui_){const u=UNITS[ui_],h='u:'+u.id,T=[];
  const l=setStat('l',h),r=setStat('r',h);if(l.nq)T.push(setTask('l','Luyện nghe tổng hợp',h,l));if(r.nq)T.push(setTask('r','Luyện đọc tổng hợp',h,r));
  const dr=S.dr[u.id];T.push({x:'Nghe từ, chọn chữ: 30 từ ngẫu nhiên',done:dr>=80,p:dr==null?'Chưa làm. Mốc: đúng từ 80%.':`Lần tốt nhất đúng ${dr}%. Mốc: 80%.`,pc:dr||0,a:'drill',arg:ui_,btn:dr==null?'Bắt đầu':'Làm lại'});
  const rt=S.rt[u.id];T.push({x:`Kiểm tra lại toàn bộ ${u.z-u.a} từ, không học trước`,done:rt>=90,p:rt==null?'Nên làm khi đã học xong các bài. Mốc: đúng ngay lần đầu từ 90%.':`Lần gần nhất đúng ${rt}%. Mốc: 90%.`,pc:rt||0,a:'retest',arg:ui_,btn:rt==null?'Bắt đầu':'Làm lại'});
  return T}
const lessonName=k=>{const L=LESSONS[k];return `${L.t}${L.topic?' · '+L.topic:''}`};
function nextLesson(){for(const B of BOOKS)for(const k of B.ls)if(!lessonStat(k).done)return k;return 'b1-1'}
const weakWords=()=>{const a=[];for(const k in S.w)if(S.w[k][0]===0&&POS[k]!=null)a.push(POS[k]);return a};

/* ===== Tổng quan ===== */
function bookCard(B){const s=bookStat(B);return `<article class="card deck book"><p class="eyebrow">${esc(B.sub)}</p><h2>${B.list?esc(B.t):zh(B.t)}</h2>${bar(s.done,s.n)}
  <p class="small">${s.done}/${s.n} bài hoàn thành${s.started?` · ${s.started} bài đang học`:''} · ${s.v.known}/${s.v.n} từ đã nắm</p><div class="row"><a class="btn sm" href="#sach/${B.id}">Mở ${B.list?'bảng từ':'sách'}</a></div></article>`}
function vToday(){const kn=knownWords(),due=dueWords().length,weak=weakWords().length,ld=lessonsDone(),NL=Object.keys(LESSONS).length;
  const last=S.last&&LESSONS[S.last]?S.last:null,k=last||nextLesson(),L=LESSONS[k],B=BOOK(L.book),st=lessonStat(k);
  return `<header class="head"><p class="eyebrow">Học theo tốc độ của bạn</p><h1>${AU&&AU.name?'Chào '+esc(AU.name):'Tổng quan'}</h1>
   <p class="lead">Chọn sách và bài bạn muốn học, theo thứ tự nào cũng được. Không có lịch và không có hạn chót. Mỗi bài tự đánh dấu hoàn thành khi bạn đạt mốc: nắm 95% từ vựng, đúng 80% bài nghe và bài đọc.</p></header>
  <section class="card cont"><p class="eyebrow">${last?'Học tiếp':'Gợi ý bắt đầu'}</p><h2>${B.list?esc(B.t):zh(B.t)} · ${esc(lessonName(k))}</h2>${bar(st.pc,100)}
   <p class="small muted">${st.done?'Bài này đã hoàn thành.':st.was?'Đã hoàn thành trước đây, nay có bài đọc mới bổ sung.':st.started?`Đã đạt ${st.pc}% các mốc của bài. Còn cần: ${esc(st.need.join(' · '))}.`:'Chưa bắt đầu.'}</p>
   <div class="row"><a class="btn" href="#bai/${k}">${st.started?'Học tiếp bài này':'Vào bài'}</a><a class="btn ghost" href="#sach">Chọn bài khác</a></div></section>
  <section class="tiles">
   <div class="tile"><span class="num">${kn}<small>/${WORDS.length}</small></span><span class="lab">từ TOCFL đã nắm</span></div>
   <div class="tile"><span class="num">${ld}<small>/${NL}</small></span><span class="lab">bài đã hoàn thành</span></div>
   <div class="tile ${due?'attn':''}"><span class="num">${due}</span><span class="lab">từ đến hạn ôn</span>${due?'<button class="btn sm" data-a="wreview">Ôn ngay</button>':''}</div>
   <div class="tile"><span class="num">${weak}</span><span class="lab">từ còn yếu</span>${weak?'<button class="btn sm ghost" data-a="weak">Ôn từ yếu</button>':''}</div>
  </section>
  ${['A','B','C'].map(b=>`<section><h2 class="sec">Band ${b}</h2><div class="decks">${BOOKS.filter(x=>x.b===b).map(bookCard).join('')}</div></section>`).join('')}
  <section class="card"><h2>File nghe của sách</h2><p>Các bài nghe có nhãn "giọng thật" dùng file nghe của bộ sách ${zh('來學華語')}. File nằm trên máy của bạn, web không chứa sẵn. Mỗi thiết bị nạp một lần: chọn file zip mình gửi (hoặc các file zip gốc của sách), web chỉ lấy track bài khoá và track nghe hiểu.</p>
   <p><b>${ADB.keys.size}</b> track đang có trên thiết bị này. <span id="aud-msg" class="muted"></span></p>
   <div class="row"><label class="btn sm" for="in-aud">Nạp file nghe<input type="file" id="in-aud" accept=".zip,.mp3,audio/mpeg,application/zip" multiple data-c="aud" hidden></label>${ADB.keys.size?'<button class="btn sm ghost" data-a="audclear">Xoá file nghe khỏi máy này</button>':''}</div></section>
  <section class="card"><h2>Sao lưu tiến độ</h2><p>Tiến độ lưu trên thiết bị này${AU?' và đồng bộ theo tài khoản':''}. Tải file sao lưu về rồi nhập ở máy khác để học tiếp, hoặc giữ lại phòng khi xoá dữ liệu trình duyệt.</p>
   <div class="row"><button class="btn sm" data-a="export">Tải file sao lưu</button><label class="btn sm ghost" for="in-import">Nhập file sao lưu<input type="file" id="in-import" accept="application/json,.json" data-c="import" hidden></label></div>
   <p class="muted small">Nhập file sẽ thay toàn bộ tiến độ đang có trên thiết bị này.</p></section>`}

/* ===== Thư viện sách ===== */
function vBooks(){const id=routeArgs()[1],B=id&&BOOK(id);if(B)return vBook(B);
  return `<header class="head"><h1>Học theo sách</h1><p class="lead">Sáu cuốn ${zh('來學華語')} chia theo chương và bài. Mỗi bài có từ vựng kèm giải thích, ghi chú ngữ pháp, bài nghe và bài đọc. Phần từ của bảng TOCFL không có trong sách được gom thành các "bảng từ" theo band. Bạn tự chọn học bài nào trước cũng được.</p></header>
  ${['A','B','C'].map(b=>`<section><h2 class="sec">Band ${b} · ${zh(['入門基礎級','進階高階級','流利精通級'][' ABC'.indexOf(b)-1])}</h2><div class="decks">${BOOKS.filter(x=>x.b===b).map(bookCard).join('')}</div></section>`).join('')}
  <p class="muted small">Phân band giữ đúng như bảng từ TOCFL bản 2023: sách 1–4 thuộc Band A, sách 5–6 thuộc Band B. Band C hiện có từ vựng, ghi chú ngữ pháp văn viết và bài đọc do Claude biên soạn (không phải tài liệu chính thức).</p>`}
function lessonRow(k){const s=lessonStat(k),L=LESSONS[k],g=(typeof GRAM!=='undefined'&&GRAM[k]||[]).length;
  return `<a class="lesson ${s.done?'done':''}" href="#bai/${k}"><span class="ln">${esc(L.t)}</span><span class="lt">${esc(L.topic||'')}<small class="muted">${s.v.n} từ${g?` · ${g} điểm ngữ pháp`:''}${s.l.nq?` · ${s.l.nq} câu nghe`:''}${s.r.nq?` · ${s.r.nq} câu đọc`:''}</small></span><span class="lr">${chip(s)}</span></a>`}
function vBook(B){const s=bookStat(B);
  const practice=us=>us.map(ui_=>`<div class="daybox"><h3>Luyện tập tổng hợp và ôn cả phần · ${esc(UNITS[ui_].t)}</h3>${taskList(unitTasks(ui_))}</div>`).join('');
  return `<header class="head"><p class="eyebrow"><a href="#sach">Học theo sách</a> · ${esc(B.sub)}</p><h1>${B.list?esc(B.t):zh(B.t)}</h1>
   <p class="lead">${s.done}/${s.n} bài hoàn thành · ${s.v.known}/${s.v.n} từ đã nắm. Bấm vào bài bất kỳ để học.</p>${bar(s.done,s.n)}</header>
  ${B.ch.map(c=>`<section class="card"><h2>${esc(c.t)}</h2><div class="lessons">${c.ls.map(lessonRow).join('')}</div>${practice(c.us)}</section>`).join('')}
  ${B.ch.every(c=>!c.us.length)?`<section class="card"><h2>Cả cuốn sách</h2>${practice(B.us)}</section>`:''}`}

/* ===== Một bài học ===== */
const mix=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/[㐀-鿿][㐀-鿿，。！？、；：「」『』（）…～]*/g,m=>`<span lang="zh-Hant" class="zh">${m}</span>`);
const paras=s=>String(s||'').split('\n').filter(Boolean).map(p=>`<p>${mix(p)}</p>`).join('');
function gramBlock(g,open){return `<details class="gram" ${open?'open':''}><summary>${mix(g.t)}</summary><div class="gbody">
  ${g.f?`<div class="formula">${mix(g.f)}</div>`:''}${paras(g.e)}
  ${g.x&&g.x.length?`<h4>Ví dụ và phân tích</h4><ol class="exs">${g.x.map(([z,v,a])=>`<li><p>${zhDef(z)}</p><p class="vi">${esc(v)}</p>${a?`<p class="ana">${mix(a)}</p>`:''}</li>`).join('')}</ol>`:''}
  ${g.m&&g.m.length?`<h4>Lỗi sai thường gặp</h4><ul class="errs">${g.m.map(([w,r,why])=>`<li><p><span class="bad-x">✗</span> ${zh(w)}</p><p><span class="ok-x">✓</span> ${zh(r)}</p><p class="ana">${mix(why)}</p></li>`).join('')}</ul>`:''}
  ${g.c?`<h4>Phân biệt</h4>${paras(g.c)}`:''}</div></details>`}
function confBlock(c){return `<details class="gram"><summary>${mix(c.t)}</summary><div class="gbody">${paras(c.e)}${c.x&&c.x.length?`<ol class="exs">${c.x.map(([z,v])=>`<li><p>${zhDef(z)}</p><p class="vi">${esc(v)}</p></li>`).join('')}</ol>`:''}</div></details>`}
function vLesson(){const k=routeArgs()[1],L=LESSONS[k],B=BOOK(L.book),i=B.ls.indexOf(k),prev=B.ls[i-1],next=B.ls[i+1],s=lessonStat(k);
  const tab=ui.tab[k]||'tv',gram=(typeof GRAM!=='undefined'&&GRAM[k])||[],conf=(typeof CONF!=='undefined'?CONF.filter(c=>c.ls===k):[]);
  const words=[];for(let j=L.a;j<L.z;j++)words.push(j);
  const keyw=words.filter(j=>{const n=noteOf(j);return n&&!n.s});
  const T=[['tv',`Từ vựng (${words.length})`],['np',`Ngữ pháp (${gram.length})`],['lt',`Luyện tập (${s.l.nq+s.r.nq} câu)`]];
  let body='';
  if(tab==='tv')body=`<section class="card"><div class="row between"><h2>Từ vựng của bài</h2><div class="row"><button class="btn sm" data-a="lwt" data-arg="${k}">${s.v.tested?'Kiểm tra tiếp':'Kiểm tra từ'}</button><button class="btn sm ghost" data-a="lall" data-arg="${k}">Ôn lại cả bài</button><button class="btn sm ghost" data-a="ldrill" data-arg="${k}">Nghe từ, chọn chữ</button></div></div>
     <p class="muted small">Bấm vào một từ để xem giải thích: nghĩa, cách dùng, ví dụ, phân tích chữ và các từ liên quan.${keyw.length?' Từ có dấu ★ là từ trọng tâm, có phần giải thích dài hơn.':''}</p>
     ${keyw.length?`<h3>Từ trọng tâm</h3><div class="keyw">${keyw.map(j=>{const n=noteOf(j),w=WORDS[j];return `<button class="kw" data-a="word" data-i="${j}"><b lang="zh-Hant">${esc(showW(w))}</b><span class="muted small">${esc(w[2])}${n.p?' · '+esc(n.p):''}</span><span class="small">${esc(n.m||w[3])}</span></button>`}).join('')}</div>`:''}
     <div class="scroll"><table class="wtab"><thead><tr><th>Từ</th><th>Phiên âm</th><th>Nghĩa</th><th></th></tr></thead><tbody>${words.map(j=>{const w=WORDS[j],r=wr(j);return `<tr><td><button class="wlink" data-a="word" data-i="${j}" lang="zh-Hant">${esc(showW(w))}${(n=>n&&!n.s)(noteOf(j))?' <span class="star">★</span>':''}</button></td><td>${esc(w[2])}</td><td>${esc(w[3])}</td><td>${!r?'':r[0]>=1?'<span class="chip ok">đã nắm</span>':'<span class="chip bad">còn yếu</span>'}</td></tr>`}).join('')}</tbody></table></div></section>
    ${conf.length?`<section class="card"><h2>Phân biệt từ dễ nhầm</h2>${conf.map(confBlock).join('')}</section>`:''}`;
  else if(tab==='np')body=gram.length?`<section class="card"><h2>Ngữ pháp trọng tâm</h2><p class="muted small">Các điểm ngữ pháp chọn theo từ vựng và nội dung của bài. Mỗi điểm có công thức, giải thích, ví dụ phân tích, lỗi hay gặp và phần phân biệt. Bấm vào chữ Hán trong ví dụ để tra nghĩa.</p>${gram.map((g,n)=>gramBlock(g,n===0)).join('')}</section>`
    :`<section class="card"><h2>Ngữ pháp</h2><p>${B.list?'Phần bảng từ này chưa có điểm ngữ pháp riêng (Band C có một số điểm ngữ pháp văn viết gắn vào phần chứa hư từ tương ứng).':'Bài này chưa có ghi chú ngữ pháp riêng.'} Xem toàn bộ các điểm ngữ pháp ở mục <a href="#ngu-phap">Ngữ pháp</a>.</p></section>`;
  else body=`<section class="card"><h2>Luyện tập</h2>${s.l.nq||s.r.nq?taskList(lessonTasks(k).slice(1)):`<p>Bài này chưa có bài nghe, bài đọc riêng. ${B.list?'':'Các bài luyện tổng hợp của sách nằm ở trang sách.'}</p>`}
    <p class="muted small">Câu hỏi, đáp án do Claude soạn theo nội dung bài. Bài "giọng thật" phát file nghe của sách; lời thoại xem trong sách.</p><div class="row"><a class="btn sm ghost" href="#sach/${B.id}">Luyện tập tổng hợp của ${B.list?'bảng từ':'sách'}</a></div></section>`;
  return `<header class="head"><p class="eyebrow"><a href="#sach/${B.id}">${B.list?esc(B.t):zh(B.t)}</a></p><h1>${esc(L.t)}${L.topic?` · ${mix(L.topic)}`:''}</h1>
   <p class="lead">${s.done?'<span class="chip ok">Hoàn thành</span> Bạn đã đạt mọi mốc của bài này. Có thể ôn lại bất cứ lúc nào.':s.was?'<span class="chip mid">Có bài mới</span> Bạn đã hoàn thành bài này trước đây. Bài vừa được bổ sung bài đọc mới; làm xong và đúng 80% là bài hoàn thành lại. Kết quả cũ vẫn giữ nguyên.':'Học theo thứ tự gợi ý: xem từ vựng và ngữ pháp, kiểm tra từ, rồi làm bài nghe và bài đọc.'}</p>
   ${!s.done&&s.need.length?`<p class="small need"><b>Còn cần:</b> ${esc(s.need.join(' · '))}</p>`:''}</header>
  <section class="card">${taskList(lessonTasks(k))}</section>
  <div class="tabs" role="tablist">${T.map(([t,n])=>`<button role="tab" aria-selected="${t===tab}" data-a="tab" data-k="${k}" data-t="${t}">${n}</button>`).join('')}</div>
  ${body}
  <nav class="row between pager">${prev?`<a class="btn ghost sm" href="#bai/${prev}">← ${esc(LESSONS[prev].t)}</a>`:'<span></span>'}${next?`<a class="btn ghost sm" href="#bai/${next}">${esc(LESSONS[next].t)} →</a>`:`<a class="btn ghost sm" href="#sach/${B.id}">Về trang sách</a>`}</nav>`}

/* ===== Ngữ pháp: mọi điểm ngữ pháp theo sách ===== */
/* Lọc điểm ngữ pháp ngay trên trang, không vẽ lại cả trang để ô tìm không mất con trỏ */
function filterGram(){const f=ui.gq.trim().toLowerCase();document.querySelectorAll('#gall details.gram').forEach(d=>d.hidden=!!f&&!d.textContent.toLowerCase().includes(f));
  document.querySelectorAll('#gall .gles,#gall>section').forEach(b=>b.hidden=!!f&&![...b.querySelectorAll('details.gram')].some(d=>!d.hidden))}
function vGrammar(){const G=typeof GRAM!=='undefined'?GRAM:{},n=Object.values(G).reduce((s,a)=>s+a.length,0),cf=typeof CONF!=='undefined'?CONF:[];
  return `<header class="head"><h1>Ngữ pháp</h1><p class="lead">${n} điểm ngữ pháp, xếp theo sách và bài. Mỗi điểm có công thức, giải thích, ví dụ phân tích từng câu, lỗi hay gặp và cách phân biệt với cấu trúc gần giống.</p>
   <label class="fld" for="gq">Tìm điểm ngữ pháp<input id="gq" type="search" data-c="gq" value="${esc(ui.gq)}" placeholder="vd: 把, 了, so sánh, 以免"></label></header>
  <div id="gall">${BOOKS.filter(B=>B.ls.some(k=>G[k]&&G[k].length)).map(B=>`<section class="card"><h2>${B.list?esc(B.t):zh(B.t)} <span class="muted small">${esc(B.sub)}</span></h2>
   ${B.ls.filter(k=>G[k]&&G[k].length).map(k=>`<div class="gles"><h3><a href="#bai/${k}">${esc(lessonName(k))}</a></h3>${G[k].map(g=>gramBlock(g,false)).join('')}</div>`).join('')}</section>`).join('')}
  ${cf.length?`<section class="card"><h2>Phân biệt từ dễ nhầm</h2>${cf.map(confBlock).join('')}</section>`:''}</div>`}

/* ===== Ôn tập ===== */
function vReview(){const due=dueWords().length,weak=weakWords().length,dc=dueCards().length;
  return `<header class="head"><h1>Ôn tập</h1><p class="lead">Ôn khi bạn muốn: từ đến hạn theo lịch lặp lại ngắt quãng, từ còn yếu, và bài kiểm tra lại cả phần (trước đây là "vòng 2"). Không có bài nào bắt buộc theo ngày.</p></header>
  <section class="tiles">
   <div class="tile ${due?'attn':''}"><span class="num">${due}</span><span class="lab">từ đến hạn ôn</span>${due?'<button class="btn sm" data-a="wreview">Ôn ngay</button>':''}</div>
   <div class="tile"><span class="num">${weak}</span><span class="lab">từ còn yếu (trả lời sai gần nhất)</span>${weak?'<button class="btn sm ghost" data-a="weak">Ôn từ yếu</button>':''}</div>
   <div class="tile"><span class="num">${dc}</span><span class="lab">thẻ chữ Phồn đến hạn</span>${dc?'<button class="btn sm ghost" data-a="review">Ôn thẻ</button>':''}</div></section>
  <section class="card"><h2>Cách tính lịch ôn</h2><p>Từ đúng ngay lần đầu vào hộp 3 và quay lại sau 4 ngày; sai thì về hộp 0 và phải đúng 2 lần liên tiếp trong buổi mới qua. Mỗi lần đúng tiếp, khoảng cách giãn ra: 1, 2, 4, 8, 16, 32 ngày. Bỏ vài ngày không sao: từ đến hạn chỉ dồn lại, không mất.</p></section>
  ${BOOKS.map(B=>`<section class="card"><h2>${B.list?esc(B.t):zh(B.t)}</h2>${B.us.map(ui_=>`<div class="daybox"><h3>${esc(UNITS[ui_].t)}</h3>${taskList(unitTasks(ui_).filter(t=>t.a==='drill'||t.a==='retest'))}</div>`).join('')}</section>`).join('')}`}

/* ===== Chi tiết một từ ===== */
const LVL=['','入門級 · A1','基礎級 · A2','進階級 · B1','高階級 · B2','流利級 · C1'];
const formsOf=w=>w[0].split('/').flatMap(v=>{const m=/^(.*)\((.*)\)(.*)$/.exec(v);return m?[m[1]+m[2]+m[3],m[1]+m[3]]:[v]}).filter(Boolean);
const WIDX=new Map();WORDS.forEach((w,i)=>formsOf(w).forEach(f=>{if(!WIDX.has(f))WIDX.set(f,i)}));
const noteOf=i=>{if(typeof VNOTE==='undefined')return null;for(const f of formsOf(WORDS[i]))if(VNOTE[f])return VNOTE[f];return null};
let CTX=null;
function ctxSentences(){if(CTX)return CTX;CTX=[];const add=(t,h)=>String(t).split(/(?<=[。！？])/).forEach(s=>{s=s.replace(/^(男|女)：/,'').trim();if(s.length>=4&&HZ.test(s))CTX.push([s,h])});
  LISTEN.forEach(x=>(x.l||[]).forEach(l=>add(l,x.home)));READ.forEach(x=>{if(x.k!=='c')add(x.x,x.home)});GAPS.forEach(x=>add(x.s.replace(/＿+/,x.o[0]),x.home));return CTX}
function renderWD(){const el=$('#wd');if(!el)return;if(ui.wd==null){el.hidden=true;el.innerHTML='';return}
  const i=ui.wd,w=WORDS[i],f=formsOf(w),main=f[0],n=noteOf(i),r=wr(i),lv=+w[4]||0;
  const ctx=ctxSentences().filter(([s])=>f.some(x=>s.includes(x))).sort((a,b)=>a[0].length-b[0].length).slice(0,4);
  const chars=Array.from(main).filter(c=>HZ.test(c));
  const rel=[];if(chars.length){for(let j=0;j<WORDS.length&&rel.length<40;j++){if(j===i)continue;const o=WORDS[j];if(+o[4]<=lv+1&&chars.some(c=>o[0].includes(c)))rel.push(j)}}
  rel.sort((a,b)=>(+WORDS[a][4])-(+WORDS[b][4])||WORDS[a][0].length-WORDS[b][0].length);
  const sec=(t,h)=>h?`<h3>${t}</h3>${h}`:'';
  el.innerHTML=`<div class="wd-bg" data-a="wdclose"></div><div class="wd-box" role="dialog" aria-modal="true" aria-label="Chi tiết từ ${esc(main)}">
   <div class="row between"><div><span class="wd-w" lang="zh-Hant">${esc(showW(w))}</span>${w[1]!==w[0]?` <span lang="zh-Hans" class="zh muted">Giản: ${esc(w[1])}</span>`:''}</div><button class="btn ghost sm" data-a="wdclose">Đóng <kbd>Esc</kbd></button></div>
   <p class="wd-py">${esc(w[2])} ${lv?`<span class="chip">${LVL[lv]}</span>`:''} ${n&&n.p?`<span class="chip mid">${esc(n.p)}</span>`:''} ${!r?'':r[0]>=1?'<span class="chip ok">đã nắm</span>':'<span class="chip bad">còn yếu</span>'}</p>
   <div class="row"><button class="btn sm ghost" data-a="say" data-t="${esc(main.replace(/[（(].*?[)）]/g,''))}">Nghe đọc</button></div>
   ${sec('Nghĩa',`<p>${esc(n&&n.m?n.m:w[3])}</p>${n&&n.m&&n.m!==w[3]?`<p class="muted small">Từ điển CVDICT: ${esc(w[3])}</p>`:''}`)}
   ${n?sec('Cách dùng',paras(n.u))+sec('Cụm từ thường đi kèm',n.c?`<p class="colloc">${n.c.split('|').map(x=>`<span>${mix(x.trim())}</span>`).join('')}</p>`:'')
     +sec('Ví dụ',n.x&&n.x.length?`<ol class="exs">${n.x.map(([z,v])=>`<li><p>${zhDef(z)}</p><p class="vi">${esc(v)}</p></li>`).join('')}</ol>`:'')
     +sec('Phân biệt với từ dễ nhầm',paras(n.d))+sec('Mẹo ghi nhớ',paras(n.k)):''}
   ${chars.length>1?sec('Phân tích từng chữ',`<ul class="chars">${chars.map(c=>{const d=DICT.get(c);return `<li><b lang="zh-Hant" class="zh">${c}</b>${T2S[c]?` <span lang="zh-Hans" class="muted">(${T2S[c]})</span>`:''} ${d?`<span class="muted">${esc(d.py)}</span> ${esc(d.vi)}`:''}</li>`}).join('')}</ul>${n&&n.k?'':'<p class="muted small">Ghép nghĩa từng chữ để nhớ nghĩa cả từ: đây là cách nhớ từ Hán nhanh nhất cho người Việt.</p>'}`):''}
   ${sec('Gặp trong bài học',ctx.length?`<ul class="ctx">${ctx.map(([s,h])=>`<li><p>${zhDef(s)}</p><p class="muted small">${h&&!h.startsWith('u:')&&LESSONS[h]?`<a href="#bai/${h}">${esc(homeName(h))}</a>`:esc(homeName(h||''))}</p></li>`).join('')}</ul>`:'')}
   ${sec('Từ liên quan',rel.length?`<div class="rel">${rel.slice(0,10).map(j=>`<button class="kw sm" data-a="word" data-i="${j}"><b lang="zh-Hant">${esc(WORDS[j][0].split('/')[0])}</b><span class="small muted">${esc(WORDS[j][3].split(';')[0])}</span></button>`).join('')}</div>`:'')}
   <p class="muted small">Nghĩa gốc lấy từ từ điển mở CVDICT. ${n?'Phần cách dùng, ví dụ, phân biệt do Claude soạn cho người học Việt.':'Câu ví dụ lấy từ các bài nghe, bài đọc trong web.'}</p></div>`;
  el.hidden=false;const b=el.querySelector('.wd-box');if(b){b.scrollTop=0;b.querySelector('button')?.focus()}}

/* ===== Từ vựng ===== */
function vUnits(){if(ui.unit!=null)return vUnitList(ui.unit);const due=dueWords().length;
  return `<header class="head"><h1>Từ vựng TOCFL</h1><p class="lead">${WORDS.length} từ của bảng từ chính thức, chia thành ${UNITS.length} đơn vị. Bài kiểm tra cho bạn xem từ bằng chữ Phồn và chọn nghĩa. Từ nào đúng ngay lần đầu được tính là đã nắm, từ nào sai sẽ quay lại cho đến khi đúng.</p>
   ${due?`<button class="btn" data-a="wreview">Ôn ${due} từ đến hạn</button>`:''}</header>
  <section class="decks">${UNITS.map((u,i)=>{const s=unitStat(u);return `<article class="card deck"><p class="eyebrow">Band ${u.b} · ${s.n} từ</p><h2>${zh(u.t)}</h2>${bar(s.known,s.n)}<p class="small">${s.known}/${s.n} từ đã nắm${s.tested-s.known?`, ${s.tested-s.known} từ còn yếu`:''} ${s.known>=s.need?'<span class="chip ok">Hoàn thành</span>':''}</p>
   <div class="row"><button class="btn sm" data-a="wt" data-arg="${i}">${s.tested?'Kiểm tra tiếp':'Kiểm tra'}</button><button class="btn sm ghost" data-a="ulist" data-arg="${i}">Xem danh sách</button></div></article>`}).join('')}</section>
  <p class="muted small">Bảng từ: TOCFL bản 2023. Nghĩa tiếng Việt lấy tự động từ từ điển mở CVDICT nên đôi chỗ chưa sát nghĩa dùng trong đề.</p>`}
function vUnitList(ui_){const u=UNITS[ui_],rows=[];
  for(let i=u.a;i<u.z;i++){const le=u.les&&u.les.findIndex(r=>r[0]===i-u.a);if(u.les&&le>=0)rows.push(`<tr><th colspan="4">Bài ${le+(u.l0||1)}</th></tr>`);const w=WORDS[i],r=wr(i);
    rows.push(`<tr><td><button class="wlink" data-a="word" data-i="${i}" lang="zh-Hant">${esc(showW(w))}${(n=>n&&!n.s)(noteOf(i))?' <span class="star">★</span>':''}</button></td><td>${esc(w[2])}</td><td>${esc(w[3])}</td><td>${!r?'':r[0]>=1?'<span class="chip ok">đã nắm</span>':'<span class="chip bad">còn yếu</span>'}</td></tr>`)}
  return `<header class="head"><p class="eyebrow">Band ${u.b}</p><h1>${zh(u.t)}</h1><div class="row"><button class="btn" data-a="wt" data-arg="${ui_}">Kiểm tra</button><button class="btn ghost" data-a="ulist" data-arg="">Quay lại</button></div></header>
  <section class="card"><div class="scroll"><table><thead><tr><th>Từ</th><th>Phiên âm</th><th>Nghĩa</th><th></th></tr></thead><tbody>${rows.join('')}</tbody></table></div></section>`}
/* Phiên kiểm tra từ. mode: unit (học đơn vị), review (ôn đến hạn), retest (vòng 2), drill (nghe từ chọn chữ) */
function startWT(ids,title,mode,u,extra){if(!ids.length){toast('Không còn từ nào cần làm ở mục này.');return}
  sub=Object.assign({type:'wt',q:ids.slice(),i:0,title,mode,u,first:{},need:{},ok:0,n:0,ans:null,total:ids.length},extra||{});nextW();render();scrollTo(0,0);if(mode==='drill')sayW()}
function nextW(){const s=sub;s.ans=null;if(s.i>=s.q.length)return;const i=s.q[s.i],w=WORDS[i],pool=UNITS[s.u!=null?s.u:unitOf(i)],f=s.mode==='drill'?0:3,seen=new Set([w[f]]),o=[i];let g=0;
  while(o.length<4&&g++<300){const j=pool.a+Math.floor(Math.random()*(pool.z-pool.a));if(!seen.has(WORDS[j][f])&&WORDS[j][0]!==w[0]){seen.add(WORDS[j][f]);o.push(j)}}s.opts=shuffle(o)}
function sayW(){const s=sub;if(s&&s.type==='wt'&&s.i<s.q.length)speak([{t:WORDS[s.q[s.i]][0].split('/')[0].replace(/[（(].*?[)）]/g,''),s:'n'}]).then(ok=>{if(!ok)toast(noVoiceMsg)})}
function vWT(){const s=sub;
  if(s.i>=s.q.length){const p=pct(s.ok,s.n);
    return `<header class="head"><p class="eyebrow">${esc(s.title)}</p><h1>Đúng ngay lần đầu ${s.ok}/${s.n} từ (${p}%)</h1><p class="lead">${s.mode==='drill'?(p>=80?'Đạt mốc 80%. Đã ghi nhận kết quả.':'Chưa tới 80%. Làm lại để hoàn thành việc này.'):s.mode==='retest'?(p>=90?'Đạt mốc 90%. Đơn vị này đã vững.':'Chưa tới 90%. Các từ sai đã vào danh sách ôn, hãy ôn rồi kiểm tra lại.'):'Từ nào sai lúc đầu đã được hỏi lại ít nhất 2 lần đúng liên tiếp mới thôi, và vẫn sẽ quay lại vào ngày mai để chắc là bạn nhớ.'}</p><div class="row"><button class="btn" data-a="close">Quay lại</button></div></header>`}
  const i=s.q[s.i],w=WORDS[i],dr=s.mode==='drill',a=s.ans;
  return `<div class="study"><p class="eyebrow">${esc(s.title)} · còn ${s.q.length-s.i} từ · đúng lần đầu ${s.ok}/${s.n}</p>
   <div class="fc static">${dr?(a==null?`<p class="muted">Nghe rồi chọn đúng từ</p><button class="btn" data-a="wsay">Nghe lại</button>`:`<div class="face word" lang="zh-Hant">${esc(showW(w))}</div>`):`<div class="face word" lang="zh-Hant">${esc(showW(w))}</div>`}
    ${a!=null?`<div class="ans col"><span>${esc(w[2])}${w[1]!==w[0]?` · <span lang="zh-Hans" class="zh muted">${esc(w[1])}</span>`:''}</span><span>${esc(w[3])}</span></div>`:''}</div>
   <div class="opts ${dr?'four':''}">${s.opts.map((j,n)=>`<button class="opt ${dr?'big wd':''} ${a!=null?(j===i?'right':j===a?'wrong':''):''}" data-a="wpick" data-j="${j}" ${a!=null?'disabled':''} ${dr?'lang="zh-Hant"':''}>${dr?esc(WORDS[j][0].split('/')[0]):`<b>${n+1}</b> ${esc(WORDS[j][3])}`}</button>`).join('')}</div>
   <div class="row center">${a==null?`<button class="btn ghost" data-a="wpick" data-j="-1">Chưa biết từ này <kbd>0</kbd></button>`:`<button class="btn" data-a="wnext">Từ tiếp <kbd>Enter</kbd></button>`}${dr?'':`<button class="btn ghost sm" data-a="wsay">Nghe đọc</button>`}${a!=null?`<button class="btn ghost sm" data-a="word" data-i="${i}">Giải thích từ</button>`:''}<button class="btn ghost sm" data-a="close">Tạm dừng</button></div>
   ${bar(s.i,s.q.length)}</div>`}
/* ===== Chữ Phồn thể ===== */
function vChars(){const due=dueCards().length,mk=MULTIC.filter(c=>isKnown(c.id)).length;
  return `<header class="head"><h1>Chữ Phồn thể</h1><p class="lead">${ALLC.length} chữ có dạng khác chữ Giản, chia theo quy tắc bộ thủ rồi theo chủ đề. Mặt trước là chữ Phồn, bạn đọc thầm rồi lật để kiểm tra.</p>
   ${due?`<button class="btn" data-a="review">Ôn ${due} thẻ đến hạn</button>`:'<p class="muted">Hôm nay chưa có thẻ nào đến hạn.</p>'}</header>
  <section class="decks">${DECKS.map(d=>{const k=d.cards.filter(c=>isKnown(c.id)).length;return `<article class="card deck"><h2>${d.i+1}. ${esc(d.name)}</h2><p class="muted small">${esc(d.note)}</p><p class="sample" lang="zh-Hant">${d.cards.slice(0,9).map(c=>c.f).join(' ')}</p>${bar(k,d.cards.length)}<p class="small">${k}/${d.cards.length} chữ đã thuộc</p>
   <div class="row"><button class="btn sm" data-a="study" data-deck="${d.i}">Học thẻ</button><button class="btn sm ghost" data-a="quiz" data-deck="${d.i}">Trắc nghiệm</button></div></article>`}).join('')}</section>
  <section class="card"><h2>Một chữ Giản, nhiều chữ Phồn</h2><p>Đây là chỗ người chuyển từ Giản sang hay sai nhất, vì không đoán được từ hình chữ. ${mk}/${MULTIC.length} mục đã thuộc.</p>
   <div class="row"><button class="btn sm" data-a="study" data-deck="multi">Học thẻ</button></div>
   <div class="scroll"><table><thead><tr><th>Giản</th><th>Phồn và ví dụ</th></tr></thead><tbody>${MULTIC.map(c=>`<tr><td class="big" lang="zh-Hans">${c.f}</td><td>${c.list.map(([t,e])=>`<span class="pair"><b lang="zh-Hant" class="zh">${t}</b> ${zh(e)}</span>`).join('')}</td></tr>`).join('')}</tbody></table></div></section>`}

function startStudy(cards,title,back){const q=cards.filter(c=>isDue(c.id)).concat(cards.filter(c=>!S.srs[c.id])).slice(0,40);
  sub={type:'study',q:q.length?q:cards.slice(0,40),i:0,flip:false,title,back,ok:0,n:0};render()}
function cardFace(c,flip){
  if(c.k==='c')return `<div class="face" lang="zh-Hant">${c.f}</div>${flip?`<div class="ans"><span lang="zh-Hans" class="big">${c.bk}</span><span class="muted">chữ Giản</span></div>`:''}`;
  if(c.k==='m')return `<div class="face" lang="zh-Hans">${c.f}</div><p class="muted">Chữ Giản này ứng với những chữ Phồn nào?</p>${flip?`<div class="ans col">${c.list.map(([t,e])=>`<span class="pair"><b lang="zh-Hant" class="zh big">${t}</b> ${zh(e)}</span>`).join('')}</div>`:''}`;
  return `<div class="face word" lang="zh-Hant">${esc(c.f)}</div>${flip?`<div class="ans col"><span><span class="muted">Đại lục:</span> <span lang="zh-Hans" class="zh big">${esc(c.bk)}</span></span><span>${esc(c.vi)}</span></div>`:''}`}
function vStudy(){const s=sub;if(s.i>=s.q.length)return `<header class="head"><h1>Xong lượt này</h1><p class="lead">Nhớ ${s.ok}/${s.n} lần lật. Thẻ chưa nhớ sẽ quay lại trong ngày, thẻ đã nhớ giãn dần 1, 2, 4, 8, 16 ngày.</p><div class="row"><button class="btn" data-a="close">Quay lại</button></div></header>`;
  const c=s.q[s.i];
  return `<div class="study"><p class="eyebrow">${esc(s.title)} · còn ${s.q.length-s.i} thẻ</p>
   <div class="fc" data-a="flip" tabindex="0" role="button" aria-label="Lật thẻ">${cardFace(c,s.flip)}</div>
   ${s.flip?`<div class="row center"><button class="btn bad" data-a="grade" data-ok="0">Chưa nhớ <kbd>1</kbd></button><button class="btn good" data-a="grade" data-ok="1">Nhớ rồi <kbd>2</kbd></button></div>`:`<div class="row center"><button class="btn" data-a="flip">Lật thẻ <kbd>Space</kbd></button></div>`}
   <div class="row center"><button class="btn ghost sm" data-a="say" data-t="${esc(c.k==='m'?c.list.map(x=>x[1]).join('。'):c.f)}">Nghe đọc</button><button class="btn ghost sm" data-a="close">Thoát</button></div></div>`}
function startQuiz(deck){const pool=deck.cards,qs=shuffle(pool).slice(0,20).map(c=>({c,opts:shuffle([c.bk,...shuffle(pool.filter(x=>x.bk!==c.bk)).slice(0,3).map(x=>x.bk)])}));
  sub={type:'quiz',qs,i:0,score:0,pick:null,title:deck.name};render()}
function vQuiz(){const s=sub;if(s.i>=s.qs.length)return `<header class="head"><h1>${s.score}/${s.qs.length} câu đúng</h1><p class="lead">${s.score/s.qs.length>=.9?'Đạt mốc 90%. Chuyển sang bộ thẻ kế tiếp được rồi.':'Chưa tới 90%. Học lại thẻ của bộ này rồi làm lại.'}</p><div class="row"><button class="btn" data-a="close">Quay lại</button></div></header>`;
  const q=s.qs[s.i];
  return `<div class="study"><p class="eyebrow">${esc(s.title)} · câu ${s.i+1}/${s.qs.length}</p><div class="fc static"><div class="face" lang="zh-Hant">${q.c.f}</div><p class="muted">Chữ Giản tương ứng là chữ nào?</p></div>
   <div class="opts four">${q.opts.map(o=>`<button class="opt big ${s.pick?(o===q.c.bk?'right':o===s.pick?'wrong':''):''}" lang="zh-Hans" data-a="qpick" data-o="${o}" ${s.pick?'disabled':''}>${o}</button>`).join('')}</div>
   <div class="row center">${s.pick?'<button class="btn" data-a="qnext">Câu tiếp</button>':''}<button class="btn ghost sm" data-a="close">Thoát</button></div></div>`}

/* ===== Từ vựng Đài Loan ===== */
function vVocab(){const k=VOCABC.filter(c=>isKnown(c.id)).length,f=ui.vq.trim().toLowerCase();
  const rows=VOCABC.filter(c=>!f||(c.f+c.bk+c.vi).toLowerCase().includes(f));
  return `<header class="head"><h1>Từ riêng Đài Loan</h1><p class="lead">Cùng một nghĩa nhưng Đài Loan dùng từ khác. Đề TOCFL dùng cách nói của Đài Loan, nên các từ này xuất hiện ngay từ Band A.</p>${bar(k,VOCABC.length)}<p class="small">${k}/${VOCABC.length} từ đã thuộc</p>
   <div class="row"><button class="btn" data-a="study" data-deck="vocab">Học thẻ</button></div></header>
  <section class="card"><h2>Bảng tra</h2><label class="fld" for="vq">Tìm theo chữ hoặc nghĩa<input id="vq" type="search" value="${esc(ui.vq)}" data-c="vq" placeholder="vd: mạng, 捷運"></label>
   <div class="scroll" id="vtab"><table><thead><tr><th>Đài Loan</th><th>Đại lục</th><th>Nghĩa</th></tr></thead><tbody>${rows.map(c=>`<tr><td>${zh(c.f,'b')}</td><td><span lang="zh-Hans" class="zh">${esc(c.bk)}</span></td><td>${esc(c.vi)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h2>Phát âm khác với sách HSK</h2><p>Phần nghe đọc theo chuẩn 國語. Ngoài các từ dưới đây, giọng Đài Loan ít thanh nhẹ, gần như không có âm cuốn 兒, và zh ch sh thường nhẹ hơn.</p>
   <div class="scroll"><table><thead><tr><th>Từ</th><th>Đài Loan</th><th>Đại lục</th><th></th></tr></thead><tbody>${PRONL.map(([w,a,b])=>`<tr><td>${zh(w,'b')}</td><td>${esc(a)}</td><td class="muted">${esc(b)}</td><td><button class="btn ghost sm" data-a="say" data-t="${esc(w)}">Nghe</button></td></tr>`).join('')}</tbody></table></div>
   <p class="muted small">Giọng máy không phải lúc nào cũng đọc đúng âm Đài Loan của từng từ. Hãy lấy phiên âm trong bảng làm chuẩn.</p></section>`}

/* ===== Bài nghe, bài đọc của từng ngày ===== */
function voiceBar(){return `<div class="row voice"><label class="fld inl" for="rate">Tốc độ<select id="rate" data-c="rate">${[.7,.85,1,1.15,1.3].map(r=>`<option value="${r}" ${S.rate==r?'selected':''}>${r}×</option>`).join('')}</select></label><button class="btn ghost sm" data-a="stop">Dừng đọc</button></div>`}
const LVN=['','dễ','vừa','khó'];
function qBlock(id,qi,q,opts,showQ,lv,ex){const key=id+'-'+qi,o=ord(key,opts.length),p=S.q[key+'p'],chipLv=lv?` <span class="chip lv${lv}">${LVN[lv]}</span>`:'';
  return `<div class="q" id="q-${key}">${showQ||p!=null?`<p class="qt">${zhDef(q)}${chipLv}</p>`:`<p class="qt muted">Nghe câu hỏi rồi chọn${chipLv}</p>`}
   <div class="opts">${o.map((oi,n)=>`<button class="opt ${p!=null?(oi===0?'right':oi===p?'wrong':''):''}" data-a="ans" data-k="${key}" data-o="${oi}" ${p!=null?'disabled':''}><b>${LET[n]}</b> ${zh(opts[oi])}</button>`).join('')}</div>
   ${p!=null&&ex?`<p class="expl">${esc(ex)}</p>`:''}</div>`}
function passage(x){const g=ui.gloss[x.id];return `<div class="${x.k==='g'?'sign':'pass'}">${x.x.split('\n').map(p=>`<p>${zhDef(p)}</p>${g?`<p class="gloss" lang="zh-Hans">${esc(toSimp(p))}</p>`:''}`).join('')}</div><button class="link" data-a="gloss" data-id="${x.id}">${g?'Ẩn bản Giản thể':'Hiện bản Giản thể để đối chiếu'}</button>${vocBlock(x.voc)}`}
function vocBlock(v){return v&&v.length?`<div class="voc"><p class="muted small"><b>Từ ít gặp trong bài:</b> ${v.map(([w,p,m])=>`<span lang="zh-Hant">${esc(w)}</span> (${esc(p)}) ${esc(m)}`).join(' · ')}</p></div>`:''}
function vSet(){const {kind,h}=sub,d=h,st=setStat(kind,h),items=setItems(kind,h),L=kind==='l';
  const head=`<header class="head"><p class="eyebrow">${esc(homeName(h))} · ${L?'nghe':'đọc'} theo dạng đề</p><h1>${L?'Luyện nghe':'Luyện đọc'}</h1>
   <p class="lead">${L?'Bấm Nghe, chọn đáp án rồi mới mở lời thoại. Câu hỏi được đọc sau đoạn hội thoại, giống trong phòng thi.':'Đọc bằng chữ Phồn trước. Chỉ mở bản Giản thể sau khi đã chọn đáp án.'}</p>
   <p class="muted small">${items.some(x=>x.src)?'Bài có nhãn "giọng thật" phát file nghe của sách 來學華語 (lời thoại xem trong sách); câu hỏi, đáp án và các bài còn lại do Claude biên soạn.':'Bài và đáp án do Claude biên soạn theo dạng đề TOCFL, không phải đề chính thức.'}</p>
   <p>${st.n?`${st.pass?'<span class="chip ok">Hoàn thành</span> ':''}Đã làm ${st.done}/${st.n} câu, đúng ${st.ok}. Cần đúng từ ${Math.ceil(st.n*.8)} câu.`:'<span class="chip mid">Chưa tính điểm</span> Cả buổi này dùng file nghe của sách mà thiết bị chưa có. Nạp file ở trang Tổng quan thì mới tính vào mốc hoàn thành; vẫn làm thử được ngay bây giờ.'}</p>
   <div class="row">${st.done>st.ok?`<button class="btn sm" data-a="redo" data-arg="${kind+'|'+h}">Làm lại ${st.done-st.ok} câu sai</button>`:''}<button class="btn sm ghost" data-a="close">Quay lại</button></div>${L?voiceBar()+'<p id="tts-msg" class="warn" hidden></p>':''}</header>`;
  if(L)return head+items.map((x,n)=>{const all=x.qs.every((_,i)=>S.q[x.id+'-'+i+'p']!=null),open=all||ui.shown[x.id];return `<section class="card item"><div class="row between"><h2>${n+1}. ${zh(x.t||(x.qs.length>1?'段落':'對話'))}${x.src?' <span class="chip mid">giọng thật</span>':''}</h2><button class="btn sm" data-a="play" data-id="${x.id}">Nghe</button></div>
   ${x.qs.map(([q,o,lv],i)=>qBlock(x.id,i,q,o,!!x.src&&!x.sq,lv)).join('')}
   ${x.src?`<p class="muted small">File nghe thật của sách: ${zh(x.bk)}. ${usable(x)?'Lời thoại xem trong sách.':'Thiết bị này chưa có file nghe, nên bài này chưa tính vào mốc hoàn thành. Nạp file ở trang Tổng quan.'}</p>${vocBlock(x.voc)}`:open?`<div class="script">${x.l.map(l=>`<p>${zhDef(l)}</p>`).join('')}</div>`:`<button class="link" data-a="show" data-id="${x.id}">Xem lời thoại</button>`}</section>`}).join('');
  return head+items.map((x,n)=>x.s?`<section class="card item"><h2>${n+1}. ${zh('選詞填空')}</h2>${qBlock(x.id,0,x.s,x.o,true)}</section>`:`<section class="card item"><h2>${n+1}. ${zh(x.t)}</h2>${passage(x)}${x.qs.map(([q,o,lv,ex],i)=>qBlock(x.id,i,q,o,true,lv,ex)).join('')}</section>`).join('')}

/* ===== Thi thử Band A ===== */
const PARTS_L=[['看圖回答','Nhìn hình, nghe câu hỏi và ba đáp án'],['問答理解','Nghe một câu, chọn câu đáp phù hợp'],['對話理解（圖片）','Nghe hội thoại, chọn hình'],['對話理解（文字）','Nghe hội thoại, chọn câu']];
const PARTS_R=[['單句理解','Đọc một câu, trả lời câu hỏi'],['看圖釋義','Đọc bảng hiệu, thông báo'],['選詞填空','Chọn từ điền chỗ trống'],['完成段落','Chọn câu điền vào đoạn văn'],['閱讀理解','Đọc hiểu']];
function buildMock(){const L=[],R=[],sp=s=>s.split('|');
  MOCK_A.L1.forEach(([pic,q,o])=>L.push({p:0,pic,q,o:sp(o),aud:true}));
  MOCK_A.L2.forEach(([q,o])=>L.push({p:1,q,o:sp(o),aud:true,stmt:true}));
  MOCK_A.L3.forEach(([l,q,o])=>L.push({p:2,l,q,o:sp(o),emoji:true}));
  MOCK_A.L4.forEach(([l,q,o])=>L.push({p:3,l,q,o:sp(o)}));
  MOCK_A.R1.forEach(([s,q,o])=>R.push({p:0,s,q,o:sp(o)}));
  MOCK_A.R2.forEach(([s,o])=>R.push({p:1,sign:s,q:'下面哪一個是對的？',o:sp(o)}));
  MOCK_A.R3.forEach(([s,o])=>R.push({p:2,s,o:sp(o)}));
  MOCK_A.R4.a.forEach((a,i)=>R.push({p:3,match:i,a,o:MOCK_A.R4.o,first:i===0}));
  MOCK_A.R5.forEach(([x,qs])=>qs.forEach(([q,o],i)=>R.push({p:4,text:i===0?x:null,q,o:sp(o)})));
  [...L,...R].forEach(it=>{it.ord=it.match!=null?[...it.o.keys()]:shuffle([...it.o.keys()]);it.ans=it.match!=null?it.a:0});
  return{type:'mock',stage:'intro',L,R,i:0,aL:{},aR:{},plays:{},end:0,playing:false}}
function vMockHome(){const h=S.hist.filter(x=>x.k==='A');
  return `<header class="head"><h1>Thi thử</h1><p class="lead">Bài thi thử Band A theo đúng khung đề thi trên máy: 50 câu nghe và 50 câu đọc, mỗi phần 60 phút, toàn bộ bằng chữ Phồn thể.</p></header>
  <section class="card"><h2>Band A · 入門基礎級</h2>
   <div class="cols"><div><h3>Nghe · 50 câu</h3><ol class="plain">${PARTS_L.map((p,i)=>`<li>${zh(p[0])} <span class="muted">${[15,15,10,10][i]} câu. ${p[1]}</span></li>`).join('')}</ol></div>
   <div><h3>Đọc · 50 câu</h3><ol class="plain">${PARTS_R.map((p,i)=>`<li>${zh(p[0])} <span class="muted">${[20,15,5,5,5][i]} câu. ${p[1]}</span></li>`).join('')}</ol></div></div>
   <ul class="notes"><li>Phần nghe đi một chiều, không quay lại câu trước. Mỗi câu được nghe tối đa 2 lần.</li><li>Ở hai phần nghe đầu, đáp án chỉ được đọc lên, không hiện chữ, giống đề thật.</li><li>Hình trong đề thật là tranh vẽ. Ở đây dùng biểu tượng thay cho tranh, và giọng đọc là giọng máy.</li><li>Đề do Claude soạn theo khung đề chính thức, không phải đề của Ủy ban TOCFL. Số câu từng phần có thể lệch đôi chút so với đề thật.</li></ul>
   <div class="row"><button class="btn" data-a="mock">Bắt đầu thi thử Band A</button></div></section>
  ${h.length?`<section class="card"><h2>Kết quả đã làm</h2><div class="scroll"><table><thead><tr><th>Ngày</th><th>Nghe</th><th>Đọc</th><th>Tổng</th></tr></thead><tbody>${h.slice().reverse().map(x=>`<tr><td>${esc(x.d)}</td><td>${x.L}/50</td><td>${x.R}/50</td><td><b>${x.L+x.R}/100</b></td></tr>`).join('')}</tbody></table></div></section>`:''}
  <section class="card"><h2>Band B và Band C: đề mẫu chính thức</h2><p>Hai bài thi thử này chưa có trong web. Khi thấy mình đã sẵn sàng, hãy làm đề mẫu chính thức (模擬試題) trên trang của Ủy ban TOCFL, có file nghe do người thật đọc (đường dẫn ở mục <a href="#cam-nang">Cẩm nang kỳ thi</a>), rồi nhập số câu đúng vào đây để tự theo dõi. Mốc gợi ý: mỗi phần từ 35/50.</p>
   ${taskList(Object.keys(Object.assign({B1:1,C1:1},S.ex)).sort().map(id=>{const e=S.ex[id]||{},ok=e.L!=null&&e.R!=null;return{x:`Đề mẫu Band ${esc(id[0])}${id!=='B1'&&id!=='C1'?' · lần '+esc(id.slice(1)):''}`,done:ok&&e.L>=35&&e.R>=35,p:ok?`Nghe ${e.L}/50, đọc ${e.R}/50.`:'Chưa nhập điểm.',pc:ok?pct(Math.min(e.L,e.R),35):0}}))}
   <div class="row">${['B1','C1'].map(id=>`<span class="muted small">Band ${id[0]}:</span><label class="fld inl" for="ex-${id}-L">Nghe<input type="number" min="0" max="50" id="ex-${id}-L" data-c="ex" data-id="${id}" data-f="L" value="${(S.ex[id]||{}).L??''}"></label><label class="fld inl" for="ex-${id}-R">Đọc<input type="number" min="0" max="50" id="ex-${id}-R" data-c="ex" data-id="${id}" data-f="R" value="${(S.ex[id]||{}).R??''}"></label>`).join('')}</div></section>
  <section class="card"><h2>Ngày thi (tuỳ chọn)</h2><label class="fld" for="in-exam">Nếu đã đăng ký, nhập ngày thi để biết còn bao lâu<input type="date" id="in-exam" value="${esc(S.exam)}" data-c="exam"></label>
   <p class="muted small">${S.exam?`Còn ${Math.max(0,dayOf(S.exam)-today())} ngày đến kỳ thi. `:''}Web không đặt lịch học theo ngày thi; con số này chỉ để bạn tự cân đối.</p></section>`}
const fmt=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
let tick=null;
function startTimer(){clearInterval(tick);tick=setInterval(()=>{if(!sub||sub.type!=='mock'){clearInterval(tick);return}const left=Math.round((sub.end-Date.now())/1000),el=$('#timer');if(el)el.textContent=fmt(left);if(left<=0){if(sub.stage==='L'){stopSpeak();sub.stage='mid';render()}else if(sub.stage==='R')finishMock()}},500)}
function optBtn(it,idx,n,sel,review,ua){const cls=review?(idx===it.ans?'right':idx===ua?'wrong':''):(sel===idx?'sel':'');const hide=it.aud&&!review;
  return `<button class="opt ${it.emoji?'emo':''} ${cls}" data-a="${review?'':'mpick'}" data-o="${idx}" ${review?'disabled':''}><b>${LET[n]}</b> ${hide?'':it.emoji?`<span class="em">${it.o[idx]}</span>`:zh(it.o[idx])}</button>`}
function vMock(){const m=sub;
  if(m.stage==='intro')return `<header class="head"><h1>Thi thử Band A · Phần nghe</h1><p class="lead">50 câu, 60 phút. Hãy dùng tai nghe và ngồi chỗ yên tĩnh. Đồng hồ chạy ngay khi bạn bấm bắt đầu.</p>${voiceBar()}<div class="row"><button class="btn" data-a="mtest">Thử giọng đọc</button><button class="btn" data-a="mstartL">Bắt đầu phần nghe</button><button class="btn ghost" data-a="close">Thoát</button></div><p id="tts-msg" class="warn" hidden></p></header>`;
  if(m.stage==='mid')return `<header class="head"><h1>Xong phần nghe</h1><p class="lead">Tiếp theo là phần đọc: 50 câu, 60 phút. Ở phần này bạn được làm theo thứ tự tuỳ ý và sửa đáp án.</p><div class="row"><button class="btn" data-a="mstartR">Bắt đầu phần đọc</button></div></header>`;
  if(m.stage==='L'){const it=m.L[m.i],sel=m.aL[m.i],pl=m.plays[m.i]||0,first=m.i===0||m.L[m.i-1].p!==it.p;
   return `<div class="exam"><div class="exbar"><span>Nghe · câu ${m.i+1}/50</span><span id="timer" class="timer">${fmt(Math.round((m.end-Date.now())/1000))}</span></div>
    <p class="eyebrow">Phần ${it.p+1} · ${zh(PARTS_L[it.p][0])}</p>${first?`<p class="muted">${PARTS_L[it.p][1]}.</p>`:''}
    ${it.pic?`<div class="pic" aria-hidden="true">${esc(it.pic)}</div>`:''}
    <div class="row center"><button class="btn" data-a="mplay" ${pl>=2||m.playing?'disabled':''}>${m.playing?'Đang đọc…':pl===0?'Nghe':pl===1?'Nghe lần 2':'Đã nghe 2 lần'}</button></div>
    <div class="opts ${it.emoji||it.aud?'three':''}">${it.ord.map((idx,n)=>optBtn(it,idx,n,sel)).join('')}</div>
    <div class="row between"><span class="muted small">${sel==null?'Chưa chọn đáp án':''}</span><button class="btn" data-a="mnext">${m.i===49?'Nộp phần nghe':'Câu tiếp'}</button></div></div>`}
  if(m.stage==='R'){let n=0;
   return `<div class="exam"><div class="exbar sticky"><span>Đọc · đã làm <b id="rdone">${Object.keys(m.aR).length}</b>/50</span><span id="timer" class="timer">${fmt(Math.round((m.end-Date.now())/1000))}</span></div>
    ${PARTS_R.map((p,pi)=>`<section class="card"><p class="eyebrow">Phần ${pi+1} · ${zh(p[0])}</p><p class="muted">${p[1]}.</p>${m.R.map((it,qi)=>it.p!==pi?'':rItem(it,qi,++n,m.aR[qi],false)).join('')}</section>`).join('')}
    <div class="row"><button class="btn" data-a="mfinish">Nộp bài</button></div></div>`}
  return mockResult()}
function rItem(it,qi,n,sel,review){const ua=sel;
  let head='';
  if(it.text)head+=`<div class="pass">${it.text.split('\n').map(p=>`<p>${zh(p)}</p>`).join('')}</div>`;
  if(it.first)head+=`<div class="pass"><p>${zh(MOCK_A.R4.x)}</p></div><ol class="bank" type="A">${it.o.map(o=>`<li>${zh(o)}</li>`).join('')}</ol>`;
  if(it.sign)head+=`<div class="sign">${zh(it.sign)}</div>`;
  const stem=it.match!=null?`<p class="qt">${n}. Chỗ trống (${it.match+1})</p>`:`<p class="qt">${n}. ${it.s?zh(it.s):''}${it.s&&it.q?'<br>':''}${it.q?zh(it.q):''}</p>`;
  return `${head}<div class="q" data-qi="${qi}">${stem}<div class="opts ${it.match!=null?'six':''}">${it.ord.map((idx,k)=>it.match!=null?`<button class="opt ${review?(idx===it.ans?'right':idx===ua?'wrong':''):(sel===idx?'sel':'')}" data-a="${review?'':'mpick'}" data-o="${idx}" ${review?'disabled':''}><b>${LET[k]}</b></button>`:optBtn(it,idx,k,sel,review,ua)).join('')}</div></div>`}
function finishMock(){const m=sub;clearInterval(tick);stopSpeak();
  m.sL=m.L.filter((it,i)=>m.aL[i]===it.ans).length;m.sR=m.R.filter((it,i)=>m.aR[i]===it.ans).length;m.stage='done';
  S.hist.push({k:'A',d:isoOf(today()),L:m.sL,R:m.sR});save();render();scrollTo(0,0)}
function mockResult(){const m=sub,tot=m.sL+m.sR;
  const part=(arr,ans,names)=>names.map((p,pi)=>{const idx=arr.map((it,i)=>it.p===pi?i:-1).filter(i=>i>=0),ok=idx.filter(i=>ans[i]===arr[i].ans).length;return `<tr><td>${zh(p[0])}</td><td>${ok}/${idx.length}</td><td>${bar(ok,idx.length)}</td></tr>`}).join('');
  const verdict=m.sL>=45&&m.sR>=45?'Vững Band A cả hai kỹ năng. Chuyển sang giai đoạn Band B.':m.sL>=38&&m.sR>=38?'Qua được Band A nhưng còn hở. Xem lại từng câu sai bên dưới, học lại các chữ chưa đọc được rồi mới sang Band B.':'Chưa nên sang Band B. Với nền HSK 6, sai nhiều ở Band A thường là do chữ Phồn hoặc giọng đọc, không phải do ngữ pháp. Ôn lại thẻ chữ và nghe lại các câu sai.';
  let n=0;
  return `<header class="head"><p class="eyebrow">Kết quả thi thử Band A</p><h1>${tot}/100 câu đúng</h1><p class="lead">${verdict}</p></header>
  <section class="tiles"><div class="tile"><span class="num">${m.sL}<small>/50</small></span><span class="lab">Nghe</span></div><div class="tile"><span class="num">${m.sR}<small>/50</small></span><span class="lab">Đọc</span></div></section>
  <section class="card"><h2>Theo từng phần</h2><div class="scroll"><table class="parts"><tbody><tr><th colspan="3">Nghe</th></tr>${part(m.L,m.aL,PARTS_L)}<tr><th colspan="3">Đọc</th></tr>${part(m.R,m.aR,PARTS_R)}</tbody></table></div>
   <p class="muted small">Đề thật chấm theo thang 80 điểm quy đổi theo độ khó từng câu, nên số câu đúng ở đây chỉ để tự đánh giá, không đổi thẳng ra điểm thi.</p></section>
  <section class="card"><h2>Xem lại phần nghe</h2>${m.L.map((it,i)=>`<div class="q rev ${m.aL[i]===it.ans?'':'miss'}"><p class="qt">${i+1}. ${it.pic?`<span class="em">${esc(it.pic)}</span> `:''}</p><div class="script">${(it.l||[]).map(l=>`<p>${zh(l)}</p>`).join('')}<p>${zh((it.stmt?'':'問：')+it.q)}</p></div><div class="opts">${it.ord.map((idx,k)=>optBtn({...it,aud:false},idx,k,null,true,m.aL[i])).join('')}</div>${m.aL[i]==null?'<p class="muted small">Bạn chưa chọn.</p>':''}<button class="link" data-a="replay" data-i="${i}">Nghe lại</button></div>`).join('')}</section>
  <section class="card"><h2>Xem lại phần đọc</h2>${m.R.map((it,qi)=>`<div class="rev ${m.aR[qi]===it.ans?'':'miss'}">${rItem(it,qi,++n,m.aR[qi],true)}</div>`).join('')}</section>
  <div class="row"><button class="btn" data-a="close">Đóng</button></div>`}
function mockLines(it){const L=[];if(it.l)L.push(...parseLines(it.l));
  L.push({t:(it.l?'問題：':'')+it.q,s:'n'});
  if(it.aud)it.ord.forEach((idx,n)=>L.push({t:LET[n]+'，'+it.o[idx],s:'n'}));return L}

/* ===== Cẩm nang ===== */
function vGuide(){const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return `<header class="head"><h1>Cẩm nang kỳ thi</h1><p class="lead">Những điều cần biết về TOCFL nghe và đọc, và các nguồn nên dùng song song với web này.</p></header>
  <section class="card"><h2>Ba band, sáu cấp</h2><div class="scroll"><table><thead><tr><th>Band</th><th>Cấp</th><th>CEFR</th><th>Vốn từ</th><th>Chứng chỉ: tổng, nghe, đọc tối thiểu</th></tr></thead><tbody>
   <tr><td rowspan="2">A ${zh('入門基礎級')}</td><td>1 ${zh('入門級')}</td><td>A1</td><td>500</td><td>83 · 37 · 38</td></tr><tr><td>2 ${zh('基礎級')}</td><td>A2</td><td>1.000</td><td>120 · 51 · 53</td></tr>
   <tr><td rowspan="2">B ${zh('進階高階級')}</td><td>3 ${zh('進階級')}</td><td>B1</td><td>2.500</td><td>94 · 42 · 44</td></tr><tr><td>4 ${zh('高階級')}</td><td>B2</td><td>5.000</td><td>125 · 53 · 56</td></tr>
   <tr><td rowspan="2">C ${zh('流利精通級')}</td><td>5 ${zh('流利級')}</td><td>C1</td><td>8.000</td><td>102 · 46 · 47</td></tr><tr><td>6 ${zh('精通級')}</td><td>C2</td><td>8.000</td><td>130 · 54 · 61</td></tr></tbody></table></div>
   <p class="muted small">Mỗi kỹ năng tối đa 80 điểm. Mốc điểm cấp chứng chỉ theo thông báo áp dụng từ năm 2020 cho bài thi theo band. Hãy xem lại trên trang chính thức trước khi đăng ký vì quy định có thể đổi.</p></section>
  <section class="card"><h2>Cấu trúc đề</h2><div class="scroll"><table><thead><tr><th>Band</th><th>Nghe · 50 câu · khoảng 60 phút</th><th>Đọc · 50 câu · 60 phút</th></tr></thead><tbody>
   <tr><td>A</td><td>${zh('看圖回答、問答理解、對話理解')}</td><td>${zh('單句理解、看圖釋義、選詞填空、完成段落、閱讀理解')}</td></tr>
   <tr><td>B</td><td>${zh('對話、段落')}</td><td>${zh('選詞填空、閱讀理解')}</td></tr>
   <tr><td>C</td><td>${zh('對話、段落')}</td><td>${zh('選詞填空、閱讀理解')}</td></tr></tbody></table></div>
   <ul class="notes"><li>Thi một band, kết quả xếp vào một trong hai cấp của band đó. Mục tiêu C1 hoặc C2 nghĩa là đăng ký Band C.</li><li>Ở Việt Nam, bài thi tổ chức trên máy tính và thí sinh được chọn đề chữ Phồn hoặc chữ Giản. Bạn đã chọn Phồn thể, nên khi đăng ký nhớ chọn đúng.</li><li>Ở Đài Loan, bài nghe đọc hiện là dạng thích ứng (CAT): không chọn band, câu sau khó hay dễ tuỳ câu trước.</li><li>Lịch thi và điểm thi tại Việt Nam do Phòng Giáo dục, Văn phòng Kinh tế và Văn hoá Đài Bắc công bố theo từng năm. Đăng ký trực tuyến, chọn khu vực VIET NAM.</li></ul></section>
  <section class="card"><h2>Từ HSK 6 sang TOCFL: khoảng cách nằm ở đâu</h2><ul class="notes"><li><b>Chữ.</b> Khoảng một phần ba số chữ thường dùng có dạng Phồn khác dạng Giản. Mục Chữ Phồn thể gom ${ALLC.length} chữ hay gặp nhất, đủ cho Band A và B. Lên Band C sẽ gặp thêm chữ hiếm, học qua bài đọc.</li><li><b>Từ.</b> HSK 6 cũ khoảng 5.000 từ, Band C cần khoảng 8.000 từ, lại có nhiều từ riêng của Đài Loan. Mục Từ vựng TOCFL chứa toàn bộ ${WORDS.length} từ của bảng từ chính thức bản 2023, chia theo sách và bài.</li><li><b>Nghe.</b> Giọng, tốc độ và cách dùng từ khác băng HSK. Nên nghe nguồn Đài Loan đều đặn, mỗi lần một ít.</li><li><b>Nhịp học.</b> Học chắc từng bài quan trọng hơn học nhanh. Bài nào chưa đạt mốc thì cứ làm lại; từ sai sẽ tự quay lại theo lịch ôn. Level 6 đòi hỏi vốn đọc rộng, nên coi đó là mục tiêu vươn tới.</li></ul></section>
  <section class="card"><h2>Nguồn dữ liệu của web</h2><ul class="notes"><li>Bảng từ: bảng từ TOCFL bản 2023 của Ủy ban TOCFL, lấy qua kho ${A('https://github.com/ivankra/tocfl','ivankra/tocfl')}.</li><li>Nghĩa tiếng Việt: từ điển mở ${A('https://github.com/ph0ngp/CVDICT','CVDICT')} của Phong Phan, giấy phép CC BY-SA 4.0, được chọn nghĩa tự động.</li><li>Mục Học theo sách đi theo bộ ${zh('來學華語')} quyển 1 đến 6 của Ủy ban Sự vụ Cộng đồng người Hoa hải ngoại. Web không chứa bài khoá hay file nghe của sách: file nghe do bạn tự nạp vào máy, câu hỏi do Claude soạn.</li></ul></section>
  <section class="card"><h2>Nguồn chính thức</h2><ul class="links">
   <li>${A('https://tocfl.edu.tw/','Ủy ban TOCFL (華測會)')}<span>Vào 學習資源 để tải đề mẫu 模擬試題 từng band kèm file nghe, và bảng từ vựng theo cấp.</span></li>
   <li>${A('https://tocfl.edu.tw/OS/','Hệ thống đăng ký thi')}<span>Chọn Test area là VIET NAM để xem các đợt thi trong nước.</span></li>
   <li>${A('https://coct.naer.edu.tw/','COCT, 國家教育研究院')}<span>Chuẩn năng lực tiếng Hoa của Đài Loan (TBCL): bảng chữ, bảng từ, điểm ngữ pháp theo cấp.</span></li></ul></section>
  <section class="card"><h2>Từ điển và tài liệu đọc, nghe</h2><ul class="links">
   <li>${A('https://www.moedict.tw/','萌典')}<span>Từ điển Bộ Giáo dục Đài Loan, có chú âm, phát âm chuẩn 國語 và thứ tự nét.</span></li>
   <li>${A('https://dict.revised.moe.edu.tw/','教育部重編國語辭典')}<span>Tra thành ngữ và từ văn viết cho Band C.</span></li>
   <li>${A('https://www.mdnkids.com/','國語日報')}<span>Báo thiếu nhi, câu ngắn, hợp với giai đoạn mới làm quen chữ Phồn.</span></li>
   <li>${A('https://news.pts.org.tw/','公視新聞網')}<span>Tin tức truyền hình công, có bài viết kèm video. Dùng cho Band B và C.</span></li>
   <li>${A('https://www.twreporter.org/','報導者')}<span>Phóng sự điều tra dài, văn phong gần với bài đọc Band C.</span></li>
   <li>${A('https://www.cw.com.tw/','天下雜誌')}<span>Kinh tế, xã hội, giáo dục. Đọc phần bình luận để quen cách lập luận.</span></li></ul></section>`}

/* ===== Tài khoản ===== */
const dtime=t=>!t?'chưa vào lần nào':new Date(t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function vAccount(){
  if(!API)return `<header class="head"><h1>Tài khoản</h1><p class="lead">Phần đồng bộ chưa được bật.</p></header>
   <section class="card"><h2>Chưa có máy chủ</h2><p>Web đang chạy ở chế độ chỉ lưu trên máy: học vẫn đủ, nhưng tiến độ không đi theo bạn sang máy khác. Muốn bật đồng bộ thì dựng máy chủ theo <code>server/HUONG-DAN.md</code> trong kho, rồi dán địa chỉ Worker vào file <code>config.js</code>.</p>
   <p class="muted small">Trong lúc chờ, dùng nút Tải file sao lưu ở trang Tổng quan để chuyển tiến độ sang máy khác.</p></section>`;
  if(!AU)return `<header class="head"><h1>Đăng nhập</h1><p class="lead">Nhập mã và mật khẩu giáo viên đã cấp. Đăng nhập rồi thì tiến độ tự đi theo bạn giữa điện thoại và máy tính.</p></header>
   <section class="card" style="max-width:26rem"><h2>Mã học viên</h2>
    <label class="fld" for="in-code">Mã<input id="in-code" autocomplete="username" spellcheck="false" placeholder="HP-____-____" value=""></label>
    <label class="fld" for="in-pw">Mật khẩu<input id="in-pw" type="password" autocomplete="current-password" spellcheck="false" placeholder="____-____"></label>
    <p id="log-msg" class="warn" hidden></p>
    <div class="row"><button class="btn" data-a="login">Đăng nhập</button></div>
    <p class="muted small">Không phân biệt chữ hoa chữ thường. Chưa có mã thì nhắn giáo viên; web không tự mở tài khoản.</p></section>
   <section class="card"><h2>Chưa đăng nhập cũng học được</h2><p>Mọi bài học đều mở. Chỉ khác là tiến độ nằm riêng trên máy này, và giáo viên không thấy được.</p></section>`;
  const dd=lessonsDone(),NL=Object.keys(LESSONS).length;
  return `<header class="head"><p class="eyebrow">${esc(AU.code)}</p><h1>${esc(AU.name||'Tài khoản của bạn')}</h1>
   <p class="lead">Tiến độ được gửi lên máy chủ sau mỗi thay đổi, và tải về mỗi lần bạn mở web. Cứ đăng nhập cùng mã này ở máy khác là học tiếp đúng chỗ đang dở.</p></header>
  <section class="tiles">
   <div class="tile"><span class="num">${knownWords()}<small>/${WORDS.length}</small></span><span class="lab">từ đã nắm</span></div>
   <div class="tile"><span class="num">${dd}<small>/${NL}</small></span><span class="lab">bài đã hoàn thành</span></div>
   <div class="tile ${syncState==='err'?'attn':''}"><span class="num" style="font-size:1.1rem">${syncState==='ok'?'Đã đồng bộ':syncState==='err'?'Chưa gửi được':'Đang gửi'}</span><span class="lab">${S.t?'lần cuối '+dtime(S.t):'chưa có gì'}</span></div>
  </section>
  <section class="card"><h2>Thiết bị này</h2><p>Mã <b>${esc(AU.code)}</b>. Đăng xuất chỉ tháo mã khỏi máy này, tiến độ trên máy chủ vẫn còn nguyên.</p>
   <div class="row"><button class="btn sm" data-a="sync">Đồng bộ ngay</button><button class="btn sm ghost" data-a="logout">Đăng xuất</button></div></section>`}

/* ===== Quản trị: giáo viên cấp mã và xem tình hình ===== */
let adm={key:localStorage.getItem(ADMKEY)||'',stats:null,list:null,created:null,cmode:'new',msg:'',busy:false};
async function admCall(path,body){
  const r=await fetch(API.replace(/\/+$/,'')+'/api/admin/'+path,{method:body?'POST':'GET',headers:{'content-type':'application/json','x-admin-key':adm.key},body:body?JSON.stringify(body):undefined}).catch(()=>{throw new Error(NETERR)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.error||'Lỗi '+r.status);
  return d}
async function admLoad(){adm.busy=true;try{const [s,l]=await Promise.all([admCall('stats'),admCall('list')]);adm.stats=s;adm.list=l.accounts;adm.msg='';localStorage.setItem(ADMKEY,adm.key)}
  catch(e){adm.msg=e.message;if(/quản trị/i.test(e.message)){adm.key='';localStorage.removeItem(ADMKEY)}}
  adm.busy=false;render()}
function vAdmin(){
  if(!API)return `<header class="head"><h1>Quản trị</h1></header><section class="card"><p>Chưa có máy chủ. Dựng Worker theo <code>server/HUONG-DAN.md</code> rồi dán địa chỉ vào <code>config.js</code>.</p></section>`;
  if(!adm.key||(!adm.stats&&!adm.busy&&adm.msg))return `<header class="head"><h1>Trang giáo viên</h1><p class="lead">Nhập mật khẩu quản trị, chính là chuỗi bạn đặt làm <code>ADMIN_KEY</code> trên Cloudflare.</p></header>
   <section class="card" style="max-width:26rem"><label class="fld" for="in-adm">Mật khẩu quản trị<input id="in-adm" type="password" autocomplete="current-password"></label>
   ${adm.msg?`<p class="warn">${esc(adm.msg)}</p>`:''}<div class="row"><button class="btn" data-a="admin">Mở trang</button></div></section>`;
  if(!adm.stats)return `<header class="head"><h1>Trang giáo viên</h1></header><section class="card"><p>Đang tải…</p></section>`;
  const s=adm.stats,L=adm.list||[];
  /* vẽ đủ 30 ngày, ngày không ai vào để cột trống, nhìn mới ra nhịp học */
  const got={};s.byDay.forEach(d=>got[d.day]=d);
  const span=[...Array(30)].map((_,k)=>{const day=new Date(Date.now()-(29-k)*864e5).toISOString().slice(0,10);return got[day]||{day,n:0,u:0}});
  const mx=Math.max(1,...span.map(d=>d.n));
  return `<header class="head"><h1>Trang giáo viên</h1><p class="lead">Cấp mã cho học viên, xem ai đang học và học đến đâu. Mật khẩu chỉ hiện đúng một lần lúc cấp, nên nhớ lưu lại; quên thì bấm Đổi mật khẩu để cấp cái mới.</p></header>
  <section class="tiles">
   <div class="tile"><span class="num">${s.accounts}</span><span class="lab">tài khoản đã cấp</span></div>
   <div class="tile"><span class="num">${s.visits}</span><span class="lab">lượt truy cập</span></div>
   <div class="tile"><span class="num">${s.visitsToday}</span><span class="lab">lượt hôm nay</span></div>
   <div class="tile"><span class="num">${s.usersWeek}</span><span class="lab">học viên vào trong 7 ngày</span></div>
  </section>
  ${s.byDay.length?`<section class="card"><h2>Lượt truy cập 30 ngày</h2><div class="spark">${span.map(d=>`<i class="${d.n?'':'zero'}" style="height:${d.n?Math.max(6,Math.round(d.n/mx*100)):0}%" title="${d.day}: ${d.n} lượt, ${d.u} học viên"></i>`).join('')}</div>
   <p class="muted small">Cột cao nhất là ${mx} lượt. Mỗi học viên tính nhiều nhất một lượt trong 6 giờ.</p></section>`:''}
  <section class="card"><h2>Cấp tài khoản mới</h2>
   <div class="row"><label class="fld inl" for="adm-n">Số tài khoản<input type="number" id="adm-n" min="1" max="50" value="1"></label>
   <label class="fld" for="adm-names">Tên học viên, mỗi dòng một tên (để trống cũng được)<textarea id="adm-names" rows="3" placeholder="Nguyễn Thị A&#10;Trần Văn B"></textarea></label></div>
   <div class="row"><button class="btn sm" data-a="admnew">Cấp mã</button></div>
   ${adm.created?`<div class="newacc"><p><b>${adm.cmode==='reset'?'Đã đổi mật khẩu.':`Đã cấp ${adm.created.length} tài khoản.`}</b> Chép lại ngay, mật khẩu sẽ không hiện lại nữa.</p>
    <table class="tb"><thead><tr><th>Tên</th><th>Mã</th><th>Mật khẩu</th></tr></thead><tbody>${adm.created.map(a=>`<tr><td>${esc(a.name||'—')}</td><td><code>${esc(a.code)}</code></td><td><code>${esc(a.pw)}</code></td></tr>`).join('')}</tbody></table>
    <div class="row"><button class="btn sm" data-a="admcopy">Chép vào bộ nhớ tạm</button><button class="btn sm ghost" data-a="admcsv">Tải file CSV</button><button class="btn sm ghost" data-a="admhide">Ẩn đi</button></div></div>`:''}
  </section>
  <section class="card"><div class="row between"><h2>Danh sách ${L.length} tài khoản</h2><button class="btn sm ghost" data-a="admload">Tải lại</button></div>
   ${adm.msg?`<p class="warn">${esc(adm.msg)}</p>`:''}
   <div class="scrollx"><table class="tb"><thead><tr><th>Tên</th><th>Mã</th><th>Từ đã nắm</th><th>Bài xong</th><th>Lượt</th><th>Lần cuối</th><th></th></tr></thead>
   <tbody>${L.map(a=>`<tr class="${a.active?'':'off'}"><td>${esc(a.name||'—')}</td><td><code>${esc(a.code)}</code></td>
    <td>${a.words??0}</td><td>${a.days??0}</td><td>${a.visits}</td><td class="small">${dtime(a.last_seen)}</td>
    <td class="row nowrap"><button class="btn sm ghost" data-a="admreset" data-code="${esc(a.code)}">Đổi mật khẩu</button>
     <button class="btn sm ghost" data-a="admtoggle" data-code="${esc(a.code)}" data-on="${a.active?1:0}">${a.active?'Tạm dừng':'Mở lại'}</button>
     <button class="btn sm ghost" data-a="admdel" data-code="${esc(a.code)}">Xoá</button></td></tr>`).join('')}</tbody></table></div>
   <p class="muted small">"Từ đã nắm" và "Bài xong" (số bài đạt mọi mốc) do web của học viên gửi lên mỗi lần đồng bộ. Tài khoản tạm dừng thì không đăng nhập được nhưng tiến độ vẫn giữ.</p></section>
  <section class="card"><div class="row"><button class="btn sm ghost" data-a="admout">Thoát trang giáo viên trên máy này</button></div></section>`}

/* ===== Sự kiện ===== */
const ACT={

 wt(el){const k=+el.dataset.arg,u=UNITS[k],ids=[];for(let i=u.a;i<u.z;i++){const r=wr(i);if(!r||r[0]<1)ids.push(i)}
   if(!ids.length){ui.unit=k;location.hash='tu-vung';render();toast('Bạn đã nắm hết từ của đơn vị này. Đây là danh sách để xem lại.');return}startWT(ids,u.t,'unit',k)},
 wreview(){startWT(shuffle(dueWords()).slice(0,300),'Ôn từ đến hạn','review',null)},
 retest(el){const k=+el.dataset.arg,u=UNITS[k];startWT(shuffle([...Array(u.z-u.a).keys()].map(i=>i+u.a)),'Vòng 2 · '+u.t,'retest',k)},
 drill(el){const k=+el.dataset.arg,u=UNITS[k];startWT(shuffle([...Array(u.z-u.a).keys()].map(i=>i+u.a)).slice(0,30),'Nghe từ, chọn chữ · '+u.t,'drill',k)},
 lwt(el){const k=el.dataset.arg,L=LESSONS[k],ids=[];for(let i=L.a;i<L.z;i++){const r=wr(i);if(!r||r[0]<1)ids.push(i)}
   if(!ids.length){toast('Bạn đã nắm hết từ của bài này. Bấm "Ôn lại cả bài" nếu muốn luyện thêm.');return}startWT(ids,homeName(k),'unit',L.u)},
 lall(el){const L=LESSONS[el.dataset.arg];startWT(shuffle([...Array(L.z-L.a).keys()].map(i=>i+L.a)),'Ôn lại cả bài · '+homeName(L.k),'review',L.u)},
 ldrill(el){const L=LESSONS[el.dataset.arg];startWT(shuffle([...Array(L.z-L.a).keys()].map(i=>i+L.a)).slice(0,30),'Nghe từ, chọn chữ · '+homeName(L.k),'drill',L.u,{dk:L.k})},
 weak(){startWT(shuffle(weakWords()).slice(0,300),'Ôn từ còn yếu','review',null)},
 tab(el){ui.tab[el.dataset.k]=el.dataset.t;render()},
 word(el){ui.wd=+el.dataset.i;renderWD()},
 wdclose(){ui.wd=null;renderWD()},
 ulist(el){ui.unit=el.dataset.arg===''?null:+el.dataset.arg;if(sub)sub=null;if(route()!=='tu-vung')location.hash='tu-vung';render();scrollTo(0,0)},
 wsay(){sayW()},
 wpick(el){const s=sub;if(!s||s.type!=='wt'||s.ans!=null)return;const cur=s.q[s.i],j=+el.dataset.j,ok=j===cur;
   if(s.first[cur]===undefined){s.first[cur]=ok;s.n++;if(ok)s.ok++}
   if(s.mode!=='drill'){gradeW(cur,ok);if(!ok){s.need[cur]=2;s.q.push(cur)}else if(s.need[cur]>1){s.need[cur]--;s.q.push(cur)}}
   s.ans=j;render();if(ok)setTimeout(()=>{if(sub===s&&s.ans===j&&s.q[s.i]===cur)ACT.wnext()},s.mode==='drill'?900:600)},
 wnext(){const s=sub;if(!s||s.type!=='wt'||s.ans==null)return;s.i++;nextW();
   if(s.i>=s.q.length){const p=pct(s.ok,s.n);const uid=s.u!=null?UNITS[s.u].id:null;if(s.mode==='retest'){S.rt[uid]=p;save()}if(s.mode==='drill'){const dk=s.dk||uid;S.dr[dk]=Math.max(p,S.dr[dk]||0);save()}}
   render();if(s.mode==='drill'&&s.i<s.q.length)sayW()},
 set(el){const [kind,h]=el.dataset.arg.split('|');sub={type:'set',kind,h};render();scrollTo(0,0)},
 redo(el){const [kind,h]=el.dataset.arg.split('|');setItems(kind,h).forEach(x=>(x.qs||[0]).forEach((_,i)=>{const k=x.id+'-'+i;if(S.q[k+'p']!=null&&S.q[k+'p']!==0){delete S.q[k+'p'];delete ORD[k]}}));save();render()},
 review(){startStudy(dueCards(),'Ôn thẻ đến hạn')},
 study(el){const d=el.dataset.deck;d==='multi'?startStudy(MULTIC,'Một Giản, nhiều Phồn'):d==='vocab'?startStudy(VOCABC,'Từ riêng Đài Loan'):startStudy(DECKS[+d].cards,DECKS[+d].name)},
 quiz(el){startQuiz(DECKS[+el.dataset.deck])},
 flip(){if(sub&&sub.type==='study'&&sub.i<sub.q.length){sub.flip=!sub.flip;render()}},
 grade(el){const s=sub,c=s.q[s.i],ok=el.dataset.ok==='1';grade(c.id,ok);s.n++;if(ok)s.ok++;else s.q.push(c);s.i++;s.flip=false;render()},
 qpick(el){const s=sub,q=s.qs[s.i];s.pick=el.dataset.o;const ok=s.pick===q.c.bk;if(ok)s.score++;if(S.srs[q.c.id]||!ok)grade(q.c.id,ok);render()},
 qnext(){sub.i++;sub.pick=null;render()},
 pclose(){stopTrack()},
 async audclear(){await adbClear();render();toast('Đã xoá file nghe của sách khỏi thiết bị này.')},
 close(){stopTrack();if(sub&&sub.type==='mock'){clearInterval(tick);stopSpeak()}sub=null;render();scrollTo(0,0)},
 async say(el){const ok=await speak([{t:el.dataset.t,s:'n'}]);if(!ok)toast(noVoiceMsg)},
 stop(){stopSpeak()},
 export(){const blob=new Blob([JSON.stringify(S)],{type:'application/json'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='hoc-phon-tien-do-'+isoOf(today())+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Đã tạo file sao lưu. Xem trong thư mục tải về.')},
 async install(){if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;showInstall()},
 async play(el){const x=LISTEN.find(i=>i.id===el.dataset.id);
   if(x.src){const ok=await playTrack(x);if(!ok)toast('Chưa có file nghe của sách trên thiết bị này. Vào trang Tổng quan, mục File nghe của sách, để nạp.');return}
   stopTrack();const L=parseLines(x.l);x.qs.forEach(([q],i)=>L.push({t:(x.qs.length>1?`第${'一二三'[i]}題，`:'問題：')+q,s:'n'}));
   const ok=await speak(L);if(!ok){const m=$('#tts-msg');if(m){m.hidden=false;m.textContent=noVoiceMsg}}},
 show(el){ui.shown[el.dataset.id]=1;render()},
 gloss(el){ui.gloss[el.dataset.id]=!ui.gloss[el.dataset.id];render()},
 def(el){const r=lookupWord(el.dataset.t);ui.def=r?{w:r.w,py:r.py,vi:r.vi,i:WIDX.get(r.w)}:{w:el.dataset.t[0],py:'',vi:'Chưa có trong từ điển.'};renderDef()},
 defclose(){ui.def=null;renderDef()},
 defmore(el){ui.def=null;renderDef();ACT.word(el)},
 ans(el){const k=el.dataset.k;S.q[k+'p']=+el.dataset.o;save();const y=scrollY;render();scrollTo(0,y)},
 mock(){sub=buildMock();render();scrollTo(0,0)},
 async mtest(){const ok=await speak([{t:'歡迎參加華語文能力測驗。',s:'n'},{t:'你好，今天天氣很好。',s:'f'},{t:'是啊，我們出去走走吧。',s:'m'}]);const m=$('#tts-msg');if(m&&!ok){m.hidden=false;m.textContent=noVoiceMsg}},
 mstartL(){sub.stage='L';sub.i=0;sub.end=Date.now()+60*60e3;startTimer();render();scrollTo(0,0)},
 mstartR(){sub.stage='R';sub.end=Date.now()+60*60e3;startTimer();render();scrollTo(0,0)},
 async mplay(){const m=sub,i=m.i;m.plays[i]=(m.plays[i]||0)+1;m.playing=true;render();const ok=await speak(mockLines(m.L[i]));if(sub===m&&m.stage==='L'){m.playing=false;if(!ok){m.plays[i]--;toast(noVoiceMsg)}if(m.i===i)render()}},
 mpick(el){const m=sub,o=+el.dataset.o;if(m.stage==='L'){m.aL[m.i]=o;render()}else{const q=el.closest('.q'),qi=+q.dataset.qi;m.aR[qi]=o;q.querySelectorAll('.opt').forEach(b=>b.classList.toggle('sel',b===el));$('#rdone').textContent=Object.keys(m.aR).length}},
 mnext(){const m=sub;stopSpeak();m.playing=false;if(m.i>=49){m.stage='mid';clearInterval(tick)}else m.i++;render();scrollTo(0,0)},
 mfinish(){const left=50-Object.keys(sub.aR).length;if(left&&!sub.confirm){sub.confirm=true;toast(`Còn ${left} câu chưa chọn. Bấm Nộp bài lần nữa để nộp.`);return}finishMock()},
 async replay(el){const ok=await speak(mockLines(sub.L[+el.dataset.i]));if(!ok)toast(noVoiceMsg)},

 /* --- tài khoản --- */
 async login(el){const c=$('#in-code').value.trim(),p=$('#in-pw').value.trim(),m=$('#log-msg');
   if(!c||!p){m.hidden=false;m.textContent='Nhập cả mã và mật khẩu.';return}
   el.disabled=true;el.textContent='Đang kiểm tra…';
   try{const d=await doLogin(c,p);render();toast(`Xin chào${d.name?' '+d.name:''}. Tiến độ đã đồng bộ.`)}
   catch(e){el.disabled=false;el.textContent='Đăng nhập';const m2=$('#log-msg');if(m2){m2.hidden=false;m2.textContent=e.message}}},
 logout(){if(!ACT.logout.c){ACT.logout.c=1;toast('Bấm Đăng xuất lần nữa để xác nhận.');setTimeout(()=>ACT.logout.c=0,5000);return}
   ACT.logout.c=0;flush();signOut('Đã đăng xuất khỏi máy này.')},
 async sync(){setSync('wait');render();if(dirty){clearTimeout(saveTimer);await push()}else await pull();render();toast(syncState==='ok'?'Đã đồng bộ.':'Chưa gửi được lên máy chủ. Thử lại sau.')},

 /* --- quản trị --- */
 admin(){const v=$('#in-adm').value.trim();if(!v)return;adm.key=v;adm.msg='';adm.stats=null;render();admLoad()},
 admload(){adm.msg='';admLoad()},
 admout(){adm={key:'',stats:null,list:null,created:null,msg:'',busy:false};localStorage.removeItem(ADMKEY);location.hash='hom-nay';render()},
 admhide(){adm.created=null;adm.cmode='new';render()},
 async admnew(el){const n=Math.max(1,Math.min(50,+$('#adm-n').value||1));
   const names=$('#adm-names').value.split('\n').map(s=>s.trim()).filter(Boolean);
   el.disabled=true;el.textContent='Đang cấp…';
   try{const d=await admCall('create',{n:Math.max(n,names.length),names});adm.created=d.created;adm.cmode='new';await admLoad()}
   catch(e){adm.msg=e.message;render()}},
 async admreset(el){const code=el.dataset.code;
   try{const d=await admCall('reset',{code});adm.created=[{code:d.code,pw:d.pw,name:(adm.list.find(a=>a.code===code)||{}).name||''}];adm.cmode='reset';await admLoad();scrollTo(0,0)}
   catch(e){adm.msg=e.message;render()}},
 async admtoggle(el){try{await admCall('edit',{code:el.dataset.code,active:el.dataset.on!=='1'});await admLoad()}catch(e){adm.msg=e.message;render()}},
 async admdel(el){const code=el.dataset.code;
   if(ACT.admdel.c!==code){ACT.admdel.c=code;toast(`Xoá ${code} là mất cả tiến độ. Bấm Xoá lần nữa để xác nhận.`);setTimeout(()=>{if(ACT.admdel.c===code)ACT.admdel.c=null},6000);return}
   ACT.admdel.c=null;try{await admCall('delete',{code});await admLoad();toast('Đã xoá '+code)}catch(e){adm.msg=e.message;render()}},
 admcopy(){const t=admText();navigator.clipboard?.writeText(t).then(()=>toast('Đã chép danh sách.'),()=>toast('Trình duyệt không cho chép. Dùng nút Tải file CSV.'))},
 admcsv(){const blob=new Blob(['﻿'+'Ten,Ma,Mat khau\n'+adm.created.map(a=>`"${(a.name||'').replace(/"/g,'""')}",${a.code},${a.pw}`).join('\n')],{type:'text/csv;charset=utf-8'});
   const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='tai-khoan-'+isoOf(today())+'.csv';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Đã tải file CSV.')}
};
const admText=()=>adm.created.map(a=>`${a.name?a.name+' — ':''}mã ${a.code} · mật khẩu ${a.pw}`).join('\n');
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,6000)}
function renderDef(){const el=$('#def');if(!el)return;const d=ui.def;if(!d){el.hidden=true;return}
  el.innerHTML=`<div class="def-row"><b lang="zh-Hant" class="def-w">${esc(d.w)}</b>${d.py?`<span class="def-py">${esc(d.py)}</span>`:''}</div><p class="def-vi">${esc(d.vi)}</p><div class="row">${d.i!=null?`<button class="btn sm" data-a="defmore" data-i="${d.i}">Xem giải thích</button>`:''}<button class="btn ghost sm" data-a="defclose">Đóng</button></div>`;el.hidden=false}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||!el.dataset.a||el.disabled)return;if(el.tagName==='INPUT')return;const f=ACT[el.dataset.a];if(f)f(el)});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.a==='task')return ACT.task(el);const c=el.dataset.c;if(!c||c==='vq'||c==='gq')return;
  if(c==='aud'){const fs=[...el.files];if(!fs.length)return;const msg=t=>{const m=$('#aud-msg');if(m)m.textContent=t};msg('Đang đọc file, đừng tắt trang…');
    audImport(fs,msg).then(n=>{render();toast(n?`Đã nạp ${n} track nghe của sách.`:'Không tìm thấy track phù hợp trong file đã chọn.')}).catch(()=>{render();toast('Không đọc được file này. Hãy thử lại với file zip mình gửi.')});return}
  if(c==='import'){const f=el.files&&el.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d||typeof d!=='object'||typeof d.srs!=='object'||!d.start)throw 0;S=normalize(d);save();render();toast('Đã nhập tiến độ từ file sao lưu.')}).catch(()=>toast('File này không phải file sao lưu của web. Hãy chọn file .json đã tải từ nút Tải file sao lưu.'));return}
  if(c==='ex'){const v=el.value===''?null:Math.max(0,Math.min(50,+el.value)),e=S.ex[el.dataset.id]||(S.ex[el.dataset.id]={});if(v==null)delete e[el.dataset.f];else e[el.dataset.f]=v;save();render();return}
  if(c==='start'){if(el.value)S.start=el.value}else if(c==='exam')S.exam=el.value;else if(c==='rate'){S.rate=+el.value;const au=$('#pl-audio');if(au)au.playbackRate=S.rate}else if(c==='voice')S.voice=el.value;save();if(c==='start'||c==='exam')render()});
document.addEventListener('input',e=>{if(e.target.dataset.c==='gq'){ui.gq=e.target.value;filterGram();return}if(e.target.dataset.c==='vq'){ui.vq=e.target.value;const f=ui.vq.trim().toLowerCase();document.querySelectorAll('#vtab tbody tr').forEach(tr=>tr.hidden=!!f&&!tr.textContent.toLowerCase().includes(f))}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ui.wd!=null||ui.def)){ui.wd=null;ui.def=null;renderWD();renderDef();return}if(ui.wd!=null)return;if(sub&&sub.type==='wt'&&sub.i<sub.q.length&&!e.target.closest('input,select')){const s=sub;
    if(s.ans==null&&/^[1-4]$/.test(e.key)&&s.opts[+e.key-1]!=null){e.preventDefault();ACT.wpick({dataset:{j:s.opts[+e.key-1]}})}
    else if(s.ans==null&&e.key==='0'){e.preventDefault();ACT.wpick({dataset:{j:-1}})}
    else if(s.ans!=null&&(e.key==='Enter'||e.key===' ')){e.preventDefault();ACT.wnext()}return}
  if(!sub||sub.type!=='study'||sub.i>=sub.q.length)return;if(e.target.closest('input,select,button')&&e.key===' ')return;
  if(e.key===' '||e.key==='Enter'){e.preventDefault();ACT.flip()}else if(sub.flip&&(e.key==='1'||e.key==='2'))ACT.grade({dataset:{ok:e.key==='2'?'1':'0'}})});
try{speechSynthesis.onvoiceschanged=()=>{}}catch(e){}voices();
if(window.claude&&claude.use)claude.use('tts').then(t=>{TTS.cl=t}).catch(()=>{});
let installEvt=null;
function showInstall(){const b=$('#install');if(b)b.hidden=!installEvt}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;showInstall()});
addEventListener('appinstalled',()=>{installEvt=null;showInstall()});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
adbOpen().then(()=>{if(!sub)render()});
/* gửi ngay khi rời trang hoặc chuyển sang app khác, để đổi máy là có tiến độ mới nhất */
const flush=()=>{if(AU&&dirty){clearTimeout(saveTimer);push()}};
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else if(AU)pull()});
render();
if(AU&&API)pull();else if(AU&&!API)setSync('err');
initCloud();
