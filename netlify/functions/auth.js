// Accounts for Quiz IT: register (phone + email + login + password), login, Google sign-in,
// session check and password reset (phone + email must match the account).
// Data lives in Netlify Blobs (store "quiz-users"). Passwords are stored only as scrypt hashes.
// Netlify variables used: TELEGRAM_BOT_TOKEN (or BOT_TOKEN) as the session secret unless SESSION_SECRET is set,
// and GOOGLE_CLIENT_ID for Google sign-in.
const crypto = require("crypto");
const { connectLambda, getStore, setEnvironmentContext } = require("@netlify/blobs");

const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const LOGIN_RE = /^[A-Za-z0-9_.-]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

class AuthError extends Error {
  constructor(status, message) { super(message); this.name = "AuthError"; this.status = status; }
}
function json(code, obj) {
  return { statusCode: code, headers: { "Content-Type": "application/json" }, body: JSON.stringify(obj) };
}

// ---------- sessions ----------
function secret() {
  return process.env.SESSION_SECRET || process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || "";
}
function hmac(body) { return crypto.createHmac("sha256", secret()).update(body).digest("base64url"); }
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return body + "." + hmac(body);
}
function verify(token) {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const a = Buffer.from(parts[1]), b = Buffer.from(hmac(parts[0]));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    return p && p.exp > Date.now() ? p : null;
  } catch (e) { return null; }
}
function session(key, login) {
  return sign({ k: key, l: login, exp: Date.now() + SESSION_MS });
}

// ---------- helpers ----------
function hashPw(pw, salt) { return crypto.scryptSync(pw, salt, 64).toString("hex"); }
function sameHex(a, b) {
  const x = Buffer.from(a, "hex"), y = Buffer.from(b, "hex");
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function normPhone(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.length === 9) d = "998" + d;
  return d.length >= 11 && d.length <= 15 ? d : null;
}
function normEmail(e) {
  const v = String(e || "").trim().toLowerCase();
  return v.length <= 100 && EMAIL_RE.test(v) ? v : null;
}
function checkPassword(pw) { return pw.length >= 6 && pw.length <= 100; }

// Netlify Blobs in a classic (Lambda-style) function. "strong" reads need an uncached URL,
// which connectLambda alone does not provide, so strong is used only when Netlify supplies one.
function openStore(event) {
  connectLambda(event);
  let data = {};
  try { data = JSON.parse(Buffer.from(event.blobs, "base64").toString()); } catch (e) {}
  const strong = !!data.url_uncached;
  if (strong) {
    const h = event.headers || {};
    setEnvironmentContext({
      deployID: h["x-nf-deploy-id"],
      edgeURL: data.url,
      uncachedEdgeURL: data.url_uncached,
      siteID: h["x-nf-site-id"],
      token: data.token
    });
  }
  return getStore({ name: "quiz-users", consistency: strong ? "strong" : "eventual" });
}

