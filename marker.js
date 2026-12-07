/* Qurani Life · on-page marker, whiteboard & blackboard (v3) */
(function(){
if(window.QL_MARK)return;
const css=`
#qmTrig{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.16);color:inherit;font-size:19px;cursor:pointer;display:inline-grid;place-items:center;padding:0;margin:0 3px;vertical-align:middle}
#qmTrig.lite{border-color:#DCE8E0;background:#F1F6F2;color:#14221B}
#qmTrig.on{background:#E0B415;border-color:#E0B415;color:#14221B}
#qmTrig.fl{position:fixed;top:10px;left:10px;z-index:2147483000;box-shadow:0 6px 16px -6px rgba(0,0,0,.4)}
#qmCv{position:fixed;inset:0;z-index:2147482990;touch-action:none}
#qmCv.hand{pointer-events:none}
#qmCv[hidden],#qmBar[hidden],#qmBoard[hidden],#qmShot[hidden],#qmDot[hidden]{display:none}
#qmBoard{position:fixed;inset:0;z-index:2147482980}
#qmBoard.w{background:#FDFDF8;background-image:linear-gradient(rgba(0,85,44,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,85,44,.06) 1px,transparent 1px);background-size:32px 32px}
#qmBoard.b{background:#1E3A2B;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:6px 6px;box-shadow:inset 0 0 0 14px #6B4A2B,inset 0 0 0 18px #4a3320}
#qmBar{position:fixed;z-index:2147483001;background:rgba(255,255,255,.98);border:1px solid #DCE8E0;border-radius:18px;padding:6px;box-shadow:0 18px 40px -16px rgba(0,0,0,.5);font:600 12px "Hind Siliguri",sans-serif;color:#14221B;user-select:none;-webkit-user-select:none}
#qmBar .hd{display:flex;align-items:center;gap:4px;margin-bottom:5px}
#qmBar .drag{flex:1;min-width:26px;height:34px;border-radius:10px;background:repeating-linear-gradient(90deg,#c9d6cd 0 2px,transparent 2px 6px) center/22px 14px no-repeat,#F1F6F2;cursor:grab;touch-action:none}
#qmBar .drag:active{cursor:grabbing}
#qmBar button{border:0;background:#F1F6F2;color:#14221B;width:36px;height:36px;border-radius:10px;font:inherit;font-size:17px;cursor:pointer;display:grid;place-items:center;padding:0}
#qmBar button.on{background:#00703A;color:#fff}
#qmBar .g{display:grid;grid-template-columns:repeat(5,36px);gap:4px}
#qmBar .cols{display:flex;gap:6px;justify-content:space-between;padding:7px 3px}
#qmBar .col{width:24px;height:24px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #c9d6cd}
#qmBar .col.on{box-shadow:0 0 0 2.5px #00703A}
#qmBar .wr{display:flex;align-items:center;gap:6px;padding:0 3px 6px}
#qmBar input[type=range]{flex:1;min-width:60px;accent-color:#00703A}
#qmBar .sep{width:1px;align-self:stretch;background:#DCE8E0;margin:2px}
#qmBar.dk{display:flex;align-items:center;gap:4px;flex-wrap:nowrap}
#qmBar.dk .hd,#qmBar.dk .g,#qmBar.dk .cols,#qmBar.dk .wr{display:flex;margin:0;padding:0 2px;gap:4px;align-items:center}
#qmBar.dk .drag{flex:none;width:26px}
#qmBar.dk input[type=range]{width:90px;flex:none}
#qmDot{position:fixed;z-index:2147483001;width:50px;height:50px;border-radius:50%;border:0;background:linear-gradient(150deg,#00703A,#00552C);color:#fff;font-size:22px;box-shadow:0 10px 24px -8px rgba(0,60,30,.7);cursor:pointer;touch-action:none;display:grid;place-items:center}
#qmShot{position:fixed;z-index:2147483004;background:#fff;border:1px solid #DCE8E0;border-radius:16px;padding:6px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:4px;font:600 14px "Hind Siliguri",sans-serif;max-width:92vw}
#qmShot button{border:0;background:#F1F6F2;border-radius:12px;padding:10px 14px;text-align:left;font:inherit;cursor:pointer;color:#14221B}
#qmShot button:disabled{opacity:.45}
#qmSel{position:fixed;z-index:2147483005;inset:0;cursor:crosshair;background:rgba(0,0,0,.18);touch-action:none}
#qmSel i{position:absolute;border:2px dashed #fff;background:rgba(255,255,255,.12);box-shadow:0 0 0 9999px rgba(0,0,0,.25)}
.qmTip{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483006;background:#14221B;color:#fff;padding:8px 14px;border-radius:12px;font:600 13px "Hind Siliguri",sans-serif;opacity:0;transition:opacity .3s;pointer-events:none;max-width:90vw;text-align:center}.qmTip.on{opacity:1}
#qmTxt{position:fixed;z-index:2147483003;min-width:120px;font:600 22px "Hind Siliguri",sans-serif;border:1.5px dashed #00703A;background:rgba(255,255,255,.85);padding:2px 6px;outline:0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const T=(id,html,attrs)=>{const e=document.createElement(id);if(html!=null)e.innerHTML=html;Object.assign(e,attrs||{});return e};
/* trigger button lives in the page header; nothing floats until it is pressed */
const fab=T('button','✏️',{id:'qmTrig',type:'button',title:'মার্কার / বোর্ড / স্ক্রিনশট'});
function placeTrig(){const h=document.querySelector('header');if(!h){fab.classList.add('fl');document.body.appendChild(fab);return}
 const bs=h.querySelectorAll('.hb,button,a.btn');const vb=[...bs].filter(b=>b.offsetParent&&b.getBoundingClientRect().width>0);const btn=vb[vb.length-1]||bs[bs.length-1];const box=btn?btn.parentElement:h;
 const bg=getComputedStyle(h).backgroundColor;const m=bg.match(/\d+/g);if(m&&(+m[0]+ +m[1]+ +m[2])>600)fab.classList.add('lite');
 box.insertBefore(fab,btn&&btn.parentElement===box?btn:null)}
const board=T('div',null,{id:'qmBoard',hidden:true});
const cv=T('canvas',null,{id:'qmCv',hidden:true});
const bar=T('div',null,{id:'qmBar',hidden:true});
const dot=T('button','✏️',{id:'qmDot',type:'button',hidden:true,title:'টুলস খুলুন'});
const canScreen=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia);
const menu=T('div',`<button type="button" data-s="area">✂️ নির্দিষ্ট জায়গা</button><button type="button" data-s="view">🖥️ যতটুকু স্ক্রিনে দেখা যাচ্ছে</button><button type="button" data-s="full">📄 পুরো পেজ (উপর থেকে নিচ)</button><button type="button" data-s="screen" ${canScreen?'':'disabled'}>💻 পুরো কম্পিউটার স্ক্রিন (টাস্কবার, ট্যাবসহ)${canScreen?'':' · শুধু কম্পিউটারে'}</button>`,{id:'qmShot',hidden:true});
const tip=T('div','',{className:'qmTip'});
document.body.append(board,cv,bar,dot,menu,tip);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',placeTrig);else placeTrig();
const ctx=cv.getContext('2d');
const COLS=['#E53935','#FFB300','#1E88E5','#00A65A','#8E24AA','#111111','#FFFFFF'];
const S={tool:'pen',col:COLS[0],w:4,board:'',mini:false};const DK=()=>innerWidth>=760;
let ops=[],redo=[],cur=null,DPR=1;
const TOOLS=[['hand','✋','সরান / স্ক্রল'],['pen','✏️','কলম'],['hl','🖍️','হাইলাইটার'],['line','／','সোজা দাগ'],['arrow','➜','তীর'],['rect','▭','চারকোনা'],['circ','◯','বৃত্ত'],['text','T','লেখা'],['erase','🧽','মুছুন']];
/* cursors drawn for each tool */
const svgCur=(svg,x,y,fb)=>`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fb}`;
function cursor(){const c=S.col;const m={
 pen:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><path d='M3 25l2-7L19 4l5 5L10 23z' fill='${c}' stroke='#222' stroke-width='1.5'/><path d='M3 25l2-7 5 5z' fill='#333'/></svg>`,3,25,'crosshair'),
 hl:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><rect x='10' y='2' width='10' height='18' rx='2' fill='${c}' stroke='#222' stroke-width='1.5' transform='rotate(35 15 11)'/><path d='M4 27l4-8 6 4z' fill='${c}' stroke='#222'/></svg>`,4,27,'crosshair'),
 erase:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='${S.w*4+4}' height='${S.w*4+4}'><circle cx='${S.w*2+2}' cy='${S.w*2+2}' r='${S.w*2}' fill='rgba(255,255,255,.6)' stroke='#222' stroke-width='1.5'/></svg>`,S.w*2+2,S.w*2+2,'cell'),
 text:'text',hand:'grab'};cv.style.cursor=m[S.tool]||'crosshair'}
