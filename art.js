/* একাডেমির নিজস্ব ডিজাইন: খবরের বিষয় বুঝে ছবি বানায়। কোনো প্রাণীর ছবি নেই, বাইরের কোনো ছবি নেই।
   QL_ART(key, title, text) → ছবির ঠিকানা (SVG)। একই key-তে সবসময় একই ছবি। */
(function () {
  var PAL = [ // পটভূমি ১, পটভূমি ২, প্রধান রং, সোনালি, হালকা
    ['#06452c','#0b7a4b','#f7f3e3','#e0b415','#9fd8b9'], ['#10233f','#27548a','#f4f7ff','#f2c14e','#9db9e8'],
    ['#3b1f4a','#704787','#fbf3ff','#f0c75e','#cfaee0'], ['#5a1f24','#9a3b3b','#fff4ec','#f3c969','#eeb4a6'],
    ['#063f46','#0e7c86','#eefcfc','#ffd166','#9fdede'], ['#fdf6e3','#f3e3b3','#06452c','#b8860b','#0b7a4b'],
    ['#eaf6ef','#c9e8d6','#0b5d3b','#c79a10','#3f9b72'], ['#1d1d2b','#3a3a5c','#f5f3ea','#e8b84a','#a9a9cf'],
    ['#4a2c10','#8a5a24','#fff6e8','#ffd27a','#e4bd8c'], ['#fff1ea','#ffd9c7','#6a2b1c','#c9821f','#a8563f'],
    ['#00363a','#006a4e','#fffbea','#ffcc33','#7fd1ae'], ['#eef2ff','#d5defa','#1e2f63','#b7791f','#4c63a8']
  ];
  function n(v) { return Math.round(v * 10) / 10; }
  function path(d, f, extra) { return '<path d="' + d + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function rect(x, y, w, h, f, r) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + (r || 0) + '" fill="' + f + '"/>'; }
  function circ(x, y, r, f, extra) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function g(x, y, s, inner) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s * 100) / 100 + ')">' + inner + '</g>'; }
  function line(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function star(x, y, r, f) { var d = ''; for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, k = i % 2 ? r * .55 : r; d += (i ? 'L' : 'M') + n(x + k * Math.cos(a)) + ' ' + n(y + k * Math.sin(a)); } return path(d + 'Z', f); }

  // প্রতিটি নকশা (০,০) কেন্দ্রে, প্রায় ২০০×২০০ মাপে
  var M = {
    moon: function (p) { return path('M30 -92A95 95 0 1 0 92 40A76 76 0 1 1 30 -92Z', p[3]) + star(48, -18, 24, p[2]); },
    lantern: function (p) { return line('M0 -110V-78', p[3], 5) + path('M-30 -78H30L18 -60H-18Z', p[3]) + path('M-18 -60L-46 -20L-30 55H30L46 -20L18 -60Z', p[3]) + path('M-12 -46L-30 -18L-18 44H18L30 -18L12 -46Z', p[4], 'opacity=".9"') + line('M0 -46V44M-30 -18H30', p[3], 4) + path('M-30 55H30L18 76H-18Z', p[3]) + circ(0, 90, 7, p[3]); },
    mosque: function (p) { return rect(-92, 5, 184, 75, p[2]) + path('M-55 8C-55 -34 -18 -42 0 -72C18 -42 55 -34 55 8Z', p[3]) + line('M0 -72V-94', p[3], 5) + circ(0, -98, 6, p[3]) + rect(-118, -55, 22, 135, p[2]) + rect(96, -55, 22, 135, p[2]) + path('M-120 -55L-107 -88L-94 -55Z', p[3]) + path('M94 -55L107 -88L120 -55Z', p[3]) + path('M-18 80V46C-18 30 -8 24 0 16C8 24 18 30 18 46V80Z', p[1]) + [-62, 62].map(function (x) { return path('M' + (x - 11) + ' 62V40Q' + x + ' 20 ' + (x + 11) + ' 40V62Z', p[1]); }).join(''); },
    quran: function (p) { return line('M-70 88L45 18M70 88L-45 18', p[3], 14) + path('M0 -26C-30 -52 -76 -54 -112 -40V34C-76 22 -30 24 0 48C30 24 76 22 112 34V-40C76 -54 30 -52 0 -26Z', p[3]) + path('M-4 -20C-32 -42 -70 -44 -102 -33V23C-70 14 -32 17 -4 37ZM4 -20C32 -42 70 -44 102 -33V23C70 14 32 17 4 37Z', p[2]) + [-18, -3, 12].map(function (y) { return line('M-86 ' + y + 'Q-52 ' + (y - 8) + ' -18 ' + (y + 6) + 'M86 ' + y + 'Q52 ' + (y - 8) + ' 18 ' + (y + 6), p[1], 3); }).join('') + [-50, 0, 50].map(function (x, i) { return star(x, -76 - (i == 1 ? 16 : 0), i == 1 ? 12 : 8, p[3]); }).join(''); },
    beads: function (p) { var o = ''; for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2; o += circ(72 * Math.cos(a), 62 * Math.sin(a) - 22, 10, i % 9 ? p[2] : p[3]); } return o + line('M0 40V66', p[3], 5) + path('M0 60L-16 102H16Z', p[3]); },
    dates: function (p) { var o = ''; [[-42, -6, -20], [-14, -22, 12], [20, -10, -8], [46, 2, 24], [2, 6, 4], [-22, 8, 30]].forEach(function (d) { o += '<ellipse cx="' + d[0] + '" cy="' + d[1] + '" rx="15" ry="27" transform="rotate(' + d[2] + ' ' + d[0] + ' ' + d[1] + ')" fill="#7a3f17" stroke="' + p[3] + '" stroke-width="2"/>'; }); return o + path('M-92 8H92C86 52 48 74 0 74S-86 52 -92 8Z', p[3]) + line('M-70 32H70', p[1], 5) + rect(-30, 72, 60, 10, p[3], 4); },
    kaaba: function (p) { return path('M-78 -52L0 -78L78 -52V58L0 88L-78 58Z', '#14120f') + path('M-78 -52L0 -26L78 -52L0 -78Z', '#34302a') + path('M-78 -24L0 2L78 -24V-6L0 20L-78 -6Z', p[3]) + path('M16 78V36L44 26V68Z', p[3]) + line('M0 -26V88', '#34302a', 3); },
    tents: function (p) { var t = function (x, y, s) { return g(x, y, s, path('M0 -70C-14 -34 -44 -12 -66 44H66C44 -12 14 -34 0 -70Z', p[2]) + path('M0 -4L-18 44H18Z', p[1]) + line('M0 -70V-88', p[3], 5)); }; return t(-62, 12, .8) + t(62, 12, .8) + t(0, 16, 1.15) + line('M-120 68H120', p[3], 6); },
    mountain: function (p) { return circ(58, -48, 30, p[3]) + path('M-125 70L-40 -50L10 20L40 -14L125 70Z', p[2]) + path('M-40 -50L-18 -18L-34 -24L-46 -10L-62 -18Z', p[4]) + line('M-125 74H125', p[3], 6); },
    books: function (p) { return [[-78, 44, 156, p[3]], [-66, 14, 140, p[2]], [-84, -16, 150, p[4]]].map(function (b) { return rect(b[0], b[1], b[2], 28, b[3], 5) + rect(b[0] + 16, b[1] + 6, 6, 16, p[1]) + rect(b[0] + b[2] - 22, b[1] + 6, 6, 16, p[1]); }).join('') + path('M0 -88L58 -62L0 -36L-58 -62Z', p[2]) + path('M-30 -50V-28Q0 -12 30 -28V-50L0 -36Z', p[3]) + line('M50 -60V-26', p[3], 4) + circ(50, -22, 6, p[3]); },
    desk: function (p) { return rect(-92, -56, 184, 116, p[2], 12) + rect(-80, -44, 160, 92, p[1], 6) + path('M-112 60H112L100 76H-100Z', p[2]) + path('M-14 -22L24 2L-14 26Z', p[3]) + circ(62, -26, 7, p[3]); },
    pen: function (p) { return rect(-72, -70, 112, 148, p[2], 10) + [-40, -14, 12, 38].map(function (y) { return line('M-52 ' + y + 'H14', p[1], 7); }).join('') + g(48, 6, 1, '<g transform="rotate(35)">' + rect(-11, -80, 22, 118, p[3], 6) + path('M-11 38L0 66L11 38Z', p[3]) + rect(-11, -62, 22, 8, p[1]) + '</g>'); },
    horn: function (p) { return path('M-80 -20H-36L48 -66V66L-36 20H-80Q-92 20 -92 8V-8Q-92 -20 -80 -20Z', p[3]) + rect(48, -74, 16, 148, p[2], 8) + path('M-62 20L-46 78H-20L-34 20Z', p[2]) + line('M82 -34Q104 0 82 34M100 -54Q136 0 100 54', p[2], 8); },
    calendar: function (p) { var o = rect(-82, -66, 164, 142, p[2], 14) + rect(-82, -66, 164, 38, p[3], 14) + rect(-82, -42, 164, 14, p[3]) + rect(-52, -82, 12, 32, p[4], 6) + rect(40, -82, 12, 32, p[4], 6); for (var i = 0; i < 12; i++) o += rect(-64 + (i % 4) * 36, -14 + Math.floor(i / 4) * 28, 20, 18, i == 6 ? p[3] : p[1], 4); return o; },
    gift: function (p) { return rect(-70, -12, 140, 90, p[2], 8) + rect(-82, -38, 164, 30, p[4], 6) + rect(-12, -38, 24, 116, p[3]) + line('M0 -40C-22 -86 -66 -70 -44 -48Q-28 -38 0 -40C22 -86 66 -70 44 -48Q28 -38 0 -40', p[3], 10); },
    bell: function (p) { return path('M-66 42C-42 22 -56 -66 0 -68C56 -66 42 22 66 42Z', p[3]) + rect(-76, 40, 152, 14, p[2], 7) + circ(0, 68, 13, p[2]) + circ(0, -76, 10, p[2]) + line('M-86 -34Q-102 -6 -90 20M86 -34Q102 -6 90 20', p[2], 7); },
    sunrise: function (p) { var o = ''; for (var i = 0; i <= 8; i++) { var a = Math.PI + i * Math.PI / 8; o += line('M' + n(72 * Math.cos(a)) + ' ' + n(30 + 72 * Math.sin(a)) + 'L' + n(104 * Math.cos(a)) + ' ' + n(30 + 104 * Math.sin(a)), p[3], 8); } return o + path('M-56 30A56 56 0 0 1 56 30Z', p[3]) + line('M-118 34H118M-82 54H82M-46 74H46', p[2], 8); },
    palm: function (p) { var leaf = ''; [[-80, -20], [-58, -64], [0, -84], [58, -64], [80, -20]].forEach(function (l) { leaf += path('M0 -26Q' + n(l[0] * .5 - 8) + ' ' + n(l[1] - 10) + ' ' + l[0] + ' ' + l[1] + 'Q' + n(l[0] * .4 + 8) + ' ' + n(l[1] + 14) + ' 0 -26Z', p[4]); }); return path('M-10 80Q4 30 -6 -26H8Q20 30 12 80Z', p[3]) + leaf + circ(-8, -20, 8, p[3]) + circ(10, -18, 8, p[3]) + line('M-80 82H80', p[2], 7); },
    lamp: function (p) { return path('M-70 10Q-50 60 10 60Q64 58 76 20L112 2Q84 -2 60 10H-50Q-56 -8 -82 -10Q-98 -8 -92 8Q-84 20 -70 10Z', p[3]) + rect(-30, 58, 60, 16, p[2], 6) + path('M110 -2C90 -20 104 -44 112 -62C122 -40 136 -20 110 -2Z', p[2]) + circ(111, -18, 8, p[3]); },
    flower: function (p) { var o = ''; for (var i = 0; i < 8; i++) o += '<ellipse cx="0" cy="-48" rx="24" ry="44" transform="rotate(' + i * 45 + ')" fill="' + (i % 2 ? p[2] : p[4]) + '"/>'; return o + circ(0, 0, 28, p[3]) + star(0, 0, 16, p[1]); }
  };

  // বিষয় → কোন শব্দ থাকলে, আর কোন কোন নকশা (উপরেরটা আগে মেলানো হয়)
  var TOPICS = [
    [/নববর্ষ|নতুন বছর|new year|welcome to 20/i, ['sunrise', 'moon', 'calendar', 'mountain', 'flower', 'mosque']],
    [/ঈদুল আযহা|ঈদুল আজহা|adha|কুরবানি|কোরবানি/i, ['kaaba', 'mosque', 'moon', 'tents', 'mountain', 'flower']],
    [/ঈদ|\beid\b/i, ['moon', 'gift', 'mosque', 'flower', 'lantern', 'dates']],
    [/যিলহজ|জিলহজ|হজ|হজ্জ|\bhajj\b|dhul hijjah|আরাফা/i, ['kaaba', 'tents', 'mountain', 'mosque', 'moon']],
    [/আশুরা|মুহাররম|মহররম|ashura|muharram/i, ['moon', 'mountain', 'dates', 'beads', 'sunrise']],
    [/রজব|শাবান|প্রস্তুতি|rajab|shaban|prepar/i, ['moon', 'lantern', 'calendar', 'quran', 'lamp']],
    [/রমজান|রমযান|রোজা|ইফতার|সাহরি|ramadan|ramzan|fasting/i, ['lantern', 'moon', 'dates', 'quran', 'lamp', 'mosque']],
    [/ভর্তি|ব্যাচ|কোর্স|ফি\b|ক্লাস শুরু|admission|batch|course|enrol|offer|অফার|ফ্রি/i, ['books', 'desk', 'pen', 'quran', 'calendar', 'gift']],
    [/কুরআন|কোরআন|তিলাওয়াত|তাজবীদ|তাজওয়িদ|হিফজ|নাজেরা|কায়দা|সূরা|qur|tajw|hifz|qaida/i, ['quran', 'lamp', 'books', 'flower', 'moon']],
    [/দোয়া|যিকির|নামাজ|সালাত|জুমা|dua|dhikr|salah|prayer|jumu/i, ['beads', 'mosque', 'lamp', 'sunrise', 'quran']],
    [/ক্লাস|শিক্ষক|পরীক্ষা|ফলাফল|class|teacher|exam|result|seminar|সেমিনার/i, ['desk', 'books', 'pen', 'calendar', 'horn']],
    [/ছুটি|দিবস|holiday|\bday\b/i, ['calendar', 'palm', 'mountain', 'sunrise', 'flower']],
    [null, ['horn', 'bell', 'mosque', 'calendar', 'quran', 'flower', 'lantern', 'palm']]
  ];
  function topicOf(t) { for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i][0] && TOPICS[i][0].test(t)) return i; return -1; }

  function backdrop(p, kind, rnd) {
    var o = '<defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></linearGradient></defs><rect width="800" height="450" fill="url(#b)"/><g opacity=".16">';
    var x, y, i;
    if (kind === 0) for (i = 0; i < 26; i++) o += star(rnd() * 800, rnd() * 450, 4 + rnd() * 12, p[2]);
    else if (kind === 1) for (x = 20; x < 800; x += 46) for (y = 20; y < 450; y += 46) o += circ(x, y, 3.5, p[2]);
    else if (kind === 2) for (x = 40; x < 840; x += 100) for (y = 30; y < 480; y += 100) o += '<g stroke="' + p[2] + '" stroke-width="2" fill="none"><rect x="' + (x - 24) + '" y="' + (y - 24) + '" width="48" height="48"/><rect x="' + (x - 24) + '" y="' + (y - 24) + '" width="48" height="48" transform="rotate(45 ' + x + ' ' + y + ')"/></g>';
    else if (kind === 3) for (x = -20; x < 800; x += 120) o += line('M' + x + ' 450V150Q' + x + ' 70 ' + (x + 60) + ' 30Q' + (x + 120) + ' 70 ' + (x + 120) + ' 150V450', p[2], 3);
    else for (i = 1; i < 7; i++) o += '<circle cx="400" cy="225" r="' + i * 72 + '" fill="none" stroke="' + p[2] + '" stroke-width="2"/>';
    return o + '</g>';
  }

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  window.QL_ART = function (key, title, text) {
    var ti = topicOf(String(title || '')); if (ti < 0) ti = topicOf(String(text || '')); if (ti < 0) ti = TOPICS.length - 1;
    var seed = hash(String(key) + '|' + title), st = seed || 1;
    var rnd = function () { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
    for (var k = 0; k < 4; k++) rnd();
    var motifs = TOPICS[ti][1], pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var p = pick(PAL), main = pick(motifs), rest = motifs.filter(function (m) { return m !== main; }), a = pick(rest), b = pick(rest.filter(function (m) { return m !== a; }));
    var layout = Math.floor(rnd() * 6), kind = Math.floor(rnd() * 5), o = backdrop(p, kind, rnd);
    var draw = function (m, x, y, s) { return g(x, y, s, M[m](p)); };
    if (layout === 0) o += circ(400, 225, 175, p[2], 'opacity=".08"') + draw(main, 400, 232, 1.6);
    else if (layout === 1) o += draw(main, 270, 235, 1.6) + draw(a, 600, 150, .85) + draw(b, 610, 340, .6);
    else if (layout === 2) o += draw(main, 530, 235, 1.6) + draw(a, 200, 150, .85) + draw(b, 190, 340, .6);
    else if (layout === 3) o += draw(a, 150, 270, .85) + draw(main, 400, 225, 1.4) + draw(b, 650, 270, .85);
    else if (layout === 4) o += path('M215 450V200C215 100 330 80 400 22C470 80 585 100 585 200V450Z', p[2], 'opacity=".09"') + line('M215 450V200C215 100 330 80 400 22C470 80 585 100 585 200V450', p[3], 5) + draw(main, 400, 250, 1.35) + draw(a, 105, 110, .6) + draw(a, 695, 110, .6);
    else o += path('M0 380Q200 320 400 375T800 360V450H0Z', p[2], 'opacity=".14"') + draw(main, 400, 210, 1.5) + [90, 180, 620, 710].map(function (x) { return star(x, 60 + rnd() * 110, 8 + rnd() * 10, p[3]); }).join('');
    o += '<rect x="12" y="12" width="776" height="426" rx="18" fill="none" stroke="' + p[3] + '" stroke-width="2" opacity=".6"/>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">' + o + '</svg>');
  };
})();
