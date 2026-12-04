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
/* soft sounds + vibration; one switch (ql-sound) turns both off */
(function () {
  var K = 'ql-sound', ctx = null;
  function on() { try { return localStorage.getItem(K) !== 'off'; } catch (e) { return true; } }
  function ac() { if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); } if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  function tone(f1, f2, dur, vol, type, lp) {
    var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(), fl = c.createBiquadFilter();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    fl.type = 'lowpass'; fl.frequency.value = lp || 2600;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(fl); fl.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function knock(vol, freq) { /* short filtered noise: wooden bead */
    var c = ac(); if (!c) return; var t = c.currentTime, n = Math.floor(c.sampleRate * 0.05), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq || 1800; f.Q.value = 3; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  }
  function vib(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
  window.QL_SFX = {
    on: on,
    set: function (v) { try { localStorage.setItem(K, v ? 'on' : 'off'); } catch (e) {} document.dispatchEvent(new CustomEvent('qlsound', { detail: v })); },
    toggle: function () { this.set(!on()); return on(); },
    bead: function (round) { if (!on()) return; var j = 1 + (Math.random() - .5) * .08; knock(.55, 1500 * j); tone(520 * j, 380 * j, .09, .07, 'sine', 1800); if (round) { setTimeout(function () { tone(880, 860, .5, .06, 'sine', 3000); tone(1320, 1300, .4, .025, 'sine', 3000); }, 60); vib([40, 50, 40]); } else vib(10); },
    tick: function (up) { if (!on()) return; knock(.35, up ? 2400 : 1700); tone(up ? 700 : 520, up ? 900 : 440, .07, .05, 'sine', 2400); vib(8); },
    soft: function () { if (!on()) return; tone(660, 600, .12, .04, 'sine', 2000); }
  };
})();
