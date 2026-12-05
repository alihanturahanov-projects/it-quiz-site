(function () {
  let data = null;
  try { data = JSON.parse(sessionStorage.getItem("quizResult")); } catch (e) {}
  const topic = data && TOPICS.find(function (t) { return t.id === data.topic; });
  if (!topic) { showError("No result found. Take a quiz first."); return; }

  document.getElementById("content").hidden = false;
  const qs = topic.questions;
  let correct = 0, wrong = 0, skipped = 0;
  const review = document.getElementById("review");

  qs.forEach(function (q0, n) {
    const q = localQ(topic, n);
    const a = data.answers[n];
    let state = "skipped";
    if (a === null || a === undefined) skipped++;
    else if (a === q.answer) { correct++; state = "correct"; }
    else { wrong++; state = "wrong"; }

    const item = h("div", "item " + state);
    item.appendChild(h("h3", "", (n + 1) + ". " + q.q));

    function line(tagText, tagClass, answerText) {
      const row = h("div", "ans");
      row.appendChild(h("span", "tag " + tagClass, tagText));
      row.appendChild(h("code", "", answerText));
      item.appendChild(row);
    }
    if (state === "correct") line("Your answer", "ok", q.options[a]);
    else if (state === "wrong") {
      line("Your answer", "bad", q.options[a]);
      line("Correct", "ok", q.options[q.answer]);
    } else {
      line("Skipped", "bad", "no answer");
      line("Correct", "ok", q.options[q.answer]);
    }
    item.appendChild(h("p", "explain", q.explain));
    review.appendChild(item);
  });

  const pct = Math.round(correct / qs.length * 100);
  document.getElementById("headline").textContent = "You scored " + correct + " / " + qs.length;
  document.getElementById("sub").textContent = topic.title + " · " + pct + "%";
  document.getElementById("s-correct").textContent = correct;
  document.getElementById("s-wrong").textContent = wrong;
  document.getElementById("s-skipped").textContent = skipped;
  document.getElementById("s-time").textContent = fmtTime(data.seconds || 0);
  document.getElementById("retry").href = "quiz.html?topic=" + encodeURIComponent(topic.id);
})();

window.addEventListener("quizlangchange", function () { location.reload(); });
