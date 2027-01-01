// ===== মৌসুমি অটো আপডেট (Gmail অনুমোদনসহ) =====
var WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwnx9SsNdDpU2vU9-IGdsblkjMsPP6cPPvQamXXWRrCT9TwRqIMCg990RN87I2fLxU78A/exec';
var HIJRI_ADJUST = -1;   // চাঁদ দেখা অনুযায়ী এক দিন কম-বেশি হলে বদলান
var ASK_BEFORE_DAYS = 10;
// আগে থেকে লেখা ধর্মীয় উপলক্ষ নিজে প্রকাশ হবে (ইমেইলে জানাবে)। সব আগে দেখতে চাইলে false দিন।
var AUTO_RELIGIOUS = true;
var HOLIDAY_CAL = 'en.bd#holiday@group.v.calendar.google.com';
// যেগুলো ধরবে না: অন্য ধর্মের উৎসব, আর যেগুলো ওপরের তালিকায় আছে
var SKIP_HOLIDAY = /puja|durga|navami|dashami|ashtami|janmashtami|mahalaya|christmas|buddha|purnima|holi\b|diwali|easter|sunday|eid|ramadan|ashura|jumatul/i;
var SEASON_HEADERS = ['ID', 'Status', 'From', 'To', 'Title (Bangla)', 'Title (English)', 'Text (Bangla)', 'Text (English)', 'Token', 'Title (Arabic)', 'Text (Arabic)', 'Image', 'Start'];
// [আইডি, হিজরি মাস, শুরুর দিন, শেষ দিন, বাংলা শিরোনাম, English title, বাংলা লেখা, English text]
var SEASONS = [
  ['rajab', 7, 1, 30, 'রমজানের প্রস্তুতি শুরু হোক', 'Begin preparing for Ramadan', 'রজব মাস চলছে। এখন থেকেই কুরআন শুদ্ধ করার অভ্যাস গড়ি।', 'It is Rajab. Let us start correcting our recitation now.'],
  ['shaban', 8, 1, 30, 'রমজান খুব কাছে', 'Ramadan is near', 'শাবান মাস চলছে। প্রতিদিন কুরআনের জন্য একটু সময় রাখি।', 'It is Shaban. Let us keep time for the Quran every day.'],
  ['ramadan', 9, 1, 30, 'রমজান মুবারক', 'Ramadan Mubarak', 'কুরআন নাজিলের মাস এসেছে। রোজা, তিলাওয়াত আর দোয়ায় দিনগুলো সাজাই।', 'The month of the Quran is here.'],
  ['fitr', 10, 1, 3, 'ঈদ মুবারক', 'Eid Mubarak', 'তাকাব্বালাল্লাহু মিন্না ওয়া মিনকুম।', 'Taqabbalallahu minna wa minkum.'],
  ['hajj', 12, 1, 9, 'যিলহজের প্রথম দশ দিন', 'First ten days of Dhul Hijjah', 'এই বরকতময় দিনগুলোতে বেশি বেশি যিকির ও নেক আমল করি।', 'Let us increase remembrance and good deeds.'],
  ['adha', 12, 10, 13, 'ঈদুল আযহা মুবারক', 'Eid al-Adha Mubarak', 'আল্লাহ আমাদের কুরবানি কবুল করুন।', 'May Allah accept our sacrifice.'],
  ['ashura', 1, 8, 10, 'আশুরার রোজা', 'Fast of Ashura', 'মুহাররমের ৯ ও ১০ তারিখে রোজা রাখার কথা মনে করিয়ে দিচ্ছি।', 'A reminder to fast on 9 and 10 Muharram.']
];

function hijri_(d) {
  var o = {};
  new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Dhaka' })
    .formatToParts(new Date(d.getTime() + HIJRI_ADJUST * 864e5)).forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
  return o;
}
function seasonsSh_() { var sh = sheet_('Seasons', SEASON_HEADERS); ensureCols_(sh, SEASON_HEADERS); return sh; }

