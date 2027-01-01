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
 const seen = k => { try { return localStorage.getItem('card-' + k) === today; } catch (e) { return false; } };
 const mark = k => { try { localStorage.setItem('card-' + k, today); } catch (e) {} };
 let shown = false;

 // বিজ্ঞাপনের লিংক বা ফর্ম খোলা থাকলে কার্ড দিয়ে বাধা দেবে না
 const busy = () => /^#(batch-|apply|trial|teacher|member|track)/.test(location.hash)
  || ['modal','bmodal','gmodal'].some(id => { const m = document.getElementById(id); return m && !m.hidden; });

 function fromSite(d){
  const ups = d.updates || [], out = [];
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
  if (CARD_BATCH) (d.batches || []).filter(b => !b.full && !(isDate(b.startDate) && String(b.startDate).slice(0,10) < ago(7))).forEach(b => {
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


 /* ===== হোম পেজের "একাডেমির সর্বশেষ বার্তা" অংশ: পপআপে যা আসে সব, আর সব খবর, যত খুশি ===== */
 const FIRST = 6;
 let items = [], all = false;
 function boardItems(d){
  const ups = d.updates || [];
  const batches = fromSite({batches:d.batches, updates:[]}).map(c => ({key:c.key, img:'', bn:c.bn, en:c.en, go:c.go, date:today}));
  const news = ups.filter(u => u['Title (Bangla)'] || u['Title (English)']).map(u => {
   const t = u['Title (Bangla)'] || u['Title (English)'], p = u['Text (Bangla)'] || u['Text (English)'] || '';
   return {key:u.Popup || 'news-' + String(u.Date).slice(0,10) + '-' + t.slice(0,30), img:u.Image, date:String(u.Date || '').slice(0,10),
    bn:{title:t, text:p}, en:{title:u['Title (English)'] || t, text:u['Text (English)'] || p}};
  });
  return batches.concat(news.sort((a, b) => a.date < b.date ? 1 : -1));
 }
 function board(){
  let sec = document.getElementById('latest');
  if (!items.length) { if (sec) sec.remove(); return; }
  const lang = document.documentElement.lang === 'en' ? 'en' : 'bn', bn = lang === 'bn';
  if (!sec) {
   const after = document.getElementById('benefits') || document.getElementById('home');
   if (!after) return;
   sec = document.createElement('section'); sec.id = 'latest'; sec.setAttribute('data-page', 'home');
   const host = after.closest('section:not(#home)') || after;
   host.parentNode.insertBefore(sec, host.nextSibling);
   const st = document.createElement('style');
   st.textContent = '#latest{padding:44px 16px 8px}#latest .lw{max-width:1120px;margin:0 auto}#latest h2{text-align:center;margin:0 0 20px;font-size:clamp(23px,3.4vw,34px)}'
    + '#latest .lg{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(270px,100%),1fr))}'
    + '#latest article{display:flex;flex-direction:column;border:1.5px solid rgba(0,112,58,.22);border-radius:18px;overflow:hidden;background:light-dark(#fff,#12241b);box-shadow:0 16px 30px -22px rgba(0,55,28,.6)}'
    + '#latest img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}#latest .lb{padding:14px 16px 16px}#latest h3{margin:2px 0 6px;font-size:18px}'
    + '#latest p{margin:0;white-space:pre-line;font-size:14.5px;line-height:1.7}#latest small{color:#a8810a;font-weight:700}'
    + '#latest button{border:0;border-radius:999px;padding:10px 20px;font-family:inherit;font-weight:700;cursor:pointer;background:#00703A;color:#fff}#latest .lb button{margin-top:12px;font-size:14px}#latest .lm{text-align:center;margin-top:18px}';
   document.head.appendChild(st);
  }
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const wrap = el('div', '', 'lw'), grid = el('div', '', 'lg');
  wrap.appendChild(el('h2', bn ? 'একাডেমির সর্বশেষ বার্তা' : 'Latest from the Academy'));
  (all ? items : items.slice(0, FIRST)).forEach(s => {
   const c = s[lang] || s.bn, a = el('article'), src = picOf(s.img, s.key, s.bn.title, s.bn.text);
   if (src) { const i = el('img'); i.src = src; i.alt = ''; i.loading = 'lazy'; i.onerror = () => i.remove(); a.appendChild(i); }
   const b = el('div', '', 'lb');
   if (/^\d{4}-\d{2}-\d{2}$/.test(s.date) && !s.go) b.appendChild(el('small', new Date(s.date + 'T12:00:00+06:00').toLocaleDateString(bn ? 'bn-BD' : 'en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Dhaka'})));
   b.appendChild(el('h3', c.title)); b.appendChild(el('p', c.text));
   if (s.go) { const j = el('button', c.btn); j.type = 'button'; j.onclick = s.go; b.appendChild(j); }
   a.appendChild(b); grid.appendChild(a);
  });
  wrap.appendChild(grid);
  if (items.length > FIRST) {
   const m = el('div', '', 'lm'), btn = el('button', all ? (bn ? 'কম দেখুন' : 'Show less') : (bn ? 'সব বার্তা দেখুন (' + items.length.toLocaleString('bn-BD') + ')' : 'See all (' + items.length + ')'));
   btn.type = 'button'; btn.onclick = () => { all = !all; board(); if (!all) sec.scrollIntoView(); };
   m.appendChild(btn); wrap.appendChild(m);
  }
  sec.replaceChildren(wrap);
 }
 new MutationObserver(board).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});

 function onData(d){ items = boardItems(d); board(); tryShow(fromSite(d)); }
 if (window.QL_DATA) onData(window.QL_DATA);
 addEventListener('ql-data', e => onData(e.detail));
 // আগেরবারের তালিকা সাথে সাথে দেখাই (নতুনটা এলেই বদলে যাবে)
 if (!window.QL_DATA) try { const c = JSON.parse(localStorage.getItem('ql-data') || 'null'); if (c) { items = boardItems(c); board(); } } catch (e) {}
})();
