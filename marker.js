/* Qurani Life · on-page marker, whiteboard & blackboard (v4 side-bar) */
(function(){
if(window.QL_MARK)return;
const css=`
#qmTrig{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.16);color:inherit;font-size:19px;cursor:pointer;display:inline-grid;place-items:center;padding:0;margin:0 3px;vertical-align:middle}
#qmTrig.lite{border-color:#DCE8E0;background:#F1F6F2;color:#14221B}
#qmTrig.on{background:#E0B415;border-color:#E0B415;color:#14221B}
#qmTrig[hidden]{display:none!important}
#qmTrig.fl{position:fixed;left:12px;top:60%;z-index:2147483000;width:46px;height:46px;margin:0;border-radius:50%;border:2px solid #E0B415;background:linear-gradient(150deg,#00703A,#00552C);color:#fff;box-shadow:0 8px 20px -8px rgba(0,40,20,.7);touch-action:none;font-size:20px}#qmTrig.fl.on{background:#E0B415;color:#14221B}
#qmCv{position:fixed;inset:0;z-index:2147482990;touch-action:none}
#qmCv.hand{pointer-events:none}
#qmCv[hidden],#qmBar[hidden],#qmBoard[hidden],#qmShot[hidden],#qmDot[hidden]{display:none}
#qmBoard{position:fixed;inset:0;z-index:2147482980}
#qmBar button{width:31px;height:31px;font-size:15px}#qmBar{width:42px;transition:opacity .35s,transform .22s ease}
#qmBar.dl{border-radius:0 18px 18px 0;border-left:0}#qmBar.dr{border-radius:18px 0 0 18px;border-right:0}#qmBar.dt{border-radius:0 0 18px 18px;border-top:0}
#qmBar.dl.hid{transform:translateX(calc(-100% + 16px))}#qmBar.dr.hid{transform:translateX(calc(100% - 16px))}#qmBar.dt.hid{transform:translateY(calc(-100% + 16px))}
#qmBar.hid{opacity:.55}#qmBar.drg{transition:none;opacity:.9}
#qmBar.h{flex-direction:row;flex-wrap:wrap;justify-content:center;width:max-content;max-width:calc(100vw - 12px);padding:5px 8px;gap:4px}
#qmBar.h .drag{width:14px;height:30px}#qmBar.h .drag:before{width:5px;height:22px}#qmBar.h .sep{width:1px;height:24px}
#qmBoard.i{background-color:#000;background-repeat:no-repeat;background-position:center;background-size:contain}
#qmFs{position:fixed;z-index:2147483006;left:50%;top:50%;transform:translate(-50%,-50%);border:0;border-radius:16px;background:#00703A;color:#fff;font:700 18px 'Hind Siliguri',sans-serif;padding:16px 22px;box-shadow:0 16px 40px -10px rgba(0,0,0,.6);cursor:pointer}
#qmBoard.w{background:#FDFDF8;background-image:linear-gradient(rgba(0,85,44,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,85,44,.06) 1px,transparent 1px);background-size:32px 32px}
#qmBoard.b{background:#1E3A2B;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:6px 6px;box-shadow:inset 0 0 0 14px #6B4A2B,inset 0 0 0 18px #4a3320}
#qmBar{position:fixed;z-index:2147483001;display:flex;flex-direction:column;align-items:center;gap:4px;width:46px;box-sizing:border-box;padding:4px 5px 6px;background:rgba(30,31,32,.58);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);border:1px solid rgba(255,255,255,.14);border-radius:18px;box-shadow:0 10px 28px -12px rgba(0,0,0,.55);font:600 12px "Hind Siliguri",sans-serif;color:#fff;user-select:none;-webkit-user-select:none}
#qmBar .drag{flex:none;width:32px;height:14px;display:grid;place-items:center;cursor:grab;touch-action:none}
#qmBar .drag:before{content:"";width:26px;height:5px;border-radius:3px;background:rgba(255,255,255,.45)}
#qmBar .drag:active{cursor:grabbing}
#qmBar button,#qmFly button{position:relative;flex:none;border:0;background:rgba(255,255,255,.12);color:#fff;width:34px;height:34px;border-radius:50%;font:inherit;font-size:16px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}
#qmBar button:hover,#qmFly button:hover{background:rgba(255,255,255,.26)}
#qmBar button.on,#qmFly button.on{background:#00A65A;box-shadow:0 0 0 2px rgba(255,255,255,.55)}
#qmBar button.grp::after{content:"";position:absolute;right:4px;bottom:4px;border:2.5px solid transparent;border-right-color:#fff;border-bottom-color:#fff;opacity:.7}
#qmBar .sep{width:24px;height:1px;flex:none;background:rgba(255,255,255,.2)}
#qmBar .cur{display:block;border-radius:50%;border:2px solid #fff}
#qmBar.c{width:40px;padding:3px 3px 5px;gap:3px}
#qmBar.c button{width:31px;height:31px;font-size:15px}
#qmBar.c2{display:grid;grid-template-columns:repeat(2,31px);width:auto;gap:4px;padding:4px 7px 7px;border-radius:18px}#qmBar.c2 .drag{grid-column:1/-1;justify-self:center}#qmBar.c2 .sep{grid-column:1/-1;width:100%}
#qmBar.p{display:grid;grid-template-columns:repeat(6,31px);width:auto;gap:5px;padding:2px 8px 8px;border-radius:20px}
#qmBar.p .drag{grid-column:1/-1;justify-self:center}
#qmBar.p .sep{display:none}
#qmBar.p button{width:31px;height:31px;font-size:15px}
#qmFly{position:fixed;z-index:2147483004;display:flex;flex-direction:column;gap:8px;padding:9px;background:rgba(30,31,32,.97);border-radius:18px;box-shadow:0 14px 34px -14px rgba(0,0,0,.6);font:600 12px "Hind Siliguri",sans-serif;color:#fff;max-width:calc(100vw - 16px);box-sizing:border-box}
#qmFly .row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#qmFly .col{width:28px;height:28px;border-radius:50%;border:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
#qmFly .col.on{box-shadow:0 0 0 2px #1e1f20,0 0 0 4px #fff}
#qmFly .rb{width:30px;height:30px;border-radius:50%;background:conic-gradient(#2F80ED,#8E2DE2,#F2994A,#F2C94C,#56CC9D,#2F80ED);display:grid;place-items:center}
#qmFly .rb i{width:16px;height:16px;border-radius:50%;border:2px solid #1e1f20;display:block}
#qmFly .ok{background:transparent;font-size:20px}
#qmFly .grid{display:grid;gap:0;grid-template-columns:repeat(10,1fr);border-radius:10px;overflow:hidden;width:min(260px,calc(100vw - 34px))}
#qmFly .grid b{height:26px;width:100%;margin:0;cursor:pointer;display:block}
#qmFly .grid b.on{box-shadow:inset 0 0 0 2px #fff}
#qmFly .tp{position:relative;height:30px;display:flex;align-items:center}
#qmFly .tp:before{content:"";position:absolute;left:0;right:0;top:3px;bottom:3px;background:#3a3b3d;clip-path:polygon(0 44%,100% 0,100% 100%,0 56%);border-radius:0 12px 12px 0}
#qmFly .tp input{position:relative;width:100%;margin:0;-webkit-appearance:none;appearance:none;background:transparent;height:30px}
#qmFly .tp input::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.5)}
#qmFly .tp input::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:#fff}
#qmFly .tp input::-webkit-slider-runnable-track,#qmFly .tp input::-moz-range-track{background:transparent}
#qmFly[hidden]{display:none}
#qmBar[hidden],#qmDot[hidden],#qmFly[hidden],#qmShot[hidden]{display:none!important}
#qmBar{transition:opacity .35s}#qmBar.idle{opacity:.16}#qmBar.idle:hover{opacity:1}
#qmBar button,#qmFly button,#qmFly .grid b{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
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
/* trigger button floats at the side and can be dragged */
const fab=T('button','✏️',{id:'qmTrig',type:'button',title:'মার্কার / বোর্ড / স্ক্রিনশট (ধরে টেনে সরানো যায়)'});
function placeTrig(){fab.hidden=false;fab.classList.add('fl');document.body.appendChild(fab);place(fab,'t');drag(fab,'t',fab,()=>toggle())}
const board=T('div',null,{id:'qmBoard',hidden:true});
const cv=T('canvas',null,{id:'qmCv',hidden:true});
const bar=T('div',null,{id:'qmBar',hidden:true});
const fly=T('div',null,{id:'qmFly',hidden:true});
const dot=T('button','✏️',{id:'qmDot',type:'button',hidden:true,title:'টুলস খুলুন'});
const canScreen=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia);
const menu=T('div',`<button type="button" data-s="area">✂️ নির্দিষ্ট জায়গা</button><button type="button" data-s="view">🖥️ যতটুকু স্ক্রিনে দেখা যাচ্ছে</button><button type="button" data-s="full">📄 পুরো পেজ (উপর থেকে নিচ)</button><button type="button" data-s="mark" ${canScreen?'':'disabled'}>🖊️ পুরো কম্পিউটার স্ক্রিনে দাগ দিন (ট্যাব, টাস্কবারসহ)${canScreen?'':' · শুধু কম্পিউটারে'}</button><button type="button" data-s="screen" ${canScreen?'':'disabled'}>💻 পুরো কম্পিউটার স্ক্রিন (টাস্কবার, ট্যাবসহ)${canScreen?'':' · শুধু কম্পিউটারে'}</button>`,{id:'qmShot',hidden:true});
const tip=T('div','',{className:'qmTip'});
document.body.append(board,cv,bar,fly,dot,menu,tip);
const ctx=cv.getContext('2d');
const COLS=['#FFFFFF','#111111','#E25544','#F4C343','#66AC5B','#4EA6EC','#8C6CF2'];
const GRID=(()=>{const a=[],L=[16,30,46,60,76,90],H=[355,18,40,110,178,212,240,270,322];L.forEach((l,r)=>{a.push(`hsl(0,0%,${[0,16,36,64,85,100][r]}%)`);H.forEach(h=>a.push(`hsl(${h},${l>80?90:82}%,${l}%)`))});return a})();
const S={tool:'pen',col:COLS[2],grid:false,w:4,board:'',mini:false,fly:null,flyW:false,last:{pen:'pen',shape:'rect'}};const PH=()=>!DK(),CP=()=>PH();
const GRP=()=>CP()?{pen:['pen','hl'],shape:['arrow','rect','circ','text']}:{shape:['arrow','rect','circ','text']};const DK=()=>innerWidth>=760;
let ops=[],redo=[],cur=null,DPR=1;
const TOOLS=[['hand','✋','সরান / স্ক্রল'],['pen','✏️','কলম'],['hl','🖍️','হাইলাইটার'],['arrow','➜','তীর'],['rect','▭','চারকোনা'],['circ','◯','বৃত্ত'],['text','T','লেখা'],['erase','🧽','মুছুন']];
/* cursors drawn for each tool */
const svgCur=(svg,x,y,fb)=>`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fb}`;
function cursor(){const c=S.col;const m={
 pen:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><path d='M3 25l2-7L19 4l5 5L10 23z' fill='${c}' stroke='#222' stroke-width='1.5'/><path d='M3 25l2-7 5 5z' fill='#333'/></svg>`,3,25,'crosshair'),
 hl:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><rect x='10' y='2' width='10' height='18' rx='2' fill='${c}' stroke='#222' stroke-width='1.5' transform='rotate(35 15 11)'/><path d='M4 27l4-8 6 4z' fill='${c}' stroke='#222'/></svg>`,4,27,'crosshair'),
 erase:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='${S.w*4+4}' height='${S.w*4+4}'><circle cx='${S.w*2+2}' cy='${S.w*2+2}' r='${S.w*2}' fill='rgba(255,255,255,.6)' stroke='#222' stroke-width='1.5'/></svg>`,S.w*2+2,S.w*2+2,'cell'),
 text:'text',hand:'grab'};cv.style.cursor=m[S.tool]||'crosshair'}