function ui(){const B=(a,i,t,on)=>`<button type="button" ${a} title="${t}" aria-label="${t}" class="${on?'on':''}">${i}</button>`;
 const hd=`<div class="hd"><span class="drag" title="ধরে টেনে সরান"></span>${B('data-a="undo"','↶','আগের ধাপে যান')}${B('data-a="redo"','↷','পরের ধাপে যান')}${B('data-a="min"','▾','ছোট করুন')}${B('data-a="close"','✕','মার্কার বন্ধ')}</div>`;
 const tools=`<div class="g">${TOOLS.map(([k,i,t])=>B(`data-t="${k}"`,i,t,S.tool===k)).join('')}${B('data-a="clear"','🗑️','সব মুছুন')}</div>`;
 const cols=`<div class="cols">${COLS.map(c=>`<button type="button" class="col ${S.col===c?'on':''}" data-c="${c}" style="background:${c}" title="রং" aria-label="রং"></button>`).join('')}</div>`;
 const wr=`<div class="wr"><span>মোটা</span><input type="range" min="2" max="24" value="${S.w}" id="qmW"></div>`;
 const act=`<div class="g">${B('data-a="wb"','⬜','হোয়াইট বোর্ড',S.board==='w')}${B('data-a="bb"','⬛','ব্ল্যাক বোর্ড',S.board==='b')}${B('data-a="shot"','📸','স্ক্রিনশট')}</div>`;
 const dk=DK();bar.classList.toggle('dk',dk);
 bar.innerHTML=dk?hd+'<span class="sep"></span>'+tools+'<span class="sep"></span>'+cols+'<span class="sep"></span>'+wr+'<span class="sep"></span>'+act:hd+tools+cols+wr+act;
 bar.querySelector('#qmW').oninput=e=>{S.w=+e.target.value;cursor()};
 bar.hidden=cv.hidden||S.mini;dot.hidden=cv.hidden||!S.mini;dot.textContent=(TOOLS.find(t=>t[0]===S.tool)||[,'✏️'])[1];
 requestAnimationFrame(()=>{place(bar,'b');place(dot,'d')})}
