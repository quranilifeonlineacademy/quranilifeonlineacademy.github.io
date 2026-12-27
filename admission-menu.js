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
    '.admpop{position:fixed;right:14px;top:calc(var(--hdh,107px) + 10px);z-index:70;width:min(320px,calc(100vw - 24px));max-height:calc(100vh - var(--hdh,107px) - 24px);overflow:auto;display:grid;gap:8px;padding:10px;background:var(--deep2);border:1px solid rgba(255,255,255,.28);border-radius:14px;box-shadow:0 24px 44px -18px rgba(0,0,0,.6)}',
    '.admpop[hidden]{display:none}',
    '.admitem{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.3);color:#fff;text-decoration:none;transition:border-color .2s,background .2s,box-shadow .2s}',
    '.admitem:hover,.admitem:focus-visible{border-color:#E0B415;background:rgba(255,255,255,.1);box-shadow:0 0 0 3px rgba(224,180,21,.2)}',
    '.admitem svg{width:22px;height:22px;flex:none;color:#E0B415}',
    '.admitem b{display:block;font-size:14.5px}',
    '.admitem small{display:block;font-size:12px;opacity:.8;font-weight:500}',
    '@media(min-width:601px){.bar .lang,.bar a.tool.login,.admbtn{min-width:96px}}',
    /* phones: the button never shrinks, and the menu opens as a white card in the logo colours */
    '@media(max-width:600px){',
    '.bar .wrap>.adm{display:flex!important;flex:0 0 auto!important;width:max-content!important;gap:6px}',
    '.bar .wrap>.adm>#qmTrig{margin:0;flex:none}',
    '.bar .wrap>.adm>.admbtn{flex:0 0 auto!important;min-width:max-content;padding:0 10px;gap:5px;font-size:13px;white-space:nowrap}.admbtn svg{width:17px;height:17px;flex:none}',
    '}',
    /* the white card: same look on phone and computer */
    '.admpop{width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:14px;gap:12px;border-radius:18px;background:#fff;border:2px solid #E0B415;box-shadow:0 22px 44px -16px rgba(0,0,0,.45);z-index:1000}',
    '.admitem{min-height:80px;padding:12px 16px;gap:16px;color:#00582F;background:#F1F8F3;border:1px solid #CFE3D6}',
    '.admitem:hover,.admitem:focus-visible{background:#FFF7DA;border-color:#E0B415}',
    '.admitem svg{width:30px;height:30px;color:#B8900C}',
    '.admitem b{font-size:18px;color:#00582F}.admitem small{font-size:14px;color:#47604F;opacity:1}',
    '@media(max-width:600px){.admpop{left:12px;right:12px;width:auto}}',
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

    /* keep the words in the current language (the site's own translator does not know this menu) */
    var TXT = [
      ['#admBtn span', 'Admission', 'ভর্তি'],
      ['.admitem:nth-child(1) b', 'Student admission', 'স্টুডেন্ট ভর্তি'],
      ['.admitem:nth-child(1) small', 'Go to the admission form', 'ভর্তি ফরমে যান'],
      ['.admitem:nth-child(2) b', 'Teacher apply', 'টিচার আবেদন'],
      ['.admitem:nth-child(2) small', 'Go to the teacher form', 'শিক্ষক আবেদন ফরমে যান']
    ];
    function setLang() {
      var isBn = document.documentElement.lang === 'bn';
      TXT.forEach(function (t) {
        /* the menu can sit outside #admMenu on phones */
        var el = d.querySelector(t[0]) || p.querySelector(t[0].replace('.admitem', '.admitem'));
        if (el) el.textContent = isBn ? t[2] : t[1];
      });
    }
    setLang();
    new MutationObserver(function () { setTimeout(setLang, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    function close() {
      p.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    }

    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var opening = p.hidden;
      if (opening) {
        /* phones: put the card directly on the page so the header cannot cut it off */
        var phone = window.matchMedia('(max-width:600px)').matches;
        (phone ? document.body : d).appendChild(p);
        var head = document.querySelector('header');
        p.style.top = phone && head ? Math.max(12, head.getBoundingClientRect().bottom + 10) + 'px' : '';
        p.style.maxHeight = phone ? 'calc(100vh - ' + p.style.top + ' - 12px)' : '';
      }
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
      if (!d.contains(e.target) && !p.contains(e.target)) close();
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