// প্রতিদিন চলে: সামনে কোনো উপলক্ষ থাকলে খসড়া বানিয়ে ইমেইল করে
function seasonCheck() {
  var sh = seasonsSh_(), have = allRows_(sh).map(function (r) { return r.ID; }), now = new Date();
  try { holidayCheck(); } catch (e) { Logger.log('calendar: ' + e); }
  newYearSeed_(sh);
  have = allRows_(sh).map(function (r) { return r.ID; });
  SEASONS.forEach(function (s) {
    for (var i = 0; i <= ASK_BEFORE_DAYS; i++) {
      var d = new Date(now.getTime() + i * 864e5), h = hijri_(d);
      if (h.month !== s[1] || h.day < s[2] || h.day > s[3]) continue;
      var id = s[0] + '-' + h.year;
      if (have.indexOf(id) >= 0) return;
      var end = d;
      for (var k = 1; k <= 31; k++) {
        var x = new Date(d.getTime() + k * 864e5), hx = hijri_(x);
        if (hx.month !== s[1] || hx.day > s[3]) break;
        end = x;
      }
      var token = Utilities.getUuid();
      appendObj_(sh, { ID: id, Status: AUTO_RELIGIOUS ? 'Approved' : 'Pending', From: "'" + dhaka_(d), To: "'" + dhaka_(end), 'Title (Bangla)': s[4], 'Title (English)': s[5], 'Text (Bangla)': s[6], 'Text (English)': s[7], Token: token });
      have.push(id);
      var link = WEBAPP_URL + '?season=' + token;
      MailApp.sendEmail({ to: ownerMail_(), subject: (AUTO_RELIGIOUS ? 'স্বয়ংক্রিয়ভাবে প্রকাশ হবে: ' : 'অনুমোদন দরকার: ') + s[4], htmlBody:
        '<h2>' + esc_(s[4]) + '</h2><p>' + esc_(s[6]) + '</p><p>' + dhaka_(d) + ' থেকে ' + dhaka_(end) + ' পর্যন্ত দেখাবে।</p>' +
        '<p><a href="' + link + '">দেখুন, বদলান বা বাতিল করুন</a></p>' });
      return;
    }
  });
}

// ছুটির ক্যালেন্ডার থেকে নতুন উপলক্ষ: সবসময় অনুমোদন চাইবে
function holidayCheck() {
  var cal = CalendarApp.getCalendarById(HOLIDAY_CAL) || CalendarApp.subscribeToCalendar(HOLIDAY_CAL, { hidden: true });
  var now = new Date(), sh = seasonsSh_(), have = allRows_(sh).map(function (r) { return r.ID; });
  var events = cal.getEvents(now, new Date(now.getTime() + ASK_BEFORE_DAYS * 864e5));
  events.forEach(function (ev) {
    var name = ev.getTitle().replace(/\s*(holiday|\(.*?\))/ig, '').trim();
    var day = dhaka_(ev.isAllDayEvent() ? ev.getAllDayStartDate() : ev.getStartTime());
    var id = 'hol-' + day.slice(0, 4) + '-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (!name || SKIP_HOLIDAY.test(ev.getTitle()) || have.indexOf(id) >= 0) return;
    var token = Utilities.getUuid();
    appendObj_(sh, { ID: id, Status: 'Pending', From: "'" + day, To: "'" + day, 'Title (Bangla)': name, 'Title (English)': name, 'Text (Bangla)': 'আজ ' + name + '।', 'Text (English)': 'Today is ' + name + '.', Token: token });
    have.push(id);
    MailApp.sendEmail({ to: ownerMail_(), subject: 'অনুমোদন দরকার: ' + name, htmlBody:
      '<p>' + esc_(name) + ' (' + day + ')। লেখা নিজের মতো বদলে অনুমোদন দিন, না চাইলে বাতিল করুন।</p><p><a href="' + WEBAPP_URL + '?season=' + token + '">খুলুন</a></p>' });
  });
  Logger.log('holidays found: ' + events.length);
}