/* draggable panel and mini button; position remembered per device size */
const PK=k=>'qm_pos_'+k+(DK()?'_d':'_m');
function place(el,k){if(el.hidden)return;let p=null;try{p=JSON.parse(localStorage.getItem(PK(k)))}catch(x){}
 const w=el.offsetWidth,h=el.offsetHeight;if(!p)p=k==='b'?(DK()?{x:(innerWidth-w)/2,y:innerHeight-h-18}:{x:innerWidth-w-10,y:innerHeight-h-90}):{x:innerWidth-62,y:innerHeight-150};
 p.x=Math.max(4,Math.min(innerWidth-w-4,p.x));p.y=Math.max(4,Math.min(innerHeight-h-4,p.y));el.style.left=p.x+'px';el.style.top=p.y+'px'}
function drag(el,k,handle,onTap){let d=null;handle.addEventListener('pointerdown',e=>{if(handle===bar&&e.target.closest('button,input'))return;d={sx:e.clientX,sy:e.clientY,x:el.offsetLeft,y:el.offsetTop,m:false};try{handle.setPointerCapture(e.pointerId)}catch(x){}});
 handle.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(Math.abs(dx)+Math.abs(dy)>5)d.m=true;if(!d.m)return;e.preventDefault();
  const x=Math.max(4,Math.min(innerWidth-el.offsetWidth-4,d.x+dx)),y=Math.max(4,Math.min(innerHeight-el.offsetHeight-4,d.y+dy));el.style.left=x+'px';el.style.top=y+'px'});
 const end=()=>{if(!d)return;if(d.m){try{localStorage.setItem(PK(k),JSON.stringify({x:el.offsetLeft,y:el.offsetTop}))}catch(x){}}else if(onTap)onTap();d=null};
 handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',()=>{d=null})}
