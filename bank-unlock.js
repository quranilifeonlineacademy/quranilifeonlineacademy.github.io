/* Qurani Life: show the bank details on the home page when someone is logged in.
   Order tried: admin (qlTok), student (qlStuTok), member (qlMemTok).
   Upload next to index.html and add ONE line before </body>:
   <script src="bank-unlock.js" defer></script> */
(function () {
  var API = (window.QL_CONFIG && window.QL_CONFIG.API_URL) || '';
  if (!API) return;

  var KEYS = ['qlTok', 'qlStuTok', 'qlMemTok'];
  var rows = null;

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bn() { return document.documentElement.lang === 'bn'; }
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }

  function post(o) {
    var b = new URLSearchParams();
    Object.keys(o).forEach(function (k) { b.append(k, o[k]); });
    return fetch(API, { method: 'POST', body: b }).then(function (r) { return r.json(); });
  }

  function draw() {
    if (!rows) return;
    var body = document.getElementById('bankRows');
    var box = document.getElementById('bankLock');
    if (!body || !box) return;
    var table = box.querySelector('table');
    body.innerHTML = rows.map(function (x) {
      var label = bn() ? x[1] : x[0];
      var val = x[2];
      var copy = x[3];
      return '<tr><td>' + esc(label) + '</td><td>' + esc(val) + '</td><td>' +
        (copy ? '<button class="cp" type="button" data-copy="' + esc(val) + '">' + (bn() ? 'কপি' : 'Copy') + '</button>' : '') +
        '</td></tr>';
    }).join('');
    if (table) table.hidden = false;
    var t = box.querySelector('.bl-t'); if (t) t.hidden = true;
    var a = box.querySelector('.bl-a'); if (a) a.hidden = true;
  }

  function tryNext(i) {
    if (i >= KEYS.length) return;
    var tok = get(KEYS[i]);
    if (!tok) { tryNext(i + 1); return; }
    post({ action: 'payInfo', token: tok }).then(function (r) {
      if (r && r.ok && r.bank) { rows = r.bank; draw(); }
      else tryNext(i + 1);
    }).catch(function () { tryNext(i + 1); });
  }

  tryNext(0);

  /* redraw when the language button is pressed */
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