const ic=k=>(TOOLS.find(t=>t[0]===k)||[])[1],tt=k=>(TOOLS.find(t=>t[0]===k)||[])[2];
const B=(a,i,t,on,cl)=>`<button type="button" ${a} title="${t}" aria-label="${t}" class="${on?'on':''} ${cl||''}">${i}</button>`;
function ui(){const C=CP(),G=GRP();
 const grp=(g,t)=>{const k=G[g].includes(S.tool)?S.tool:(G[g].includes(S.last[g])?S.last[g]:G[g][0]);return B(`data-g="${g}"`,ic(k),t,G[g].includes(S.tool),'grp')};
 const T1=k=>B(`data-t="${k}"`,ic(k),tt(k),S.tool===k);
 const d=Math.min(20,6+S.w);const colB=B('data-g="col"',`<i class="cur" style="background:${S.col};width:${d}px;height:${d}px"></i>`,'রং ও মোটা / চিকন',S.fly==='col','grp');
 let h=`<span class="drag" title="ধরে টেনে সরান"></span>${B('data-a="undo"','↶','আগের ধাপে যান')}${B('data-a="redo"','↷','পরের ধাপে যান')}<span class="sep"></span>`;
 const bd=B('data-g="board"',S.board==='b'?'🟩':'⬜','হোয়াইট / ব্ল্যাক বোর্ড',!!S.board,'grp'),UR=B('data-a="undo"','↶','আগের ধাপে যান')+B('data-a="redo"','↷','পরের ধাপে যান'),MC=B('data-a="min"','▾','ছোট করুন')+B('data-a="close"','✕','মার্কার বন্ধ');
 {
 h+=T1('hand')+T1('pen')+T1('hl')+T1('erase')+T1('arrow')+T1('rect')+T1('circ')+T1('text')+colB+'<span class="sep"></span>'+B('data-a="wb"','⬜','হোয়াইট বোর্ড',S.board==='w')+B('data-a="bb"','🟩','ব্ল্যাক বোর্ড',S.board==='b')+B('data-a="shot"','📸','স্ক্রিনশট')+B('data-a="clear"','🗑️','সব মুছুন');
 h+='<span class="sep"></span>'+B('data-a="min"','▾','ছোট করুন')+B('data-a="close"','✕','মার্কার বন্ধ');
 bar.innerHTML=h}
 bar.className=barCls();setHid(HID);
 lastMode=PH()?'p':innerHeight<760?'c2':'d';
 bar.hidden=cv.hidden||S.mini;dot.hidden=cv.hidden||!S.mini;dot.textContent=ic(S.tool)||'✏️';
 requestAnimationFrame(()=>{placeBar();place(dot,'d');flyR()})}
