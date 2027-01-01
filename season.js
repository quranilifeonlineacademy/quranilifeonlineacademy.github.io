// মৌসুমি শুভেচ্ছা কার্ড। নতুন উপলক্ষ যোগ করতে নিচের তালিকায় একটি অংশ কপি করে তারিখ ও লেখা বদলান।
// from / to = কোন দিন থেকে কোন দিন পর্যন্ত দেখাবে (বছর-মাস-দিন)
const SEASONS = [
 {from:'2026-12-31', to:'2027-01-07',
  bn:{title:'নতুন বছরের শুভেচ্ছা ২০২৭', text:'একটি বছর চলে গেল, জীবন থেকেও কমল একটি বছর। আসুন নিজেকে জিজ্ঞেস করি, আখিরাতের জন্য কী জমা করলাম। নতুন বছরে প্রতিদিন অল্প হলেও কুরআন পড়ি, সময়মতো নামাজ পড়ি আর মানুষের হক আদায় করি। আল্লাহ আমাদের আগামী দিনগুলো ঈমান ও কল্যাণে ভরিয়ে দিন।', btn:'ওয়েবসাইটে প্রবেশ করুন'},
  en:{title:'Welcome to 2027', text:'A year has passed, and our lives are shorter by one year. Let us ask what we have sent ahead for the Hereafter. This year, may we read the Quran every day, even a little, pray on time and give people their rights. May Allah fill the days ahead with faith and goodness.', btn:'Enter the website'},
  ar:{title:'عام جديد مبارك بالخير', text:'وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ (الحشر: ١٨). اللهم اجعل أيامنا القادمة عامرةً بالإيمان والقرآن والعمل الصالح.', btn:'ادخل الموقع'}
 }
];
(function(){
 const t = new Date().toLocaleDateString('en-CA');
 let s = SEASONS.find(x => t >= x.from && t <= x.to);
 const h = !s && window.islamicSeason && islamicSeason();
 if (h) s = {from:h.id + '-' + h.year,
  bn:{title:h.bn[0], text:h.bn[1], btn:'ওয়েবসাইটে প্রবেশ করুন'}, en:{title:h.en[0], text:h.en[1], btn:'Enter the website'}};
 if (!s) return;
 const key = 'season-' + s.from;
 try { if (localStorage.getItem(key) === t) return; } catch (e) {}
 const w = document.createElement('div');
 w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true');
 w.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,20,10,.75)';
 w.innerHTML = '<div style="max-width:420px;width:100%;max-height:90vh;overflow:auto;background:#06452c;color:#fff;border:2px solid #e0b415;border-radius:22px;padding:22px;text-align:center;line-height:1.8">'
  + '<div id="sl" style="display:flex;gap:8px;justify-content:center"></div><div style="font-size:34px;color:#e0b415">☾</div>'
  + '<h2 id="sh" style="margin:4px 0 10px;color:#f5d76e;font-size:23px"></h2><p id="sp" style="margin:0 0 18px"></p>'
  + '<button id="sb" type="button" style="border:0;border-radius:30px;padding:11px 26px;background:#e0b415;color:#1c1500;font:700 15px inherit;cursor:pointer"></button></div>';
 const q = id => w.querySelector('#' + id);
 const show = l => { const c = s[l]; q('sh').textContent = c.title; q('sp').textContent = c.text; q('sb').textContent = c.btn;
  q('sh').dir = q('sp').dir = l === 'ar' ? 'rtl' : 'ltr'; };
 [['bn','বাংলা'],['en','English'],['ar','العربية']].filter(([l]) => s[l]).forEach(([l,n]) => { const b = document.createElement('button');
  b.type = 'button'; b.textContent = n; b.onclick = () => show(l);
  b.style.cssText = 'background:transparent;color:#fff;border:1px solid #e0b41588;border-radius:20px;padding:3px 12px;cursor:pointer'; q('sl').appendChild(b); });
 const close = () => { w.remove(); try { localStorage.setItem(key, t); } catch (e) {} };
 q('sb').onclick = close; w.onclick = e => { if (e.target === w) close(); };
 document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
 show('bn'); document.body.appendChild(w);
})();
