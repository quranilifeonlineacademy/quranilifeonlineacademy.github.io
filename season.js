// ওয়েবসাইটের অটো পপআপ কার্ড (লেখা বদলাবেন অ্যাডমিন প্যানেলের "পপআপ কার্ড" পাতা থেকে): অনুমোদিত শুভেচ্ছা, খোলা ব্যাচ, "আমাদের আঙিনা"-র নতুন খবর।
// এক ভিজিটে একটাই কার্ড, আর প্রতিটি কার্ড দিনে একবার।

// ছবির ডিজাইন আসে art.js থেকে, হোম পেজের বার্তা অংশও এই ফাইলে
const CARD_NEWS_DAYS = 5;    // আঙিনার খবর কত দিন পর্যন্ত কার্ড হয়ে আসবে
const CARD_BATCH = true;     // খোলা ব্যাচের কার্ড বন্ধ করতে false দিন

(function(){
 const day = d => d.toLocaleDateString('en-CA', {timeZone:'Asia/Dhaka'});
 const today = day(new Date());
 const ago = n => day(new Date(Date.now() - n * 864e5));
 const isDate = x => /^\d{4}-\d{2}-\d{2}/.test(x || '');
 const startOf = u => { const v = String(u.Start || '').trim(); if (isDate(v)) return v.slice(0,10); const d = new Date(v); return v && !isNaN(d) ? day(d) : ''; };
 const live = u => !startOf(u) || startOf(u) >= today;   // শুরুর দিন পার হলে সরে যাবে
 const nice = (x, loc) => new Date(x + 'T12:00:00+06:00').toLocaleDateString(loc, {day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Dhaka'});
 const seen = k => { try { return localStorage.getItem('card-' + k) === today; } catch (e) { return false; } };
 const mark = k => { try { localStorage.setItem('card-' + k, today); } catch (e) {} };
 let shown = false;

 // বিজ্ঞাপনের লিংক বা ফর্ম খোলা থাকলে কার্ড দিয়ে বাধা দেবে না
 const busy = () => /^#(batch-|apply|trial|teacher|member|track)/.test(location.hash)
  || ['modal','bmodal','gmodal'].some(id => { const m = document.getElementById(id); return m && !m.hidden; });

 function fromSite(d){
  const ups = (d.updates || []).filter(live), out = [];
  const pair = (t, p, btn, btnEn, t2, p2) => ({bn:{title:t, text:p, btn}, en:{title:t2 || t, text:p2 || p, btn:btnEn}});
  // ১. অনুমোদিত মৌসুমি শুভেচ্ছা
  ups.filter(u => u.Popup).forEach(u => {
   const c = pair(u['Title (Bangla)'], u['Text (Bangla)'], 'ওয়েবসাইটে প্রবেশ করুন', 'Enter the website', u['Title (English)'], u['Text (English)']);
   if (u['Title (Arabic)'] && u['Text (Arabic)']) c.ar = {title:u['Title (Arabic)'], text:u['Text (Arabic)'], btn:'ادخل الموقع'};
   c.key = u.Popup;
   c.img = u.Image;
   out.push(c);
  });
  // ২. ভর্তি খোলা আছে এমন ব্যাচ
  if (CARD_BATCH) (d.batches || []).filter(b => !b.full && !(isDate(b.startDate) && String(b.startDate).slice(0,10) < today)).forEach(b => {
   const when = isDate(b.startDate) ? new Date(String(b.startDate).slice(0,10) + 'T12:00:00+06:00') : null;
   const line = loc => [b.name, b.course, when ? (loc === 'bn-BD' ? 'ক্লাস শুরু ' : 'Starts ') + when.toLocaleDateString(loc, {day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Dhaka'}) : '', b.desc].filter(Boolean).join('\n');
   const c = pair('ভর্তি চলছে', line('bn-BD'), 'ব্যাচে ভর্তি হোন', 'Join this batch', 'Admission open', line('en-GB'));
   c.key = 'batch-' + b.id;
   c.go = () => { if (typeof openBatches === 'function') { openBatches(); joinBatch(b.id); } };
   out.push(c);
  });
  // ৩. আমাদের আঙিনার নতুন খবর
  ups.filter(u => !u.Popup && isDate(u.Date) && String(u.Date).slice(0,10) >= ago(CARD_NEWS_DAYS) && String(u.Date).slice(0,10) <= today).forEach(u => {
   const t = u['Title (Bangla)'] || u['Title (English)'];
   if (!t) return;
   const c = pair(t, u['Text (Bangla)'] || u['Text (English)'] || '', 'ঠিক আছে', 'OK', u['Title (English)'], u['Text (English)']);
   c.key = 'news-' + String(u.Date).slice(0,10) + '-' + t.slice(0,30);
   c.img = u.Image;
   out.push(c);
  });
  return out;
 }

 // নিজের ছবি থাকলে সেটা, 'none' হলে ছবি ছাড়া, খালি থাকলে বিষয় বুঝে একাডেমির ডিজাইন
 function picOf(img, key, title, text){
  const v = String(img || '').trim();
  if (v === 'none') return '';
  if (!v) return window.QL_ART ? QL_ART(key, title, text) : '';
  return !/\./.test(v) && v.length > 20 ? 'https://lh3.googleusercontent.com/d/' + v + '=w900' : v;
 }

 function render(s){
  shown = true;
  const w = document.createElement('div');
  w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.className = 'ql-card';
  w.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,20,10,.75)';
  w.innerHTML = '<div style="position:relative;max-width:420px;width:100%;max-height:90vh;overflow:auto;background:#06452c;color:#fff;border:2px solid #e0b415;border-radius:22px;padding:22px;text-align:center;line-height:1.8">'
   + '<button data-x type="button" aria-label="বন্ধ করুন" style="position:absolute;top:8px;right:12px;border:0;background:transparent;color:#f5d76e;font-size:26px;cursor:pointer;line-height:1">×</button>'
   + '<div data-l style="display:flex;gap:8px;justify-content:center"></div><div style="font-size:34px;color:#e0b415">☾</div>'
   + '<h2 data-h style="margin:4px 0 10px;color:#f5d76e;font-size:23px"></h2><p data-p style="margin:0 0 18px;white-space:pre-line"></p>'
   + '<button data-b type="button" style="border:0;border-radius:30px;padding:11px 26px;background:#e0b415;color:#1c1500;font-family:inherit;font-weight:700;font-size:15px;cursor:pointer"></button></div>';
  const q = a => w.querySelector('[data-' + a + ']');
  const show = l => { const c = s[l]; q('h').textContent = c.title; q('p').textContent = c.text; q('b').textContent = c.btn;
   q('h').dir = q('p').dir = l === 'ar' ? 'rtl' : 'ltr'; };
  [['bn','বাংলা'],['en','English'],['ar','العربية']].filter(([l]) => s[l]).forEach(([l,n]) => { const b = document.createElement('button');
   b.type = 'button'; b.textContent = n; b.onclick = () => show(l);
   b.style.cssText = 'background:transparent;color:#fff;border:1px solid #e0b41588;border-radius:20px;padding:3px 12px;cursor:pointer'; q('l').appendChild(b); });
  const esc = e => { if (e.key === 'Escape') close(); };
  const close = () => { w.remove(); document.removeEventListener('keydown', esc); };
  q('x').onclick = close;
  q('b').onclick = () => { close(); if (s.go) s.go(); };
  w.onclick = e => { if (e.target === w) close(); };
  document.addEventListener('keydown', esc);
  const src = picOf(s.img, s.key, s.bn.title, s.bn.text);
  if (src) {
   const i = document.createElement('img');
   i.src = src;
   i.alt = ''; i.onerror = () => i.remove();
   i.style.cssText = 'display:block;width:100%;max-height:38vh;object-fit:contain;border-radius:14px;margin:26px 0 12px';
   w.firstChild.insertBefore(i, q('l'));
  }
  mark(s.key);
  show('bn'); document.body.appendChild(w);
 }

 function tryShow(list){
  if (shown || busy()) return;
  const s = list.find(c => !seen(c.key));
  if (s) render(s);
 }


 /* ===== হোম পেজের "একাডেমির সর্বশেষ বার্তা": ৬টা পর্যন্ত কার্ড, কম্পিউটারে ৩টা ও ফোনে ১টা করে, ডান দিক থেকে ঘুরবে ===== */
 const MAX = 6, WAIT = 4000;
 let items = [], timer = 0;
 function boardItems(d){
  const ups = (d.updates || []).filter(live);
  const batches = fromSite({batches:d.batches, updates:[]}).map(c => ({key:c.key, img:'', bn:c.bn, en:c.en, go:c.go}));
  const news = ups.filter(u => u['Title (Bangla)'] || u['Title (English)']).map(u => {
   const t = u['Title (Bangla)'] || u['Title (English)'], p = u['Text (Bangla)'] || u['Text (English)'] || '';
   return {key:u.Popup || 'news-' + String(u.Date).slice(0,10) + '-' + t.slice(0,30), img:u.Image, date:String(u.Date || '').slice(0,10), start:startOf(u),
    bn:{title:t, text:p}, en:{title:u['Title (English)'] || t, text:u['Text (English)'] || p}};
  });
  return batches.concat(news.sort((a, b) => a.date < b.date ? 1 : -1)).slice(0, MAX);
 }
 function style(){
  if (document.getElementById('latest-css')) return;
  const st = document.createElement('style'); st.id = 'latest-css';
  st.textContent = '#latest{padding:44px 16px 20px}#latest .lw{max-width:1120px;margin:0 auto}#latest h2{text-align:center;margin:0 0 20px;font-size:clamp(23px,3.4vw,34px)}'
   + '#latest .lv{overflow:hidden;padding:4px 0;touch-action:pan-y}#latest .lg{display:flex;gap:16px;align-items:stretch}'
   + '#latest article{flex:0 0 calc((100% - 32px)/3);box-sizing:border-box;display:flex;flex-direction:column;border:1.5px solid rgba(0,112,58,.22);border-radius:18px;overflow:hidden;background:light-dark(#fff,#12241b)}'
   + '@media(max-width:760px){#latest article{flex-basis:100%}}'
   + '#latest img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}#latest .lb{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:18px 16px}'
   + '#latest h3{margin:2px 0 8px;font-size:19px}#latest p{margin:0;white-space:pre-line;font-size:14.5px;line-height:1.7}#latest small{margin-top:10px;color:light-dark(#8a6a00,#f2c832);font-weight:800}'
   + '#latest article.np{border:2px solid #e0b415;color:#fff;background:linear-gradient(160deg,#008a44,#00552c 55%,#03321f)}#latest .np h3{color:#f5d76e}#latest .np p{color:#fff}#latest .np small{color:#f5d76e}'
   + '#latest .np .lb:before{content:"۞";font-size:32px;color:#e0b415}'
   + '#latest button{margin-top:14px;border:0;border-radius:999px;padding:10px 20px;font-family:inherit;font-weight:700;font-size:14px;cursor:pointer;background:#00703A;color:#fff}#latest .np button{background:#e0b415;color:#1c1500}';
  document.head.appendChild(st);
 }
 function board(){
  clearInterval(timer);
  let sec = document.getElementById('latest');
  if (!items.length) { if (sec) sec.remove(); return; }
  const bn = document.documentElement.lang !== 'en', lang = bn ? 'bn' : 'en';
  if (!sec) {
   const courses = document.getElementById('courses');
   if (!courses) return;
   sec = document.createElement('section'); sec.id = 'latest'; sec.setAttribute('data-page', 'home');
   courses.parentNode.insertBefore(sec, courses);
  }
  style();
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const wrap = el('div', '', 'lw'), view = el('div', '', 'lv'), track = el('div', '', 'lg');
  wrap.appendChild(el('h2', bn ? 'একাডেমির সর্বশেষ বার্তা' : 'Latest from the Academy'));
  items.forEach(s => {
   const c = s[lang] || s.bn, a = el('article'), src = picOf(s.img, s.key, s.bn.title, s.bn.text), loc = bn ? 'bn-BD' : 'en-GB';
   const plain = () => a.classList.add('np');
   if (src) { const i = el('img'); i.src = src; i.alt = ''; i.onerror = () => { i.remove(); plain(); }; a.appendChild(i); } else plain();
   const b = el('div', '', 'lb');
   b.appendChild(el('h3', c.title)); b.appendChild(el('p', c.text));
   if (s.start) b.appendChild(el('small', (bn ? 'শুরু: ' : 'Starts: ') + nice(s.start, loc)));
   else if (s.date === today) b.appendChild(el('small', (bn ? 'আজকের আপডেট · ' : 'Updated today · ') + nice(today, loc)));
   if (s.go) { const j = el('button', c.btn); j.type = 'button'; j.onclick = s.go; b.appendChild(j); }
   a.appendChild(b); track.appendChild(a);
  });
  view.appendChild(track); wrap.appendChild(view); sec.replaceChildren(wrap);

  let busyMove = false, hold = false, x0 = null;
  const per = () => matchMedia('(max-width:760px)').matches ? 1 : 3;
  const step = () => track.firstElementChild.getBoundingClientRect().width + 16;
  function move(dir){
   if (busyMove || track.children.length <= per()) return;
   busyMove = true; const w = step();
   if (dir < 0) { track.style.transition = 'none'; track.prepend(track.lastElementChild); track.style.transform = 'translateX(' + -w + 'px)'; track.offsetWidth; }
   track.style.transition = 'transform .7s ease'; track.style.transform = 'translateX(' + (dir > 0 ? -w : 0) + 'px)';
   setTimeout(() => { track.style.transition = 'none'; if (dir > 0) track.appendChild(track.firstElementChild); track.style.transform = ''; busyMove = false; }, 750);
  }
  if (items.length < 3) track.style.justifyContent = 'center';
  view.onmouseenter = () => hold = true; view.onmouseleave = () => hold = false;
  view.ontouchstart = e => { hold = true; x0 = e.touches[0].clientX; };
  view.ontouchend = e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1); setTimeout(() => hold = false, 3000); };
  view.ontouchcancel = () => hold = false;
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => { if (!hold && !document.hidden && view.offsetParent) move(1); }, WAIT);
 }
 new MutationObserver(board).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});

 function onData(d){ items = boardItems(d); board(); tryShow(fromSite(d)); }
 if (window.QL_DATA) onData(window.QL_DATA);
 addEventListener('ql-data', e => onData(e.detail));
 // আগেরবারের তালিকা সাথে সাথে দেখাই (নতুনটা এলেই বদলে যাবে)
 if (!window.QL_DATA) try { const c = JSON.parse(localStorage.getItem('ql-data') || 'null'); if (c) { items = boardItems(c); board(); } } catch (e) {}
})();
