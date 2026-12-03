/* Fingerprint / face unlock on this device (WebAuthn, platform authenticator).
   The phone checks the fingerprint; only then the saved device key is sent to log in. */
window.QL_BIO = (function () {
  var K = function (who) { return 'qlBio:' + who; };
  var get = function (who) { try { return JSON.parse(localStorage.getItem(K(who)) || 'null'); } catch (e) { return null; } };
  var b64 = function (b) { return btoa(String.fromCharCode.apply(null, new Uint8Array(b))); };
  var unb = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  async function avail() {
    if (!window.PublicKeyCredential || !navigator.credentials || !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) return false;
    try { return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); } catch (e) { return false; }
  }
  async function enroll(who, id, name, serverKey) {
    var c = await navigator.credentials.create({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      rp: { name: 'Qurani Life Online Academy' },
      user: { id: new TextEncoder().encode(String(id)).slice(0, 64), name: String(id), displayName: name || String(id) },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
      timeout: 60000 } });
    localStorage.setItem(K(who), JSON.stringify({ cred: b64(c.rawId), key: serverKey, id: id, name: name }));
    return true;
  }
  async function unlock(who) {
    var d = get(who); if (!d) throw new Error('not set');
    await navigator.credentials.get({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      allowCredentials: [{ type: 'public-key', id: unb(d.cred), transports: ['internal'] }],
      userVerification: 'required', timeout: 60000 } });
    return d;
  }
  function off(who) { try { localStorage.removeItem(K(who)); } catch (e) {} }
  return { avail: avail, enroll: enroll, unlock: unlock, info: get, off: off };
})();
