/* Qurani Life: Admission menu + uniform header buttons.
   Upload this file next to index.html and add ONE line before </body>:
   <script src="admission-menu.js" defer></script> */
(function () {
  var CSS = [
    /* all header buttons: same height, same softly rounded corners, gold border on hover */
    '.bar .tool{height:38px;border-radius:10px!important;border:1px solid rgba(255,255,255,.32)!important;background:rgba(255,255,255,.06)}',
    '.bar .tool:hover,.bar .tool:focus-visible,.admbtn[aria-expanded=true]{border-color:#E0B415!important;background:rgba(255,255,255,.14);box-shadow:0 0 0 3px rgba(224,180,21,.22)}',
    '.bar .tool.lang::after{display:none}',
    '.bar .lgo{border-radius:7px}',
    '.nav a{border-radius:10px}',
    '.nav a:hover{border-color:#E0B415}',
    '.adm{position:relative;flex:none}',
    '.admbtn{width:auto;padding:0 12px;gap:7px;display:inline-flex;align-items:center;justify-content:center;font:700 13.5px var(--body)}',
    '.admbtn svg{width:18px;height:18px}',
    '.admpop{position:absolute;right:0;top:calc(100% + 10px);z-index:70;width:min(290px,86vw);display:grid;gap:8px;padding:10px;background:var(--deep2);border:1px solid rgba(255,255,255,.28);border-radius:14px;box-shadow:0 24px 44px -18px rgba(0,0,0,.6)}',
    '.admpop[hidden]{display:none}',
    '.admitem{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.3);color:#fff;text-decoration:none;transition:border-color .2s,background .2s,box-shadow .2s}',
    '.admitem:hover,.admitem:focus-visible{border-color:#E0B415;background:rgba(255,255,255,.1);box-shadow:0 0 0 3px rgba(224,180,21,.2)}',
    '.admitem svg{width:22px;height:22px;flex:none;color:#E0B415}',
    '.admitem b{display:block;font-size:14.5px}',
    '.admitem small{display:block;font-size:12px;opacity:.8;font-weight:500}',
    '@media(min-width:601px){.bar .lang,.bar a.tool.login,.admbtn{min-width:96px}}',
    '@media(max-width:600px){.admbtn{width:38px;padding:0}.admbtn span{display:none}}',
    /* 1200-1279px: keep the old behaviour (links inside the 3-line menu), not enough room */
    '@media(min-width:1200px) and (max-width:1279px){.nav:not(.open){display:none!important}}',
    /* 1280-1360px: show the main links directly in the header */
    '@media(min-width:1280px) and (max-width:1360px){',
    '.bar .wrap{max-width:100%;padding:8px 14px;gap:8px}',
    '.nav:not(.open){display:flex!important;position:static;flex-direction:row;flex-wrap:nowrap;padding:0;background:none;gap:0}',
    '.nav:not(.open) a{padding:0 6px;height:38px;display:inline-flex;align-items:center;font-size:13px;white-space:nowrap}',
    '.nav:not(.open) a.navstu{display:none!important}',
    '.tool.lang>svg{display:none}',
    '.lang{margin-left:0}',
    '}',
    '@media(min-width:1361px){.nav a{height:38px;display:inline-flex;align-items:center}}'
  ].join('\n');

  var st = document.createElement('style');
  st.id = 'ql-adm-css';
  st.textContent = CSS;
  document.head.appendChild(st);

  function build() {
    var bn = document.documentElement.lang === 'bn';
    var old = document.getElementById('admMenu');
    if (old) old.remove();

    var d = document.createElement('div');
    d.className = 'adm';
    d.id = 'admMenu';
    d.innerHTML =
      '<button class="tool admbtn" id="admBtn" type="button" aria-haspopup="true" aria-expanded="false">' +
        '<svg class="i"><use href="#graduation-cap"/></svg>' +
        '<span data-bn="ভর্তি">' + (bn ? 'ভর্তি' : 'Admission') + '</span>' +
      '</button>' +
      '<div class="admpop" id="admPop" hidden>' +
        '<a class="admitem" href="#apply"><svg class="i"><use href="#user-round"/></svg><span>' +
          '<b data-bn="স্টুডেন্ট ভর্তি">' + (bn ? 'স্টুডেন্ট ভর্তি' : 'Student admission') + '</b>' +
          '<small data-bn="ভর্তি ফরমে যান">' + (bn ? 'ভর্তি ফরমে যান' : 'Go to the admission form') + '</small></span></a>' +
        '<a class="admitem" href="#teacher"><svg class="i"><use href="#book-open-check"/></svg><span>' +
          '<b data-bn="টিচার আবেদন">' + (bn ? 'টিচার আবেদন' : 'Teacher apply') + '</b>' +
          '<small data-bn="শিক্ষক আবেদন ফরমে যান">' + (bn ? 'শিক্ষক আবেদন ফরমে যান' : 'Go to the teacher form') + '</small></span></a>' +
      '</div>';

    var apply = document.querySelector('.happly');
    var menuBtn = document.getElementById('menuBtn');
    if (apply) {
      apply.parentNode.replaceChild(d, apply);
    } else if (menuBtn) {
      menuBtn.parentNode.insertBefore(d, menuBtn);
    } else {
      return;
    }

    var b = document.getElementById('admBtn');
    var p = document.getElementById('admPop');

    function close() {
      p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    }

    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var opening = p.hidden;
      p.hidden = !opening;
      b.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    p.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      /* clear the hash first so choosing the same form twice still scrolls to it */
      if (location.hash === a.getAttribute('href')) {
        history.replaceState(null, '', location.pathname + location.search);
      }
      close();
    });

    document.addEventListener('click', function (e) {
      if (!d.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();

/* ===== নতুন কোর্সের পপ-আপ: অ্যাডমিন প্যানেলের খোলা ব্যাচ থেকে ===== */
(function () {
  var API = ((window.QL_CONFIG || {}).API_URL || '').trim();
  if (!API) return;
  function seen(k, set) { try { if (set) sessionStorage.setItem(k, '1'); return sessionStorage.getItem(k); } catch (e) { return null; } }
  function el(tag, text, css) { var n = document.createElement(tag); if (text) n.textContent = text; if (css) n.style.cssText = css; return n; }

  function show(b, key) {
    var bn = document.documentElement.lang === 'bn';
    var back = el('div', '', 'position:fixed;inset:0;z-index:9000;background:rgba(0,25,14,.72);display:flex;align-items:center;justify-content:center;padding:16px');
    var box = el('div', '', 'position:relative;width:min(420px,100%);max-height:88vh;overflow:auto;background:#fff;color:#0B2418;border-radius:16px;border:2px solid #E0B415;padding:22px 20px;text-align:center');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', b.name);
    var x = el('button', '×', 'position:absolute;right:8px;top:6px;border:0;background:none;font-size:28px;line-height:1;cursor:pointer;color:#0B2418;padding:6px 10px');
    x.type = 'button'; x.setAttribute('aria-label', bn ? 'বন্ধ করুন' : 'Close');
    box.appendChild(x);
    box.appendChild(el('div', bn ? 'নতুন কোর্সে ভর্তি চলছে' : 'Admission open: new course', 'display:inline-block;background:#00703A;color:#fff;border-radius:99px;padding:4px 14px;font-size:13px;font-weight:700;margin-bottom:12px'));
    box.appendChild(el('h3', b.name, 'margin:0 0 6px;font-size:21px;color:#00552C'));
    if (b.course && b.course !== b.name) box.appendChild(el('p', b.course, 'margin:0 0 6px;font-weight:600'));
    if (b.desc) box.appendChild(el('p', b.desc, 'margin:0 0 8px;font-size:14px;white-space:pre-line'));
    if (b.startDate) box.appendChild(el('p', (bn ? 'শুরু: ' : 'Starts: ') + String(b.startDate).slice(0, 10), 'margin:0 0 8px;font-size:14px'));
    (b.includes || []).forEach(function (t) { box.appendChild(el('div', '✓ ' + t, 'font-size:14px')); });
    var go = el('a', bn ? 'ভর্তি হন' : 'Enroll now', 'display:block;margin-top:16px;background:#E0B415;color:#0B2418;font-weight:700;text-decoration:none;border-radius:10px;padding:13px');
    go.href = 'admission.html?batch=' + encodeURIComponent(b.id);
    box.appendChild(go);
    back.appendChild(box); document.body.appendChild(back); seen(key, true);
    function close() { back.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    x.onclick = close;
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    document.addEventListener('keydown', esc);
    go.focus();
  }

  fetch(API).then(function (r) { return r.json(); }).then(function (d) {
    var open = (d.batches || []).filter(function (b) { return b && b.id && b.name && !b.full; });
    if (!open.length) return;
    var b = open[open.length - 1]; /* তালিকার শেষেরটাই সবচেয়ে নতুন */
    var key = 'ql-pop-' + b.id;
    if (seen(key)) return;
    (function wait() { /* স্প্ল্যাশ শেষ হওয়ার পর দেখাবে */
      if (document.documentElement.classList.contains('ql-splash-on')) return setTimeout(wait, 400);
      show(b, key);
    })();
  }).catch(function () {});
})();
