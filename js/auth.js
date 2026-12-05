(function () {
  var API = "/.netlify/functions/auth";
  var REQUIRE_LOGIN = true; // tests need an account
  var T = "quizToken", U = "quizUser", N = "quizNext";
  var page = location.pathname.split("/").pop() || "index.html";
  var guarded = REQUIRE_LOGIN && (page === "quiz.html" || page === "result.html");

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
    localStorage.removeItem("quizProfile");
  }
  function logout() {
    clear();
    location.href = "index.html";
  }
  function toLogin() {
    try { sessionStorage.setItem(N, page + location.search); } catch (e) {}
    location.replace("login.html");
  }
  function goNext() {
    var n = null;
    try { n = sessionStorage.getItem(N); sessionStorage.removeItem(N); } catch (e) {}
    location.href = n || "index.html";
  }

  function renderHeader(login) {
    if (window.QuizUI) { window.QuizUI.renderAccount(login, logout); }
    else renderHeaderOld(login);
    var note = document.getElementById("login-note");
    if (note) note.hidden = !!login;
  }
  function renderHeaderOld(login) {
    var chip = document.getElementById("user-chip");
    var area = document.getElementById("auth-area");
    if (chip && area) {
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
    }
    var note = document.getElementById("login-note");
    if (note) note.hidden = !!login;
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
        .then(function (d) { save(d); goNext(); })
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
      call({ action: "register", phone: val("phone"), email: val("email"), login: val("login"), password: val("password") })
        .then(function (d) { save(d); goNext(); })
        .catch(function (e) { msg("form-err", e.message, true); busy(f, false); });
    });
  }

  function bindReset() {
    var f = document.getElementById("reset-form");
    if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      msg("form-err", "", false); msg("form-ok", "", false);
      busy(f, true);
      call({ action: "reset", phone: val("phone"), email: val("email"), password: val("newpass") })
        .then(function () {
          f.hidden = true;
          msg("form-ok", "Password changed. You can log in now.", true);
          var go = document.getElementById("go-login");
          if (go) go.hidden = false;
        })
        .catch(function (e) { msg("form-err", e.message, true); busy(f, false); });
    });
  }

  // ----- Sign in with Google (button appears only when GOOGLE_CLIENT_ID is set in Netlify) -----
  function initGoogle() {
    var box = document.getElementById("google-box");
    var holder = document.getElementById("google-btn");
    if (!box || !holder) return;
    call({ action: "config" }).then(function (c) {
      if (!c.googleClientId) return;
      var s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true; s.defer = true;
      s.onload = function () {
        window.google.accounts.id.initialize({
          client_id: c.googleClientId,
          callback: function (resp) {
            msg("form-err", "", false);
            call({ action: "google", credential: resp.credential })
              .then(function (d) { save(d); goNext(); })
              .catch(function (e) { msg("form-err", e.message, true); });
          }
        });
        window.google.accounts.id.renderButton(holder, {
          theme: "outline", size: "large", text: "continue_with", shape: "rectangular",
          width: Math.max(200, Math.min(340, box.clientWidth || 340))
        });
        box.hidden = false;
      };
      document.head.appendChild(s);
    }).catch(function () {});
  }

  // ----- start -----
  var token = localStorage.getItem(T);
  var cached = localStorage.getItem(U);

  if (guarded && !token) { toLogin(); return; }
  if (token && cached && (page === "login.html" || page === "register.html")) {
    goNext();
    return;
  }

  renderHeader(token ? cached : null);
  bindLogin(); bindRegister(); bindReset(); initGoogle();

  var nn = document.getElementById("next-note");
  if (nn) { try { nn.hidden = !sessionStorage.getItem(N); } catch (e) {} }

  if (token) {
    call({ action: "me", token: token }).then(function (d) {
      localStorage.setItem(U, d.login);
      renderHeader(d.login);
    }).catch(function (e) {
      if (e.status === 401) {
        clear();
        renderHeader(null);
        if (guarded) toLogin();
      }
    });
  }
})();