// ইমেইলের লিংক খুললে এই পাতা: লেখা বদলে অনুমোদন করা যায়
var EDIT_FIELDS = [['Title (Bangla)', 'বাংলা শিরোনাম'], ['Text (Bangla)', 'বাংলা লেখা'], ['Title (English)', 'English title'], ['Text (English)', 'English text']];
function attr_(x) { return esc_(x).replace(/"/g, '&quot;'); }
function seasonPage_(token) {
  var r = allRows_(seasonsSh_()).filter(function (x) { return x.Token === String(token); })[0];
  var body = '<p>লিংকটি পাওয়া যায়নি।</p>';
  if (r) {
    body = '<p>' + r.From + ' থেকে ' + r.To + ' · অবস্থা: ' + r.Status + '</p>';
    EDIT_FIELDS.forEach(function (f, i) {
      body += '<label>' + f[1] + '<textarea id="f' + i + '" rows="' + (i % 2 ? 4 : 1) + '" style="width:100%;box-sizing:border-box;font:inherit;margin:4px 0 12px">' + attr_(r[f[0]]) + '</textarea></label>';
    });
    body += '<button onclick="go(true)" style="font:inherit;padding:10px 18px">সেভ করে অনুমোদন করুন</button> ' +
      '<button onclick="go(false)" style="font:inherit;padding:10px 18px">বাতিল করুন</button><p id="m"></p>' +
      '<script>function go(ok){var v=[0,1,2,3].map(function(i){return document.getElementById("f"+i).value});var m=document.getElementById("m");m.textContent="অপেক্ষা করুন...";' +
      'google.script.run.withSuccessHandler(function(t){m.textContent=t}).withFailureHandler(function(e){m.textContent="হয়নি: "+e.message}).seasonDecide(' + JSON.stringify(r.Token) + ',ok,v)}</script>';
  }
  return HtmlService.createHtmlOutput('<div style="font-family:sans-serif;font-size:17px;line-height:1.7;padding:16px">' + body + '</div>')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function seasonDecide(token, ok, values) {
  var sh = seasonsSh_(), row = token ? findRow_(sh, 'Token', token) : 0;
  if (!row) return 'পাওয়া যায়নি';
  var ch = { Status: ok ? 'Approved' : 'Rejected' };
  if (ok && values) EDIT_FIELDS.forEach(function (f, i) { var v = String(values[i] || '').trim(); if (v) ch[f[0]] = clean_(v).slice(0, 1200); });
  setByHeader_(sh, row, ch);
  return ok ? 'সেভ ও অনুমোদিত হয়েছে, আলহামদুলিল্লাহ' : 'বাতিল করা হয়েছে';
}

// ওয়েবসাইটে যা যায়
function liveSeasons_() {
  var t = dhaka_(new Date());
  var day = function (x) { return x instanceof Date ? dhaka_(x) : String(x).trim(); };   // শিটে হাতে লেখা তারিখও ধরবে
  return allRows_(seasonsSh_()).map(function (r) { r.From = day(r.From); r.To = day(r.To); return r; })
    .filter(function (r) { var start = String(r.Start || '').slice(0, 10);   // কার্যক্রম শুরুর দিন পার হলে কার্ড চলে যাবে
      return r.Status === 'Approved' && r.From <= t && t <= r.To && !(start && start < t); });
}
function seasonTicker_() {
  var out = liveSeasons_().map(function (r) { return { en: r['Title (English)'], bn: r['Title (Bangla)'] }; });
  publicBatches_().filter(function (b) { return !b.full; }).forEach(function (b) { out.push({ en: b.name + ': admission open', bn: b.name + ': ভর্তি চলছে' }); });
  return out;
}
function seasonUpdates_() {
  var from = dhaka_(new Date(Date.now() - 6 * 864e5));
  return liveSeasons_().sort(function (a, b) { return a.From < b.From ? 1 : -1; }).map(function (r) {
    var o = { Date: r.From, 'Title (English)': r['Title (English)'], 'Title (Bangla)': r['Title (Bangla)'], 'Text (English)': r['Text (English)'], 'Text (Bangla)': r['Text (Bangla)'], 'Title (Arabic)': r['Title (Arabic)'], 'Text (Arabic)': r['Text (Arabic)'], Image: r.Image || '', Start: r.Start || '' };
    // নিজের বানানো ও নববর্ষের কার্ড পুরো মেয়াদে পপআপ হবে, অন্যগুলো প্রথম ৭ দিন
    if (/^(card|newyear)-/.test(r.ID) || r.From >= from) o.Popup = 'season-' + r.ID;
    return o;
  });
}

// একবার চালালেই হবে
function setupSeasons() {
  seasonsSh_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'seasonCheck') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('seasonCheck').timeBased().everyDays(1).atHour(8).inTimezone('Asia/Dhaka').create();
  seasonCheck();
  Logger.log(JSON.stringify(hijri_(new Date())));
}
// ===== ইংরেজি নববর্ষের কার্ড: প্রতি বছর নিজে তৈরি হয় (প্যানেল থেকে বদলানো বা বন্ধ করা যায়) =====
function newYearSeed_(sh) {
  var t = dhaka_(new Date()), y = Number(t.slice(0, 4)), md = t.slice(5);
  if (md >= '12-25') y += 1; else if (md > '01-07') return;
  var id = 'newyear-' + y;
  if (findRow_(sh, 'ID', id)) return;
  var bnY = String(y).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'.charAt(Number(d)); });
  appendObj_(sh, { ID: id, Status: 'Approved', From: "'" + (y - 1) + '-12-31', To: "'" + y + '-01-07', Token: Utilities.getUuid(),
    'Title (Bangla)': 'নতুন বছরের শুভেচ্ছা ' + bnY,
    'Text (Bangla)': 'একটি বছর চলে গেল, জীবন থেকেও কমল একটি বছর। আসুন নিজেকে জিজ্ঞেস করি, আখিরাতের জন্য কী জমা করলাম। নতুন বছরে প্রতিদিন অল্প হলেও কুরআন পড়ি, সময়মতো নামাজ পড়ি আর মানুষের হক আদায় করি। আল্লাহ আমাদের আগামী দিনগুলো ঈমান ও কল্যাণে ভরিয়ে দিন।',
    'Title (English)': 'Welcome to ' + y,
    'Text (English)': 'A year has passed, and our lives are shorter by one year. Let us ask what we have sent ahead for the Hereafter. This year, may we read the Quran every day, even a little, pray on time and give people their rights. May Allah fill the days ahead with faith and goodness.',
    'Title (Arabic)': 'عام جديد مبارك بالخير',
    'Text (Arabic)': 'وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ (الحشر: ١٨). اللهم اجعل أيامنا القادمة عامرةً بالإيمان والقرآن والعمل الصالح.' });
}

// ===== অ্যাডমিন প্যানেলের "পপআপ কার্ড" পাতা =====
var CARD_FIELDS = ['Title (Bangla)', 'Text (Bangla)', 'Title (English)', 'Text (English)', 'Title (Arabic)', 'Text (Arabic)', 'Image'];
var staffApiBeforeCards_ = staffApi_;
staffApi_ = function (a, p, s) {
  if (a !== 'cardList' && a !== 'cardSave' && a !== 'cardStatus' && a !== 'cardDelete') return staffApiBeforeCards_(a, p, s);
  if (!can_(s, 'notices')) return deny_();
  var sh = seasonsSh_();
  if (a === 'cardList') {
    newYearSeed_(sh);
    return json_({ ok: true, today: dhaka_(new Date()), cards: allRows_(sh).map(function (r) { delete r.Token; delete r._row; return r; }) });
  }
  var row = p.id ? findRow_(sh, 'ID', p.id) : 0;
  if (a === 'cardSave') {
    var f = JSON.parse(p.fields || '{}');
    var from = String(f.From || ''), to = String(f.To || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to) return json_({ ok: false, error: 'তারিখ ঠিক নেই' });
    if (!String(f['Title (Bangla)'] || '').trim() || !String(f['Text (Bangla)'] || '').trim()) return json_({ ok: false, error: 'বাংলা শিরোনাম ও লেখা দিন' });
    var o = { From: "'" + from, To: "'" + to, Status: f.Status === 'Rejected' ? 'Rejected' : 'Approved' };
    CARD_FIELDS.forEach(function (k) { o[k] = clean_(String(f[k] || '').trim().slice(0, 1200)); });
    o.Start = /^\d{4}-\d{2}-\d{2}$/.test(String(f.Start || '')) ? "'" + f.Start : '';
    if (p.id) {
      if (!row) return json_({ ok: false, error: 'কার্ডটি পাওয়া যায়নি' });
      setByHeader_(sh, row, o);
    } else {
      o.ID = 'card-' + Date.now(); o.Token = Utilities.getUuid();
      appendObj_(sh, o);
    }
  } else {
    if (!row) return json_({ ok: false, error: 'কার্ডটি পাওয়া যায়নি' });
    if (a === 'cardStatus') setByHeader_(sh, row, { Status: p.status === 'Approved' ? 'Approved' : 'Rejected' });
    // নিজে থেকে তৈরি হওয়া কার্ড মুছলে আবার তৈরি হবে, তাই সেগুলো শুধু বন্ধ করা যায়
    else if (/^card-/.test(p.id)) sh.deleteRow(row);
    else return json_({ ok: false, error: 'এই কার্ড মোছা যায় না, বন্ধ করুন' });
  }
  log_(s.name, a, p.id || 'new card');
  return json_({ ok: true });
};

// ===== ব্যাচের কার্ডের ছবি আর খবরের "শুরুর তারিখ" (Code.gs বদলাতে হয় না) =====
var publicBatchesBeforePic_ = publicBatches_;
publicBatches_ = function () {
  var img = {};
  allRows_(batchesSh_()).forEach(function (r) { img[r.ID] = r['Card image'] || ''; });
  return publicBatchesBeforePic_().map(function (b) { b.img = img[b.id] || ''; return b; });
};
var staffApiBeforeExtra_ = staffApi_;
staffApi_ = function (a, p, s) {
  if (a === 'batchPic') {
    if (!can_(s, 'students')) return deny_();
    var bsh = batchesSh_(); ensureCols_(bsh, ['Card image']);
    var br = findRow_(bsh, 'ID', p.id);
    if (!br) return json_({ ok: false, error: 'not found' });
    setByHeader_(bsh, br, { 'Card image': clean_(p.image) });
    return json_({ ok: true });
  }
  var res = staffApiBeforeExtra_(a, p, s);
  if ((a === 'addUpdate' || a === 'editUpdate') && p.start !== undefined && can_(s, 'notices')) {
    var up = ss_().getSheetByName('Updates'), row = a === 'addUpdate' ? up.getLastRow() : Number(p.row);
    if (row >= 2 && row <= up.getLastRow()) {
      ensureCols_(up, ['Start']);
      setByHeader_(up, row, { Start: /^\d{4}-\d{2}-\d{2}$/.test(String(p.start)) ? "'" + p.start : '' });
    }
  }
  return res;
};