/* small pop-out beside the bar: colours then thickness, grouped tools, boards */
/* toolbar docks to an edge: left / right / top slide into the screen edge, bottom floats */
function loadDock(){try{const j=JSON.parse(localStorage.getItem('qm3_dock'+(DK()?'_d':'_m')));if(j&&'lrtb'.includes(j.d))return j}catch(x){}return{d:PH()?'b':'r',a:null}}
let DKS=loadDock(),D=DKS.d,HID=false,wasHid=false,dragging=false,hideT=0;
function saveDock(a){DKS={d:D,a};try{localStorage.setItem('qm3_dock'+(DK()?'_d':'_m'),JSON.stringify(DKS))}catch(x){}}
function barCls(){return 'd'+D+((D==='t'||D==='b')?' h':'')+((D==='l'||D==='r')&&!PH()&&innerHeight<760?' c2':'')}
function setHid(v){HID=v&&D!=='b';bar.classList.toggle('hid',HID)}
function reveal(){clearTimeout(hideT);setHid(false)}
function armHide(ms){clearTimeout(hideT);if(D==='b')return;hideT=setTimeout(()=>{if(dragging||S.fly||!menu.hidden||(HOV.matches&&(bar.matches(':hover')||fly.matches(':hover')||menu.matches(':hover'))))return armHide(500);setHid(true)},ms||1200)}
function placeBar(){if(bar.hidden)return;bar.style.left='0px';bar.style.top='0px';const w=bar.offsetWidth,h=bar.offsetHeight,W=document.documentElement.clientWidth||innerWidth,H=innerHeight,a=DKS.d===D?DKS.a:null;let x,y;
 if(D==='l'||D==='r'){y=Math.max(4,Math.min(H-h-4,a==null?(H-h)/2:a));x=D==='l'?0:W-w}
 else{x=Math.max(4,Math.min(W-w-4,a==null?(W-w)/2:a));y=D==='t'?0:H-h-(PH()?78:10)}
 bar.style.left=x+'px';bar.style.top=y+'px'}
