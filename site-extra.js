/* Qurani Life — extras: saved texts, home-page edit mode, WhatsApp submit option */
(function () {
  var API = (window.QL_CONFIG && window.QL_CONFIG.API_URL) || '';
  var WA_NO = '8801889012156';
  var curLang = function () { return document.documentElement.lang === 'bn' ? 'bn' : 'en'; };
  var bn = function () { return curLang() === 'bn'; };
  var SKIP = 'form, select, option, script, style, #langBtn, .modal, #cmodal, #courseGrid, #board, #teamGrid, #revGrid, #benefits, #slides, #dots, #clocks, .ql-edbar, #salatBox, #libGrid, #newsAdmin, .ticker, #ptChip, .ql-tkov';

  /* ---------- stable keys for every static text ---------- */
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return 'k' + (h >>> 0).toString(36); }
  var editable = [];
  var seen = {};
  document.querySelectorAll('[data-bn]').forEach(function (el) {
    if (el.closest(SKIP)) return;
    if (el.querySelector('[data-bn]')) return;
    var en = (el.dataset.en !== undefined ? el.dataset.en : el.innerHTML).trim();
    if (!en) return;
    var k = hash(en);
    if (seen[k]) { seen[k]++; k = k + '_' + seen[k]; } else seen[k] = 1;
    el.dataset.k = k;
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    editable.push(el);
  });

  function show(el) { el.innerHTML = bn() ? el.dataset.bn : el.dataset.en; }
  /* বদলানো লেখা ফোনে জমা রাখি, যাতে পরের বার পুরনো লেখা আর না ভাসে */
  var CK = 'ql-content';
  var readCache = function () { try { return JSON.parse(localStorage.getItem(CK) || '{}') || {}; } catch (e) { return {}; } };
  var writeCache = function (m) { try { localStorage.setItem(CK, JSON.stringify(m)); } catch (e) {} };
  window.QL_CONTENT_CACHE = { read: readCache, write: writeCache };
  editable.forEach(function (el) { el.qlOrig = { en: el.dataset.en, bn: el.dataset.bn }; });
  function applyContent(map) {
    if (!map || document.documentElement.classList.contains('ql-editing')) return;
    editable.forEach(function (el) {
      var o = map[el.dataset.k] || {};
      el.dataset.en = o.en || el.qlOrig.en;
      el.dataset.bn = o.bn || el.qlOrig.bn;
      show(el);
    });
  }
  var cached = readCache();
  if (Object.keys(cached).length) applyContent(cached);
  if (API) fetch(API + '?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
    if (!d.content) return;
    writeCache(d.content); applyContent(d.content);
  }).catch(function () {});

  /* ---------- helpers ---------- */
  function post(data) {
    var b = new URLSearchParams();
    Object.keys(data).forEach(function (k) { b.append(k, data[k]); });
    return fetch(API, { method: 'POST', body: b }).then(function (r) { return r.json(); });
  }
  function toast(msg, ok) {
    var t = document.createElement('div');
    t.className = 'ql-toast' + (ok === false ? ' bad' : '');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('in'); }, 20);
    setTimeout(function () { t.classList.remove('in'); setTimeout(function () { t.remove(); }, 400); }, 4200);
  }
  function clean(html) {
    var d = document.createElement('div'); d.innerHTML = html;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 1) {
          var tag = c.tagName.toLowerCase();
          if (['br', 'b', 'strong', 'em', 'i', 'span', 'small'].indexOf(tag) < 0) {
            walk(c);
            while (c.firstChild) n.insertBefore(c.firstChild, c);
            n.removeChild(c);
            return;
          }
          Array.prototype.slice.call(c.attributes).forEach(function (a) { if (a.name !== 'class') c.removeAttribute(a.name); });
          walk(c);
        }
      });
    })(d);
    return d.innerHTML.replace(/&nbsp;/g, ' ').trim();
  }

  var css = document.createElement('style');
  css.textContent = [
    '.ql-toast{position:fixed;left:50%;bottom:90px;transform:translate(-50%,20px);opacity:0;z-index:9999;background:#00552C;color:#fff;padding:12px 18px;border-radius:14px;font:600 15px/1.5 "Hind Siliguri",Manrope,sans-serif;box-shadow:0 18px 40px -14px rgba(0,0,0,.5);max-width:min(92vw,520px);text-align:center;transition:.35s}',
    '.ql-toast.in{opacity:1;transform:translate(-50%,0)}.ql-toast.bad{background:#B23A2E}',
    '.two-opt{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:6px}.two-opt .or{color:var(--muted);font-weight:700;font-size:14px}',
    '.b-wa{background:#25D366;color:#fff;border:0;display:inline-flex;gap:8px;align-items:center;cursor:pointer}.b-wa:hover{filter:brightness(.95)}.b-wa svg{width:18px;height:18px}',
    'html.ql-editing [data-k]{outline:2px dashed #E0B415!important;outline-offset:3px;cursor:text;border-radius:4px}',
    'html.ql-editing [data-k]:hover{background:rgba(224,180,21,.12)}html.ql-editing [data-k]:focus{outline:2px solid #00703A!important;background:#fff;color:#111}',
    'html.ql-editing [data-k].dirty{outline-color:#00703A!important}',
    '.ql-edbar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9998;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;background:#0d1712;color:#fff;padding:10px 12px;border-radius:16px;box-shadow:0 20px 40px -12px rgba(0,0,0,.6);border:1px solid rgba(224,180,21,.6);font:600 14px "Hind Siliguri",Manrope,sans-serif;max-width:96vw}',
    '.ql-edbar .tk{background:#E0B415;color:#1d1600}.ql-tkedit{cursor:pointer;outline:2px dashed #E0B415;outline-offset:-3px}',
    '.ql-tkov{position:fixed;inset:0;z-index:9999;background:rgba(5,20,12,.6);display:grid;place-items:center;padding:14px;font-family:"Hind Siliguri",Manrope,sans-serif}',
    '.ql-tkbox{background:#fff;color:#16211b;width:min(720px,100%);max-height:88vh;overflow:auto;border-radius:20px;padding:20px;box-shadow:0 30px 80px -20px rgba(0,0,0,.6)}.ql-tkbox h3{margin:0 0 4px}.ql-tkbox p{margin:0 0 12px;color:#5e6b63;font-size:14px}',
    '.ql-tkrow{display:grid;grid-template-columns:24px 1fr 1fr 34px 34px;gap:6px;align-items:center;margin-bottom:6px}.ql-tkrow span{font-weight:800;color:#00703A}.ql-tkrow input{padding:9px 10px;border:1.5px solid #e2e9e3;border-radius:10px;font:inherit;min-width:0}.ql-tkrow button{border:0;border-radius:10px;height:36px;cursor:pointer;background:#f1f5f2;font-weight:800}',
    '@media(max-width:560px){.ql-tkrow{grid-template-columns:22px 1fr 34px 34px}.ql-tkrow input[data-f=en]{grid-column:2/3;grid-row:2}}',
    '.ql-tkacts{display:flex;gap:8px;margin-top:12px}.ql-tkacts button{border:0;border-radius:999px;padding:9px 16px;font-weight:700;font-size:14px;font-family:inherit;cursor:pointer;background:#f1f5f2}.ql-tkacts .ok{background:#00703A;color:#fff}.ql-tkacts .add{background:#FFF6D6;color:#8a6a00}',
    '.ql-edbar button{border:0;border-radius:10px;padding:8px 14px;font:700 14px "Hind Siliguri",Manrope,sans-serif;cursor:pointer}',
    '.ql-edbar .sv{background:#E0B415;color:#1b1400}.ql-edbar .lg{background:#1f3a2c;color:#fff}.ql-edbar .ex{background:transparent;color:#ccc;border:1px solid #555}',
    '.ql-edbar .ct{color:#F2C832}',
    '.ql-editbtn{position:fixed;left:16px;bottom:16px;z-index:9997;background:#E0B415;color:#1b1400;border:0;border-radius:999px;padding:10px 16px;font:800 14px "Hind Siliguri",Manrope,sans-serif;box-shadow:0 12px 26px -10px rgba(0,0,0,.5);cursor:pointer}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- two ways to send forms: online or WhatsApp ---------- */
  var waIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
  document.querySelectorAll('form[data-form]').forEach(function (f) {
    var sub = f.querySelector('button[type=submit]');
    if (!sub || f.querySelector('.b-wa')) return;
    var wrap = document.createElement('div');
    wrap.className = 'two-opt';
    sub.parentNode.insertBefore(wrap, sub);
    wrap.appendChild(sub);
    var or = document.createElement('span');
    or.className = 'or'; or.setAttribute('data-bn', 'অথবা'); or.dataset.en = 'or'; or.textContent = bn() ? 'অথবা' : 'or';
    var wa = document.createElement('button');
    wa.type = 'button'; wa.className = 'btn b-wa';
    wa.innerHTML = waIcon + '<span data-bn="WhatsApp-এ পাঠান">Send on WhatsApp</span>';
    var sp = wa.querySelector('span'); sp.dataset.en = 'Send on WhatsApp'; sp.textContent = bn() ? 'WhatsApp-এ পাঠান' : 'Send on WhatsApp';
    wrap.appendChild(or); wrap.appendChild(wa);
    wa.addEventListener('click', function () {
      try { if (typeof updTime === 'function') updTime(f); } catch (e) {}
      var bad = window.formBad ? window.formBad(f) : Array.prototype.slice.call(f.elements).find(function (el) { return el.willValidate && !el.checkValidity(); });
      var err = f.querySelector('.err');
      if (bad) {
        if (err) err.textContent = bad.type === 'tel' ? (bn() ? 'কান্ট্রি কোডসহ সঠিক WhatsApp নম্বর দিন।' : 'Please enter a valid WhatsApp number with country code.') : (bn() ? 'তারকা (*) চিহ্নিত সব ঘর পূরণ করুন।' : 'Please fill in all fields marked *.');
        bad.focus(); return;
      }
      if (err) err.textContent = '';
      var fd = window.formPairs ? window.formPairs(f) : Array.from(new FormData(f)), lines = [], data = { form: f.dataset.form, Language: curLang(), 'Sent via': 'WhatsApp' };
      fd.forEach(function (p) { var k = p[0], v = p[1]; if (String(v).trim()) { lines.push(k + ': ' + v); data[k] = v; } });
      var msg = (f.dataset.title || 'Qurani Life') + '\n\n' + lines.join('\n');
      window.open('https://wa.me/' + WA_NO + '?text=' + encodeURIComponent(msg), '_blank');
      if (API) post(data).catch(function () {});
      toast(bn() ? 'জাযাকাল্লাহু খাইরান! WhatsApp-এ বার্তাটি পাঠিয়ে দিন। আপনার তথ্য আমাদের কাছেও জমা হয়েছে।' : 'Jazakallahu khairan! Please press send in WhatsApp. Your details have also reached us.');
    });
  });

  /* ---------- home page edit mode (admin only) ---------- */
  var editing = false, bar = null, dirty = {};
  function getTok() { try { return localStorage.getItem('qlTok') || ''; } catch (e) { return ''; } }
  function setTok(t) { try { if (t) localStorage.setItem('qlTok', t); else localStorage.removeItem('qlTok'); } catch (e) {} }
  function canEdit(u) { return u && (u.role === 'superadmin' || (u.perms || []).indexOf('content') >= 0); }

  function capture() {
    var L = curLang();
    editable.forEach(function (el) {
      if (!el.classList.contains('dirty')) return;
      el.dataset[L] = clean(el.innerHTML);
      dirty[el.dataset.k] = el;
    });
  }
  function count() { var c = bar && bar.querySelector('.ct'); if (c) c.textContent = Object.keys(dirty).length + (bn() ? 'টি বদল' : ' changes'); }

  function startEdit() {
    editing = true;
    document.documentElement.classList.add('ql-editing');
    editable.forEach(function (el) {
      el.contentEditable = 'true';
      el.addEventListener('input', onInput);
    });
    bar = document.createElement('div');
    bar.className = 'ql-edbar';
    bar.innerHTML = '<span>✎ এডিট মোড: হলুদ দাগের লেখায় ক্লিক করে বদলান</span><span class="ct">0টি বদল</span><button class="lg" type="button">বাংলা / English</button><button class="sv" type="button">সেভ করুন</button><button class="ex" type="button">বের হন</button>';
    document.body.appendChild(bar);
    bar.querySelector('.lg').onclick = function () { capture(); document.getElementById('langBtn').click(); };
    bar.querySelector('.sv').onclick = save;
    var tb = document.createElement('button'); tb.type = 'button'; tb.className = 'tk'; tb.textContent = 'উপরের হলুদ লাইন এডিট';
    bar.insertBefore(tb, bar.querySelector('.sv')); tb.onclick = tickerEditor;
    var strip = document.querySelector('.ticker'); if (strip) { strip.classList.add('ql-tkedit'); strip.title = 'ক্লিক করে লাইনগুলো বদলান'; strip.addEventListener('click', tickerEditor); }
    bar.querySelector('.ex').onclick = function () {
      capture();
      if (Object.keys(dirty).length && !confirm('সেভ না করা বদলগুলো হারিয়ে যাবে। বের হবেন?')) return;
      location.hash = ''; location.reload();
    };
    toast('এডিট মোড চালু। লেখায় ক্লিক করে বদলান, তারপর "সেভ করুন" চাপুন।');
  }
  /* edit the moving yellow notice lines at the top */
  function tickerEditor() {
    var old = document.getElementById('qlTkEd'); if (old) old.remove();
    var rows = ((typeof TICK !== 'undefined' && TICK) || []).map(function (t) { return { en: t.en || '', bn: t.bn || '', show: 'YES' }; });
    if (!rows.length) rows.push({ en: '', bn: '', show: 'YES' });
    var ov = document.createElement('div'); ov.id = 'qlTkEd'; ov.className = 'ql-tkov';
    var esc = function (v) { return String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
    var draw = function () {
      ov.innerHTML = '<div class="ql-tkbox"><h3>উপরের হলুদ লাইনের লেখা</h3><p>প্রতিটি লাইন একটার পর একটা চলতে থাকবে। ইংরেজি ঘর খালি রাখলে বাংলাটাই দুই ভাষায় দেখাবে।</p>' +
        rows.map(function (r, i) { return '<div class="ql-tkrow" data-i="' + i + '"><span>' + (i + 1) + '</span><input data-f="bn" placeholder="বাংলা লেখা" value="' + esc(r.bn) + '"><input data-f="en" placeholder="English text" value="' + esc(r.en) + '"><button type="button" data-up="' + i + '" title="উপরে">↑</button><button type="button" data-del="' + i + '" title="মুছুন">✕</button></div>'; }).join('') +
        '<div class="ql-tkacts"><button type="button" class="add">+ নতুন লাইন</button><span style="flex:1"></span><button type="button" class="cn">বাতিল</button><button type="button" class="ok">সেভ করুন</button></div></div>';
    };
    var grab = function () { ov.querySelectorAll('.ql-tkrow').forEach(function (r) { var i = Number(r.dataset.i); rows[i].bn = r.querySelector('[data-f=bn]').value; rows[i].en = r.querySelector('[data-f=en]').value; }); };
    draw(); document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var t = e.target;
      if (t === ov || t.classList.contains('cn')) { ov.remove(); return; }
      if (t.classList.contains('add')) { grab(); rows.push({ en: '', bn: '', show: 'YES' }); draw(); return; }
      if (t.dataset.del !== undefined) { grab(); rows.splice(Number(t.dataset.del), 1); draw(); return; }
      if (t.dataset.up !== undefined) { grab(); var i = Number(t.dataset.up); if (i > 0) { var x = rows[i]; rows[i] = rows[i - 1]; rows[i - 1] = x; } draw(); return; }
      if (t.classList.contains('ok')) {
        grab();
        var items = rows.filter(function (r) { return (r.bn || r.en).trim(); }).map(function (r) { return { bn: r.bn.trim() || r.en.trim(), en: r.en.trim() || r.bn.trim(), show: 'YES' }; });
        t.disabled = true; t.textContent = 'সেভ হচ্ছে...';
        post({ action: 'tickerSave', token: getTok(), items: JSON.stringify(items) }).then(function (r) {
          if (r.ok) { toast('সেভ হয়েছে! উপরের লাইন আপডেট হয়ে গেছে।'); ov.remove(); try { window.TICK = items; if (typeof window.renderTicker === 'function') window.renderTicker(); } catch (x) {} setTimeout(function () { location.reload(); }, 900); }
          else { t.disabled = false; t.textContent = 'সেভ করুন'; toast('সেভ হয়নি: ' + (r.error === 'login required' ? 'আবার লগইন করুন' : r.error === 'not allowed' ? 'এই কাজের অনুমতি নেই' : r.error), false); }
        }).catch(function () { t.disabled = false; t.textContent = 'সেভ করুন'; toast('ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।', false); });
      }
    });
  }
  function onInput(e) { e.currentTarget.classList.add('dirty'); dirty[e.currentTarget.dataset.k] = e.currentTarget; count(); }
  function save() {
    capture();
    var items = Object.keys(dirty).map(function (k) { var el = dirty[k]; var o = el.qlOrig || {}; return { key: k, en: el.dataset.bn !== o.bn && el.dataset.en === o.en ? '' : el.dataset.en, bn: el.dataset.bn }; });
    if (!items.length) { toast('কোনো বদল নেই।'); return; }
    var b = bar.querySelector('.sv'); b.disabled = true; b.textContent = 'সেভ হচ্ছে...';
    post({ action: 'saveContent', token: getTok(), items: JSON.stringify(items) }).then(function (r) {
      b.disabled = false; b.textContent = 'সেভ করুন';
      if (r.ok) { var cc = readCache(); items.forEach(function (it) { cc[it.key] = { en: it.en, bn: it.bn }; }); writeCache(cc); dirty = {}; editable.forEach(function (el) { el.classList.remove('dirty'); }); count(); toast('সেভ হয়েছে! এখন থেকে সবাই নতুন লেখা দেখবে।'); }
      else toast('সেভ হয়নি: ' + (r.error === 'login required' ? 'আবার লগইন করুন' : r.error === 'not allowed' ? 'এই কাজের অনুমতি নেই' : r.error), false);
    }).catch(function () { b.disabled = false; b.textContent = 'সেভ করুন'; toast('ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।', false); });
  }
  document.addEventListener('click', function (e) {
    if (!editing) return;
    var a = e.target.closest('a,button');
    if (a && !a.closest('.ql-edbar') && a.querySelector && (a.matches('[data-k]') || a.querySelector('[data-k]') || a.closest('[data-k]'))) e.preventDefault();
  }, true);

  function tryEdit() {
    if (!API) { toast('Sheet-এর সংযোগ নেই।', false); return; }
    var t = getTok();
    var ask = function () {
      var u = prompt('Dashboard-এর username দিন'); if (!u) return;
      var p = prompt('পাসওয়ার্ড দিন'); if (!p) return;
      post({ action: 'login', username: u.trim(), password: p }).then(function (r) {
        if (!r.ok) { toast(r.error === 'locked' ? 'অনেকবার ভুল হয়েছে, পরে চেষ্টা করুন।' : 'Username বা পাসওয়ার্ড ভুল।', false); return; }
        setTok(r.token);
        if (canEdit(r.user)) startEdit(); else toast('লেখা বদলানোর অনুমতি আপনার নেই।', false);
      }).catch(function () { toast('ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।', false); });
    };
    if (!t) return ask();
    post({ action: 'me', token: t }).then(function (r) {
      if (r.ok && canEdit(r.user)) startEdit();
      else if (r.ok) toast('লেখা বদলানোর অনুমতি আপনার নেই।', false);
      else { setTok(''); ask(); }
    }).catch(function () { toast('ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।', false); });
  }
  if (location.hash === '#edit') setTimeout(tryEdit, 600);
  else if (getTok() && API) {
    post({ action: 'me', token: getTok() }).then(function (r) {
      if (!r.ok || !canEdit(r.user)) return;
      var eb = document.createElement('button');
      eb.className = 'ql-editbtn'; eb.type = 'button'; eb.textContent = '✎ পেজ এডিট করুন';
      eb.onclick = function () { eb.remove(); tryEdit(); };
      document.body.appendChild(eb);
    }).catch(function () {});
  }
})();

