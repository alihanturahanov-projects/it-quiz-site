(function () {
  const box = document.getElementById("tiles");
  if (typeof TOPICS === "undefined" || !TOPICS.length) { showError("No topics found."); return; }
  TOPICS.forEach(function (t) {
    const a = h("a", "tile");
    a.href = "quiz.html?topic=" + encodeURIComponent(t.id);
    a.appendChild(h("div", "glyph", t.glyph));
    a.appendChild(h("h2", "", t.title));
    a.appendChild(h("p", "", t.desc));
    a.appendChild(h("div", "count", t.questions.length + " questions"));
    box.appendChild(a);
  });
})();
