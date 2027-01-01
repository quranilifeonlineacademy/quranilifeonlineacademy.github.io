// ওয়েবসাইটের অটো পপআপ কার্ড: নববর্ষ, অনুমোদিত মৌসুমি শুভেচ্ছা, খোলা ব্যাচ, "আমাদের আঙিনা"-র নতুন খবর।
// এক ভিজিটে একটাই কার্ড, আর প্রতিটি কার্ড দিনে একবার।

// নিজে হাতে কার্ড যোগ করতে চাইলে নিচের তালিকায় একটি অংশ কপি করে তারিখ ও লেখা বদলান (from / to = বছর-মাস-দিন)
const SEASONS = [
 {from:'2026-12-31', to:'2027-01-07',
  bn:{title:'নতুন বছরের শুভেচ্ছা ২০২৭', text:'একটি বছর চলে গেল, জীবন থেকেও কমল একটি বছর। আসুন নিজেকে জিজ্ঞেস করি, আখিরাতের জন্য কী জমা করলাম। নতুন বছরে প্রতিদিন অল্প হলেও কুরআন পড়ি, সময়মতো নামাজ পড়ি আর মানুষের হক আদায় করি। আল্লাহ আমাদের আগামী দিনগুলো ঈমান ও কল্যাণে ভরিয়ে দিন।', btn:'ওয়েবসাইটে প্রবেশ করুন'},
  en:{title:'Welcome to 2027', text:'A year has passed, and our lives are shorter by one year. Let us ask what we have sent ahead for the Hereafter. This year, may we read the Quran every day, even a little, pray on time and give people their rights. May Allah fill the days ahead with faith and goodness.', btn:'Enter the website'},
  ar:{title:'عام جديد مبارك بالخير', text:'وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ (الحشر: ١٨). اللهم اجعل أيامنا القادمة عامرةً بالإيمان والقرآن والعمل الصالح.', btn:'ادخل الموقع'}
 }
];

const CARD_SEASON_DAYS = 7;  // মাসব্যাপী উপলক্ষের (রজব, শাবান, রমজান) কার্ড প্রথম কত দিন দেখাবে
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

 function fixed(){
  return SEASONS.filter(x => today >= x.from && today <= x.to)
   .map(x => ({key:x.from, bn:x.bn, en:x.en, ar:x.ar}));
 }

 function fromSite(d){
  const ups = d.updates || [], out = [];
  const pair = (t, p, btn, btnEn, t2, p2) => ({bn:{title:t, text:p, btn}, en:{title:t2 || t, text:p2 || p, btn:btnEn}});
  // ১. অনুমোদিত মৌসুমি শুভেচ্ছা
  ups.filter(u => u.Popup).forEach(u => {
   if (isDate(u.Date) && String(u.Date).slice(0,10) < ago(CARD_SEASON_DAYS - 1)) return;
   out.push(Object.assign({key:u.Popup}, pair(u['Title (Bangla)'], u['Text (Bangla)'], 'ওয়েবসাইটে প্রবেশ করুন', 'Enter the website', u['Title (English)'], u['Text (English)'])));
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
   out.push(c);
  });
  return out;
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
  mark(s.key);
  show('bn'); document.body.appendChild(w);
 }

 function tryShow(list){
  if (shown || busy()) return;
  const s = list.find(c => !seen(c.key));
  if (s) render(s);
 }

 tryShow(fixed());
 if (window.QL_DATA) tryShow(fromSite(window.QL_DATA));
 else addEventListener('ql-data', e => tryShow(fromSite(e.detail)), {once:true});
})();