/* ---------- ছবি বদলানো (শুধু অ্যাডমিন) ---------- */
(function () {
  var API = (window.QL_CONFIG && window.QL_CONFIG.API_URL) || '';
  if (!API) return;
  var map = {};
  function keyOf(img) {
    if (img.dataset.qlThumb) return '';
    if (img.dataset.imgKey) return img.dataset.imgKey;
    var src = img.getAttribute('src') || '';
    if (/^(https?:|data:|blob:)/.test(src) || !/\.(jpe?g|png|webp)(\?.*)?$/i.test(src) || /logo|bkash|nagad|rocket/i.test(src)) return '';
    img.dataset.orig = src;
    return (img.dataset.imgKey = 'img:' + src.split('?')[0].split('/').pop());
  }
  function apply() {
    document.querySelectorAll('img').forEach(function (img) {
      var k = keyOf(img); if (!k) return;
      var hide = map[k] === 'hidden', url = (!hide && map[k]) || img.dataset.orig;
      if (img.getAttribute('src') !== url) { img.removeAttribute('srcset'); img.setAttribute('src', url); }
      if (hide) { img.style.display = 'none'; img.dataset.qlHid = '1'; } else if (img.dataset.qlHid) { img.style.display = ''; delete img.dataset.qlHid; }
    });
  }
  var C = window.QL_CONTENT_CACHE;
  function take(content) {
    Object.keys(map).forEach(function (k) { delete map[k]; });
    Object.keys(content || {}).forEach(function (k) { if (k.indexOf('img:') === 0 && content[k].en) map[k] = content[k].en; });
  }
  if (C) { take(C.read()); apply(); }
  setInterval(apply, 1500);
  fetch(API + '?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
    if (d.content) { take(d.content); apply(); }
  }).catch(function () {});

  function token() { try { return localStorage.getItem('qlTok') || ''; } catch (e) { return ''; } }
  function post(data) {
    data.token = token();
    return fetch(API, { method: 'POST', body: new URLSearchParams(data) }).then(function (r) { return r.json(); })
      .then(function (r) { if (!r.ok) throw new Error(r.error || 'error'); return r; });
  }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var i = new Image();
      i.onload = function () {
        var s = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement('canvas');
        c.width = Math.round(i.width * s); c.height = Math.round(i.height * s);
        c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
        ok(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
      };
      i.onerror = no; i.src = URL.createObjectURL(file);
    });
  }
  function el(tag, text, css, fn) { var e = document.createElement(tag); e.textContent = text; e.style.cssText = css; if (fn) e.onclick = fn; return e; }
  var B = 'border:0;border-radius:999px;padding:11px 18px;font:700 15px "Hind Siliguri",sans-serif;cursor:pointer;';
  var F = 'font-family:"Hind Siliguri",sans-serif;';
  function overlay() {
    var back = el('div', '', 'position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.75);display:grid;place-items:center;padding:12px');
    var box = el('div', '', 'background:#fff;color:#111;border-radius:16px;padding:16px;display:grid;gap:10px;width:min(420px,100%);max-height:90vh;overflow:auto;' + F);
    back.appendChild(box); document.body.appendChild(back); return { back: back, box: box };
  }
  function save(key, value) {
    var req = value ? post({ action: 'saveContent', items: JSON.stringify([{ key: key, en: value, bn: value }]) }) : post({ action: 'resetContent', key: key });
    return req.then(function () { if (value) map[key] = value; else delete map[key]; var C2 = window.QL_CONTENT_CACHE; if (C2) { var cc = C2.read(); if (value) cc[key] = { en: value, bn: value }; else delete cc[key]; C2.write(cc); } apply(); });
  }
  var FAIL = 'হয়নি। অ্যাডমিনে আবার লগইন করে চেষ্টা করুন।';
  function crop(key, ratio, file, done) {
    var o = overlay(), i = new Image(), c = document.createElement('canvas'), z = document.createElement('input');
    var x = 0, y = 0, last = null;
    c.width = ratio >= 1 ? 1600 : Math.round(1600 * ratio); c.height = ratio >= 1 ? Math.round(1600 / ratio) : 1600;
    c.style.cssText = 'max-width:100%;max-height:52vh;margin:auto;border:3px solid #E0B415;touch-action:none;cursor:move';
    z.type = 'range'; z.min = 1; z.max = 3; z.step = 0.01; z.value = 1;
    var msg = el('b', 'আঙুল বা মাউস দিয়ে ছবি সরান, নিচের দাগ টেনে বড়-ছোট করুন', '');
    function draw() {
      var k = Math.max(c.width / i.width, c.height / i.height) * z.value, w = i.width * k, h = i.height * k;
      x = Math.min(0, Math.max(c.width - w, x)); y = Math.min(0, Math.max(c.height - h, y));
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, x, y, w, h);
    }
    c.onpointerdown = function (e) { last = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); };
    c.onpointermove = function (e) { if (!last) return; var r = c.width / c.getBoundingClientRect().width; x += (e.clientX - last[0]) * r; y += (e.clientY - last[1]) * r; last = [e.clientX, e.clientY]; draw(); };
    c.onpointerup = c.onpointercancel = function () { last = null; };
    z.oninput = draw;
    var ok = el('button', 'এই ছবি বসান', B + 'background:#00703A;color:#fff', function () {
      ok.disabled = true; msg.textContent = 'আপলোড হচ্ছে, একটু অপেক্ষা করুন...';
      post({ action: 'upload', mime: 'image/jpeg', name: key.slice(4), data: c.toDataURL('image/jpeg', 0.85).split(',')[1] })
        .then(function (r) { return save(key, 'https://drive.google.com/thumbnail?id=' + r.id + '&sz=w1600'); })
        .then(function () { o.back.remove(); done(); }).catch(function () { ok.disabled = false; msg.textContent = FAIL; });
    });
    o.box.append(msg, c, z, ok, el('button', 'বাতিল', B + 'background:#eee;color:#111', function () { o.back.remove(); }));
    i.onload = function () { var k = Math.max(c.width / i.width, c.height / i.height); x = (c.width - i.width * k) / 2; y = (c.height - i.height * k) / 2; draw(); };
    i.onerror = function () { msg.textContent = 'এই ফাইলটা খোলা যাচ্ছে না। JPG বা PNG ছবি দিন।'; };
    i.src = URL.createObjectURL(file);
  }
  function placeName(img) {
    var sec = img.closest('section, article, header, footer'), h = null;
    for (var n = img.parentElement; n && n !== sec && !h; n = n.parentElement) h = n.querySelector('h2,h3,h4');
    if (!h && sec) h = sec.querySelector('h1,h2,h3');
    var t = h ? h.textContent.trim().replace(/\s+/g, ' ').slice(0, 60) : '';
    return t || img.alt || 'নাম নেই';
  }
  function locate(img, back) {
    back.remove();
    var page = img.closest('[hidden]');
    var box = img.parentElement;
    img.scrollIntoView({ behavior: 'auto', block: 'center' });
    var old = box.style.outline; box.style.outline = '6px solid #E0B415';
    var b = el('button', '← ছবির তালিকায় ফিরুন', B + 'position:fixed;left:50%;top:90px;transform:translateX(-50%);z-index:2147483600;background:#E0B415;color:#1b1400', function () { box.style.outline = old; b.remove(); gallery(); });
    document.body.appendChild(b);
    if (page || !img.getClientRects().length) b.textContent = 'ছবিটা এই পাতায় এখন দেখা যাচ্ছে না। ← ফিরুন';
  }
  function gallery() {
    var o = overlay(), seen = {}, no = 0;
    o.box.append(el('b', 'ওয়েবসাইটের ছবি', 'font-size:18px'), el('button', 'বন্ধ করুন', B + 'background:#eee;color:#111', function () { o.back.remove(); }));
    document.querySelectorAll('img').forEach(function (img) {
      var key = keyOf(img); if (!key || seen[key]) return; seen[key] = 1;
      var row = el('div', '', 'border:1px solid #ddd;border-radius:12px;padding:10px;display:grid;gap:8px');
      var th = document.createElement('img'); th.dataset.qlThumb = '1'; th.style.cssText = 'width:100%;height:150px;object-fit:contain;background:#f3f3f3';
      var note = el('span', '', 'color:#a33;font-weight:700');
      function show() { th.src = (map[key] && map[key] !== 'hidden') ? map[key] : img.dataset.orig; note.textContent = map[key] === 'hidden' ? 'এই ছবি এখন লুকানো আছে' : ''; }
      var file = document.createElement('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
      file.onchange = function () {
        var ratio = img.clientWidth && img.clientHeight ? img.clientWidth / img.clientHeight : (img.naturalWidth / img.naturalHeight || 1);
        if (file.files[0]) crop(key, ratio, file.files[0], show); file.value = '';
      };
      var bar = el('div', '', 'display:flex;gap:6px;flex-wrap:wrap');
      var S = B + 'padding:8px 12px;font-size:13px;';
      bar.append(el('button', 'বদলান', S + 'background:#00703A;color:#fff', function () { file.click(); }),
        el('button', 'লুকান', S + 'background:#fde8e8;color:#8a1c1c', function () { save(key, 'hidden').then(show).catch(function () { note.textContent = FAIL; }); }),
        el('button', 'আগেরটা ফেরত', S + 'background:#FFF6D6;color:#6b5200', function () { save(key, '').then(show).catch(function () { note.textContent = FAIL; }); }));
      bar.append(el('button', 'কোথায় আছে দেখুন', S + 'background:#e8f0ff;color:#123c8c', function () { locate(img, o.back); }));
      var title = el('b', (++no) + '. ' + placeName(img), 'font-size:15px');
      show(); row.append(title, th, note, bar, file); o.box.appendChild(row);
    });
  }
  setInterval(function () {
    var bar = document.querySelector('.ql-edbar');
    if (bar && !bar.querySelector('.ql-pics')) {
      var b = el('button', '🖼 ছবি বদলান', 'background:#fff;color:#00552C', gallery); b.type = 'button'; b.className = 'ql-pics';
      bar.insertBefore(b, bar.querySelector('.sv'));
    }
  }, 500);
})();