function beside(el,anchor){const r=bar.getBoundingClientRect(),a=(anchor||bar).getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight,cl=(v,m)=>Math.max(6,Math.min(m,v));
 if(D==='t'||D==='b'){el.style.left=cl(a.left+a.width/2-w/2,innerWidth-w-6)+'px';el.style.top=cl(D==='b'?r.top-h-8:r.bottom+8,innerHeight-h-6)+'px';return}
 el.style.left=cl(D==='l'?r.right+8:r.left-w-8,innerWidth-w-6)+'px';el.style.top=cl(a.top-6,innerHeight-h-6)+'px'}
function flyR(){const g=S.fly;if(!g||bar.hidden){fly.hidden=true;return}let h='';
 if(g==='col'){h=`<div class="row">${COLS.map(c=>`<button type="button" class="col ${S.col===c?'on':''}" data-c="${c}" style="background:${c}" title="রং" aria-label="রং"></button>`).join('')}<button type="button" class="rb ${S.grid?'on':''}" data-a="grid" title="আরও রং" aria-label="আরও রং"><i style="background:${S.col}"></i></button><button type="button" class="ok" data-a="ok" title="ঠিক আছে" aria-label="ঠিক আছে">✓</button></div>`;
  if(S.grid)h+=`<div class="grid">${GRID.map(c=>`<b data-c="${c}" style="background:${c}" class="${S.col===c?'on':''}"></b>`).join('')}</div>`;
  if(S.flyW)h+=`<div class="tp" title="মোটা / চিকন"><input type="range" min="2" max="24" value="${S.w}" aria-label="মোটা / চিকন"></div>`}
 else if(g==='board')h=`<div class="row">${B('data-a="wb"','⬜','হোয়াইট বোর্ড',S.board==='w')}${B('data-a="bb"','⬛','ব্ল্যাক বোর্ড',S.board==='b')}</div>`;
 else{const L=GRP()[g]||[];h=`<div class="row">${L.map(k=>B(`data-t="${k}"`,ic(k),tt(k),S.tool===k)).join('')}${g==='pen'?B('data-a="clear"','🗑️','সব মুছুন'):''}</div>`}
 fly.innerHTML=h;fly.hidden=false;const rg=fly.querySelector('.tp input');if(rg)rg.oninput=e=>{S.w=+e.target.value;cursor();const c=bar.querySelector('.cur');if(c){const d=Math.min(20,6+S.w);c.style.width=c.style.height=d+'px'}};beside(fly,bar.querySelector(`[data-g="${g}"]`))}
/* draggable panel and mini button; position remembered per device size */
const PK=k=>'qm2_pos_'+k+(DK()?'_d':'_m');
function place(el,k){if(el.hidden)return;let p=null;try{p=JSON.parse(localStorage.getItem(PK(k)))}catch(x){}
 const w=el.offsetWidth,h=el.offsetHeight;if(!p)p=k==='b'?{x:innerWidth-w-6,y:PH()?innerHeight-h-80:(innerHeight-h)/2}:k==='t'?{x:10,y:Math.round(innerHeight*.55)}:{x:innerWidth-62,y:innerHeight-150};
 p.x=Math.max(4,Math.min(innerWidth-w-4,p.x));p.y=Math.max(4,Math.min(innerHeight-h-4,p.y));el.style.left=p.x+'px';el.style.top=p.y+'px'}
function drag(el,k,handle,onTap){let d=null;handle.addEventListener('pointerdown',e=>{if(handle===bar&&e.target.closest('button,input'))return;d={sx:e.clientX,sy:e.clientY,x:el.offsetLeft,y:el.offsetTop,m:false};try{handle.setPointerCapture(e.pointerId)}catch(x){}});
 handle.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(Math.abs(dx)+Math.abs(dy)>5)d.m=true;if(!d.m)return;e.preventDefault();if(S.fly||!menu.hidden){S.fly=null;fly.hidden=true;menu.hidden=true}
  const x=Math.max(4,Math.min(innerWidth-el.offsetWidth-4,d.x+dx)),y=Math.max(4,Math.min(innerHeight-el.offsetHeight-4,d.y+dy));el.style.left=x+'px';el.style.top=y+'px'});
 const end=()=>{if(!d)return;if(d.m){try{localStorage.setItem(PK(k),JSON.stringify({x:el.offsetLeft,y:el.offsetTop}))}catch(x){}}else if(onTap)onTap();d=null};
 handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',()=>{d=null})}