// ---------- Google sign-in: verify the ID token locally against Google's public keys ----------
let googleKeys = { list: [], at: 0 };
async function googleKey(kid) {
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt === 1 || !googleKeys.list.length || Date.now() - googleKeys.at > 3600000) {
      const res = await fetch("https://www.googleapis.com/oauth2/v3/certs");
      if (!res.ok) throw new AuthError(502, "Cannot verify Google sign-in right now. Try again.");
      googleKeys = { list: (await res.json()).keys || [], at: Date.now() };
    }
    const k = googleKeys.list.find(function (x) { return x.kid === kid; });
    if (k) return k;
  }
  return null;
}
async function verifyGoogle(credential) {
  const bad = new AuthError(401, "Google sign-in failed. Try again.");
  const parts = String(credential || "").split(".");
  if (parts.length !== 3) throw bad;
  let header, claims;
  try {
    header = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    claims = JSON.parse(Buffer.from(parts[1], "base64url").toString());
  } catch (e) { throw bad; }
  if (header.alg !== "RS256" || !header.kid) throw bad;
  const jwk = await googleKey(header.kid);
  if (!jwk) throw bad;
  const ok = crypto.verify("RSA-SHA256", Buffer.from(parts[0] + "." + parts[1]),
    crypto.createPublicKey({ key: jwk, format: "jwk" }), Buffer.from(parts[2], "base64url"));
  if (!ok) throw bad;
  if (claims.iss !== "accounts.google.com" && claims.iss !== "https://accounts.google.com") throw bad;
  if (claims.aud !== process.env.GOOGLE_CLIENT_ID) throw bad;
  if (!(claims.exp * 1000 > Date.now())) throw bad;
  if (claims.email_verified !== true && claims.email_verified !== "true") throw bad;
  if (typeof claims.email !== "string") throw bad;
  return claims;
}

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });

  let d;
  try { d = JSON.parse(event.body || "{}"); }
  catch (e) { return json(400, { error: "Bad request." }); }

  // Public settings for the browser (the Google client ID is not a secret).
  if (d.action === "config") {
    return json(200, { googleClientId: process.env.GOOGLE_CLIENT_ID || "" });
  }
  if (!secret()) return json(500, { error: "Server is not configured: set the bot token in Netlify." });

  try {
    const store = openStore(event);
    const get = function (k) { return store.get(k, { type: "json" }); };

    // ---------- register ----------
    if (d.action === "register") {
      const login = String(d.login || "").trim();
      const phone = normPhone(d.phone);
      const email = normEmail(d.email);
      const pw = String(d.password || "");
      if (!phone) return json(400, { error: "Enter a valid phone number." });
      if (!email) return json(400, { error: "Enter a valid email address." });
      if (!LOGIN_RE.test(login)) return json(400, { error: "Login must be 3-20 characters: letters, digits, _ . -" });
      if (!checkPassword(pw)) return json(400, { error: "Password must be at least 6 characters." });

      const key = "user:" + login.toLowerCase();
      if (await get(key)) return json(409, { error: "This login is already taken." });
      if (await get("email:" + email)) return json(409, { error: "This email is already registered." });
      if (await get("phone:" + phone)) return json(409, { error: "This phone number is already registered." });

      const salt = crypto.randomBytes(16).toString("hex");
      await store.setJSON(key, { login: login, phone: phone, email: email, salt: salt, hash: hashPw(pw, salt), created: Date.now() });
      await store.setJSON("email:" + email, { key: key });
      await store.setJSON("phone:" + phone, { key: key });
      return json(200, { login: login, token: session(key, login) });
    }

    // ---------- login ----------
    if (d.action === "login") {
      const login = String(d.login || "").trim();
      const pw = String(d.password || "");
      const wrong = json(401, { error: "Wrong login or password." });
      if (!LOGIN_RE.test(login) || !pw) return wrong;

      const key = "user:" + login.toLowerCase();
      const fkey = "fail:" + login.toLowerCase();
      const f = (await get(fkey)) || { count: 0, until: 0 };
      if (f.until > Date.now()) return json(429, { error: "Too many attempts. Try again in 10 minutes." });

      const user = await get(key);
      if (!user || !user.hash || !sameHex(hashPw(pw, user.salt), user.hash)) {
        f.count = (f.count || 0) + 1;
        if (f.count >= 5) { f.until = Date.now() + 10 * 60 * 1000; f.count = 0; }
        await store.setJSON(fkey, f);
        return wrong;
      }
      if (f.count || f.until) await store.delete(fkey);
      return json(200, { login: user.login, token: session(key, user.login) });
    }

    // ---------- sign in / sign up with Google ----------
    if (d.action === "google") {
      if (!process.env.GOOGLE_CLIENT_ID) return json(500, { error: "Google sign-in is not configured." });
      const claims = await verifyGoogle(d.credential);
      const email = claims.email.toLowerCase();

      const eref = await get("email:" + email);
      let key = eref && eref.key;
      let user = key && (await get(key));
      if (!user) {
        let base = email.split("@")[0].replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 16);
        if (base.length < 3) base = (base + "user").slice(0, 12);
        let login = base;
        for (let i = 0; i < 20; i++) {
          if (!(await get("user:" + login.toLowerCase()))) break;
          login = base + crypto.randomInt(1000, 10000);
        }
        key = "user:" + login.toLowerCase();
        user = { login: login, phone: null, email: email, google: true, created: Date.now() };
        await store.setJSON(key, user);
        await store.setJSON("email:" + email, { key: key });
      }
      return json(200, { login: user.login, token: session(key, user.login) });
    }

    // ---------- who am I ----------
    if (d.action === "me") {
      const p = verify(d.token);
      if (!p || !p.l) return json(401, { error: "Please log in again." });
      return json(200, { login: p.l });
    }

    // ---------- forgot password: phone + email must both match the account ----------
    if (d.action === "reset") {
      const phone = normPhone(d.phone);
      const email = normEmail(d.email);
      const pw = String(d.password || "");
      if (!phone || !email) return json(400, { error: "Enter the phone number and email you registered with." });
      if (!checkPassword(pw)) return json(400, { error: "Password must be at least 6 characters." });

      const fkey = "rfail:" + phone;
      const f = (await get(fkey)) || { count: 0, until: 0 };
      if (f.until > Date.now()) return json(429, { error: "Too many attempts. Try again in 10 minutes." });

      const ref = await get("phone:" + phone);
      const user = ref && (await get(ref.key));
      if (!user || user.email !== email) {
        f.count = (f.count || 0) + 1;
        if (f.count >= 5) { f.until = Date.now() + 10 * 60 * 1000; f.count = 0; }
        await store.setJSON(fkey, f);
        return json(400, { error: "This phone number and email do not belong to the same account." });
      }
      user.salt = crypto.randomBytes(16).toString("hex");
      user.hash = hashPw(pw, user.salt);
      await store.setJSON(ref.key, user);
      await store.delete(fkey);
      await store.delete("fail:" + user.login.toLowerCase());
      return json(200, { ok: true });
    }

    // ---------- profile / change password (need a valid session) ----------
    if (d.action === "profile" || d.action === "update_profile" || d.action === "change_password") {
      const p = verify(d.token);
      if (!p || !p.k) return json(401, { error: "Please log in again." });
      const user = await get(p.k);
      if (!user) return json(401, { error: "Please log in again." });
      const view = function (u) {
        return { login: u.login, name: u.name || "", email: u.email || "", phone: u.phone ? "+" + u.phone : "", avatar: u.avatar || "" };
      };

      if (d.action === "profile") return json(200, view(user));

      if (d.action === "update_profile") {
        if (d.name !== undefined) user.name = String(d.name || "").replace(/[<>]/g, "").trim().slice(0, 40);
        if (d.avatar !== undefined) {
          const a = String(d.avatar || "");
          if (!a) delete user.avatar;
          else if (a.length <= 120000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(a)) user.avatar = a;
          else return json(400, { error: "Invalid image. Choose another photo." });
        }
        await store.setJSON(p.k, user);
        return json(200, view(user));
      }

      // change_password
      const cur = String(d.currentPassword || "");
      const next = String(d.newPassword || "");
      if (!checkPassword(next)) return json(400, { error: "Password must be at least 6 characters." });
      if (user.hash) {
        const fkey = "pfail:" + user.login.toLowerCase();
        const f = (await get(fkey)) || { count: 0, until: 0 };
        if (f.until > Date.now()) return json(429, { error: "Too many attempts. Try again in 10 minutes." });
        if (!sameHex(hashPw(cur, user.salt), user.hash)) {
          f.count = (f.count || 0) + 1;
          if (f.count >= 5) { f.until = Date.now() + 10 * 60 * 1000; f.count = 0; }
          await store.setJSON(fkey, f);
          return json(400, { error: "Current password is wrong." });
        }
        if (f.count || f.until) await store.delete(fkey);
      }
      user.salt = crypto.randomBytes(16).toString("hex");
      user.hash = hashPw(next, user.salt);
      await store.setJSON(p.k, user);
      return json(200, { ok: true });
    }

    return json(400, { error: "Unknown action." });
  } catch (e) {
    if (e instanceof AuthError) return json(e.status, { error: e.message });
    console.error(e);
    return json(500, { error: "Server error (" + (e && e.name ? e.name : "unknown") + "). Try again." });
  }
};
