/* Qurani Life · on-page marker, whiteboard & blackboard (v2) */
(function(){
if(window.QL_MARK)return;
const css=`
#qmFab{position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:2147483000;width:52px;height:52px;border-radius:50%;border:0;background:linear-gradient(150deg,#00703A,#00552C);color:#fff;font-size:24px;box-shadow:0 12px 26px -10px rgba(0,60,30,.7);cursor:pointer;display:grid;place-items:center}
#qmFab.on{background:linear-gradient(150deg,#E0B415,#B8860B)}
#qmCv{position:fixed;inset:0;z-index:2147482990;touch-action:none}
#qmCv.hand{pointer-events:none}
#qmCv[hidden],#qmBar[hidden],#qmBoard[hidden],#qmShot[hidden]{display:none}
#qmBoard{position:fixed;inset:0;z-index:2147482980}
#qmBoard.w{background:#FDFDF8;background-image:linear-gradient(rgba(0,85,44,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,85,44,.06) 1px,transparent 1px);background-size:32px 32px}
#qmBoard.b{background:#1E3A2B;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:6px 6px;box-shadow:inset 0 0 0 14px #6B4A2B,inset 0 0 0 18px #4a3320}
#qmBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483001;display:flex;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:4px;max-width:min(82vw,980px);background:rgba(255,255,255,.97);border:1px solid #DCE8E0;border-radius:20px;padding:8px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45);font:600 13px "Hind Siliguri",sans-serif;color:#14221B}
#qmBar.mini{left:auto;right:76px;transform:none;padding:6px}
#qmBar button{flex:none;border:0;background:#F1F6F2;color:#14221B;min-width:40px;height:40px;border-radius:12px;font:inherit;font-size:17px;cursor:pointer;display:grid;place-items:center;padding:0 8px}
#qmBar button.on{background:#00703A;color:#fff}
#qmBar .sep{flex:none;width:1px;background:#DCE8E0;margin:4px 2px}
#qmBar .col{width:28px;min-width:28px;height:28px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #c9d6cd;align-self:center}
#qmBar .col.on{box-shadow:0 0 0 2.5px #00703A}
#qmBar input[type=range]{flex:none;width:80px;align-self:center;accent-color:#00703A}
#qmBar .lbl{flex:none;align-self:center;font-size:12px;color:#5B6B62;padding:0 4px}
#qmShot{position:fixed;z-index:2147483004;right:16px;bottom:calc(76px + env(safe-area-inset-bottom));background:#fff;border:1px solid #DCE8E0;border-radius:16px;padding:6px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:4px;font:600 14px "Hind Siliguri",sans-serif}
#qmShot button{border:0;background:#F1F6F2;border-radius:12px;padding:10px 14px;text-align:left;font:inherit;cursor:pointer;color:#14221B}
#qmSel{position:fixed;z-index:2147483005;inset:0;cursor:crosshair;background:rgba(0,0,0,.18)}
#qmSel i{position:absolute;border:2px dashed #fff;background:rgba(255,255,255,.12);box-shadow:0 0 0 9999px rgba(0,0,0,.25)}
.qmTip{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483006;background:#14221B;color:#fff;padding:8px 14px;border-radius:12px;font:600 13px "Hind Siliguri",sans-serif;opacity:0;transition:opacity .3s;pointer-events:none;max-width:90vw;text-align:center}.qmTip.on{opacity:1}
#qmTxt{position:fixed;z-index:2147483003;min-width:120px;font:600 22px "Hind Siliguri",sans-serif;border:1.5px dashed #00703A;background:rgba(255,255,255,.85);padding:2px 6px;outline:0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const T=(id,html,attrs)=>{const e=document.createElement(id);if(html!=null)e.innerHTML=html;Object.assign(e,attrs||{});return e};
const fab=T('button','✏️',{id:'qmFab',type:'button',title:'মার্কার'});
const board=T('div',null,{id:'qmBoard',hidden:true});
const cv=T('canvas',null,{id:'qmCv',hidden:true});
const bar=T('div',null,{id:'qmBar',hidden:true});
const menu=T('div','<button type="button" data-s="area">✂️ নির্দিষ্ট জায়গা</button><button type="button" data-s="view">🖥️ যতটুকু স্ক্রিনে দেখা যাচ্ছে</button><button type="button" data-s="full">📄 পুরো পেজ (উপর থেকে নিচ)</button><button type="button" data-s="screen">💻 পুরো কম্পিউটার স্ক্রিন (টাস্কবার, ট্যাবসহ)</button>',{id:'qmShot',hidden:true});
const tip=T('div','',{className:'qmTip'});
document.body.append(board,cv,bar,menu,fab,tip);
const ctx=cv.getContext('2d');
const COLS=['#E53935','#FFB300','#1E88E5','#00A65A','#8E24AA','#111111','#FFFFFF'];
const S={tool:'pen',col:COLS[0],w:4,board:'',mini:false};
let ops=[],redo=[],cur=null,DPR=1;
const TOOLS=[['hand','✋','সরান / স্ক্রল'],['pen','✏️','কলম'],['hl','🖍️','হাইলাইটার'],['line','／','সোজা দাগ'],['arrow','➜','তীর'],['rect','▭','চারকোনা'],['circ','◯','বৃত্ত'],['text','T','লেখা'],['erase','🧽','মুছুন']];
/* cursors drawn for each tool */
const svgCur=(svg,x,y,fb)=>`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fb}`;
function cursor(){const c=S.col;const m={
 pen:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><path d='M3 25l2-7L19 4l5 5L10 23z' fill='${c}' stroke='#222' stroke-width='1.5'/><path d='M3 25l2-7 5 5z' fill='#333'/></svg>`,3,25,'crosshair'),
 hl:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><rect x='10' y='2' width='10' height='18' rx='2' fill='${c}' stroke='#222' stroke-width='1.5' transform='rotate(35 15 11)'/><path d='M4 27l4-8 6 4z' fill='${c}' stroke='#222'/></svg>`,4,27,'crosshair'),
 erase:svgCur(`<svg xmlns='http://www.w3.org/2000/svg' width='${S.w*4+4}' height='${S.w*4+4}'><circle cx='${S.w*2+2}' cy='${S.w*2+2}' r='${S.w*2}' fill='rgba(255,255,255,.6)' stroke='#222' stroke-width='1.5'/></svg>`,S.w*2+2,S.w*2+2,'cell'),
 text:'text',hand:'grab'};cv.style.cursor=m[S.tool]||'crosshair'}
function ui(){bar.classList.toggle('mini',S.mini);
 if(S.mini){bar.innerHTML=`<button type="button" data-a="max" title="টুলস বড় করুন">🧰</button><button type="button" data-t="hand" class="${S.tool==='hand'?'on':''}" title="সরান">✋</button><button type="button" data-t="pen" class="${S.tool==='pen'?'on':''}" title="কলম">✏️</button>`;return}
 bar.innerHTML=TOOLS.map(([k,i,t])=>`<button type="button" data-t="${k}" title="${t}" class="${S.tool===k?'on':''}">${i}</button>`).join('')+'<span class="sep"></span>'+COLS.map(c=>`<button type="button" class="col ${S.col===c?'on':''}" data-c="${c}" style="background:${c}" title="রং"></button>`).join('')+`<span class="sep"></span><span class="lbl">মোটা</span><input type="range" min="2" max="24" value="${S.w}" id="qmW"><span class="sep"></span><button type="button" data-a="undo" title="আগের অবস্থা">↶</button><button type="button" data-a="redo" title="আবার">↷</button><button type="button" data-a="clear" title="সব মুছুন">🗑️</button><span class="sep"></span><button type="button" data-a="wb" class="${S.board==='w'?'on':''}" title="হোয়াইট বোর্ড">⬜</button><button type="button" data-a="bb" class="${S.board==='b'?'on':''}" title="ব্ল্যাক বোর্ড">⬛</button><button type="button" data-a="shot" title="স্ক্রিনশট">📸</button><button type="button" data-a="min" title="টুলস ছোট করুন">▾</button><button type="button" data-a="close" title="মার্কার বন্ধ">✕</button>`;
 bar.querySelector('#qmW').oninput=e=>{S.w=+e.target.value;cursor()}}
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
function lib(){return window.html2canvas?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function save(c){const a=document.createElement('a');a.download='qurani-life-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove();say('স্ক্রিনশট ডাউনলোড হয়েছে')}
async function shot(kind,rect){menu.hidden=true;const hide=[bar,fab,menu,tip];hide.forEach(e=>e.style.visibility='hidden');
 try{let W=innerWidth,H=innerHeight,X=scrollX,Y=scrollY,sc=DPR;let base;
  if(S.board){base=document.createElement('canvas');base.width=W*sc;base.height=H*sc;const b=base.getContext('2d');b.fillStyle=S.board==='b'?'#1E3A2B':'#FDFDF8';b.fillRect(0,0,base.width,base.height);b.setTransform(sc,0,0,sc,0,0);vis().forEach(o=>one(b,o));X=0;Y=0}
  else{say('স্ক্রিনশট তৈরি হচ্ছে...');await lib();if(kind==='full'){H=document.documentElement.scrollHeight;X=0;Y=0;sc=Math.min(DPR,H>9000?1:2)}
   base=await html2canvas(document.body,{x:X,y:Y,width:W,height:H,windowWidth:document.documentElement.clientWidth,scale:sc,useCORS:true,backgroundColor:getComputedStyle(document.body).backgroundColor||'#fff',ignoreElements:el=>el===cv||el===bar||el===fab||el===menu||el===board||el===tip});
   const b=base.getContext('2d');b.setTransform(sc,0,0,sc,-X*sc,-Y*sc);vis().forEach(o=>one(b,o))}
  let out=base;if(kind==='area'&&rect){out=document.createElement('canvas');out.width=rect.w*sc;out.height=rect.h*sc;out.getContext('2d').drawImage(base,rect.x*sc,rect.y*sc,rect.w*sc,rect.h*sc,0,0,rect.w*sc,rect.h*sc)}
  save(out)}catch(e){say('স্ক্রিনশট নেওয়া যায়নি, ইন্টারনেট সংযোগ দেখুন')}
 hide.forEach(e=>e.style.visibility='')}
function pickArea(){menu.hidden=true;const ov=T('div','<i></i>',{id:'qmSel'});document.body.appendChild(ov);const box=ov.firstChild;box.style.display='none';say('যে অংশের ছবি চান সেটা টেনে বাছাই করুন · বাতিল করতে Esc');let s=null;
 const fin=r=>{ov.remove();removeEventListener('keydown',esc);if(r&&r.w>8&&r.h>8)setTimeout(()=>shot('area',r),60)};const esc=e=>{if(e.key==='Escape')fin(null)};addEventListener('keydown',esc);
 ov.addEventListener('pointerdown',e=>{s=[e.clientX,e.clientY];ov.setPointerCapture(e.pointerId);box.style.display='block'});
 ov.addEventListener('pointermove',e=>{if(!s)return;const x=Math.min(s[0],e.clientX),y=Math.min(s[1],e.clientY);Object.assign(box.style,{left:x+'px',top:y+'px',width:Math.abs(e.clientX-s[0])+'px',height:Math.abs(e.clientY-s[1])+'px'})});
 ov.addEventListener('pointerup',e=>{if(!s)return;fin({x:Math.min(s[0],e.clientX),y:Math.min(s[1],e.clientY),w:Math.abs(e.clientX-s[0]),h:Math.abs(e.clientY-s[1])});s=null})}
async function screenShot(){menu.hidden=true;if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){say('এই ব্রাউজারে পুরো স্ক্রিনের ছবি নেওয়া যায় না, কম্পিউটারের Chrome ব্যবহার করুন');return}
 say('যে তালিকা আসবে সেখান থেকে "Entire screen / পুরো স্ক্রিন" বেছে Share চাপুন');let st;try{st=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'monitor'},audio:false,selfBrowserSurface:'include',monitorTypeSurfaces:'include'})}catch(e){say('স্ক্রিনশট বাতিল হয়েছে');return}
 const hide=[bar,fab,menu,tip];hide.forEach(e=>e.style.visibility='hidden');
 try{const v=document.createElement('video');v.muted=true;v.srcObject=st;await v.play();await new Promise(r=>setTimeout(r,450));const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);save(c)}catch(e){say('স্ক্রিনশট নেওয়া যায়নি')}
 st.getTracks().forEach(t=>t.stop());hide.forEach(e=>e.style.visibility='')}
menu.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;if(k==='area')pickArea();else if(k==='screen')screenShot();else setTimeout(()=>shot(k),60)});
function setTool(t){S.tool=t;cv.classList.toggle('hand',t==='hand');cursor()}
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t){setTool(b.dataset.t);say(b.title)}else if(b.dataset.c){S.col=b.dataset.c;if(S.tool==='hand'||S.tool==='erase')setTool('pen');cursor()}else{const a=b.dataset.a;
 if(a==='undo'){const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}}else if(a==='redo'){if(redo.length)ops.push(redo.pop())}else if(a==='clear'){if(vis().length&&confirmClear()){const v=vis();ops=ops.filter(o=>!v.includes(o));redo=[]}}
 else if(a==='wb'||a==='bb'){const k=a==='wb'?'w':'b';S.board=S.board===k?'':k;board.className=S.board;board.hidden=!S.board;if(S.board==='b'&&S.col==='#111111')S.col='#FFFFFF';if(S.board==='w'&&S.col==='#FFFFFF')S.col='#111111';if(S.board&&S.tool==='hand')setTool('pen');say(S.board?(k==='w'?'হোয়াইট বোর্ড':'ব্ল্যাক বোর্ড'):'বোর্ড বন্ধ, পেজের দাগ আবার দেখা যাবে')}
 else if(a==='shot'){menu.hidden=!menu.hidden;return}else if(a==='min'){S.mini=true}else if(a==='max'){S.mini=false}else if(a==='close'){toggle(false);return}}draw();ui()});
let clearAsk=0;function confirmClear(){const n=Date.now();if(n-clearAsk<2500){clearAsk=0;return true}clearAsk=n;say('সব মুছতে আবার 🗑️ চাপুন');return false}
function toggle(on){const o=on==null?cv.hidden:on;cv.hidden=!o;bar.hidden=!o;menu.hidden=true;fab.classList.toggle('on',o);fab.textContent=o?'✔':'✏️';if(o){size();setTool(S.tool);ui();say('এক আঙুলে বা মাউসে দাগ দিন · দুই আঙুলে বা মাউসের চাকায় স্ক্রল · ✋ দিয়ে সাধারণভাবে চালান')}else{board.hidden=true;S.board='';ops=[];redo=[];draw()}}
fab.onclick=()=>toggle();addEventListener('resize',()=>{if(!cv.hidden)size()});
addEventListener('keydown',e=>{if(cv.hidden)return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();const v=vis();if(v.length){const o=v[v.length-1];ops.splice(ops.lastIndexOf(o),1);redo.push(o)}draw()}});
window.QL_MARK={toggle};
})();
