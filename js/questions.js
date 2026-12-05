const TOPICS = [
  {
    id: "html", glyph: "</>", title: "HTML", desc: "Structure of web pages.",
    questions: [
      { q: "What does HTML stand for?", options: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Markup Logic", "Home Tool Markup Language"], answer: 0, explain: "HTML is HyperText Markup Language, the standard language for web page structure." },
      { q: "Which tag creates the largest heading?", options: ["<h6>", "<head>", "<h1>", "<header>"], answer: 2, explain: "<h1> is the top-level (largest) heading; <h6> is the smallest." },
      { q: "Which attribute sets the destination of a link?", options: ["src", "href", "link", "target"], answer: 1, explain: "<a href=\"...\"> defines where the link goes." },
      { q: "Which tag makes an unordered (bulleted) list?", options: ["<ol>", "<li>", "<ul>", "<list>"], answer: 2, explain: "<ul> is an unordered list; <ol> is ordered; <li> is an item." },
      { q: "Which tag embeds an image?", options: ["<picture-src>", "<image>", "<img>", "<png>"], answer: 2, explain: "<img src=\"...\" alt=\"...\"> embeds an image." },
      { q: "Where does the text shown in the browser tab come from?", options: ["<h1>", "<title> inside <head>", "<meta name=\"tab\">", "<footer>"], answer: 1, explain: "The <title> element inside <head> sets the tab title." },
      { q: "Which of these is a semantic element?", options: ["<div>", "<span>", "<b>", "<article>"], answer: 3, explain: "<article> describes its meaning; <div> and <span> are generic." },
      { q: "Which attribute gives alternative text for an image?", options: ["title", "alt", "text", "caption"], answer: 1, explain: "alt is read by screen readers and shown if the image fails to load." }
    ]
  },
  {
    id: "css", glyph: "{ }", title: "CSS", desc: "Styling and layout.",
    questions: [
      { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], answer: 1, explain: "CSS is Cascading Style Sheets." },
      { q: "Which selector targets the element with id=\"main\"?", options: [".main", "main", "#main", "*main"], answer: 2, explain: "# selects by id, . selects by class." },
      { q: "Which property changes text color?", options: ["font-color", "text-color", "color", "background"], answer: 2, explain: "color sets the text color." },
      { q: "Which declaration creates a flex container?", options: ["display: flex;", "flex: container;", "position: flex;", "layout: flex;"], answer: 0, explain: "display: flex turns an element into a flex container." },
      { q: "Which property adds space outside an element's border?", options: ["padding", "spacing", "margin", "gap"], answer: 2, explain: "margin is outside the border, padding is inside." },
      { q: "Which selector targets class=\"box\"?", options: ["#box", ".box", "box", "@box"], answer: 1, explain: ".box selects elements with that class." },
      { q: "What does box-sizing: border-box do?", options: ["Removes borders", "Includes padding and border in the width", "Adds a border to every box", "Makes boxes square"], answer: 1, explain: "With border-box, width includes padding and border." },
      { q: "Which unit is relative to the root font size?", options: ["px", "em", "rem", "pt"], answer: 2, explain: "rem is relative to the font size of the root (html) element." }
    ]
  },
  {
    id: "javascript", glyph: "JS", title: "JavaScript", desc: "Logic in the browser.",
    questions: [
      { q: "Which keyword declares a constant?", options: ["var", "let", "const", "static"], answer: 2, explain: "const declares a binding that cannot be reassigned." },
      { q: "What does typeof null return?", options: ["\"null\"", "\"object\"", "\"undefined\"", "\"number\""], answer: 1, explain: "This is a famous historical quirk of JavaScript." },
      { q: "Which array method adds an item to the end?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0, explain: "push() adds to the end; unshift() adds to the start." },
      { q: "What does === check?", options: ["Value only", "Type only", "Value and type", "Reference only"], answer: 2, explain: "Strict equality compares both value and type." },
      { q: "What is the result of \"5\" + 3?", options: ["8", "\"53\"", "NaN", "Error"], answer: 1, explain: "+ with a string concatenates, so the result is the string \"53\"." },
      { q: "Which method turns a JSON string into an object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.decode()"], answer: 1, explain: "JSON.parse() parses text; JSON.stringify() does the opposite." },
      { q: "Which method selects an element by its id?", options: ["document.getElementById()", "document.query()", "document.findId()", "document.byId()"], answer: 0, explain: "document.getElementById(\"x\") returns the element or null." },
      { q: "What does Array.prototype.map() return?", options: ["The first match", "A number", "Nothing (undefined)", "A new array"], answer: 3, explain: "map() returns a new array with each item transformed." }
    ]
  },
  {
    id: "python", glyph: "py", title: "Python", desc: "Basics of Python.",
    questions: [
      { q: "What does print(type([])) show?", options: ["<class 'list'>", "<class 'tuple'>", "<class 'array'>", "list"], answer: 0, explain: "[] is a list, so its type is <class 'list'>." },
      { q: "Which symbol starts a single-line comment?", options: ["//", "#", "--", "/*"], answer: 1, explain: "Python comments start with #." },
      { q: "What does len(\"hello\") return?", options: ["4", "6", "5", "Error"], answer: 2, explain: "The string has 5 characters." },
      { q: "Which keyword defines a function?", options: ["func", "function", "define", "def"], answer: 3, explain: "def name(): defines a function." },
      { q: "What is 2 ** 3?", options: ["6", "8", "9", "5"], answer: 1, explain: "** is exponentiation: 2 to the power of 3 is 8." },
      { q: "Which of these is immutable?", options: ["list", "dict", "set", "tuple"], answer: 3, explain: "Tuples cannot be changed after creation." },
      { q: "Which statements handle exceptions?", options: ["try / except", "catch / throw", "do / rescue", "error / handle"], answer: 0, explain: "Python uses try / except (and optionally finally)." },
      { q: "Which creates a dictionary?", options: ["[\"a\", 1]", "(\"a\", 1)", "{\"a\": 1}", "<\"a\": 1>"], answer: 2, explain: "Curly braces with key: value pairs create a dict." }
    ]
  }
];