drag(bar,'b',bar);drag(dot,'d',dot,()=>{S.mini=false;ui()});
/* page coordinates: marks stay with the text while scrolling; on a board they stay on screen */
const ox=()=>S.board?0:scrollX,oy=()=>S.board?0:scrollY;
function size(){DPR=window.devicePixelRatio||1;cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';draw()}
function say(t){tip.textContent=t;tip.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>tip.classList.remove('on'),2200)}
function head(c,x1,y1,x2,y2,w){const a=Math.atan2(y2-y1,x2-x1),L=10+w*2.2;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-L*Math.cos(a-.45),y2-L*Math.sin(a-.45));c.lineTo(x2-L*Math.cos(a+.45),y2-L*Math.sin(a+.45));c.closePath();c.fill()}
function one(c,o){c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=o.col;c.lineWidth=o.w;
 if(o.t==='erase'){c.globalCompositeOperation='destination-out';c.lineWidth=o.w*4}
 if(o.t==='hl'){c.globalAlpha=.35;c.lineWidth=o.w*4;c.lineCap='square'}
 const p=o.p;if(o.t==='pen'||o.t==='hl'||o.t==='erase'){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(p.length===1)c.lineTo(p[0][0]+.1,p[0][1]);c.stroke()}
 else if(o.t==='text'){c.font=`600 ${12+o.w*2.5}px "Hind Siliguri",sans-serif`;c.textBaseline='top';(o.s||'').split('\n').forEach((l,i)=>c.fillText(l,p[0][0],p[0][1]+i*(16+o.w*2.8)))}
 else{const [a,b]=[p[0],p[p.length-1]];c.beginPath();if(o.t==='line'||o.t==='arrow'){c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();if(o.t==='arrow')head(c,a[0],a[1],b[0],b[1],o.w)}else if(o.t==='rect'){c.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}else{c.ellipse((a[0]+b[0])/2,(a[1]+b[1])/2,Math.abs(b[0]-a[0])/2,Math.abs(b[1]-a[1])/2,0,0,7);c.stroke()}}
 c.restore()}
const vis=()=>ops.filter(o=>!!o.b===!!S.board&&(!o.b||o.b===S.board));
function draw(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(DPR,0,0,DPR,-ox()*DPR,-oy()*DPR);vis().forEach(o=>one(ctx,o));if(cur)one(ctx,cur)}
addEventListener('scroll',()=>{if(!cv.hidden&&!S.board)draw()},{passive:true});
const pt=e=>[e.clientX+ox(),e.clientY+oy()];
/* touch: one finger draws, two fingers scroll */
const TP=new Map();let pan=null;
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}
 if(e.pointerType==='touch'){TP.set(e.pointerId,[e.clientX,e.clientY]);if(TP.size>=2){cur=null;draw();pan=avg();return}}
 if(S.tool==='text'){addText(e.clientX,e.clientY);return}
 const col=S.board==='b'&&S.col==='#111111'?'#FFFFFF':S.col;cur={t:S.tool,col,w:S.w,p:[pt(e)],b:S.board};draw()});
function avg(){let x=0,y=0;TP.forEach(v=>{x+=v[0];y+=v[1]});return [x/TP.size,y/TP.size]}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&TP.has(e.pointerId)){TP.set(e.pointerId,[e.clientX,e.clientY]);if(TP.size>=2&&pan){const a=avg();if(!S.board)scrollBy(pan[0]-a[0],pan[1]-a[1]);pan=a;return}}
 if(!cur)return;const q=pt(e);if(['pen','hl','erase'].includes(cur.t))cur.p.push(q);else cur.p[1]=q;draw()});
