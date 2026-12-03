// Accounts for Quiz IT: register, login, session check and password reset by phone.
// Data is kept in Netlify Blobs (store "quiz-users"). Passwords are stored only as scrypt hashes.
// Needs BOT_TOKEN and CHAT_ID (same as send-result). SESSION_SECRET is optional (BOT_TOKEN is used if missing).
const crypto = require("crypto");
const { connectLambda, getStore } = require("@netlify/blobs");

const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const LOGIN_RE = /^[A-Za-z0-9_.-]{3,20}$/;

function json(code, obj) {
  return { statusCode: code, headers: { "Content-Type": "application/json" }, body: JSON.stringify(obj) };
}
function botToken() { return process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || ""; }
function chatId() { return process.env.CHAT_ID || process.env.TELEGRAM_CHAT_ID || ""; }
function secret() { return process.env.SESSION_SECRET || botToken(); }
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
function hashPw(pw, salt) { return crypto.scryptSync(pw, salt, 64).toString("hex"); }
function sameHex(a, b) {
  const x = Buffer.from(a, "hex"), y = Buffer.from(b, "hex");
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function sha(s) { return crypto.createHash("sha256").update(s).digest("hex"); }
function normPhone(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.length === 9) d = "998" + d;
  return d.length >= 11 && d.length <= 15 ? d : null;
}
function checkPassword(pw) {
  return pw.length >= 6 && pw.length <= 100;
}
async function telegram(text) {
  const res = await fetch("https://api.telegram.org/bot" + botToken() + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId(), text: text })
  });
  return res.ok;
}

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });
  if (!secret()) return json(500, { error: "Server is not configured: set the bot token in Netlify." });

  let d;
  try { d = JSON.parse(event.body || "{}"); }
  catch (e) { return json(400, { error: "Bad request." }); }

  try {
    connectLambda(event);
    const store = getStore({ name: "quiz-users", consistency: "strong" });
    const get = function (k) { return store.get(k, { type: "json" }); };

    // ---------- register ----------
    if (d.action === "register") {
      const login = String(d.login || "").trim();
      const phone = normPhone(d.phone);
      const pw = String(d.password || "");
      if (!phone) return json(400, { error: "Enter a valid phone number." });
      if (!LOGIN_RE.test(login)) return json(400, { error: "Login must be 3-20 characters: letters, digits, _ . -" });
      if (!checkPassword(pw)) return json(400, { error: "Password must be at least 6 characters." });

      const key = "user:" + login.toLowerCase();
      if (await get(key)) return json(409, { error: "This login is already taken." });
      if (await get("phone:" + phone)) return json(409, { error: "This phone number is already registered." });

      const salt = crypto.randomBytes(16).toString("hex");
      await store.setJSON(key, { login: login, phone: phone, salt: salt, hash: hashPw(pw, salt), created: Date.now() });
      await store.setJSON("phone:" + phone, { key: key });
      return json(200, { login: login, token: sign({ k: key, exp: Date.now() + SESSION_MS }) });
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
      if (!user || !sameHex(hashPw(pw, user.salt), user.hash)) {
        f.count = (f.count || 0) + 1;
        if (f.count >= 5) { f.until = Date.now() + 10 * 60 * 1000; f.count = 0; }
        await store.setJSON(fkey, f);
        return wrong;
      }
      if (f.count || f.until) await store.delete(fkey);
      return json(200, { login: user.login, token: sign({ k: key, exp: Date.now() + SESSION_MS }) });
    }

    // ---------- who am I ----------
    if (d.action === "me") {
      const p = verify(d.token);
      const user = p && (await get(p.k));
      if (!user) return json(401, { error: "Please log in again." });
      return json(200, { login: user.login });
    }

    // ---------- forgot password: send a code to the site owner's Telegram bot ----------
    if (d.action === "forgot") {
      const phone = normPhone(d.phone);
      if (!phone) return json(400, { error: "Enter a valid phone number." });
      if (!botToken() || !chatId()) return json(500, { error: "Password reset is not configured." });

      const ref = await get("phone:" + phone);
      const user = ref && (await get(ref.key));
      if (user) {
        const old = await get("reset:" + phone);
        if (!old || old.sent < Date.now() - 60 * 1000) {
          const code = String(crypto.randomInt(100000, 1000000));
          await store.setJSON("reset:" + phone, { h: sha(code), sent: Date.now(), exp: Date.now() + 10 * 60 * 1000, tries: 0 });
          await telegram("Password reset requested\nLogin: " + user.login + "\nPhone: +" + phone + "\nCode: " + code + "\n(valid for 10 minutes)");
        }
      }
      // Same answer whether or not the phone exists.
      return json(200, { ok: true });
    }

    // ---------- reset password with the code ----------
    if (d.action === "reset") {
      const phone = normPhone(d.phone);
      const code = String(d.code || "").trim();
      const pw = String(d.password || "");
      if (!phone || !/^\d{6}$/.test(code)) return json(400, { error: "Enter the 6-digit code." });
      if (!checkPassword(pw)) return json(400, { error: "Password must be at least 6 characters." });

      const r = await get("reset:" + phone);
      if (!r || r.exp < Date.now()) return json(400, { error: "Code is invalid or expired. Request a new one." });
      if (r.tries >= 5) {
        await store.delete("reset:" + phone);
        return json(429, { error: "Too many wrong attempts. Request a new code." });
      }
      if (!sameHex(sha(code), r.h)) {
        r.tries += 1;
        await store.setJSON("reset:" + phone, r);
        return json(400, { error: "Wrong code." });
      }
      const ref = await get("phone:" + phone);
      const user = ref && (await get(ref.key));
      if (!user) return json(400, { error: "Code is invalid or expired. Request a new one." });

      user.salt = crypto.randomBytes(16).toString("hex");
      user.hash = hashPw(pw, user.salt);
      await store.setJSON(ref.key, user);
      await store.delete("reset:" + phone);
      await store.delete("fail:" + user.login.toLowerCase());
      return json(200, { ok: true });
    }

    return json(400, { error: "Unknown action." });
  } catch (e) {
    console.error(e);
    return json(500, { error: "Server error. Try again." });
  }
};