// Translations of the questions. Each item: [question, options or null (= keep English/code options), explanation]
const TRANS = {
  uz: {
    html: [
      [`HTML nima degani?`, null, `HTML — HyperText Markup Language, veb-sahifa tuzilmasi uchun standart til.`],
      [`Qaysi teg eng katta sarlavhani yaratadi?`, null, `<h1> — eng yuqori (eng katta) sarlavha; <h6> — eng kichigi.`],
      [`Havolaning manzilini qaysi atribut belgilaydi?`, null, `<a href="..."> havola qayerga olib borishini belgilaydi.`],
      [`Qaysi teg markerli (tartiblanmagan) ro‘yxat yaratadi?`, null, `<ul> — tartiblanmagan ro‘yxat; <ol> — tartiblangan; <li> — ro‘yxat elementi.`],
      [`Qaysi teg rasm joylaydi?`, null, `<img src="..." alt="..."> rasmni joylaydi.`],
      [`Brauzer yorlig‘ida (tab) ko‘rinadigan matn qayerdan olinadi?`, [`<h1>`, `<head> ichidagi <title>`, `<meta name="tab">`, `<footer>`], `<head> ichidagi <title> elementi yorliq nomini belgilaydi.`],
      [`Quyidagilardan qaysi biri semantik element?`, null, `<article> o‘z ma’nosini bildiradi; <div> va <span> esa umumiy elementlar.`],
      [`Rasm uchun muqobil matnni qaysi atribut beradi?`, null, `alt ekran o‘quvchilar tomonidan o‘qiladi va rasm yuklanmasa ko‘rsatiladi.`]
    ],
    css: [
      [`CSS nima degani?`, null, `CSS — Cascading Style Sheets (kaskadli uslublar jadvali).`],
      [`id="main" bo‘lgan elementni qaysi selektor tanlaydi?`, null, `# id bo‘yicha, . esa class bo‘yicha tanlaydi.`],
      [`Qaysi xususiyat matn rangini o‘zgartiradi?`, null, `color matn rangini belgilaydi.`],
      [`Qaysi e’lon flex konteyner yaratadi?`, null, `display: flex elementni flex konteynerga aylantiradi.`],
      [`Qaysi xususiyat element chegarasidan tashqarida bo‘sh joy qo‘shadi?`, null, `margin chegaradan tashqarida, padding esa ichkarida.`],
      [`class="box" bo‘lgan elementlarni qaysi selektor tanlaydi?`, null, `.box shu class’ga ega elementlarni tanlaydi.`],
      [`box-sizing: border-box nima qiladi?`, [`Chegaralarni olib tashlaydi`, `Kenglikka padding va chegarani qo‘shib hisoblaydi`, `Har bir blokka chegara qo‘shadi`, `Bloklarni kvadrat qiladi`], `border-box bilan width ichiga padding va chegara ham kiradi.`],
      [`Qaysi birlik ildiz (root) shrift o‘lchamiga nisbatan olinadi?`, null, `rem ildiz (html) elementining shrift o‘lchamiga nisbatan olinadi.`]
    ],
    javascript: [
      [`Qaysi kalit so‘z o‘zgarmas (konstanta) e’lon qiladi?`, null, `const qayta tayinlab bo‘lmaydigan o‘zgaruvchi e’lon qiladi.`],
      [`typeof null nima qaytaradi?`, null, `Bu JavaScript’ning mashhur tarixiy o‘ziga xosligi.`],
      [`Qaysi massiv metodi elementni oxiriga qo‘shadi?`, null, `push() oxiriga, unshift() esa boshiga qo‘shadi.`],
      [`=== nimani tekshiradi?`, [`Faqat qiymatni`, `Faqat turni`, `Qiymat va turni`, `Faqat havolani`], `Qat’iy tenglik ham qiymatni, ham turni solishtiradi.`],
      [`"5" + 3 natijasi nima?`, [`8`, `"53"`, `NaN`, `Xato`], `+ satr bilan ishlaganda birlashtiradi, natija "53" satri bo‘ladi.`],
      [`Qaysi metod JSON satrini obyektga aylantiradi?`, null, `JSON.parse() matnni tahlil qiladi; JSON.stringify() esa teskarisini qiladi.`],
      [`Qaysi metod elementni id bo‘yicha tanlaydi?`, null, `document.getElementById("x") elementni yoki null qaytaradi.`],
      [`Array.prototype.map() nima qaytaradi?`, [`Birinchi mos keluvchini`, `Son`, `Hech narsa (undefined)`, `Yangi massiv`], `map() har bir elementi o‘zgartirilgan yangi massiv qaytaradi.`]
    ],
    python: [
      [`print(type([])) nimani ko‘rsatadi?`, null, `[] — ro‘yxat (list), shuning uchun turi <class 'list'>.`],
      [`Bir qatorli izoh qaysi belgi bilan boshlanadi?`, null, `Python’da izohlar # bilan boshlanadi.`],
      [`len("hello") nima qaytaradi?`, [`4`, `6`, `5`, `Xato`], `Satrda 5 ta belgi bor.`],
      [`Qaysi kalit so‘z funksiya e’lon qiladi?`, null, `def name(): funksiyani e’lon qiladi.`],
      [`2 ** 3 nimaga teng?`, null, `** — darajaga ko‘tarish: 2 ning 3-darajasi 8 ga teng.`],
      [`Quyidagilardan qaysi biri o‘zgarmas (immutable)?`, null, `Tuple yaratilgandan keyin o‘zgartirib bo‘lmaydi.`],
      [`Qaysi operatorlar istisnolarni (xatolarni) qayta ishlaydi?`, null, `Python try / except (va ixtiyoriy finally) dan foydalanadi.`],
      [`Qaysi biri lug‘at (dict) yaratadi?`, null, `Jingalak qavslar ichidagi kalit: qiymat juftliklari dict yaratadi.`]
    ]
  },
  ru: {
    html: [
      [`Что означает HTML?`, null, `HTML — HyperText Markup Language, стандартный язык для структуры веб-страниц.`],
      [`Какой тег создаёт самый крупный заголовок?`, null, `<h1> — заголовок верхнего уровня (самый крупный); <h6> — самый мелкий.`],
      [`Какой атрибут задаёт адрес ссылки?`, null, `<a href="..."> определяет, куда ведёт ссылка.`],
      [`Какой тег создаёт маркированный (неупорядоченный) список?`, null, `<ul> — неупорядоченный список; <ol> — упорядоченный; <li> — элемент списка.`],
      [`Какой тег вставляет изображение?`, null, `<img src="..." alt="..."> вставляет изображение.`],
      [`Откуда берётся текст, отображаемый на вкладке браузера?`, [`<h1>`, `<title> внутри <head>`, `<meta name="tab">`, `<footer>`], `Элемент <title> внутри <head> задаёт заголовок вкладки.`],
      [`Какой из этих элементов семантический?`, null, `<article> описывает свой смысл; <div> и <span> — универсальные элементы.`],
      [`Какой атрибут задаёт альтернативный текст изображения?`, null, `alt читают программы экранного доступа, он показывается, если изображение не загрузилось.`]
    ],
    css: [
      [`Что означает CSS?`, null, `CSS — Cascading Style Sheets (каскадные таблицы стилей).`],
      [`Какой селектор выбирает элемент с id="main"?`, null, `# выбирает по id, . — по классу.`],
      [`Какое свойство меняет цвет текста?`, null, `color задаёт цвет текста.`],
      [`Какое объявление создаёт flex-контейнер?`, null, `display: flex превращает элемент во flex-контейнер.`],
      [`Какое свойство добавляет отступ снаружи границы элемента?`, null, `margin — снаружи границы, padding — внутри.`],
      [`Какой селектор выбирает class="box"?`, null, `.box выбирает элементы с этим классом.`],
      [`Что делает box-sizing: border-box?`, [`Убирает границы`, `Включает padding и границу в ширину`, `Добавляет границу каждому блоку`, `Делает блоки квадратными`], `С border-box ширина включает padding и границу.`],
      [`Какая единица измерения зависит от размера шрифта корневого элемента?`, null, `rem считается от размера шрифта корневого элемента (html).`]
    ],
    javascript: [
      [`Какое ключевое слово объявляет константу?`, null, `const объявляет привязку, которую нельзя переназначить.`],
      [`Что вернёт typeof null?`, null, `Это известная историческая особенность JavaScript.`],
      [`Какой метод массива добавляет элемент в конец?`, null, `push() добавляет в конец, unshift() — в начало.`],
      [`Что проверяет ===?`, [`Только значение`, `Только тип`, `Значение и тип`, `Только ссылку`], `Строгое равенство сравнивает и значение, и тип.`],
      [`Каков результат "5" + 3?`, [`8`, `"53"`, `NaN`, `Ошибка`], `+ со строкой выполняет конкатенацию, поэтому результат — строка "53".`],
      [`Какой метод превращает JSON-строку в объект?`, null, `JSON.parse() разбирает текст; JSON.stringify() делает обратное.`],
      [`Какой метод выбирает элемент по id?`, null, `document.getElementById("x") возвращает элемент или null.`],
      [`Что возвращает Array.prototype.map()?`, [`Первое совпадение`, `Число`, `Ничего (undefined)`, `Новый массив`], `map() возвращает новый массив, в котором каждый элемент преобразован.`]
    ],
    python: [
      [`Что выведет print(type([]))?`, null, `[] — это список (list), поэтому его тип — <class 'list'>.`],
      [`Какой символ начинает однострочный комментарий?`, null, `Комментарии в Python начинаются с #.`],
      [`Что вернёт len("hello")?`, [`4`, `6`, `5`, `Ошибка`], `В строке 5 символов.`],
      [`Какое ключевое слово объявляет функцию?`, null, `def name(): объявляет функцию.`],
      [`Чему равно 2 ** 3?`, null, `** — возведение в степень: 2 в степени 3 равно 8.`],
      [`Какой из этих типов неизменяемый?`, null, `Кортежи (tuple) нельзя изменить после создания.`],
      [`Какие операторы обрабатывают исключения?`, null, `В Python используются try / except (и при желании finally).`],
      [`Что создаёт словарь?`, null, `Фигурные скобки с парами ключ: значение создают dict.`]
    ]
  }
};

// Question in the language chosen in Settings (falls back to English).
function localQ(topic, n) {
  var q = topic.questions[n];
  var l = window.QuizUI && window.QuizUI.lang ? window.QuizUI.lang() : "en";
  var t = TRANS[l] && TRANS[l][topic.id] && TRANS[l][topic.id][n];
  if (!t) return q;
  return { q: t[0], options: t[1] || q.options, explain: t[2], answer: q.answer };
}
