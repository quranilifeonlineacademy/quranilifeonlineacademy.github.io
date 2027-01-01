// স্বয়ংক্রিয় আপডেট: হিজরি মাস ও খোলা ব্যাচ দেখে ফিতা, খবর আর শুভেচ্ছা কার্ড তৈরি হয়।
// চাঁদ দেখা অনুযায়ী তারিখ এক দিন এদিক-ওদিক হলে HIJRI_ADJUST বদলান (বাংলাদেশে সাধারণত -1)।
const HIJRI_ADJUST = -1;
// লেখাগুলো আপনি আগে থেকে পড়ে ঠিক করে রাখুন; সময় এলে নিজে থেকে দেখাবে।
const ISLAMIC = [
 {id:'rajab', m:7, from:1, to:30, bn:['রমজানের প্রস্তুতি শুরু হোক','রজব মাস চলছে। এখন থেকেই কুরআন শুদ্ধ করার অভ্যাস গড়ি, যেন রমজানে মন ভরে তিলাওয়াত করতে পারি।'], en:['Begin preparing for Ramadan','It is Rajab. Let us start correcting our recitation now, so that we can read with joy in Ramadan.']},
 {id:'shaban', m:8, from:1, to:30, bn:['রমজান খুব কাছে','শাবান মাস চলছে। কাজা রোজা থাকলে আদায় করি, আর প্রতিদিন কুরআনের জন্য একটু সময় রাখি।'], en:['Ramadan is near','It is Shaban. Let us make up any missed fasts and keep a little time for the Quran every day.']},
 {id:'ramadan', m:9, from:1, to:30, bn:['রমজান মুবারক','কুরআন নাজিলের মাস এসেছে। রোজা, তিলাওয়াত, দোয়া আর দানে দিনগুলো সাজাই।'], en:['Ramadan Mubarak','The month of the Quran is here. Let us fill it with fasting, recitation, dua and charity.']},
 {id:'fitr', m:10, from:1, to:3, bn:['ঈদ মুবারক','তাকাব্বালাল্লাহু মিন্না ওয়া মিনকুম। আল্লাহ আমাদের রোজা ও ইবাদত কবুল করুন।'], en:['Eid Mubarak','Taqabbalallahu minna wa minkum. May Allah accept our fasting and worship.']},
 {id:'hajj', m:12, from:1, to:9, bn:['যিলহজের প্রথম দশ দিন','এই বরকতময় দিনগুলোতে বেশি বেশি যিকির, তিলাওয়াত ও নেক আমল করি।'], en:['First ten days of Dhul Hijjah','Let us increase remembrance, recitation and good deeds in these blessed days.']},
 {id:'adha', m:12, from:10, to:13, bn:['ঈদুল আযহা মুবারক','আল্লাহ আমাদের কুরবানি ও ত্যাগ কবুল করুন।'], en:['Eid al-Adha Mubarak','May Allah accept our sacrifice.']},
 {id:'ashura', m:1, from:8, to:10, bn:['আশুরার রোজা','মুহাররমের ৯ ও ১০ তারিখে রোজা রাখার কথা মনে করিয়ে দিচ্ছি।'], en:['Fast of Ashura','A reminder to fast on the 9th and 10th of Muharram.']}
];
function hijriNow(){
 const d = new Date(Date.now() + HIJRI_ADJUST*864e5), o = {};
 new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d).forEach(p => o[p.type] = parseInt(p.value,10));
 return o;
}
function islamicSeason(){
 try { const h = hijriNow(); const s = ISLAMIC.find(x => x.m === h.month && h.day >= x.from && h.day <= x.to); return s ? {...s, year:h.year} : null; }
 catch (e) { return null; }
}
function autoItems(batches, bn){
 const out = [], today = new Date().toLocaleDateString('en-CA'), s = islamicSeason();
 (batches || []).forEach(b => {
  if (!b.name) return;
  const start = String(b.startDate || '').slice(0,10);
  let line = bn ? 'ভর্তি চলছে' : 'Admission open';
  if (start && start >= today) line += (bn ? ', ক্লাস শুরু ' : ', starts ') + new Date(start+'T00:00').toLocaleDateString(bn?'bn-BD':'en-GB',{day:'numeric',month:'long'});
  else if (start) line = bn ? 'ক্লাস চলছে' : 'Classes running';
  out.push({title:b.name, text:line, tick:b.name + ': ' + line});
 });
 if (s) { const c = bn ? s.bn : s.en; out.push({title:c[0], text:c[1], tick:c[0]}); }
 return out;
}