const up=e=>{TP.delete(e.pointerId);if(TP.size<2)pan=null;if(!cur)return;if(cur.p.length>1||['pen','hl','erase'].includes(cur.t)){ops.push(cur);redo=[]}cur=null;draw()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
/* mouse wheel / touchpad scrolls the page while drawing */
cv.addEventListener('wheel',e=>{e.preventDefault();if(!S.board)scrollBy(e.deltaX,e.deltaY)},{passive:false});
function addText(x,y){const t=T('div','',{id:'qmTxt',contentEditable:true});t.style.left=x+'px';t.style.top=y+'px';t.style.color=S.col;document.body.appendChild(t);setTimeout(()=>t.focus(),0);
 const done=()=>{const s=t.innerText.trim();t.remove();if(s){ops.push({t:'text',col:S.board==='b'&&S.col==='#111111'?'#FFFFFF':S.col,w:S.w,p:[[x+ox(),y+oy()]],s,b:S.board});redo=[];draw()}};t.addEventListener('blur',done);t.addEventListener('keydown',e=>{if(e.key==='Escape')t.blur()})}
/* screenshots: area, visible screen, whole page — only the page, never the browser or taskbar */
function lib(){return window.htmlToImage?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';s.onload=ok;s.onerror=()=>no(new Error('লাইব্রেরি লোড হয়নি'));document.head.appendChild(s)})}
function save(c){c.toBlob(bl=>{const u=URL.createObjectURL(bl);const a=document.createElement('a');a.download='qurani-life-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';a.href=u;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);say('স্ক্রিনশট ডাউনলোড হয়েছে')},'image/png')}
const UI=()=>[bar,dot,menu,tip,cv,board,fab];
async function shot(kind,rect){menu.hidden=true;const hide=[bar,dot,menu,tip];hide.forEach(e=>e.style.visibility='hidden');
 try{let W=document.documentElement.clientWidth,H=innerHeight,X=scrollX,Y=scrollY;let base,sc=DPR;
  if(S.board){base=document.createElement('canvas');base.width=W*sc;base.height=H*sc;const b=base.getContext('2d');b.fillStyle=S.board==='b'?'#1E3A2B':'#FDFDF8';b.fillRect(0,0,base.width,base.height);b.setTransform(sc,0,0,sc,0,0);vis().forEach(o=>one(b,o));X=0;Y=0}
  else{say('স্ক্রিনশট তৈরি হচ্ছে... একটু অপেক্ষা করুন');await lib();if(document.fonts&&document.fonts.ready)await document.fonts.ready;
   if(kind==='full'){H=document.documentElement.scrollHeight;X=0;Y=0}
   sc=Math.max(.35,Math.min(DPR,2,Math.sqrt(15e6/(W*H)),15000/H));
   const bg=getComputedStyle(document.body).backgroundColor;const ex=UI();
   base=await htmlToImage.toCanvas(document.body,{width:W,height:H,pixelRatio:sc,backgroundColor:bg&&bg!=='rgba(0, 0, 0, 0)'?bg:'#ffffff',filter:n=>!ex.includes(n),style:{transform:`translate(${-X}px,${-Y}px)`,transformOrigin:'0 0',margin:'0'},imagePlaceholder:'data:image/gif;base64,R0lGODlhAQABAAAAACw='});
   const b=base.getContext('2d');b.setTransform(sc,0,0,sc,-X*sc,-Y*sc);vis().forEach(o=>one(b,o))}
  let out=base;if(kind==='area'&&rect){out=document.createElement('canvas');out.width=rect.w*sc;out.height=rect.h*sc;out.getContext('2d').drawImage(base,rect.x*sc,rect.y*sc,rect.w*sc,rect.h*sc,0,0,rect.w*sc,rect.h*sc)}
  save(out)}catch(e){console.error('[QLMark]',e);say('স্ক্রিনশট নেওয়া যায়নি: '+(e&&e.message?e.message:'আবার চেষ্টা করুন'))}
 hide.forEach(e=>e.style.visibility='')}
function pickArea(){menu.hidden=true;const ov=T('div','<i></i>',{id:'qmSel'});document.body.appendChild(ov);const box=ov.firstChild;box.style.display='none';say('যে অংশের ছবি চান সেটা টেনে বাছাই করুন · বাতিল করতে Esc');let s=null;
 const fin=r=>{ov.remove();removeEventListener('keydown',esc);if(r&&r.w>8&&r.h>8)setTimeout(()=>shot('area',r),60)};const esc=e=>{if(e.key==='Escape')fin(null)};addEventListener('keydown',esc);
 ov.addEventListener('pointerdown',e=>{s=[e.clientX,e.clientY];ov.setPointerCapture(e.pointerId);box.style.display='block'});
 ov.addEventListener('pointermove',e=>{if(!s)return;const x=Math.min(s[0],e.clientX),y=Math.min(s[1],e.clientY);Object.assign(box.style,{left:x+'px',top:y+'px',width:Math.abs(e.clientX-s[0])+'px',height:Math.abs(e.clientY-s[1])+'px'})});
 ov.addEventListener('pointerup',e=>{if(!s)return;fin({x:Math.min(s[0],e.clientX),y:Math.min(s[1],e.clientY),w:Math.abs(e.clientX-s[0]),h:Math.abs(e.clientY-s[1])});s=null})}
async function screenShot(){menu.hidden=true;if(!canScreen){say('ফোনে পুরো স্ক্রিনের ছবি ব্রাউজার থেকে নেওয়া যায় না, ফোনের নিজের স্ক্রিনশট ব্যবহার করুন');return}
 say('যে তালিকা আসবে সেখান থেকে "Entire screen / পুরো স্ক্রিন" বেছে Share চাপুন');let st;try{st=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'monitor'},audio:false,selfBrowserSurface:'include',monitorTypeSurfaces:'include'})}catch(e){say('স্ক্রিনশট বাতিল হয়েছে');return}
 const hide=[bar,dot,menu,tip];hide.forEach(e=>e.style.visibility='hidden');
 try{const v=document.createElement('video');v.muted=true;v.srcObject=st;await v.play();await new Promise(r=>setTimeout(r,450));const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);save(c)}catch(e){say('স্ক্রিনশট নেওয়া যায়নি')}
 st.getTracks().forEach(t=>t.stop());hide.forEach(e=>e.style.visibility='')}