(function(){let d=null;bar.addEventListener('pointerdown',e=>{wasHid=HID||bar.classList.contains('idle');if(HID)reveal();armHide(2200);if(bar.classList.contains('idle'))wake();if(e.target.closest('button,input')||wasHid)return;d={sx:e.clientX,sy:e.clientY,x:bar.offsetLeft,y:bar.offsetTop,m:false};try{bar.setPointerCapture(e.pointerId)}catch(x){}},true);
 bar.addEventListener('click',e=>{if(wasHid){e.stopPropagation();e.preventDefault();wasHid=false}},true);
 bar.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(Math.abs(dx)+Math.abs(dy)>5&&!d.m){d.m=true;dragging=true;bar.classList.add('drg');setHid(false);if(S.fly||!menu.hidden){S.fly=null;fly.hidden=true;menu.hidden=true}}if(!d.m)return;e.preventDefault();d.px=e.clientX;d.py=e.clientY;
  bar.style.left=Math.max(0,Math.min(innerWidth-bar.offsetWidth,d.x+dx))+'px';bar.style.top=Math.max(0,Math.min(innerHeight-bar.offsetHeight,d.y+dy))+'px'});
 const end=()=>{if(!d)return;const m=d.m,cx=d.px,cy=d.py;d=null;if(!m)return;dragging=false;bar.classList.remove('drg');const dd={l:cx,r:innerWidth-cx,t:cy,b:innerHeight-cy};const nd=Object.keys(dd).sort((p,q)=>dd[p]-dd[q])[0];
  const a=(nd==='l'||nd==='r')?bar.offsetTop:bar.offsetLeft;D=nd;saveDock(a);ui();say(nd==='b'?'নিচে ভেসে থাকবে':'পাশে ঢুকে থাকবে, মাউস নিলে বের হবে');armHide(1800)};
 bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
 bar.addEventListener('mouseenter',()=>{if(HOV.matches)reveal()});bar.addEventListener('mouseleave',()=>{if(HOV.matches)armHide(600)});
 [fly,menu].forEach(e=>{e.addEventListener('mouseenter',()=>{if(HOV.matches)reveal()});e.addEventListener('mouseleave',()=>{if(HOV.matches)armHide(900)})});
 fly.addEventListener('pointerdown',()=>armHide(2200))})();
drag(dot,'d',dot,()=>{S.mini=false;ui()});
/* page coordinates: marks stay with the text while scrolling; on a board they stay on screen */
const ox=()=>S.board?0:scrollX,oy=()=>S.board?0:scrollY;
function size(){DPR=window.devicePixelRatio||1;cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';draw()}
function say(t){tip.textContent=t;tip.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>tip.classList.remove('on'),2200)}
function head(c,x1,y1,x2,y2,w){const a=Math.atan2(y2-y1,x2-x1),L=16+w*4,s=.44;c.save();c.lineJoin='miter';c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-L*Math.cos(a-s),y2-L*Math.sin(a-s));c.lineTo(x2-L*Math.cos(a+s),y2-L*Math.sin(a+s));c.closePath();c.fill();c.restore()}
function one(c,o){c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=o.col;c.lineWidth=o.w;
 if(o.t==='erase'){c.globalCompositeOperation='destination-out';c.lineWidth=o.w*4}
 if(o.t==='hl'){c.globalAlpha=.35;c.lineWidth=o.w*4;c.lineCap='square'}
 const p=o.p;if(o.t==='pen'||o.t==='hl'||o.t==='erase'){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(p.length===1)c.lineTo(p[0][0]+.1,p[0][1]);c.stroke()}
 else if(o.t==='text'){c.font=`600 ${12+o.w*2.5}px "Hind Siliguri",sans-serif`;c.textBaseline='top';(o.s||'').split('\n').forEach((l,i)=>c.fillText(l,p[0][0],p[0][1]+i*(16+o.w*2.8)))}
 else{const [a,b]=[p[0],p[p.length-1]];c.beginPath();if(o.t==='line'||o.t==='arrow'){if(o.t==='arrow'){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d>2){const ux=dx/d,uy=dy/d,nx=-uy,ny=ux,L=Math.min(d*.9,11+o.w*2.4),hw=L*.46,sw=Math.max(1.5,o.w*.8),bx=b[0]-ux*L,by=b[1]-uy*L;
  c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(bx+nx*sw,by+ny*sw);c.lineTo(bx+nx*hw,by+ny*hw);c.lineTo(b[0],b[1]);c.lineTo(bx-nx*hw,by-ny*hw);c.lineTo(bx-nx*sw,by-ny*sw);c.closePath();c.lineJoin='miter';c.fill()}}
 else{c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}else if(o.t==='rect'){c.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}else{c.ellipse((a[0]+b[0])/2,(a[1]+b[1])/2,Math.abs(b[0]-a[0])/2,Math.abs(b[1]-a[1])/2,0,0,7);c.stroke()}}
 c.restore()}
