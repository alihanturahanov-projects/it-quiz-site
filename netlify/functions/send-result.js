// Receives a finished quiz result and forwards it to a Telegram bot.
// BOT_TOKEN and CHAT_ID are set in Netlify -> Site configuration -> Environment variables.
exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }
  const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.CHAT_ID || process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { statusCode: 500, body: "BOT_TOKEN or CHAT_ID is not set" };
  }

  let d;
  try { d = JSON.parse(event.body || "{}"); }
  catch (e) { return { statusCode: 400, body: "Bad JSON" }; }

  const num = function (v, max) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0;
  };
  const clean = function (v, max) {
    return String(v || "").replace(/[<>&]/g, "").trim().slice(0, max);
  };

  const name = clean(d.name, 40) || "Anonymous";
  const topic = clean(d.topic, 40);
  const total = num(d.total, 100);
  const correct = num(d.correct, 100);
  const wrong = num(d.wrong, 100);
  const skipped = num(d.skipped, 100);
  const secs = num(d.seconds, 86400);
  const time = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
  const pct = total ? Math.round((correct / total) * 100) : 0;

  const text =
    "<b>Quiz IT result</b>\n" +
    "User: " + name + "\n" +
    "Topic: " + topic + "\n" +
    "Score: " + correct + " / " + total + " (" + pct + "%)\n" +
    "Right: " + correct + "\n" +
    "Wrong: " + wrong + "\n" +
    "Skipped: " + skipped + "\n" +
    "Time: " + time;

  try {
    const res = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text, parse_mode: "HTML" })
    });
    if (!res.ok) return { statusCode: 502, body: "Telegram error" };
    return { statusCode: 200, body: "ok" };
  } catch (e) {
    return { statusCode: 502, body: "Network error" };
  }
};
