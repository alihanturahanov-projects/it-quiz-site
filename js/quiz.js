(function () {
  const id = new URLSearchParams(location.search).get("topic");
  const topic = TOPICS.find(function (t) { return t.id === id; });
  if (!topic) { showError("Topic not found. Go back and choose a topic."); return; }

  document.getElementById("quiz").hidden = false;
  document.title = "Quiz IT – " + topic.title;
  document.getElementById("title").textContent = topic.title;

  const qs = topic.questions;
  const answers = new Array(qs.length).fill(null);
  let i = 0;
  const start = Date.now();
  const timerEl = document.getElementById("timer");
  setInterval(function () {
    timerEl.textContent = fmtTime(Math.floor((Date.now() - start) / 1000));
  }, 500);

  const prev = document.getElementById("prev");
  const next = document.getElementById("next");

  function render() {
    const q = localQ(topic, i);
    document.getElementById("meta").textContent = "Question " + (i + 1) + " of " + qs.length;
    document.getElementById("question").textContent = q.q;
    document.getElementById("bar").style.width = ((i + 1) / qs.length * 100) + "%";
    const opts = document.getElementById("options");
    opts.innerHTML = "";
    q.options.forEach(function (text, idx) {
      const b = h("button", "option" + (answers[i] === idx ? " selected" : ""));
      b.type = "button";
      b.appendChild(h("span", "letter", String.fromCharCode(65 + idx)));
      b.appendChild(h("span", "text", text));
      b.addEventListener("click", function () { answers[i] = idx; render(); });
      opts.appendChild(b);
    });
    prev.disabled = i === 0;
    next.textContent = i === qs.length - 1 ? "Finish" : "Next question";
  }

  prev.addEventListener("click", function () { if (i > 0) { i--; render(); } });
  next.addEventListener("click", function () {
    if (i < qs.length - 1) { i++; render(); return; }
    next.disabled = true;
    active = false;
    let correct = 0, skipped = 0;
    answers.forEach(function (a, n) {
      if (a === null) skipped++;
      else if (a === qs[n].answer) correct++;
    });
    const seconds = Math.floor((Date.now() - start) / 1000);
    const result = { topic: topic.id, answers: answers, seconds: seconds };
    try { sessionStorage.setItem("quizResult", JSON.stringify(result)); } catch (e) {}

    const payload = {
      token: localStorage.getItem("quizToken"),
      topic: topic.title,
      total: qs.length,
      correct: correct,
      wrong: qs.length - correct - skipped,
      skipped: skipped,
      seconds: seconds
    };
    const send = fetch("/.netlify/functions/send-result", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).catch(function () {});
    const wait = new Promise(function (r) { setTimeout(r, 2500); });
    Promise.race([send, wait]).then(function () { location.href = "result.html"; });
  });

  window.addEventListener("quizlangchange", function () { render(); });

  // ----- ask before leaving a running test -----
  var active = true;
  function askLeave(url) {
    var go = function () { active = false; location.href = url; };
    if (window.QuizUI) {
      window.QuizUI.confirm("End the test?", "If you leave now, your progress will be lost.", "Yes, end the test", "No, continue", go);
    } else if (window.confirm("End the test?")) go();
  }
  // browser Back button: stay on the page and ask
  history.pushState({ quiz: 1 }, "", location.href);
  window.addEventListener("popstate", function () {
    if (!active) return;
    history.pushState({ quiz: 1 }, "", location.href);
    askLeave("index.html");
  });
  // links in the page (logo, "All topics", ...)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!active || !a || a.target === "_blank") return;
    e.preventDefault();
    askLeave(a.href);
  });

  render();
})();
