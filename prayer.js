/* Qurani Life: prayer times, sehri / iftar and today's English, Bangla and Hijri dates.
   Times are calculated in the browser (no outside service), so they work for any place. */
(function () {
  'use strict';
  var D2R = Math.PI / 180;
  var sin = function (d) { return Math.sin(d * D2R); }, cos = function (d) { return Math.cos(d * D2R); }, tan = function (d) { return Math.tan(d * D2R); };
  var asin = function (x) { return Math.asin(x) / D2R; }, acos = function (x) { return Math.acos(x) / D2R; }, atan2 = function (y, x) { return Math.atan2(y, x) / D2R; }, acot = function (x) { return Math.atan(1 / x) / D2R; };
  var fix = function (a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
  function sunPos(jd) {
    var D = jd - 2451545, g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
    var L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360), e = 23.439 - 0.00000036 * D;
    var RA = atan2(cos(e) * sin(L), cos(L)) / 15;
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - fix(RA, 24) };
  }
  var METHODS = {
    karachi: { fajr: 18, isha: 18, en: 'University of Islamic Sciences, Karachi (used in Bangladesh)', bn: 'করাচি পদ্ধতি (বাংলাদেশে প্রচলিত)' },
    makkah: { fajr: 18.5, ishaMin: 90, en: 'Umm al-Qura, Makkah', bn: 'উম্মুল কুরা, মক্কা' },
    mwl: { fajr: 18, isha: 17, en: 'Muslim World League', bn: 'মুসলিম ওয়ার্ল্ড লীগ' },
    isna: { fajr: 15, isha: 15, en: 'ISNA (North America)', bn: 'ISNA (উত্তর আমেরিকা)' }
  };
  // returns UTC Date objects for the given local calendar day at (lat, lon)
  function calc(y, m, d, lat, lon, method, asrFactor) {
    var M = METHODS[method] || METHODS.karachi, jd = julian(y, m, d) - lon / (15 * 24);
    var mid = function (t) { return fix(12 - sunPos(jd + t).eqt, 24); };
    var angleT = function (a, t, ccw) { var dc = sunPos(jd + t).decl, x = (-sin(a) - sin(dc) * sin(lat)) / (cos(dc) * cos(lat)); if (x > 1 || x < -1) return NaN; var T = acos(x) / 15; return mid(t) + (ccw ? -T : T); };
    var asrT = function (f, t) { var dc = sunPos(jd + t).decl; return angleT(-acot(f + tan(Math.abs(lat - dc))), t); };
    var t = { fajr: 5, rise: 6, dhuhr: 12, asr: 13, set: 18, isha: 18 };
    for (var i = 0; i < 2; i++) {
      t = { fajr: angleT(M.fajr, t.fajr / 24, true), rise: angleT(0.833, t.rise / 24, true), dhuhr: mid(t.dhuhr / 24), asr: asrT(asrFactor, t.asr / 24), set: angleT(0.833, t.set / 24), isha: M.ishaMin ? 0 : angleT(M.isha, t.isha / 24) };
      t = { fajr: isNaN(t.fajr) ? 5 : t.fajr, rise: t.rise, dhuhr: t.dhuhr, asr: t.asr, set: t.set, isha: isNaN(t.isha) ? 18 : t.isha };
    }
    var night = 24 - (t.set - t.rise);
    if (M.ishaMin) t.isha = t.set + M.ishaMin / 60;
    // very high latitudes: use one seventh of the night
    if (isNaN(angleT(M.fajr, t.fajr / 24, true))) t.fajr = t.rise - night / 7;
    if (!M.ishaMin && isNaN(angleT(M.isha, t.isha / 24))) t.isha = t.set + night / 7;
    var base = Date.UTC(y, m - 1, d), out = {};
    Object.keys(t).forEach(function (k) { out[k] = new Date(base + (t[k] - lon / 15) * 3600e3); });
    out.dhuhr = new Date(out.dhuhr.getTime() + 60e3); // one minute after zawal
    return out;
  }

  // ---------- places ----------
  var BD = 'Asia/Dhaka';
  var PLACES = [
    ['Dhaka', 'ঢাকা', 23.8103, 90.4125], ['Trishal, Mymensingh', 'ত্রিশাল, ময়মনসিংহ', 24.5836, 90.3925], ['Mymensingh', 'ময়মনসিংহ', 24.7471, 90.4203], ['Chattogram', 'চট্টগ্রাম', 22.3569, 91.7832], ['Sylhet', 'সিলেট', 24.8949, 91.8687], ['Rajshahi', 'রাজশাহী', 24.3745, 88.6042], ['Khulna', 'খুলনা', 22.8456, 89.5403], ['Barishal', 'বরিশাল', 22.701, 90.3535], ['Rangpur', 'রংপুর', 25.7439, 89.2752],
    ['Gazipur', 'গাজীপুর', 23.9999, 90.4203], ['Narayanganj', 'নারায়ণগঞ্জ', 23.6238, 90.5], ['Narsingdi', 'নরসিংদী', 23.9229, 90.7177], ['Munshiganj', 'মুন্সীগঞ্জ', 23.5422, 90.5305], ['Manikganj', 'মানিকগঞ্জ', 23.8644, 90.0047], ['Tangail', 'টাঙ্গাইল', 24.2513, 89.9167], ['Kishoreganj', 'কিশোরগঞ্জ', 24.4449, 90.7766], ['Faridpur', 'ফরিদপুর', 23.6071, 89.8429], ['Rajbari', 'রাজবাড়ী', 23.7574, 89.6444], ['Gopalganj', 'গোপালগঞ্জ', 23.0051, 89.8266], ['Madaripur', 'মাদারীপুর', 23.1641, 90.1897], ['Shariatpur', 'শরীয়তপুর', 23.2423, 90.4348],
    ['Jamalpur', 'জামালপুর', 24.9375, 89.9378], ['Sherpur', 'শেরপুর', 25.0205, 90.0153], ['Netrokona', 'নেত্রকোনা', 24.8703, 90.7279],
    ["Cox's Bazar", 'কক্সবাজার', 21.4272, 92.0058], ['Cumilla', 'কুমিল্লা', 23.4607, 91.1809], ['Feni', 'ফেনী', 23.0159, 91.3976], ['Noakhali', 'নোয়াখালী', 22.8696, 91.0995], ['Lakshmipur', 'লক্ষ্মীপুর', 22.9447, 90.8282], ['Chandpur', 'চাঁদপুর', 23.2333, 90.6713], ['Brahmanbaria', 'ব্রাহ্মণবাড়িয়া', 23.9571, 91.1119], ['Rangamati', 'রাঙ্গামাটি', 22.6533, 92.1789], ['Khagrachhari', 'খাগড়াছড়ি', 23.1193, 91.9847], ['Bandarban', 'বান্দরবান', 22.1953, 92.2184],
    ['Moulvibazar', 'মৌলভীবাজার', 24.4829, 91.7774], ['Habiganj', 'হবিগঞ্জ', 24.3745, 91.4155], ['Sunamganj', 'সুনামগঞ্জ', 25.0715, 91.3992],
    ['Natore', 'নাটোর', 24.4206, 89.0003], ['Naogaon', 'নওগাঁ', 24.8132, 88.9311], ['Chapainawabganj', 'চাঁপাইনবাবগঞ্জ', 24.5965, 88.2776], ['Pabna', 'পাবনা', 24.0064, 89.2372], ['Sirajganj', 'সিরাজগঞ্জ', 24.4534, 89.7007], ['Bogura', 'বগুড়া', 24.8465, 89.3773], ['Joypurhat', 'জয়পুরহাট', 25.0968, 89.0227],
    ['Dinajpur', 'দিনাজপুর', 25.6217, 88.6354], ['Thakurgaon', 'ঠাকুরগাঁও', 26.0337, 88.4617], ['Panchagarh', 'পঞ্চগড়', 26.3411, 88.5542], ['Nilphamari', 'নীলফামারী', 25.9317, 88.856], ['Lalmonirhat', 'লালমনিরহাট', 25.9165, 89.4532], ['Kurigram', 'কুড়িগ্রাম', 25.8072, 89.6295], ['Gaibandha', 'গাইবান্ধা', 25.3288, 89.5285],
    ['Bagerhat', 'বাগেরহাট', 22.6516, 89.7859], ['Satkhira', 'সাতক্ষীরা', 22.7185, 89.0705], ['Jashore', 'যশোর', 23.1664, 89.2081], ['Jhenaidah', 'ঝিনাইদহ', 23.5448, 89.1539], ['Magura', 'মাগুরা', 23.4855, 89.4198], ['Narail', 'নড়াইল', 23.1725, 89.5127], ['Kushtia', 'কুষ্টিয়া', 23.9013, 89.1205], ['Chuadanga', 'চুয়াডাঙ্গা', 23.6402, 88.8418], ['Meherpur', 'মেহেরপুর', 23.7622, 88.6318],
    ['Bhola', 'ভোলা', 22.6859, 90.6482], ['Patuakhali', 'পটুয়াখালী', 22.3596, 90.3299], ['Barguna', 'বরগুনা', 22.1591, 90.1255], ['Pirojpur', 'পিরোজপুর', 22.5791, 89.9759], ['Jhalokathi', 'ঝালকাঠি', 22.6406, 90.1987]
  ].map(function (p) { return { en: p[0], bn: p[1], lat: p[2], lon: p[3], tz: BD, cc: 'BD' }; }).concat([
    ['Makkah', 'মক্কা', 21.4225, 39.8262, 'Asia/Riyadh', 'SA'], ['Madinah', 'মদিনা', 24.4672, 39.6111, 'Asia/Riyadh', 'SA'], ['Riyadh', 'রিয়াদ', 24.7136, 46.6753, 'Asia/Riyadh', 'SA'], ['Jeddah', 'জেদ্দা', 21.4858, 39.1925, 'Asia/Riyadh', 'SA'], ['Dammam', 'দাম্মাম', 26.4207, 50.0888, 'Asia/Riyadh', 'SA'],
    ['Dubai', 'দুবাই', 25.2048, 55.2708, 'Asia/Dubai', 'AE'], ['Abu Dhabi', 'আবুধাবি', 24.4539, 54.3773, 'Asia/Dubai', 'AE'], ['Sharjah', 'শারজাহ', 25.3463, 55.4209, 'Asia/Dubai', 'AE'], ['Doha', 'দোহা', 25.2854, 51.531, 'Asia/Qatar', 'QA'], ['Kuwait City', 'কুয়েত সিটি', 29.3759, 47.9774, 'Asia/Kuwait', 'KW'], ['Muscat', 'মাস্কাট', 23.588, 58.3829, 'Asia/Muscat', 'OM'], ['Manama', 'মানামা', 26.2285, 50.586, 'Asia/Bahrain', 'BH'],
    ['Kuala Lumpur', 'কুয়ালালামপুর', 3.139, 101.6869, 'Asia/Kuala_Lumpur', 'MY'], ['Singapore', 'সিঙ্গাপুর', 1.3521, 103.8198, 'Asia/Singapore', 'SG'], ['Malé', 'মালে', 4.1755, 73.5093, 'Indian/Maldives', 'MV'], ['Kolkata', 'কলকাতা', 22.5726, 88.3639, 'Asia/Kolkata', 'IN'], ['Amman', 'আম্মান', 31.9454, 35.9284, 'Asia/Amman', 'JO'], ['Istanbul', 'ইস্তাম্বুল', 41.0082, 28.9784, 'Europe/Istanbul', 'TR'], ['Cairo', 'কায়রো', 30.0444, 31.2357, 'Africa/Cairo', 'EG'], ['Tokyo', 'টোকিও', 35.6762, 139.6503, 'Asia/Tokyo', 'JP'], ['Seoul', 'সিউল', 37.5665, 126.978, 'Asia/Seoul', 'KR'],
    ['London', 'লন্ডন', 51.5072, -0.1276, 'Europe/London', 'GB'], ['Birmingham', 'বার্মিংহাম', 52.4862, -1.8904, 'Europe/London', 'GB'], ['Manchester', 'ম্যানচেস্টার', 53.4808, -2.2426, 'Europe/London', 'GB'], ['Dublin', 'ডাবলিন', 53.3498, -6.2603, 'Europe/Dublin', 'IE'], ['Rome', 'রোম', 41.9028, 12.4964, 'Europe/Rome', 'IT'], ['Milan', 'মিলান', 45.4642, 9.19, 'Europe/Rome', 'IT'], ['Paris', 'প্যারিস', 48.8566, 2.3522, 'Europe/Paris', 'FR'], ['Madrid', 'মাদ্রিদ', 40.4168, -3.7038, 'Europe/Madrid', 'ES'], ['Lisbon', 'লিসবন', 38.7223, -9.1393, 'Europe/Lisbon', 'PT'], ['Berlin', 'বার্লিন', 52.52, 13.405, 'Europe/Berlin', 'DE'], ['Athens', 'এথেন্স', 37.9838, 23.7275, 'Europe/Athens', 'GR'], ['Stockholm', 'স্টকহোম', 59.3293, 18.0686, 'Europe/Stockholm', 'SE'],
    ['New York', 'নিউইয়র্ক', 40.7128, -74.006, 'America/New_York', 'US'], ['Detroit', 'ডেট্রয়েট', 42.3314, -83.0458, 'America/Detroit', 'US'], ['Los Angeles', 'লস অ্যাঞ্জেলেস', 34.0522, -118.2437, 'America/Los_Angeles', 'US'], ['Toronto', 'টরন্টো', 43.6532, -79.3832, 'America/Toronto', 'CA'], ['Sydney', 'সিডনি', -33.8688, 151.2093, 'Australia/Sydney', 'AU'], ['Melbourne', 'মেলবোর্ন', -37.8136, 144.9631, 'Australia/Melbourne', 'AU'], ['Auckland', 'অকল্যান্ড', -36.8485, 174.7633, 'Pacific/Auckland', 'NZ'], ['Johannesburg', 'জোহানেসবার্গ', -26.2041, 28.0473, 'Africa/Johannesburg', 'ZA']
  ].map(function (p) { return { en: p[0], bn: p[1], lat: p[2], lon: p[3], tz: p[4], cc: p[5] }; }));
  function defMethod(cc, tz) { if (['SA', 'AE', 'QA', 'KW', 'OM', 'BH'].indexOf(cc) >= 0) return 'makkah'; if (cc === 'US' || cc === 'CA' || /^America\//.test(tz || '')) return 'isna'; if (/^Europe\//.test(tz || '') || cc === 'AU' || cc === 'NZ' || cc === 'ZA') return 'mwl'; return 'karachi'; }

  // ---------- settings ----------
  var KEY = 'ql-prayer';
  function load() {
    var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s) {
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
      var p = PLACES.filter(function (x) { return x.tz === tz; })[0] || PLACES[0];
      s = { en: p.en, bn: p.bn, lat: p.lat, lon: p.lon, tz: p.tz, cc: p.cc, guess: true };
    }
    if (!s.method) s.method = defMethod(s.cc, s.tz);
    if (!s.asr) s.asr = s.cc === 'BD' || s.cc === 'IN' || s.cc === 'PK' ? 2 : (s.method === 'karachi' ? 2 : 1);
    if (s.hadj === undefined) s.hadj = s.cc === 'BD' ? -1 : 0;
    return s;
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- language helpers ----------
  var bn = function () { return (document.documentElement.lang || 'en') === 'bn'; };
  var BND = '০১২৩৪৫৬৭৮৯';
  var num = function (x) { return bn() ? String(x).replace(/\d/g, function (d) { return BND[d]; }) : String(x); };
  function fmt(d) {
    try { var s = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: S.tz }).format(d); return bn() ? num(s.replace('AM', '').replace('PM', '').trim()) : s; } catch (e) { return '--'; }
  }
  function ampmBn(d) { var h = Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: S.tz }).format(d)); return h < 4 ? 'রাত' : h < 6 ? 'ভোর' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকাল' : h < 20 ? 'সন্ধ্যা' : 'রাত'; }
  var T = function (d) { return bn() ? ampmBn(d) + ' ' + fmt(d) : fmt(d); };
  function localYMD(date, tz) { var p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date).split('-'); return [Number(p[0]), Number(p[1]), Number(p[2])]; }
  function dayFor(date) { var y = localYMD(date, S.tz); return calc(y[0], y[1], y[2], S.lat, S.lon, S.method, S.asr); }

  // ---------- dates ----------
  var BMONTH = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  var BSEASON = ['গ্রীষ্মকাল', 'গ্রীষ্মকাল', 'বর্ষাকাল', 'বর্ষাকাল', 'শরৎকাল', 'শরৎকাল', 'হেমন্তকাল', 'হেমন্তকাল', 'শীতকাল', 'শীতকাল', 'বসন্তকাল', 'বসন্তকাল'];
  var HMONTH_BN = ['মুহাররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'];
  var HMONTH_EN = ['Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani", 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'];
  var WD_BN = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  var GM_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  function bangla(y, m, d) { // Bangladesh revised calendar (from 1426 BS): 1 Boishakh = 14 April
    var leap = function (Y) { return (Y % 4 === 0 && Y % 100 !== 0) || Y % 400 === 0; };
    var y0 = (m > 4 || (m === 4 && d >= 14)) ? y : y - 1;
    var diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y0, 3, 14)) / 864e5);
    var L = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap(y0 + 1) ? 30 : 29, 30], i = 0;
    while (diff >= L[i]) { diff -= L[i]; i++; }
    return { d: diff + 1, m: i, y: y0 - 593 };
  }
  function hijri(date) {
    try {
      var x = new Date(date.getTime() + (S.hadj || 0) * 864e5);
      var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: S.tz, day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(x);
      var g = function (t) { return Number((parts.filter(function (p) { return p.type === t; })[0] || {}).value); };
      var hd = g('day'), hm = g('month'), hy = g('year');
      if (!hd || !hm) return '';
      return bn() ? num(hd) + ' ' + HMONTH_BN[hm - 1] + ' ' + num(hy) + ' হিজরি' : hd + ' ' + HMONTH_EN[hm - 1] + ' ' + hy + ' AH';
    } catch (e) { return ''; }
  }
  function dates(now) {
    var y = localYMD(now, S.tz), wd = new Date(Date.UTC(y[0], y[1] - 1, y[2])).getUTCDay();
    var b = bangla(y[0], y[1], y[2]);
    return {
      en: bn() ? WD_BN[wd] + ', ' + num(y[2]) + ' ' + GM_BN[y[1] - 1] + ' ' + num(y[0]) : new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: S.tz }).format(now),
      bangla: num(b.d) + ' ' + (bn() ? BMONTH[b.m] : ['Boishakh','Joishtho','Asharh','Srabon','Bhadro','Ashwin','Kartik','Ogrohayon','Poush','Magh','Falgun','Choitro'][b.m]) + ' ' + num(b.y) + (bn() ? ' বঙ্গাব্দ · ' + BSEASON[b.m] : ' BS'),
      hijri: hijri(now)
    };
  }

  // ---------- schedule ----------
  var NAMES = { fajr: ['Fajr', 'ফজর'], dhuhr: ['Dhuhr', 'যোহর'], jumuah: ["Jumu'ah", 'জুমআ'], asr: ['Asr', 'আসর'], maghrib: ['Maghrib', 'মাগরিব'], isha: ['Isha', 'এশা'] };
  function schedule(now) {
    var t = dayFor(now), tm = dayFor(new Date(now.getTime() + 864e5)), ty = dayFor(new Date(now.getTime() - 864e5));
    var min = function (d, m) { return new Date(d.getTime() + m * 60e3); };
    var y = localYMD(now, S.tz), fri = new Date(Date.UTC(y[0], y[1] - 1, y[2])).getUTCDay() === 5;
    var nightStart = t.set, nightLen = tm.fajr - t.set;
    var w = [
      { k: 'fajr', s: t.fajr, e: t.rise },
      { k: fri ? 'jumuah' : 'dhuhr', s: t.dhuhr, e: t.asr },
      { k: 'asr', s: t.asr, e: min(t.set, -1) },
      { k: 'maghrib', s: min(t.set, 1), e: t.isha },
      { k: 'isha', s: t.isha, e: min(tm.fajr, -1) }
    ];
    var extra = [
      { k: 'sehri', en: 'Sehri ends', bn: 'সাহরির শেষ সময়', s: min(t.fajr, -1) },
      { k: 'iftar', en: 'Iftar', bn: 'ইফতার', s: min(t.set, 1) },
      { k: 'rise', en: 'Sunrise', bn: 'সূর্যোদয়', s: t.rise },
      { k: 'ishraq', en: 'Ishraq begins', bn: 'ইশরাক শুরু', s: min(t.rise, 15) },
      { k: 'chasht', en: 'Chasht (Duha) begins', bn: 'চাশত শুরু', s: new Date(t.rise.getTime() + (t.dhuhr - t.rise) / 4) },
      { k: 'set', en: 'Sunset', bn: 'সূর্যাস্ত', s: t.set },
      { k: 'tahajjud', en: 'Tahajjud (last third of night)', bn: 'তাহাজ্জুদ (রাতের শেষ তৃতীয়াংশ)', s: new Date(nightStart.getTime() + nightLen * 2 / 3), e: min(tm.fajr, -1) }
    ];
    var forbidden = [
      { en: 'Sunrise', bn: 'সূর্যোদয়ের সময়', s: t.rise, e: min(t.rise, 15) },
      { en: 'Zawal (midday)', bn: 'জাওয়াল (ঠিক দুপুর)', s: min(t.dhuhr, -8), e: min(t.dhuhr, -1) },
      { en: 'Before sunset', bn: 'সূর্যাস্তের আগে', s: min(t.set, -15), e: t.set }
    ];
    // which prayer is now, and which is next
    var all = w.map(function (x) { return x; });
    var prevIsha = { k: 'isha', s: ty.isha, e: min(t.fajr, -1) };
    var current = null, next = null;
    if (now < t.fajr) { current = now >= prevIsha.s ? prevIsha : null; next = w[0]; }
    else {
      for (var i = 0; i < all.length; i++) { if (now >= all[i].s && now <= all[i].e) current = all[i]; if (!next && now < all[i].s) next = all[i]; }
      if (!next) next = { k: 'fajr', s: tm.fajr, e: tm.rise, tomorrow: true };
    }
    return { w: w, extra: extra, forbidden: forbidden, current: current, next: next, fri: fri };
  }
  function left(ms) { var m = Math.max(0, Math.round(ms / 60e3)), h = Math.floor(m / 60); m = m % 60; return bn() ? (h ? num(h) + ' ঘণ্টা ' : '') + num(m) + ' মিনিট' : (h ? h + 'h ' : '') + m + 'm'; }
  var nm = function (k) { var n = NAMES[k]; return n ? (bn() ? n[1] : n[0]) : k; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var place = function () { return bn() ? (S.bn || S.en) : S.en; };

  // ---------- render ----------
  function render() {
    var box = document.getElementById('salatBox'), chip = document.getElementById('ptChip'), now = new Date();
    var sc; try { sc = schedule(now); } catch (e) { return; }
    var nx = sc.next, B = bn();
    if (chip) chip.innerHTML = '<span class="pdot"></span><b>' + esc(nm(nx.k)) + '</b> ' + esc(fmt(nx.s)) + '<small>' + (B ? 'আর ' : 'in ') + left(nx.s - now) + '</small>';
    if (!box) return;
    var dt = dates(now);
    var ring = sc.current ? Math.min(100, Math.max(0, (now - sc.current.s) / (sc.current.e - sc.current.s) * 100)) : 0;
    box.innerHTML =
      '<div class="pt-side">' +
        '<button class="pt-loc" type="button" id="ptLoc"><svg class="i"><use href="#map-pin"/></svg><span>' + esc(place()) + '</span><em>' + (B ? 'বদলান' : 'Change') + '</em></button>' +
        '<div class="pt-dates"><b>' + esc(dt.en) + '</b><span>' + esc(dt.bangla) + '</span><span>' + esc(dt.hijri) + '</span></div>' +
        '<div class="pt-next"><div class="pt-ring" style="--p:' + ring.toFixed(1) + '"><div><small>' + (sc.current ? (B ? 'এখন চলছে' : 'Now') : (B ? 'পরের নামাজ' : 'Next')) + '</small><b>' + esc(nm(sc.current ? sc.current.k : nx.k)) + '</b>' + (sc.current ? '<span>' + (B ? 'শেষ হবে ' : 'ends ') + esc(fmt(sc.current.e)) + '</span>' : '') + '</div></div>' +
          '<p>' + (B ? 'পরের নামাজ <b>' + esc(nm(nx.k)) + '</b> ' + esc(T(nx.s)) + ', আর <b>' + left(nx.s - now) + '</b>' : 'Next: <b>' + esc(nm(nx.k)) + '</b> at ' + esc(fmt(nx.s)) + ', in <b>' + left(nx.s - now) + '</b>') + '</p></div>' +
        '<div class="pt-fast"><div><small>' + (B ? 'সাহরির শেষ' : 'Sehri ends') + '</small><b>' + esc(fmt(sc.extra[0].s)) + '</b></div><div><small>' + (B ? 'ইফতার' : 'Iftar') + '</small><b>' + esc(fmt(sc.extra[1].s)) + '</b></div></div>' +
      '</div>' +
      '<div class="pt-main">' +
        '<div class="pt-grid">' + sc.w.map(function (x) {
          var on = sc.current && sc.current.k === x.k && sc.current.s.getTime() === x.s.getTime(), isNext = !sc.current && nx.k === x.k && nx.s.getTime() === x.s.getTime();
          return '<div class="pt-w' + (on ? ' on' : '') + (isNext ? ' nx' : '') + '"><span class="pt-n">' + esc(nm(x.k)) + (on ? '<em>' + (B ? 'চলছে' : 'Now') + '</em>' : '') + '</span><b>' + esc(fmt(x.s)) + '</b><small>' + (B ? 'শেষ ' : 'ends ') + esc(fmt(x.e)) + '</small></div>';
        }).join('') + '</div>' +
        '<div class="pt-extra">' + sc.extra.slice(2).map(function (x) { return '<div><small>' + esc(B ? x.bn : x.en) + '</small><b>' + esc(fmt(x.s)) + (x.e ? ' – ' + esc(fmt(x.e)) : '') + '</b></div>'; }).join('') + '</div>' +
        '<div class="pt-forb"><b>' + (B ? 'নামাজের নিষিদ্ধ সময়' : 'Times when prayer is not allowed') + '</b><div>' + sc.forbidden.map(function (x) { return '<span>' + esc(B ? x.bn : x.en) + ': ' + esc(fmt(x.s)) + ' – ' + esc(fmt(x.e)) + '</span>'; }).join('') + '</div></div>' +
        '<p class="pt-note">' + (B ? 'হিসাব পদ্ধতি: ' + esc(METHODS[S.method].bn) + ', আসর ' + (S.asr === 2 ? 'হানাফি' : 'শাফেয়ি') + ' মতে। স্থানীয় মসজিদের সময়ের সাথে ১-২ মিনিট পার্থক্য হতে পারে; সাহরি ও ইফতারে সতর্কতার জন্য কয়েক মিনিট আগে-পরে করুন।' : 'Method: ' + esc(METHODS[S.method].en) + ', Asr ' + (S.asr === 2 ? 'Hanafi' : 'Shafi\'i') + '. Times may differ from your local mosque by 1-2 minutes; keep a few minutes\' margin for sehri and iftar.') + ' <button type="button" class="pt-set" id="ptSet">' + (B ? 'সেটিংস' : 'Settings') + '</button></p>' +
      '</div>';
  }

  // ---------- location picker ----------
  function picker() {
    var B = bn(), old = document.getElementById('ptModal'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'pt-modal'; m.id = 'ptModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="pt-mbox"><button class="pt-x" type="button" aria-label="Close">×</button><h3>' + (B ? 'আপনার এলাকা বেছে নিন' : 'Choose your location') + '</h3>' +
      '<button type="button" class="pt-gps"><svg class="i"><use href="#map-pin"/></svg>' + (B ? 'আমার বর্তমান লোকেশন ব্যবহার করুন' : 'Use my current location') + '</button><p class="pt-gerr"></p>' +
      '<input type="search" class="pt-q" placeholder="' + (B ? 'জেলা বা শহরের নাম লিখুন...' : 'Type a district or city...') + '" autocomplete="off">' +
      '<div class="pt-list"></div>' +
      '<details class="pt-adv"><summary>' + (B ? 'হিসাবের সেটিংস' : 'Calculation settings') + '</summary>' +
        '<label>' + (B ? 'পদ্ধতি' : 'Method') + '<select class="pt-m">' + Object.keys(METHODS).map(function (k) { return '<option value="' + k + '"' + (S.method === k ? ' selected' : '') + '>' + esc(B ? METHODS[k].bn : METHODS[k].en) + '</option>'; }).join('') + '</select></label>' +
        '<label>' + (B ? 'আসর' : 'Asr') + '<select class="pt-a"><option value="2"' + (S.asr === 2 ? ' selected' : '') + '>' + (B ? 'হানাফি' : 'Hanafi') + '</option><option value="1"' + (S.asr === 1 ? ' selected' : '') + '>' + (B ? 'শাফেয়ি, মালেকি, হাম্বলি' : "Shafi'i, Maliki, Hanbali") + '</option></select></label>' +
        '<label>' + (B ? 'হিজরি তারিখ সমন্বয়' : 'Hijri date adjustment') + '<select class="pt-h">' + [-2, -1, 0, 1, 2].map(function (v) { return '<option value="' + v + '"' + ((S.hadj || 0) === v ? ' selected' : '') + '>' + (v > 0 ? '+' : '') + num(v) + (B ? ' দিন' : ' day') + '</option>'; }).join('') + '</select></label>' +
      '</details></div>';
    document.body.appendChild(m); document.body.classList.add('mopen');
    var close = function () { m.remove(); document.body.classList.remove('mopen'); };
    var list = m.querySelector('.pt-list'), q = m.querySelector('.pt-q');
    var draw = function () {
      var v = q.value.trim().toLowerCase();
      var arr = PLACES.filter(function (p) { return !v || p.en.toLowerCase().indexOf(v) >= 0 || p.bn.indexOf(v) >= 0; });
      list.innerHTML = arr.slice(0, 80).map(function (p) { var i = PLACES.indexOf(p); return '<button type="button" data-i="' + i + '"' + (p.en === S.en ? ' class="on"' : '') + '><b>' + esc(B ? p.bn : p.en) + '</b><small>' + esc(p.cc === 'BD' ? (B ? 'বাংলাদেশ' : 'Bangladesh') : p.tz.split('/').pop().replace(/_/g, ' ')) + '</small></button>'; }).join('') || '<p>' + (B ? 'কিছু পাওয়া যায়নি' : 'Nothing found') + '</p>';
    };
    draw(); q.addEventListener('input', draw); setTimeout(function () { q.focus(); }, 50);
    var keep = function () { return { method: S.method, asr: S.asr, hadj: S.hadj }; };
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]'); if (!b) return;
      var p = PLACES[Number(b.dataset.i)];
      S = { en: p.en, bn: p.bn, lat: p.lat, lon: p.lon, tz: p.tz, cc: p.cc };
      S.method = defMethod(p.cc, p.tz); S.asr = p.cc === 'BD' || p.cc === 'IN' ? 2 : (S.method === 'karachi' ? 2 : 1); S.hadj = p.cc === 'BD' ? -1 : 0;
      save(); close(); render();
    });
    m.querySelector('.pt-gps').addEventListener('click', function () {
      var err = m.querySelector('.pt-gerr');
      if (!navigator.geolocation) { err.textContent = B ? 'এই ব্রাউজারে লোকেশন পাওয়া যাচ্ছে না।' : 'Location is not available in this browser.'; return; }
      err.textContent = B ? 'লোকেশন খোঁজা হচ্ছে...' : 'Finding your location...';
      navigator.geolocation.getCurrentPosition(function (pos) {
        var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
        var near = PLACES.slice().sort(function (a, b) { var da = Math.pow(a.lat - pos.coords.latitude, 2) + Math.pow(a.lon - pos.coords.longitude, 2), db = Math.pow(b.lat - pos.coords.latitude, 2) + Math.pow(b.lon - pos.coords.longitude, 2); return da - db; })[0];
        var k = keep();
        S = { en: (B ? 'My location' : 'My location') + (near ? ' (near ' + near.en + ')' : ''), bn: 'আমার লোকেশন' + (near ? ' (' + near.bn + '-এর কাছে)' : ''), lat: pos.coords.latitude, lon: pos.coords.longitude, tz: tz || (near && near.tz) || BD, cc: near ? near.cc : '' };
        S.method = defMethod(S.cc, S.tz); S.asr = S.cc === 'BD' || S.cc === 'IN' ? 2 : (S.method === 'karachi' ? 2 : k.asr || 1); S.hadj = S.cc === 'BD' ? -1 : 0;
        save(); close(); render();
      }, function () { err.textContent = B ? 'লোকেশনের অনুমতি পাওয়া যায়নি। তালিকা থেকে বেছে নিন।' : 'Location permission was not given. Please pick from the list.'; }, { timeout: 12000 });
    });
    m.querySelector('.pt-m').addEventListener('change', function (e) { S.method = e.target.value; save(); render(); });
    m.querySelector('.pt-a').addEventListener('change', function (e) { S.asr = Number(e.target.value); save(); render(); });
    m.querySelector('.pt-h').addEventListener('change', function (e) { S.hadj = Number(e.target.value); save(); render(); });
    m.querySelector('.pt-x').addEventListener('click', close);
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    document.addEventListener('keydown', function esc2(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc2); } });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('#ptLoc')) { picker(); }
    else if (e.target.closest('#ptSet')) { picker(); setTimeout(function () { var d = document.querySelector('#ptModal .pt-adv'); if (d) d.open = true; }, 30); }
  });
  try { new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (e) {}
  window.QL_PRAYER = { render: render, calc: calc, bangla: bangla, settings: function () { return S; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  setInterval(render, 30000);
})();
