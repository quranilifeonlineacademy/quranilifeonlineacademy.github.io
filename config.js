window.QL_CONFIG = { API_URL: 'https://script.google.com/macros/s/AKfycbwnx9SsNdDpU2vU9-IGdsblkjMsPP6cPPvQamXXWRrCT9TwRqIMCg990RN87I2fLxU78A/exec' };
/* day / night theme: light from 6 am to 6 pm, dark at night; a manual choice lasts until the next switch */
(function () {
  var K = 'ql-theme-v2';
  function auto() { var h = new Date().getHours(); return h >= 6 && h < 18 ? 'light' : 'dark'; }
  function nextSwitch() { var n = new Date(), h = n.getHours(); n.setMinutes(0, 0, 0); if (h < 6) n.setHours(6); else if (h < 18) n.setHours(18); else { n.setDate(n.getDate() + 1); n.setHours(6); } return n.getTime(); }
  function cur() { try { var m = JSON.parse(localStorage.getItem(K) || 'null'); if (m && m.until > Date.now()) return m.t; } catch (e) {} return auto(); }
  var last = '';
  function apply() { var t = cur(), r = document.documentElement; r.dataset.ql = t; r.dataset.theme = t; if (t !== last) { last = t; try { document.dispatchEvent(new CustomEvent('qltheme', { detail: t })); } catch (e) {} } return t; }
  window.QL_THEME = { get: cur, auto: auto, apply: apply,
    set: function (t) { try { localStorage.setItem(K, JSON.stringify({ t: t, until: nextSwitch() })); } catch (e) {} return apply(); },
    toggle: function () { return this.set(cur() === 'dark' ? 'light' : 'dark'); } };
  apply(); setInterval(apply, 60000);
})();