const vis=()=>ops.filter(o=>!!o.b===!!S.board&&(!o.b||o.b===S.board));
function draw(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(DPR,0,0,DPR,-ox()*DPR,-oy()*DPR);vis().forEach(o=>one(ctx,o));if(cur)one(ctx,cur)}
addEventListener('scroll',()=>{if(!cv.hidden&&!S.board)draw()},{passive:true});
const pt=e=>[e.clientX+ox(),e.clientY+oy()];
/* touch: one finger draws, two fingers scroll */
const TP=new Map();let pan=null;
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(S.fly){S.fly=null;fly.hidden=true;ui()}menu.hidden=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}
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
let FC=null;function fontCSS(){return FC||(FC=(async()=>{await lib();let css='';for(const l of document.querySelectorAll('link[rel=stylesheet][href*="fonts.googleapis"]')){try{css+=await (await fetch(l.href)).text()}catch(e){}}
 const keep=(css.match(/@font-face\s*{[^}]*}/g)||[]).filter(b=>{const m=b.match(/unicode-range:([^;]+)/);return !m||/U\+0000-00FF|U\+0980|U\+0600/i.test(m[1])});
 const toData=async u=>{const bl=await (await fetch(u)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(bl)})};
 return (await Promise.all(keep.map(async b=>{const m=b.match(/url\(([^)]+)\)/);if(!m)return b;try{return b.replace(m[0],'url('+await toData(m[1].replace(/['"]/g,''))+')')}catch(e){return ''}}))).join('\n')})().catch(()=>''))}
let warmed=0;function warm(){if(warmed)return;warmed=1;setTimeout(()=>(window.requestIdleCallback||(f=>f()))(()=>{fontCSS()}),800)}
const PH1='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
/* fast screenshot of what is on screen: only the parts that are visible are drawn, one by one */
async function viewCanvas(W,H,sc,fc){const ex=UI();const parts=[];const inV=r=>r.bottom>0&&r.top<H&&r.right>0&&r.left<W&&r.width>0&&r.height>0;
 const collect=(el,d)=>{for(const c of el.children){if(ex.includes(c)||/^(SCRIPT|STYLE|LINK|META|TEMPLATE|NOSCRIPT)$/.test(c.tagName))continue;const cs=getComputedStyle(c);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)continue;if(cs.display==='contents'){collect(c,d);continue}const r=c.getBoundingClientRect();if(!inV(r))continue;const fx=cs.position==='fixed'||cs.position==='sticky';
  if(!fx&&r.height>H*1.3&&c.children.length&&d<7){parts.push({c,r,shell:1,cs});collect(c,d+1)}else parts.push({c,r,fx})}};collect(document.body,0);
 const undo=[];document.querySelectorAll('svg use').forEach(u=>{const id=u.getAttribute('href')||u.getAttribute('xlink:href');if(!id||id[0]!=='#')return;const s=document.getElementById(id.slice(1));if(!s)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=s.innerHTML;const sv=u.ownerSVGElement;let vb=null;if(sv&&!sv.getAttribute('viewBox')&&s.getAttribute('viewBox')){vb=sv;sv.setAttribute('viewBox',s.getAttribute('viewBox'))}u.replaceWith(g);undo.push([g,u,vb])});
 const cv=document.createElement('canvas');cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);const x=cv.getContext('2d');x.setTransform(sc,0,0,sc,0,0);const bg=getComputedStyle(document.body).backgroundColor;x.fillStyle=bg&&bg!=='rgba(0, 0, 0, 0)'?bg:'#ffffff';x.fillRect(0,0,W,H);
 try{for(const p of [...parts.filter(p=>!p.fx),...parts.filter(p=>p.fx)]){
  if(p.shell){if(p.cs.backgroundImage==='none'&&p.cs.backgroundColor==='rgba(0, 0, 0, 0)')continue;if(p.r.height>H*4||p.cs.backgroundImage==='none'){x.fillStyle=p.cs.backgroundColor;x.fillRect(p.r.left,p.r.top,p.r.width,p.r.height);continue}
   const c=await htmlToImage.toCanvas(p.c,{pixelRatio:sc,imagePlaceholder:PH1,filter:()=>false,fontEmbedCSS:''});x.drawImage(c,p.r.left,p.r.top,p.r.width,p.r.height);continue}
  const c=await htmlToImage.toCanvas(p.c,{pixelRatio:sc,imagePlaceholder:PH1,filter:n=>!ex.includes(n),fontEmbedCSS:p.c.textContent.trim()?fc:''});x.drawImage(c,p.r.left,p.r.top,p.r.width,p.r.height)}}
 finally{undo.reverse().forEach(([g,u,vb])=>{g.replaceWith(u);if(vb)vb.removeAttribute('viewBox')})}
 return cv}
function lib(){return window.htmlToImage?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';s.onload=ok;s.onerror=()=>no(new Error('লাইব্রেরি লোড হয়নি'));document.head.appendChild(s)})}
function save(c){c.toBlob(bl=>{const u=URL.createObjectURL(bl);const a=document.createElement('a');a.download='qurani-life-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';a.href=u;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);say('স্ক্রিনশট ডাউনলোড হয়েছে')},'image/png')}
const UI=()=>[bar,fly,dot,menu,tip,cv,board,fab];
let IM=null;
function imRect(){const W=innerWidth,H=innerHeight,r=Math.min(W/IM.iw,H/IM.ih);return{x:(W-IM.iw*r)/2,y:(H-IM.ih*r)/2,w:IM.iw*r,h:IM.ih*r}}
function imApply(){if(!IM)return;const n=imRect(),o=IM;if(o.w)ops.forEach(q=>{if(q.b==='i')q.p=q.p.map(a=>[(a[0]-o.x)/o.w*n.w+n.x,(a[1]-o.y)/o.h*n.h+n.y])});Object.assign(IM,n)}
async function screenMark(){menu.hidden=true;if(!canScreen){say('এটা শুধু কম্পিউটারে চলে');return}
 say('তালিকা থেকে "পুরো স্ক্রিন (Entire screen)" বেছে Share চাপুন');let st;try{st=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'monitor'},audio:false,selfBrowserSurface:'include',monitorTypeSurfaces:'include'})}catch(e){say('বাতিল হয়েছে');return}
 const hide=[bar,dot,menu,tip,fab,cv,board,fly];hide.forEach(e=>e.style.visibility='hidden');
 try{const v=document.createElement('video');v.muted=true;v.srcObject=st;await v.play();await new Promise(r=>setTimeout(r,500));const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
  const url=c.toDataURL('image/jpeg',.92);const el=new Image();el.src=url;await el.decode();ops=ops.filter(o=>o.b!=='i');redo=[];IM={iw:c.width,ih:c.height,el,x:0,y:0,w:0,h:0};
  S.board='i';board.className='i';board.style.backgroundImage='url('+url+')';board.hidden=false;imApply();setTool(S.tool==='hand'?'pen':S.tool);S.fly=null;
  if(S.col==='#FFFFFF')S.col=COLS[2];hide.forEach(e=>e.style.visibility='');draw();ui();
  const b=T('button','⛶ পুরো স্ক্রিন করে দাগ দিন',{id:'qmFs',type:'button'});b.onclick=()=>{b.remove();(document.documentElement.requestFullscreen||(()=>Promise.resolve())).call(document.documentElement).catch(()=>{})};document.body.appendChild(b);setTimeout(()=>b.remove(),20000);
  say('এখন পুরো কম্পিউটারের ছবির ওপর দাগ দিন, তারপর 📸 চেপে সেভ করুন')}
 catch(e){say('নেওয়া যায়নি');hide.forEach(e=>e.style.visibility='')}
 st.getTracks().forEach(t=>t.stop())}
async function shot(kind,rect){menu.hidden=true;const hide=[bar,dot,menu,tip];hide.forEach(e=>e.style.visibility='hidden');
 try{if(S.board==='i'&&IM){const c=document.createElement('canvas');c.width=IM.iw;c.height=IM.ih;const b=c.getContext('2d');b.drawImage(IM.el,0,0);const r=IM.iw/IM.w;b.setTransform(r,0,0,r,-IM.x*r,-IM.y*r);vis().forEach(o=>one(b,o));save(c);hide.forEach(e=>e.style.visibility='');return}
  let W=document.documentElement.clientWidth,H=innerHeight,X=scrollX,Y=scrollY;let base,sc=DPR;
  if(S.board){base=document.createElement('canvas');base.width=W*sc;base.height=H*sc;const b=base.getContext('2d');b.fillStyle=S.board==='b'?'#1E3A2B':'#FDFDF8';b.fillRect(0,0,base.width,base.height);b.setTransform(sc,0,0,sc,0,0);vis().forEach(o=>one(b,o));X=0;Y=0}
  else{await lib();
   const sT=setTimeout(()=>say('ছবি তৈরি হচ্ছে...'),500);const fc=await fontCSS();const t0=performance.now();
   if(kind!=='full'){sc=Math.min(DPR,2);try{base=await viewCanvas(W,H,sc,fc)}catch(e){console.warn('[QLMark] fast view failed',e);base=null}}
   if(!base){if(kind==='full'){H=document.documentElement.scrollHeight;X=0;Y=0;say('পুরো পেজের ছবি তৈরি হচ্ছে... বড় পেজে কয়েক সেকেন্ড লাগে')}
   sc=Math.max(.35,Math.min(DPR,1.5,Math.sqrt(9e6/(W*H)),15000/H));
   const bg=getComputedStyle(document.body).backgroundColor;const ex=UI();
   base=await htmlToImage.toCanvas(document.body,{width:W,height:H,pixelRatio:sc,fontEmbedCSS:fc||'',backgroundColor:bg&&bg!=='rgba(0, 0, 0, 0)'?bg:'#ffffff',filter:n=>!ex.includes(n),style:{transform:`translate(${-X}px,${-Y}px)`,transformOrigin:'0 0',margin:'0'},imagePlaceholder:PH1})}
   clearTimeout(sT);window.__qlShotMs=Math.round(performance.now()-t0);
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
menu.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;if(k==='area')pickArea();else if(k==='screen')screenShot();else if(k==='mark')screenMark();else setTimeout(()=>shot(k),60)});
function setTool(t){S.tool=t;cv.classList.toggle('hand',t==='hand');cursor()}
function onBtn(e){const b=e.target.closest('button,[data-c]');if(!b)return;
 if(b.dataset.g){const g=b.dataset.g;S.fly=S.fly===g?null:g;S.flyW=g==='col';S.grid=false;menu.hidden=true;ui();return}
 if(b.dataset.t){const t=b.dataset.t;setTool(t);const G=GRP();for(const g in G)if(G[g].includes(t))S.last[g]=t;S.fly=null;say(b.title)}
 else if(b.dataset.c){S.col=b.dataset.c;if(S.tool==='hand'||S.tool==='erase')setTool('pen');cursor();S.flyW=true;ui();return}
 else if(b.dataset.w){S.w=+b.dataset.w;cursor();S.fly=null}
 else{const a=b.dataset.a;if(a==='grid'){S.grid=!S.grid;S.flyW=true;flyR();return}if(a==='ok'){S.fly=null;ui();return}
 if(a==='undo'){const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}}else if(a==='redo'){if(redo.length)ops.push(redo.pop())}else if(a==='clear'){if(vis().length&&confirmClear()){const v=vis();ops=ops.filter(o=>!v.includes(o));redo=[]}}
 else if(a==='wb'||a==='bb'){S.fly=null;const k=a==='wb'?'w':'b';S.board=S.board===k?'':k;board.className=S.board;board.hidden=!S.board;if(S.board==='b'&&S.col==='#111111')S.col='#FFFFFF';if(S.board==='w'&&S.col==='#FFFFFF')S.col='#111111';if(S.board&&S.tool==='hand')setTool('pen');say(S.board?(k==='w'?'হোয়াইট বোর্ড':'ব্ল্যাক বোর্ড'):'বোর্ড বন্ধ, পেজের দাগ আবার দেখা যাবে')}
 else if(a==='shot'){S.fly=null;fly.hidden=true;menu.hidden=!menu.hidden;if(!menu.hidden)beside(menu,b);ui();return}else if(a==='min'){S.mini=true;S.fly=null;menu.hidden=true}else if(a==='close'){toggle(false);return}}draw();ui()}
bar.addEventListener('click',onBtn);fly.addEventListener('click',onBtn);
let clearAsk=0;function confirmClear(){const n=Date.now();if(n-clearAsk<2500){clearAsk=0;return true}clearAsk=n;say('সব মুছতে আবার 🗑️ চাপুন');return false}
function toggle(on){const o=on==null?cv.hidden:on;cv.hidden=!o;menu.hidden=true;fab.classList.toggle('on',o);fab.hidden=o;if(o){S.mini=false;S.fly=null;warm();size();setTool(S.tool);ui();reveal();armHide(1800);rest();say('দাগ দিন · দুই আঙুলে বা মাউসের চাকায় স্ক্রল · ✋ দিয়ে সাধারণভাবে চালান · প্যানেলটা ⠿ ধরে সরাতে পারবেন')}else{try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}bar.hidden=true;dot.hidden=true;fly.hidden=true;S.fly=null;board.hidden=true;S.board='';ops=[];redo=[];draw()}}
let lastMode='';addEventListener('resize',()=>{if(!cv.hidden&&S.board==='i')imApply();if(cv.hidden){if(!fab.hidden)place(fab,'t');return}place(fab,'t');size();const md=(PH()?'p':innerHeight<860?'c2':'d');if(md!==lastMode){lastMode=md;ui()}else{placeBar();place(dot,'d');if(S.fly)flyR()}});
/* desktop: the bar fades into the page when the mouse leaves and comes back when the mouse returns */
const HOV=matchMedia('(hover:hover) and (pointer:fine)');let idleT=0;const wake=()=>{clearTimeout(idleT);bar.classList.remove('idle')};const rest=(ms)=>{clearTimeout(idleT);if(D!=='b')return;idleT=setTimeout(()=>{if(dragging||S.fly||!menu.hidden||(HOV.matches&&(bar.matches(':hover')||fly.matches(':hover')||menu.matches(':hover'))))return rest(500);bar.classList.add('idle')},1200)};
[bar,fly,menu].forEach(e=>{e.addEventListener('mouseenter',wake);e.addEventListener('mouseleave',rest)});cv.addEventListener('pointerdown',rest);cv.addEventListener('pointerup',()=>{rest();armHide(450)});bar.addEventListener('pointerup',()=>rest());
addEventListener('keydown',e=>{if(cv.hidden)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}draw()}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',placeTrig);else placeTrig();
window.QL_MARK={toggle};
})();

;/* মার্কার আইকনের বর্ডার: পেছনের রং অনুযায়ী বদলায় */
(function(){
  function rgb(t){const n=(t.match(/[\d.]+/g)||[]).map(Number);return n.length>=3&&(n[3]===undefined||n[3]>.5)?n:null}
  function behind(el){
    const r=el.getBoundingClientRect();
    for(const e of document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2)){
      if(e===el||el.contains(e))continue;
      if(/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&!/^qm/.test(e.id))return[60,60,60];
      const s=getComputedStyle(e),c=rgb(s.backgroundColor);if(c)return c;
      const g=s.backgroundImage.match(/gradient\(.*?(rgb\([^)]*\))/);if(g)return rgb(g[1]);
    }
    return[255,255,255];
  }
  function paint(){
    ['qmTrig','qmDot'].forEach(id=>{const el=document.getElementById(id);if(!el||el.hidden||!el.offsetWidth)return;
      const c=behind(el),light=.299*c[0]+.587*c[1]+.114*c[2]>140;
      const ring=light?'#00703A':'#F2C832';
      el.style.setProperty('border','2px solid '+ring,'important');
      el.style.setProperty('box-shadow','0 0 0 3px '+ring+'66, 0 6px 16px rgba(0,0,0,.35)','important');
    });
  }
  setInterval(paint,300);addEventListener('scroll',paint,{passive:true});
})();
