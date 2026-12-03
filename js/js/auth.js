(function () {
  var API = "/.netlify/functions/auth";
  var REQUIRE_LOGIN = false; // set to true to force login before taking a quiz
  var T = "quizToken", U = "quizUser";
  var page = location.pathname.split("/").pop() || "index.html";

  function call(body) {
    return fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).catch(function () {
      throw new Error("Cannot reach the server. Accounts work only on the live Netlify site.");
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var err = new Error(data.error || "Something went wrong. Try again.");
          err.status = res.status;
          throw err;
        }
        return data;
      });
    });
  }

  function save(data) {
    localStorage.setItem(T, data.token);
    localStorage.setItem(U, data.login);
  }
  function clear() {
    localStorage.removeItem(T);
    localStorage.removeItem(U);
  }
  function logout() {
    clear();
    location.href = "index.html";
  }

  function renderHeader(login) {
    var chip = document.getElementById("user-chip");
    var area = document.getElementById("auth-area");
    if (!chip || !area) return;
    area.innerHTML = "";
    if (login) {
      chip.textContent = login;
      chip.hidden = false;
      var out = h("button", "btn ghost small", "Logout");
      out.type = "button";
      out.addEventListener("click", logout);
      area.appendChild(out);
    } else {
      chip.hidden = true;
      var a = h("a", "btn ghost small", "Login"); a.href = "login.html";
      var b = h("a", "btn small", "Register"); b.href = "register.html";
      area.appendChild(a); area.appendChild(b);
    }
    var nm = document.getElementById("name");
    if (nm && login && !nm.value) nm.value = login;
  }

  // ----- form helpers -----
  function msg(id, text, show) {
    var e = document.getElementById(id);
    if (!e) return;
    e.textContent = text || "";
    e.hidden = !show;
  }
  function busy(form, on) {
    var b = form.querySelector("button[type=submit]");
    if (b) b.disabled = on;
  }
  function val(id) { return document.getElementById(id).value; }

  function bindLogin() {
    var f = document.getElementById("login-form");
    if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      msg("form-err", "", false);
      busy(f, true);
      call({ action: "login", login: val("login"), password: val("password") })
        .then(function (d) { save(d); location.href = "index.html"; })
        .catch(function (e) { msg("form-err", e.message, true); busy(f, false); });
    });
  }

  function bindRegister() {
    var f = document.getElementById("register-form");
    if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      msg("form-err", "", false);
      busy(f, true);
      call({ action: "register", phone: val("phone"), login: val("login"), password: val("password") })
        .then(function (d) { save(d); location.href = "index.html"; })
        .catch(function (e) { msg("form-err", e.message, true); busy(f, false); });
    });
  }

  function bindForgot() {
    var f1 = document.getElementById("forgot-form");
    var f2 = document.getElementById("reset-form");
    if (!f1 || !f2) return;
    var phone = "";
    f1.addEventListener("submit", function (ev) {
      ev.preventDefault();
      msg("form-err", "", false); msg("form-ok", "", false);
      busy(f1, true);
      phone = val("phone");
      call({ action: "forgot", phone: phone })
        .then(function () {
          f1.hidden = true; f2.hidden = false;
          msg("form-ok", "If this phone number is registered, a 6-digit code was sent to the site administrator. Ask the administrator for the code, then enter it below. The code is valid for 10 minutes.", true);
        })
        .catch(function (e) { msg("form-err", e.message, true); busy(f1, false); });
    });
    f2.addEventListener("submit", function (ev) {
      ev.preventDefault();
      msg("form-err", "", false);
      busy(f2, true);
      call({ action: "reset", phone: phone, code: val("code"), password: val("newpass") })
        .then(function () {
          f2.hidden = true;
          msg("form-ok", "Password changed. You can log in now.", true);
          var go = document.getElementById("go-login");
          if (go) go.hidden = false;
        })
        .catch(function (e) { msg("form-err", e.message, true); busy(f2, false); });
    });
  }

  // ----- start -----
  var token = localStorage.getItem(T);
  var cached = localStorage.getItem(U);

  if (REQUIRE_LOGIN && !token && (page === "quiz.html" || page === "result.html")) {
    location.replace("login.html");
    return;
  }
  if (token && cached && (page === "login.html" || page === "register.html")) {
    location.replace("index.html");
    return;
  }

  renderHeader(token ? cached : null);
  bindLogin(); bindRegister(); bindForgot();

  if (token) {
    call({ action: "me", token: token }).then(function (d) {
      localStorage.setItem(U, d.login);
      renderHeader(d.login);
    }).catch(function (e) {
      if (e.status === 401) {
        clear();
        renderHeader(null);
        if (REQUIRE_LOGIN && (page === "quiz.html" || page === "result.html")) location.replace("login.html");
      }
    });
  }
})();
