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
   const line = loc => [(loc === 'en-GB' && b.nameEn) || b.name, b.course, when ? (loc === 'bn-BD' ? 'ক্লাস শুরু ' : 'Starts ') + when.toLocaleDateString(loc, {day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Dhaka'}) : '', (loc === 'en-GB' && b.descEn) || b.desc].filter(Boolean).join('\n');
   const c = pair('ভর্তি চলছে', line('bn-BD'), 'ব্যাচে ভর্তি হোন', 'Join this batch', 'Admission open', line('en-GB'));
   c.key = 'batch-' + b.id;
   // ব্যাচের ছবির ঘরের শুরুতে 📌 থাকলে কার্ডটি পিন করা
   c.pin = /^📌/u.test(String(b.img || '')); c.img = noPin(b.img);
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

 const noPin = t => String(t || '').replace(/^\s*📌\s*/u, '');
 const IC = [["ভর্তি|admission", "<path d=\"M13 21h8\" /> <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />"], ["পরীক্ষা|exam", "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"m9 14 2 2 4-4\" />"], ["ফলাফল", "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />"], ["ইফতার|সাহরি", "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />"], ["রমাদান|রমজান|রমযান|রোজা|ramadan", "<path d=\"M18 5h4\" /> <path d=\"M20 3v4\" /> <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />"], ["ঈদ|eid", "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />"], ["কাবা|হজ|কুরবানি", "<path d=\"M4 7l8-4 8 4v11l-8 3-8-3zM4 11l8 3 8-3M12 14v7\"/>"], ["শিশু|ছোটদের|kids", "<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" /> <path d=\"M15 12h.01\" /> <path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" /> <path d=\"M9 12h.01\" />"], ["সময়|সময়সূচি|রুটিন", "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />"], ["মসজিদ|জুমু|জুমা|নামাজ|সালাত", "<path d=\"M7 21v-8c0-3 4-4 5-7 1 3 5 4 5 7v8M12 6V3M3 21V9l1.5-3L6 9v12M18 21V9l1.5-3L21 9v12M2 21h20M10.5 21v-3a1.5 1.5 0 013 0v3\"/>"], ["ফানুস", "<path d=\"M12 2v3M8 5h8l3 6-3 7H8l-3-7zM9 21h6M12 8v7\"/>"], ["তাসবিহ|যিকির|দোয়া", "<circle cx=\"12\" cy=\"2.8\" r=\"1.4\"/><circle cx=\"16\" cy=\"4\" r=\"1.4\"/><circle cx=\"18.5\" cy=\"7.5\" r=\"1.4\"/><circle cx=\"18.5\" cy=\"11.5\" r=\"1.4\"/><circle cx=\"16\" cy=\"15\" r=\"1.4\"/><circle cx=\"8\" cy=\"15\" r=\"1.4\"/><circle cx=\"5.5\" cy=\"11.5\" r=\"1.4\"/><circle cx=\"5.5\" cy=\"7.5\" r=\"1.4\"/><circle cx=\"8\" cy=\"4\" r=\"1.4\"/><circle cx=\"12\" cy=\"16.5\" r=\"1.8\"/><path d=\"M12 18.5v3M10.5 22.5l1.5-2 1.5 2\"/>"], ["কুরআন|কোরআন|তিলাওয়াত|quran", "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />"], ["তাফসীর", "<path d=\"M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2\" /> <path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" />"], ["লাইব্রেরি", "<path d=\"m16 6 4 14\" /> <path d=\"M12 6v14\" /> <path d=\"M8 8v12\" /> <path d=\"M4 4v16\" />"], ["হাদিস", "<path d=\"M15 12h-5\" /> <path d=\"M15 8h-5\" /> <path d=\"M19 17V5a2 2 0 0 0-2-2H4\" /> <path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\" />"], ["চাঁদ", "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />"], ["ফজর", "<path d=\"M12 3v6\" /> <path d=\"M16 17a4 4 0 0 0-8 0\" /> <path d=\"m19.07 9.93-1.41 1.41\" /> <path d=\"M2 17h2\" /> <path d=\"M20 17h2\" /> <path d=\"M22 21H2\" /> <path d=\"m4.93 9.93 1.41 1.41\" /> <path d=\"m9 6 3-3 3 3\" />"], ["যোহর", "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />"], ["মাগরিব", "<path d=\"M12 9V3\" /> <path d=\"m15 6-3 3-3-3\" /> <path d=\"M16 17a4 4 0 0 0-8 0\" /> <path d=\"m19.07 9.93-1.41 1.41\" /> <path d=\"M2 17h2\" /> <path d=\"M20 17h2\" /> <path d=\"M22 21H2\" /> <path d=\"m4.93 9.93 1.41 1.41\" />"], ["মুবারক", "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />"], ["হাদিয়া", "<path d=\"M12 7v14\" /> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" /> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\" /> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\" />"], ["দান|যাকাত|সদকা", "<path d=\"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95\" /> <path d=\"m2 15 6 6\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91\" />"], ["ভালোবাসা", "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />"], ["সহযোগিতা", "<path d=\"M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14\" /> <path d=\"m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 13 6 6\" />"], ["নোটিশ|notice", "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />"], ["ঘোষণা", "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /> <path d=\"M8 6v8\" />"], ["জরুরি", "<path d=\"M12 17v5\" /> <path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\" />"], ["তারিখ", "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M8 13h.01\" /> <path d=\"M12 13h.01\" /> <path d=\"M16 13h.01\" /> <path d=\"M8 17h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M16 17h.01\" />"], ["রিমাইন্ডার", "<circle cx=\"12\" cy=\"13\" r=\"8\" /> <path d=\"M12 9v4l2 2\" /> <path d=\"M5 3 2 6\" /> <path d=\"m22 6-3-3\" /> <path d=\"M6.38 18.7 4 21\" /> <path d=\"M17.64 18.67 20 21\" />"], ["কোর্স|course", "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />"], ["একাডেমি", "<path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"M18 4.933V21\" /> <path d=\"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6\" /> <path d=\"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11\" /> <path d=\"M6 4.933V21\" /> <circle cx=\"12\" cy=\"9\" r=\"2\" />"], ["হোমওয়ার্ক", "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />"], ["পুরস্কার", "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />"], ["ব্যাচ", "<path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1\" /> <path d=\"M22 16v-1a3 3 0 0 0-3-3h-4\" /> <circle cx=\"16\" cy=\"5\" r=\"3\" /> <circle cx=\"8\" cy=\"11\" r=\"3\" />"], ["নতুন শিক্ষার্থী", "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />"], ["লাইভ ক্লাস", "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />"], ["অনলাইন", "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />"], ["তিলাওয়াত", "<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\" />"], ["আলোচনা", "<path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />"], ["যোগাযোগ", "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />"], ["বার্তা", "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />"], ["প্রবাস", "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />"], ["ওযু", "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />"], ["কিবলা", "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />"], ["হজ", "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />"], ["জাতীয় দিবস", "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />"], ["নতুন বছর", "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" /> <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" /> <path d=\"M5 21h14\" />"], ["বৃষ্টি", "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 14v6\" /> <path d=\"M8 14v6\" /> <path d=\"M12 16v6\" />"], ["শীত", "<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"m14 20 1.25-2.5L18 18\" /> <path d=\"m14 4 1.25 2.5L18 6\" /> <path d=\"m17 21-3-6h-4\" /> <path d=\"m17 3-3 6 1.5 3\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"m20 10-1.5 2 1.5 2\" /> <path d=\"M22 12h-6.5L14 15\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h4\" />"], ["সতর্কতা", "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />"], ["ফি", "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />"]];
 const iconOf = t => (IC.find(x => new RegExp(x[0], 'i').test(t)) || IC.find(x => x[0].startsWith('নোটিশ')))[1];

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
  const show = l => { const c = s[l]; q('h').textContent = noPin(c.title); q('p').textContent = c.text; q('b').textContent = c.btn;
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


 /* ===== হোম পেজের বার্তা: শিরোনামের শুরুতে 📌 থাকলে পিন (সর্বোচ্চ ২টা), বাকিগুলো ঘোরে ও টেনে দেখা যায় ===== */
 const MAX = 8, WAIT = 4000;
 let items = [], timer = 0, holdUntil = 0;
 function boardItems(d){
  const ups = (d.updates || []).filter(live);
  const batches = fromSite({batches:d.batches, updates:[]}).map(c => ({key:c.key, img:c.img, pin:c.pin, bn:c.bn, en:c.en, go:c.go}));
  const news = ups.filter(u => u['Title (Bangla)'] || u['Title (English)']).map(u => {
   const t = u['Title (Bangla)'] || u['Title (English)'], p = u['Text (Bangla)'] || u['Text (English)'] || '';
   return {key:u.Popup || 'news-' + String(u.Date).slice(0,10) + '-' + t.slice(0,30), img:u.Image, date:String(u.Date || '').slice(0,10), start:startOf(u),
    pin:/^\s*📌/u.test(t) || /^\s*📌/u.test(u['Title (English)'] || ''),
    bn:{title:t, text:p}, en:{title:u['Title (English)'] || t, text:u['Text (English)'] || p}};
  }).sort((a, b) => a.date < b.date ? 1 : -1);
  const all = batches.concat(news), pins = all.filter(n => n.pin).slice(0, 2);
  return pins.concat(all.filter(n => !pins.includes(n)).slice(0, MAX));
 }
 const CSS = '#latest{padding:14px 14px 10px}#latest .lw{max-width:900px;margin:0 auto}#latest h2{text-align:center;margin:0 0 10px;font-size:clamp(23px,3.4vw,32px)}'
  + '#latest .lp{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin-bottom:10px}'
  + '#latest .lg{display:flex;gap:12px;align-items:flex-start;overflow:auto hidden;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .3s}#latest .lg article{flex:0 0 100%;scroll-snap-align:start}'
  + '#latest article{position:relative;overflow:hidden;display:flow-root;box-sizing:border-box;min-width:0;padding:10px 12px;border:1.5px solid #e0b415;border-radius:16px;background:light-dark(#fff,#12241b)}'
  + '#latest article.pin{background:light-dark(#eef7ee,#17331f);border-left:6px solid #00703a}'
  + '#latest img{display:block;width:100%;height:auto;max-height:240px;object-fit:contain;border-radius:11px;margin-bottom:8px}'
  + '#latest .li{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:light-dark(#eef7ee,#1d3c27);border:1px solid #e0b415}'
  + '#latest .p0 .li{float:right;margin:0 0 4px 10px}#latest .p1 .li{float:left;margin:0 10px 4px 0}#latest .p2 .li{margin:0 auto 6px}#latest .p2{text-align:center}#latest .p3 .li{margin:6px 0 0 auto}'
  + '#latest svg{fill:none;stroke:light-dark(#00703a,#4fd08c);stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}#latest .li svg{width:28px;height:28px}#latest .wm{position:absolute;right:-10px;bottom:-14px;width:92px;height:92px;opacity:.09}'
  + '#latest .lb{position:relative;z-index:1}#latest h3{margin:0;font-size:17px}#latest p{margin:2px 0 0;white-space:pre-line;font-size:14px;line-height:1.55;overflow-wrap:anywhere}#latest small{display:block;color:light-dark(#8a6a00,#f2c832);font-weight:700}'
  + '#latest button{border:1.5px solid #e0b415;background:#00703a;color:#fff;font-family:inherit;font-weight:700;cursor:pointer;border-radius:999px;padding:6px 14px;margin-top:8px}'
  + '#latest .ln{display:flex;justify-content:center;align-items:center;gap:14px;margin-top:8px;font-size:14px}#latest .ln button{width:42px;height:42px;padding:0;margin:0;font-size:20px}';
 const FIX = '#latest{padding-top:18px}@media(min-width:761px){#latest{padding-top:44px}}#latest .lg{box-sizing:content-box;gap:16px;padding:8px 6px 22px;scroll-padding:0 6px}#latest article{text-align:center}#latest h3,#latest p{text-wrap:balance}#latest .lp{margin-bottom:0;padding:0 6px}';
 let fit = () => {}, watch = null;
 function board(){
  clearInterval(timer);
  let sec = document.getElementById('latest');
  if (!items.length) { if (sec) sec.remove(); return; }
  const bn = document.documentElement.lang !== 'en', lang = bn ? 'bn' : 'en', loc = bn ? 'bn-BD' : 'en-GB';
  if (!sec) {
   const courses = document.getElementById('courses');
   if (!courses) return;
   sec = document.createElement('section'); sec.id = 'latest'; sec.setAttribute('data-page', 'home');
   courses.parentNode.insertBefore(sec, courses);
   const st = document.createElement('style'); st.textContent = CSS + FIX; document.head.appendChild(st);
  }
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const svg = (d, cls) => { const h = el('span'); h.innerHTML = '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : '') + '>' + d + '</svg>'; return h.firstChild; };
  const card = (s, n) => {
   // আইকন ও লেখা সব সময় মাঝখানে
   const pos = 2;
   const c = s[lang] || s.bn, a = el('article', '', (s.pin ? 'pin ' : '') + 'p' + pos), d = iconOf(noPin(s.bn.title) + ' ' + s.bn.text);
   const icon = () => { const h = el('span', '', 'li'); h.appendChild(svg(d)); return h; };
   // নিজের দেওয়া ছবি থাকলে পুরো চওড়ায় উপরে, না থাকলে ছোট আইকন
   const own = String(s.img || '').trim(), src = own && own !== 'none' ? picOf(own) : '';
   a.appendChild(svg(d, 'wm'));
   if (src) { const i = el('img'); i.alt = ''; i.onload = () => fit(); i.onerror = () => { i.remove(); fit(); }; i.src = src; a.appendChild(i); }
   const mark = src ? null : icon();
   if (mark && pos !== 3) a.appendChild(mark);
   const b = el('div', '', 'lb');
   // পিনের শিরোনাম কার্ডের বিষয় থেকে নিজে ঠিক হবে
   if (s.pin) { const t = noPin(s.bn.title) + ' ' + s.en.title; const k = /শুভেচ্ছা|মুবারক|মোবারক|mubarak|greeting|happy|new year/i.test(t) ? ['🌙 শুভেচ্ছা বার্তা','🌙 Greetings'] : /ভর্তি|admission/i.test(t) ? ['📌 ভর্তি নোটিশ','📌 Admission notice'] : ['📌 গুরুত্বপূর্ণ নোটিশ','📌 Important notice']; b.appendChild(el('small', bn ? k[0] : k[1])); }
   if (s.start) b.appendChild(el('small', (bn ? 'শুরু: ' : 'Starts: ') + nice(s.start, loc)));
   else if (s.date === today) b.appendChild(el('small', (bn ? 'আজকের আপডেট · ' : 'Updated today · ') + nice(today, loc)));
   b.appendChild(el('h3', noPin(c.title))); b.appendChild(el('p', c.text));
   if (s.go) { const j = el('button', c.btn); j.type = 'button'; j.onclick = s.go; b.appendChild(j); }
   a.appendChild(b); if (mark && pos === 3) a.appendChild(mark); return a;
  };
  const wrap = el('div', '', 'lw'), pins = el('div', '', 'lp'), track = el('div', '', 'lg'), nav = el('div', '', 'ln');
  wrap.appendChild(el('h2', bn ? 'একাডেমির সর্বশেষ বার্তা' : 'Latest from the Academy'));
  items.forEach((s, n) => (s.pin ? pins : track).appendChild(card(s, n)));
  if (pins.children.length) wrap.appendChild(pins);
  wrap.appendChild(track); sec.replaceChildren(wrap);
  // সামনে যে কার্ড, তালিকার উচ্চতা ঠিক ততটুকু
  fit = () => {
   const x = track.scrollLeft, w = track.clientWidth;
   if (!w) return;
   const h = Math.max(0, ...[...track.children].filter(a => Math.abs(a.offsetLeft - track.firstElementChild.offsetLeft - x) < w / 2).map(a => a.offsetHeight));
   if (h) track.style.height = h + 'px';
  };
  let wait = 0;
  track.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(fit, 80); }, {passive:true});
  if (window.ResizeObserver) { if (watch) watch.disconnect(); watch = new ResizeObserver(() => fit()); watch.observe(wrap); [...track.children].forEach(a => watch.observe(a)); }
  requestAnimationFrame(fit);
  const go = dir => {
   const first = track.firstElementChild; if (!first) return;
   const max = track.scrollWidth - track.clientWidth; let x = track.scrollLeft + dir * (first.offsetWidth + 12);
   if (dir > 0 && track.scrollLeft >= max - 5) x = 0;
   if (dir < 0 && track.scrollLeft <= 5) x = max;
   track.scrollTo({left:x, behavior:'smooth'});
  };
  const hold = () => { holdUntil = Date.now() + 8000; };
  ['pointerdown','touchstart','wheel','mousemove'].forEach(e => track.addEventListener(e, hold, {passive:true}));
  const arrow = (txt, dir, label) => { const x = el('button', txt); x.type = 'button'; x.setAttribute('aria-label', label); x.onclick = () => { hold(); go(dir); }; return x; };
  nav.append(arrow('‹', -1, bn ? 'আগেরটা' : 'Previous'), el('span', bn ? 'টেনে আগের বার্তা দেখুন' : 'Swipe to see more'), arrow('›', 1, bn ? 'পরেরটা' : 'Next'));
  if (track.scrollWidth > track.clientWidth + 5) wrap.appendChild(nav);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => { if (Date.now() > holdUntil && !document.hidden && track.offsetParent) go(1); }, WAIT);
 }
 new MutationObserver(board).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});

 function onData(d){ items = boardItems(d); board(); tryShow(fromSite(d)); }
 if (window.QL_DATA) onData(window.QL_DATA);
 addEventListener('ql-data', e => onData(e.detail));
 // আগেরবারের তালিকা সাথে সাথে দেখাই (নতুনটা এলেই বদলে যাবে)
 if (!window.QL_DATA) try { const c = JSON.parse(localStorage.getItem('ql-data') || 'null'); if (c) { items = boardItems(c); board(); } } catch (e) {}
})();