menu.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;if(k==='area')pickArea();else if(k==='screen')screenShot();else setTimeout(()=>shot(k),60)});
function setTool(t){S.tool=t;cv.classList.toggle('hand',t==='hand');cursor()}
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t){setTool(b.dataset.t);say(b.title)}else if(b.dataset.c){S.col=b.dataset.c;if(S.tool==='hand'||S.tool==='erase')setTool('pen');cursor()}else{const a=b.dataset.a;
 if(a==='undo'){const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}}else if(a==='redo'){if(redo.length)ops.push(redo.pop())}else if(a==='clear'){if(vis().length&&confirmClear()){const v=vis();ops=ops.filter(o=>!v.includes(o));redo=[]}}
 else if(a==='wb'||a==='bb'){const k=a==='wb'?'w':'b';S.board=S.board===k?'':k;board.className=S.board;board.hidden=!S.board;if(S.board==='b'&&S.col==='#111111')S.col='#FFFFFF';if(S.board==='w'&&S.col==='#FFFFFF')S.col='#111111';if(S.board&&S.tool==='hand')setTool('pen');say(S.board?(k==='w'?'হোয়াইট বোর্ড':'ব্ল্যাক বোর্ড'):'বোর্ড বন্ধ, পেজের দাগ আবার দেখা যাবে')}
 else if(a==='shot'){menu.hidden=!menu.hidden;if(!menu.hidden){const r=bar.getBoundingClientRect();const mw=menu.offsetWidth,mh=menu.offsetHeight;menu.style.left=Math.max(6,Math.min(innerWidth-mw-6,r.left))+'px';menu.style.top=(r.top>mh+12?r.top-mh-8:Math.min(innerHeight-mh-6,r.bottom+8))+'px'}return}else if(a==='min'){S.mini=true;menu.hidden=true}else if(a==='close'){toggle(false);return}}draw();ui()});
let clearAsk=0;function confirmClear(){const n=Date.now();if(n-clearAsk<2500){clearAsk=0;return true}clearAsk=n;say('সব মুছতে আবার 🗑️ চাপুন');return false}
function toggle(on){const o=on==null?cv.hidden:on;cv.hidden=!o;menu.hidden=true;fab.classList.toggle('on',o);fab.textContent=o?'✔':'✏️';if(o){S.mini=false;size();setTool(S.tool);ui();say('দাগ দিন · দুই আঙুলে বা মাউসের চাকায় স্ক্রল · ✋ দিয়ে সাধারণভাবে চালান · প্যানেলটা ⠿ ধরে সরাতে পারবেন')}else{bar.hidden=true;dot.hidden=true;board.hidden=true;S.board='';ops=[];redo=[];draw()}}
fab.onclick=()=>toggle();addEventListener('resize',()=>{if(!cv.hidden){size();ui()}});
addEventListener('keydown',e=>{if(cv.hidden)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}draw()}});
window.QL_MARK={toggle};
})();
