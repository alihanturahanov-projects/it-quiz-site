// Settings (language, theme, accent color, text size, change password) and profile (name, avatar).
// Loaded after common.js and before auth.js on every page.
(function () {
  "use strict";
  var API = "/.netlify/functions/auth";
  var LS = { theme: "quizTheme", lang: "quizLang", accent: "quizAccent", size: "quizSize", prof: "quizProfile", token: "quizToken", user: "quizUser" };
  var root = document.documentElement;

  function rd(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function wr(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ================= translations (English text is the key) =================
  var DICT = {
    uz: {
      "All topics": "Barcha mavzular", "Login": "Kirish", "Register": "Ro‘yxatdan o‘tish", "Logout": "Chiqish",
      "Test your IT knowledge": "IT bilimingizni sinab ko‘ring",
      "Pick a topic, answer the questions and see your score and your time at the end.": "Mavzuni tanlang, savollarga javob bering va oxirida natija hamda vaqtingizni ko‘ring.",
      "Log in or register to take a test.": "Test topshirish uchun kiring yoki ro‘yxatdan o‘ting.",
      "Please log in or register to take a test.": "Test topshirish uchun kiring yoki ro‘yxatdan o‘ting.",
      "Quiz IT · practice your IT knowledge": "Quiz IT · IT bilimlaringizni mashq qiling",
      "Structure of web pages.": "Veb-sahifalar tuzilishi.", "Styling and layout.": "Dizayn va joylashuv.",
      "Logic in the browser.": "Brauzerdagi mantiq.", "Basics of Python.": "Python asoslari.",
      "Time spent": "Sarflangan vaqt", "Back": "Orqaga", "Next question": "Keyingi savol", "Finish": "Yakunlash",
      "Topic not found. Go back and choose a topic.": "Mavzu topilmadi. Orqaga qaytib, mavzu tanlang.",
      "Right answers": "To‘g‘ri javoblar", "Wrong answers": "Noto‘g‘ri javoblar", "Skipped": "O‘tkazib yuborilgan", "Time taken": "Ketgan vaqt",
      "Try again": "Qayta urinish", "Choose another topic": "Boshqa mavzu tanlash", "Your answers": "Javoblaringiz",
      "Your answer": "Sizning javobingiz", "Correct": "To‘g‘ri", "no answer": "javob yo‘q",
      "No result found. Take a quiz first.": "Natija topilmadi. Avval testni topshiring.",
      "Log in to take a test.": "Test topshirish uchun tizimga kiring.", "Password": "Parol", "Forgot password?": "Parolni unutdingizmi?",
      "Create an account": "Hisob yaratish", "or": "yoki", "Create a new account.": "Yangi hisob yarating.",
      "Phone number": "Telefon raqam", "Email": "Email", "3-20 letters or digits": "3-20 ta harf yoki raqam",
      "at least 6 characters": "kamida 6 ta belgi", "Create account": "Hisob yaratish", "Already have an account?": "Hisobingiz bormi?",
      "Reset password": "Parolni tiklash",
      "Enter the phone number and email you registered with, and a new password.": "Ro‘yxatdan o‘tgan telefon raqam va emailingizni hamda yangi parolni kiriting.",
      "New password": "Yangi parol", "Change password": "Parolni o‘zgartirish", "Go to login": "Kirishga o‘tish", "Back to": "Qaytish:",
      "Password changed. You can log in now.": "Parol o‘zgartirildi. Endi kirishingiz mumkin.",
      "Choose a topic": "Mavzuni tanlang", "Test": "Test", "Results": "Natijalar",
      "Wrong login or password.": "Login yoki parol noto‘g‘ri.", "This login is already taken.": "Bu login band.",
      "This email is already registered.": "Bu email allaqachon ro‘yxatdan o‘tgan.",
      "This phone number is already registered.": "Bu telefon raqam allaqachon ro‘yxatdan o‘tgan.",
      "Enter a valid phone number.": "To‘g‘ri telefon raqam kiriting.", "Enter a valid email address.": "To‘g‘ri email manzil kiriting.",
      "Password must be at least 6 characters.": "Parol kamida 6 ta belgidan iborat bo‘lsin.",
      "Login must be 3-20 characters: letters, digits, _ . -": "Login 3-20 ta belgi bo‘lsin: harflar, raqamlar, _ . -",
      "Too many attempts. Try again in 10 minutes.": "Juda ko‘p urinish. 10 daqiqadan so‘ng qayta urinib ko‘ring.",
      "Please log in again.": "Iltimos, qaytadan kiring.",
      "This phone number and email do not belong to the same account.": "Bu telefon raqam va email bitta hisobga tegishli emas.",
      "Cannot reach the server. Accounts work only on the live Netlify site.": "Serverga ulanib bo‘lmadi. Hisoblar faqat Netlify’dagi sayt orqali ishlaydi.",
      "Something went wrong. Try again.": "Xatolik yuz berdi. Qayta urinib ko‘ring.",
      "Topics": "Mavzular", "Settings": "Sozlamalar", "Profile": "Profil", "Edit profile": "Profilni tahrirlash",
      "Change photo": "Rasmni o‘zgartirish", "Remove photo": "Rasmni o‘chirish", "Display name": "Ko‘rinadigan ism",
      "Save": "Saqlash", "Close": "Yopish", "Language": "Til", "Theme": "Tema", "Light": "Yorug‘", "Dark": "Qorong‘i", "System": "Tizim",
      "Accent color": "Asosiy rang", "Text size": "Matn o‘lchami", "Small": "Kichik", "Normal": "O‘rtacha", "Large": "Katta",
      "Blue": "Ko‘k", "Green": "Yashil", "Orange": "To‘q sariq", "Pink": "Pushti",
      "Current password": "Joriy parol", "Repeat new password": "Yangi parolni takrorlang",
      "Passwords do not match.": "Parollar mos kelmadi.", "Password changed.": "Parol o‘zgartirildi.",
      "Appearance": "Ko‘rinish", "Log in to change your password.": "Parolni o‘zgartirish uchun tizimga kiring.",
      "Choose an image file.": "Rasm faylini tanlang.", "Invalid image. Choose another photo.": "Rasm yaroqsiz. Boshqa rasm tanlang.",
      "Current password is wrong.": "Joriy parol noto‘g‘ri.", "Phone": "Telefon",
      "End the test?": "Testni tugatasizmi?", "If you leave now, your progress will be lost.": "Hozir chiqsangiz, natijangiz saqlanmaydi.",
      "Yes, end the test": "Ha, tugatish", "No, continue": "Yo‘q, davom etish"
    },
    ru: {
      "All topics": "Все темы", "Login": "Войти", "Register": "Регистрация", "Logout": "Выйти",
      "Test your IT knowledge": "Проверьте свои знания в IT",
      "Pick a topic, answer the questions and see your score and your time at the end.": "Выберите тему, ответьте на вопросы и в конце узнайте свой результат и время.",
      "Log in or register to take a test.": "Войдите или зарегистрируйтесь, чтобы пройти тест.",
      "Please log in or register to take a test.": "Войдите или зарегистрируйтесь, чтобы пройти тест.",
      "Quiz IT · practice your IT knowledge": "Quiz IT · тренируйте свои знания в IT",
      "Structure of web pages.": "Структура веб-страниц.", "Styling and layout.": "Стили и вёрстка.",
      "Logic in the browser.": "Логика в браузере.", "Basics of Python.": "Основы Python.",
      "Time spent": "Затраченное время", "Back": "Назад", "Next question": "Следующий вопрос", "Finish": "Завершить",
      "Topic not found. Go back and choose a topic.": "Тема не найдена. Вернитесь и выберите тему.",
      "Right answers": "Правильные ответы", "Wrong answers": "Неправильные ответы", "Skipped": "Пропущено", "Time taken": "Затраченное время",
      "Try again": "Попробовать снова", "Choose another topic": "Выбрать другую тему", "Your answers": "Ваши ответы",
      "Your answer": "Ваш ответ", "Correct": "Верно", "no answer": "нет ответа",
      "No result found. Take a quiz first.": "Результат не найден. Сначала пройдите тест.",
      "Log in to take a test.": "Войдите, чтобы пройти тест.", "Password": "Пароль", "Forgot password?": "Забыли пароль?",
      "Create an account": "Создать аккаунт", "or": "или", "Create a new account.": "Создайте новый аккаунт.",
      "Phone number": "Номер телефона", "Email": "Email", "3-20 letters or digits": "3–20 букв или цифр",
      "at least 6 characters": "не менее 6 символов", "Create account": "Создать аккаунт", "Already have an account?": "Уже есть аккаунт?",
      "Reset password": "Сброс пароля",
      "Enter the phone number and email you registered with, and a new password.": "Введите номер телефона и email, указанные при регистрации, и новый пароль.",
      "New password": "Новый пароль", "Change password": "Изменить пароль", "Go to login": "Перейти ко входу", "Back to": "Назад к",
      "Password changed. You can log in now.": "Пароль изменён. Теперь можно войти.",
      "Choose a topic": "Выберите тему", "Test": "Тест", "Results": "Результаты",
      "Wrong login or password.": "Неверный логин или пароль.", "This login is already taken.": "Этот логин уже занят.",
      "This email is already registered.": "Этот email уже зарегистрирован.",
      "This phone number is already registered.": "Этот номер телефона уже зарегистрирован.",
      "Enter a valid phone number.": "Введите корректный номер телефона.", "Enter a valid email address.": "Введите корректный email.",
      "Password must be at least 6 characters.": "Пароль должен содержать не менее 6 символов.",
      "Login must be 3-20 characters: letters, digits, _ . -": "Логин: 3–20 символов, буквы, цифры, _ . -",
      "Too many attempts. Try again in 10 minutes.": "Слишком много попыток. Повторите через 10 минут.",
      "Please log in again.": "Пожалуйста, войдите снова.",
      "This phone number and email do not belong to the same account.": "Этот номер телефона и email не принадлежат одному аккаунту.",
      "Cannot reach the server. Accounts work only on the live Netlify site.": "Нет связи с сервером. Аккаунты работают только на сайте в Netlify.",
      "Something went wrong. Try again.": "Что-то пошло не так. Попробуйте ещё раз.",
      "Topics": "Темы", "Settings": "Настройки", "Profile": "Профиль", "Edit profile": "Редактировать профиль",
      "Change photo": "Сменить фото", "Remove photo": "Удалить фото", "Display name": "Отображаемое имя",
      "Save": "Сохранить", "Close": "Закрыть", "Language": "Язык", "Theme": "Тема", "Light": "Светлая", "Dark": "Тёмная", "System": "Системная",
      "Accent color": "Акцентный цвет", "Text size": "Размер текста", "Small": "Мелкий", "Normal": "Обычный", "Large": "Крупный",
      "Blue": "Синий", "Green": "Зелёный", "Orange": "Оранжевый", "Pink": "Розовый",
      "Current password": "Текущий пароль", "Repeat new password": "Повторите новый пароль",
      "Passwords do not match.": "Пароли не совпадают.", "Password changed.": "Пароль изменён.",
      "Appearance": "Внешний вид", "Log in to change your password.": "Войдите, чтобы изменить пароль.",
      "Choose an image file.": "Выберите файл изображения.", "Invalid image. Choose another photo.": "Недопустимое изображение. Выберите другое фото.",
      "Current password is wrong.": "Текущий пароль неверный.", "Phone": "Телефон",
      "End the test?": "Завершить тест?", "If you leave now, your progress will be lost.": "Если выйдете сейчас, прогресс будет потерян.",
      "Yes, end the test": "Да, завершить", "No, continue": "Нет, продолжить"
    }
  };
  function ruPlural(n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "вопрос" : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? "вопроса" : "вопросов"); }
  var PATTERNS = [
    [/^Question (\d+) of (\d+)$/, function (m, l) { return l === "uz" ? m[1] + "-savol, jami " + m[2] + " ta" : "Вопрос " + m[1] + " из " + m[2]; }],
    [/^(\d+) questions$/, function (m, l) { return l === "uz" ? m[1] + " ta savol" : m[1] + " " + ruPlural(+m[1]); }],
    [/^You scored (\d+) \/ (\d+)$/, function (m, l) { return (l === "uz" ? "Natijangiz: " : "Ваш результат: ") + m[1] + " / " + m[2]; }],
    [/^Quiz IT – (.+)$/, function (m) { var t = lookup(m[1]); return "Quiz IT – " + (t === null ? m[1] : t); }]
  ];

  var lang = rd(LS.lang, "en");
  if (lang !== "en" && !DICT[lang]) lang = "en";

  function lookup(core) {
    var d = DICT[lang];
    if (d && Object.prototype.hasOwnProperty.call(d, core)) return d[core];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = core.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m, lang);
    }
    return null;
  }
  function tr(s) {
    if (lang === "en") return s;
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2]) return s;
    var out = lookup(m[2]);
    return out === null ? s : m[1] + out + m[3];
  }

  var SKIP = "script,style,code,pre,textarea,[data-notr],.question,.option,.explain,.item h3";
  var seen = new WeakMap();
  function doText(n) {
    var rec = seen.get(n), cur = n.nodeValue;
    if (rec && cur === rec.tr) {
      var want = tr(rec.en);
      if (want !== cur) { n.nodeValue = want; rec.tr = want; }
      return;
    }
    var out = tr(cur);
    if (out !== cur) { seen.set(n, { en: cur, tr: out }); n.nodeValue = out; } else seen.delete(n);
  }
  function doAttr(el, a) {
    var cur = el.getAttribute(a);
    if (cur === null) return;
    var en = el.getAttribute("data-en-" + a), tv = el.getAttribute("data-tr-" + a);
    if (en !== null && cur === tv) {
      var want = tr(en);
      if (want !== cur) { el.setAttribute(a, want); el.setAttribute("data-tr-" + a, want); }
      return;
    }
    var out = tr(cur);
    if (out !== cur) { el.setAttribute("data-en-" + a, cur); el.setAttribute("data-tr-" + a, out); el.setAttribute(a, out); }
  }
  var ATTRS = ["placeholder", "aria-label", "title"];
  function doAttrs(el) { for (var i = 0; i < ATTRS.length; i++) doAttr(el, ATTRS[i]); }
  function doTree(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (p && p.nodeType === 1 && !p.closest(SKIP)) doText(n);
      return;
    }
    if (n.nodeType !== 1 || n.closest(SKIP)) return;
    doAttrs(n);
    var w = document.createTreeWalker(n, 5, {
      acceptNode: function (x) {
        if (x.nodeType === 3) return NodeFilter.FILTER_ACCEPT;
        if (x.matches(SKIP)) return NodeFilter.FILTER_REJECT;
        doAttrs(x);
        return NodeFilter.FILTER_SKIP;
      }
    });
    var t;
    while ((t = w.nextNode())) doText(t);
  }

  var obs = new MutationObserver(function (muts) {
    obs.disconnect();
    muts.forEach(function (m) {
      if (m.type === "childList") Array.prototype.forEach.call(m.addedNodes, doTree);
      else if (m.type === "characterData") doTree(m.target);
      else if (m.type === "attributes") doAttr(m.target, m.attributeName);
    });
    observe();
  });
  function observe() {
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  var titleObs = new MutationObserver(function () {
    titleObs.disconnect();
    var t = document.querySelector("title");
    if (t && t.firstChild) doText(t.firstChild);
    watchTitle();
  });
  function watchTitle() {
    var t = document.querySelector("title");
    if (t) titleObs.observe(t, { childList: true, characterData: true, subtree: true });
  }
  function applyAll() {
    obs.disconnect(); titleObs.disconnect();
    root.lang = lang;
    doTree(document.body);
    var t = document.querySelector("title");
    if (t && t.firstChild) doText(t.firstChild);
    observe(); watchTitle();
  }

  // ================= look: theme, accent, text size =================
  var ACCENTS = {
    blue: { l: ["#3b3bf5", "#e6e6ff"], d: ["#8f8fff", "#26264f"] },
    green: { l: ["#0e8a5f", "#dff4ea"], d: ["#3ccf91", "#10352a"] },
    orange: { l: ["#d9480f", "#ffe8d9"], d: ["#ff9a57", "#3d2410"] },
    pink: { l: ["#d6336c", "#fde4ee"], d: ["#ff7aa8", "#3d1626"] }
  };
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() { var t = rd(LS.theme, "system"); return t === "dark" || (t === "system" && !!(mq && mq.matches)); }
  function applyLook() {
    var dark = isDark();
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    var p = ACCENTS[rd(LS.accent, "blue")] || ACCENTS.blue, c = dark ? p.d : p.l;
    root.style.setProperty("--accent", c[0]);
    root.style.setProperty("--accent-soft", c[1]);
    root.style.fontSize = { small: "14px", normal: "16px", large: "18px" }[rd(LS.size, "normal")] || "16px";
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", applyLook);

  // ================= server =================
  function api(body) {
    return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .catch(function () { throw new Error("Cannot reach the server. Accounts work only on the live Netlify site."); })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok) { var e = new Error(data.error || "Something went wrong. Try again."); e.status = res.status; throw e; }
          return data;
        });
      });
  }
  function token() { return rd(LS.token, ""); }
  function loginName() { return rd(LS.user, ""); }
  function getProf() {
    try { var p = JSON.parse(rd(LS.prof, "null")); if (p && p.login === loginName()) return p; } catch (e) {}
    return { login: loginName(), name: "", email: "", phone: "", avatar: "" };
  }
  function setProf(p) { wr(LS.prof, JSON.stringify(p)); }
  function fetchProfile() {
    if (!token()) return;
    api({ action: "profile", token: token() }).then(function (p) {
      setProf(p);
      renderAccount(loginName());
    }).catch(function () {});
  }

  // ================= small DOM helpers =================
  function avatarEl(prof, size, tag) {
    var a = h(tag || "div", "avatar");
    a.style.setProperty("--s", size + "px");
    a.style.fontSize = Math.round(size * 0.42) + "px";
    a.setAttribute("data-notr", "");
    if (prof.avatar) {
      var im = document.createElement("img"); im.src = prof.avatar; im.alt = ""; a.appendChild(im);
    } else {
      a.appendChild(document.createTextNode(((prof.name || prof.login || "?").trim().charAt(0) || "?").toUpperCase()));
    }
    return a;
  }
  function note(cls) { var p = h("p", cls); p.hidden = true; return p; }
  function say(el, text) { el.textContent = text || ""; el.hidden = !text; }
  function field(label, type, ac) {
    var l = h("label", "field", label), i = document.createElement("input");
    i.type = type; if (ac) i.autocomplete = ac;
    l.appendChild(i);
    return { box: l, input: i };
  }

  // ================= modal =================
  var ov = null;
  function closeModal() { if (ov) { ov.remove(); ov = null; } }
  function openModal(title, build) {
    closeModal();
    ov = h("div", "overlay");
    var m = h("div", "modal");
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    var top = h("div", "modal-top");
    top.appendChild(h("h2", "", title));
    var x = h("button", "icon-btn", "✕"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.addEventListener("click", closeModal);
    top.appendChild(x); m.appendChild(top);
    build(m);
    ov.appendChild(m);
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) closeModal(); });
    document.body.appendChild(ov);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); var mn = document.getElementById("profile-menu"); if (mn) mn.hidden = true; }
  });
  document.addEventListener("click", function (e) {
    var mn = document.getElementById("profile-menu");
    if (mn && !mn.hidden && !mn.contains(e.target)) mn.hidden = true;
  });

  // Yes/No question. Closing the window (X, Esc, click outside) counts as "No".
  function confirmDialog(title, text, yesText, noText, onYes) {
    openModal(title, function (m) {
      m.appendChild(h("p", "confirm-text", text));
      var row = h("div", "confirm-row");
      var no = h("button", "btn ghost", noText), yes = h("button", "btn", yesText);
      no.type = yes.type = "button";
      no.addEventListener("click", closeModal);
      yes.addEventListener("click", function () { closeModal(); onYes(); });
      row.appendChild(no); row.appendChild(yes); m.appendChild(row);
    });
  }

  function group(m, title) { var g = h("div", "set-group"); g.appendChild(h("h3", "", title)); m.appendChild(g); return g; }
  function seg(g, opts, cur, onPick) {
    var row = h("div", "seg");
    opts.forEach(function (o) {
      var b = h("button", "", o[1]); b.type = "button";
      if (o[2]) b.setAttribute("data-notr", "");
      b.setAttribute("aria-pressed", String(o[0] === cur));
      b.addEventListener("click", function () {
        onPick(o[0]);
        Array.prototype.forEach.call(row.children, function (c, i) { c.setAttribute("aria-pressed", String(opts[i][0] === o[0])); });
      });
      row.appendChild(b);
    });
    g.appendChild(row);
  }

  // ================= settings modal =================
  function openSettings() {
    openModal("Settings", function (m) {
      var g1 = group(m, "Language");
      seg(g1, [["uz", "O‘zbekcha", 1], ["ru", "Русский", 1], ["en", "English", 1]], lang, function (v) {
        lang = v; wr(LS.lang, v); applyAll();
        window.dispatchEvent(new Event("quizlangchange"));
      });

      var g2 = group(m, "Theme");
      seg(g2, [["light", "Light"], ["dark", "Dark"], ["system", "System"]], rd(LS.theme, "system"), function (v) { wr(LS.theme, v); applyLook(); });

      var g3 = group(m, "Accent color");
      var sw = h("div", "swatches"), cur = rd(LS.accent, "blue");
      [["blue", "Blue"], ["green", "Green"], ["orange", "Orange"], ["pink", "Pink"]].forEach(function (a) {
        var b = h("button", "swatch"); b.type = "button";
        b.style.background = ACCENTS[a[0]].l[0];
        b.setAttribute("aria-label", a[1]); b.setAttribute("aria-pressed", String(a[0] === cur));
        b.addEventListener("click", function () {
          wr(LS.accent, a[0]); applyLook();
          Array.prototype.forEach.call(sw.children, function (c) { c.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
        });
        sw.appendChild(b);
      });
      g3.appendChild(sw);

      var g4 = group(m, "Text size");
      seg(g4, [["small", "Small"], ["normal", "Normal"], ["large", "Large"]], rd(LS.size, "normal"), function (v) { wr(LS.size, v); applyLook(); });

      var g5 = group(m, "Password");
      if (!token()) { g5.appendChild(h("p", "readonly", "Log in to change your password.")); return; }
      var f1 = field("Current password", "password", "current-password");
      var f2 = field("New password", "password", "new-password");
      var f3 = field("Repeat new password", "password", "new-password");
      var err = note("error"), ok = note("success");
      var btn = h("button", "btn", "Change password"); btn.type = "button";
      btn.addEventListener("click", function () {
        say(err, ""); say(ok, "");
        if (f2.input.value.length < 6) return say(err, "Password must be at least 6 characters.");
        if (f2.input.value !== f3.input.value) return say(err, "Passwords do not match.");
        btn.disabled = true;
        api({ action: "change_password", token: token(), currentPassword: f1.input.value, newPassword: f2.input.value })
          .then(function () { say(ok, "Password changed."); f1.input.value = f2.input.value = f3.input.value = ""; })
          .catch(function (e) { say(err, e.message); })
          .then(function () { btn.disabled = false; });
      });
      [f1.box, f2.box, f3.box, err, ok, btn].forEach(function (x) { g5.appendChild(x); });
    });
  }

  // ================= profile modal =================
  function resizeImage(file, cb) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var S = 160, c = document.createElement("canvas"); c.width = c.height = S;
      var ctx = c.getContext("2d"), s = Math.min(img.width, img.height);
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, S, S);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, S, S);
      URL.revokeObjectURL(url);
      cb(null, c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(new Error("Choose an image file.")); };
    img.src = url;
  }

  function openProfile() {
    if (!token()) return;
    var prof = getProf(), pic = prof.avatar || "";
    openModal("Profile", function (m) {
      var holder = h("div"), nameF = field("Display name", "text", "name");
      nameF.input.maxLength = 40; nameF.input.value = prof.name || "";
      function paint() {
        holder.innerHTML = "";
        holder.appendChild(avatarEl({ avatar: pic, name: nameF.input.value, login: prof.login }, 88));
      }
      paint();
      nameF.input.addEventListener("input", function () { if (!pic) paint(); });

      var file = document.createElement("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
      var err = note("error");
      var change = h("button", "btn ghost small", "Change photo"); change.type = "button";
      var remove = h("button", "btn ghost small", "Remove photo"); remove.type = "button";
      change.addEventListener("click", function () { file.click(); });
      remove.addEventListener("click", function () { pic = ""; paint(); });
      file.addEventListener("change", function () {
        var f = file.files && file.files[0]; say(err, "");
        if (!f) return;
        if (!/^image\//.test(f.type)) return say(err, "Choose an image file.");
        resizeImage(f, function (e, data) { if (e) say(err, e.message); else { pic = data; paint(); } });
        file.value = "";
      });

      var row = h("div", "profile-edit"), btns = h("div", "btns");
      btns.appendChild(change); btns.appendChild(remove);
      row.appendChild(holder); row.appendChild(btns); row.appendChild(file);
      m.appendChild(row);
      m.appendChild(nameF.box);

      function info(label, value) {
        if (!value) return;
        var p = h("p", "readonly"), b = h("b", "", value); b.setAttribute("data-notr", "");
        p.appendChild(h("span", "", label)); p.appendChild(document.createTextNode(": ")); p.appendChild(b);
        m.appendChild(p);
      }
      info("Login", prof.login); info("Email", prof.email); info("Phone", prof.phone);

      m.appendChild(err);
      var save = h("button", "btn", "Save"); save.type = "button";
      save.addEventListener("click", function () {
        say(err, ""); save.disabled = true;
        api({ action: "update_profile", token: token(), name: nameF.input.value, avatar: pic })
          .then(function (p) { setProf(p); closeModal(); renderAccount(loginName()); })
          .catch(function (e) { say(err, e.message); save.disabled = false; });
      });
      m.appendChild(save);
    });
  }

  // ================= header: gear + avatar button + menu =================
  var logoutFn = null;
  var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  function buildMenu(prof) {
    var menu = h("div", "menu"); menu.id = "profile-menu"; menu.hidden = true;
    var head = h("div", "menu-head"), info = h("div");
    var nm = h("b", "", prof.name || prof.login), sub = h("span", "", prof.email || "@" + prof.login);
    nm.setAttribute("data-notr", ""); sub.setAttribute("data-notr", "");
    info.appendChild(nm); info.appendChild(sub);
    head.appendChild(avatarEl(prof, 48)); head.appendChild(info);
    menu.appendChild(head);
    function item(text, fn) {
      var b = h("button", "menu-item", text); b.type = "button";
      b.addEventListener("click", function () { menu.hidden = true; fn(); });
      menu.appendChild(b);
    }
    item("Edit profile", openProfile);
    item("Settings", openSettings);
    item("Logout", function () { if (logoutFn) logoutFn(); });
    return menu;
  }

  function renderAccount(login, onLogout) {
    if (onLogout) logoutFn = onLogout;
    var chip = document.getElementById("user-chip"), area = document.getElementById("auth-area");
    if (!area) return;
    if (chip) chip.hidden = true;
    area.innerHTML = "";
    var gear = h("button", "icon-btn"); gear.type = "button"; gear.innerHTML = GEAR;
    gear.setAttribute("aria-label", "Settings"); gear.addEventListener("click", openSettings);
    area.appendChild(gear);
    if (!login) {
      var a = h("a", "btn ghost small", "Login"); a.href = "login.html";
      var b = h("a", "btn small", "Register"); b.href = "register.html";
      area.appendChild(a); area.appendChild(b);
      return;
    }
    var prof = getProf(); prof.login = login;
    var btn = avatarEl(prof, 42, "button");
    btn.type = "button"; btn.classList.add("avatar-btn");
    btn.setAttribute("aria-label", "Profile"); btn.setAttribute("aria-haspopup", "true");
    var menu = buildMenu(prof);
    btn.addEventListener("click", function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; });
    area.appendChild(btn); area.appendChild(menu);
  }

  window.QuizUI = { lang: function () { return lang; }, confirm: confirmDialog, renderAccount: renderAccount, openSettings: openSettings, openProfile: openProfile };

  // ================= start =================
  applyLook();
  applyAll();
  var hs = document.getElementById("home-settings");
  if (hs) hs.addEventListener("click", openSettings);
  if (token()) fetchProfile();
})();
