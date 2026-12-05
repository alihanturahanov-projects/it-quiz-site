// More questions for every topic, grouped by level (1 = easy, 2 = medium, 3 = hard).
// Entry: [level, correctIndex, question, options, explanation, [uz question, uz options|null, uz explanation], [ru ...]]
// (The first 8 questions of every topic in questions.js are the "easy" level.)
const MORE = {
  html: [
    [1, 1, `Which tag creates a line break?`, [`<lb>`, `<br>`, `<break>`, `<nl>`], `<br> inserts a single line break.`,
      [`Qaysi teg yangi qatorga o‘tkazadi?`, null, `<br> bitta qator uzilishini kiritadi.`],
      [`Какой тег делает перенос строки?`, null, `<br> вставляет перенос строки.`]],
    [1, 2, `Which tag defines a table row?`, [`<td>`, `<th>`, `<tr>`, `<table-row>`], `<tr> is a table row; <td> is a cell and <th> is a header cell.`,
      [`Qaysi teg jadval qatorini bildiradi?`, null, `<tr> — jadval qatori; <td> — katak, <th> — sarlavha katagi.`],
      [`Какой тег задаёт строку таблицы?`, null, `<tr> — строка таблицы; <td> — ячейка, <th> — заголовочная ячейка.`]],

    [2, 1, `Which input type shows a date picker?`, [`type="calendar"`, `type="date"`, `type="time-date"`, `type="picker"`], `type="date" shows a date picker in modern browsers.`,
      [`Qaysi input turi sana tanlagichni ko‘rsatadi?`, null, `type="date" zamonaviy brauzerlarda sana tanlagichni ko‘rsatadi.`],
      [`Какой тип input показывает выбор даты?`, null, `type="date" показывает выбор даты в современных браузерах.`]],
    [2, 0, `What does the for attribute of a <label> point to?`, [`The id of a form control`, `The name of the form`, `The class of a div`, `The href of a link`], `for must match the id of the control, so clicking the label focuses it.`,
      [`<label> dagi for atributi nimaga ishora qiladi?`, [`Forma elementining id si`, `Forma nomi`, `Div ning class i`, `Havolaning href i`], `for elementning id siga mos bo‘lishi kerak, shunda yorliqni bosish elementni faollashtiradi.`],
      [`На что указывает атрибут for у <label>?`, [`id элемента формы`, `Имя формы`, `Класс div`, `href ссылки`], `for должен совпадать с id элемента, тогда клик по подписи активирует его.`]],
    [2, 3, `Which attribute makes a field required before a form can be submitted?`, [`needed`, `must`, `validate`, `required`], `required blocks submission until the field is filled in.`,
      [`Forma yuborilishidan oldin maydonni majburiy qiladigan atribut qaysi?`, null, `required maydon to‘ldirilmaguncha yuborishga yo‘l qo‘ymaydi.`],
      [`Какой атрибут делает поле обязательным перед отправкой формы?`, null, `required не даёт отправить форму, пока поле не заполнено.`]],
    [2, 0, `Which tag is meant for a block of navigation links?`, [`<nav>`, `<menu-bar>`, `<links>`, `<aside>`], `<nav> marks the main navigation links of a page.`,
      [`Qaysi teg navigatsiya havolalari bloki uchun mo‘ljallangan?`, null, `<nav> sahifaning asosiy navigatsiya havolalarini belgilaydi.`],
      [`Какой тег предназначен для блока навигационных ссылок?`, null, `<nav> отмечает основные навигационные ссылки страницы.`]],
    [2, 2, `Which attribute opens a link in a new tab?`, [`new="tab"`, `open="new"`, `target="_blank"`, `rel="tab"`], `target="_blank" opens the link in a new tab or window.`,
      [`Havolani yangi yorliqda ochadigan atribut qaysi?`, null, `target="_blank" havolani yangi yorliq yoki oynada ochadi.`],
      [`Какой атрибут открывает ссылку в новой вкладке?`, null, `target="_blank" открывает ссылку в новой вкладке или окне.`]],
    [2, 1, `What is <!DOCTYPE html> for?`, [`It adds a title to the page`, `It tells the browser to use standards mode for HTML5`, `It links a CSS file`, `It creates a comment`], `The doctype makes the browser render the page in standards mode.`,
      [`<!DOCTYPE html> nima uchun kerak?`, [`Sahifaga sarlavha qo‘shadi`, `Brauzerga HTML5 standart rejimida ishlashni aytadi`, `CSS faylini ulaydi`, `Izoh yaratadi`], `Doctype brauzerga sahifani standart rejimda ko‘rsatishni buyuradi.`],
      [`Для чего нужен <!DOCTYPE html>?`, [`Добавляет заголовок странице`, `Сообщает браузеру использовать стандартный режим HTML5`, `Подключает CSS-файл`, `Создаёт комментарий`], `Doctype включает стандартный режим отображения страницы.`]],
    [2, 3, `Which tag is used to include JavaScript in a page?`, [`<js>`, `<javascript>`, `<code>`, `<script>`], `<script> embeds or links JavaScript.`,
      [`Sahifaga JavaScript qo‘shish uchun qaysi teg ishlatiladi?`, null, `<script> JavaScript kodini joylaydi yoki ulaydi.`],
      [`Какой тег используется для подключения JavaScript?`, null, `<script> встраивает или подключает JavaScript.`]],
    [2, 0, `Which tag holds the central content of a page (only one per page)?`, [`<main>`, `<section>`, `<body>`, `<content>`], `<main> contains the dominant content; use it only once.`,
      [`Qaysi teg sahifaning asosiy mazmunini saqlaydi (sahifada faqat bitta)?`, null, `<main> asosiy mazmunni o‘z ichiga oladi; uni faqat bir marta ishlating.`],
      [`Какой тег содержит основное содержимое страницы (только один на странице)?`, null, `<main> содержит главное содержимое; используйте его один раз.`]],
    [2, 2, `What does the colspan attribute do?`, [`Sets the column color`, `Adds columns to the table`, `Makes a cell span several columns`, `Hides a column`], `colspan lets one cell stretch across multiple columns.`,
      [`colspan atributi nima qiladi?`, [`Ustun rangini belgilaydi`, `Jadvalga ustun qo‘shadi`, `Katakni bir necha ustunga cho‘zadi`, `Ustunni yashiradi`], `colspan bitta katakni bir necha ustun bo‘ylab cho‘zadi.`],
      [`Что делает атрибут colspan?`, [`Задаёт цвет столбца`, `Добавляет столбцы в таблицу`, `Растягивает ячейку на несколько столбцов`, `Скрывает столбец`], `colspan растягивает одну ячейку на несколько столбцов.`]],
    [2, 1, `Which attribute of <form> sets the HTTP method used on submit?`, [`action`, `method`, `type`, `mode`], `method (GET or POST) defines how data is sent; action is the URL.`,
      [`<form> ning qaysi atributi yuborishda HTTP metodini belgilaydi?`, null, `method (GET yoki POST) ma’lumot qanday yuborilishini belgilaydi; action esa manzil.`],
      [`Какой атрибут <form> задаёт HTTP-метод отправки?`, null, `method (GET или POST) определяет способ отправки; action — это адрес.`]],

    [3, 0, `What does the defer attribute do on a <script> tag?`, [`Downloads in parallel and runs after the HTML is parsed`, `Stops the script from running`, `Runs the script before any HTML loads`, `Loads the script only on mobile`], `defer downloads the script in parallel and runs it after parsing, in order.`,
      [`<script> dagi defer atributi nima qiladi?`, [`Parallel yuklaydi va HTML o‘qib bo‘lingach ishga tushiradi`, `Skriptni ishlashdan to‘xtatadi`, `Skriptni HTML dan oldin ishga tushiradi`, `Skriptni faqat telefonda yuklaydi`], `defer skriptni parallel yuklaydi va HTML tahlilidan keyin, tartib bilan ishga tushiradi.`],
      [`Что делает атрибут defer у <script>?`, [`Загружает параллельно и запускает после разбора HTML`, `Не даёт скрипту выполняться`, `Запускает скрипт до загрузки HTML`, `Загружает скрипт только на мобильных`], `defer загружает скрипт параллельно и запускает его после разбора HTML, по порядку.`]],
    [3, 2, `Which attribute lets the browser pick between image files for different screens?`, [`altset`, `multisrc`, `srcset`, `imgset`], `srcset lists image candidates so the browser can choose the best one.`,
      [`Qaysi atribut brauzerga turli ekranlar uchun rasm faylini tanlash imkonini beradi?`, null, `srcset rasm variantlarini sanab beradi, brauzer eng mosini tanlaydi.`],
      [`Какой атрибут позволяет браузеру выбирать файл изображения для разных экранов?`, null, `srcset перечисляет варианты изображения, браузер выбирает лучший.`]],
    [3, 1, `How does <section> differ from <div>?`, [`<div> is semantic and <section> is not`, `<section> is semantic and groups related content; <div> has no meaning`, `They are identical`, `<section> can be used only once`], `<section> carries meaning for a thematic group; <div> is a generic container.`,
      [`<section> <div> dan nimasi bilan farq qiladi?`, [`<div> semantik, <section> esa yo‘q`, `<section> semantik va bir-biriga bog‘liq mazmunni guruhlaydi; <div> ma’nosiz`, `Ular bir xil`, `<section> faqat bir marta ishlatiladi`], `<section> mavzuviy guruhni bildiradi; <div> esa oddiy umumiy konteyner.`],
      [`Чем <section> отличается от <div>?`, [`<div> семантический, <section> нет`, `<section> семантический и группирует связанное содержимое; <div> без смысла`, `Они одинаковы`, `<section> можно использовать только один раз`], `<section> задаёт тематическую группу; <div> — универсальный контейнер.`]],
    [3, 0, `Which meta tag helps a page scale correctly on phones?`, [`name="viewport"`, `name="mobile"`, `name="scale"`, `name="responsive"`], `<meta name="viewport" content="width=device-width, initial-scale=1"> controls scaling on phones.`,
      [`Qaysi meta teg sahifani telefonlarda to‘g‘ri masshtablaydi?`, null, `<meta name="viewport" content="width=device-width, initial-scale=1"> telefonlarda masshtabni boshqaradi.`],
      [`Какой meta-тег помогает странице правильно масштабироваться на телефонах?`, null, `<meta name="viewport" content="width=device-width, initial-scale=1"> управляет масштабом на телефонах.`]],
    [3, 3, `Which attribute family stores custom data on an element, readable from JavaScript?`, [`custom-*`, `meta-*`, `store-*`, `data-*`], `data-* attributes (such as data-id) are available through element.dataset.`,
      [`Qaysi atributlar elementda maxsus ma’lumot saqlaydi va JavaScript orqali o‘qiladi?`, null, `data-* atributlari (masalan data-id) element.dataset orqali olinadi.`],
      [`Какие атрибуты хранят пользовательские данные элемента и читаются из JavaScript?`, null, `Атрибуты data-* (например data-id) доступны через element.dataset.`]],
    [3, 1, `What does rel="noopener" protect against?`, [`Slow page loading`, `A new page controlling the opener through window.opener`, `Broken images`, `CSS conflicts`], `It stops the opened page from accessing window.opener of the page that opened it.`,
      [`rel="noopener" nimadan himoya qiladi?`, [`Sahifaning sekin yuklanishidan`, `Yangi sahifa window.opener orqali ochgan sahifani boshqarishidan`, `Buzilgan rasmlardan`, `CSS to‘qnashuvlaridan`], `U ochilgan sahifaga ochuvchi sahifaning window.opener obyektiga kirishni taqiqlaydi.`],
      [`От чего защищает rel="noopener"?`, [`От медленной загрузки страницы`, `От управления открывшей страницей через window.opener`, `От битых изображений`, `От конфликтов CSS`], `Он запрещает открытой странице доступ к window.opener открывшей страницы.`]],
    [3, 2, `Which loading value delays an image until it is near the viewport?`, [`slow`, `defer`, `lazy`, `later`], `loading="lazy" postpones off-screen images.`,
      [`loading ning qaysi qiymati rasmni ko‘rinish maydoniga yaqinlashguncha kechiktiradi?`, null, `loading="lazy" ekrandan tashqaridagi rasmlarni keyinroq yuklaydi.`],
      [`Какое значение loading откладывает загрузку изображения, пока оно не окажется рядом с экраном?`, null, `loading="lazy" откладывает загрузку изображений вне экрана.`]],
    [3, 0, `Which elements represent a self-contained figure with a caption?`, [`<figure> with <figcaption>`, `<img> with <caption>`, `<picture> with <title>`, `<frame> with <label>`], `<figure> wraps the content and <figcaption> gives it a caption.`,
      [`Qaysi elementlar izohli mustaqil rasm/figurani bildiradi?`, null, `<figure> mazmunni o‘raydi, <figcaption> unga izoh beradi.`],
      [`Какие элементы задают самостоятельную иллюстрацию с подписью?`, null, `<figure> оборачивает содержимое, <figcaption> даёт подпись.`]],
    [3, 1, `How do you stop a <button> inside a form from submitting it?`, [`submit="false"`, `type="button"`, `novalidate`, `type="stop"`], `A button in a form submits by default; type="button" turns that off.`,
      [`Forma ichidagi <button> formani yubormasligi uchun nima qilinadi?`, null, `Forma ichidagi tugma odatda yuboradi; type="button" buni o‘chiradi.`],
      [`Как сделать, чтобы <button> внутри формы не отправлял её?`, null, `Кнопка в форме по умолчанию отправляет её; type="button" это отключает.`]],
    [3, 2, `Which elements group form controls with a caption?`, [`<group> with <title>`, `<box> with <label>`, `<fieldset> with <legend>`, `<form-group>`], `<fieldset> groups controls and <legend> gives the group a caption.`,
      [`Qaysi elementlar forma boshqaruvlarini izoh bilan guruhlaydi?`, null, `<fieldset> elementlarni guruhlaydi, <legend> guruhga sarlavha beradi.`],
      [`Какие элементы группируют элементы формы с заголовком?`, null, `<fieldset> группирует элементы, <legend> даёт группе заголовок.`]]
  ],

  css: [
    [1, 1, `Which property sets the background color?`, [`bg-color`, `background-color`, `color-bg`, `fill`], `background-color sets the background color of an element.`,
      [`Qaysi xususiyat fon rangini belgilaydi?`, null, `background-color elementning fon rangini belgilaydi.`],
      [`Какое свойство задаёт цвет фона?`, null, `background-color задаёт цвет фона элемента.`]],
    [1, 2, `Which property changes the size of the text?`, [`text-size`, `font-style`, `font-size`, `size`], `font-size sets how large the text is.`,
      [`Qaysi xususiyat matn o‘lchamini o‘zgartiradi?`, null, `font-size matn qanchalik katta bo‘lishini belgilaydi.`],
      [`Какое свойство меняет размер текста?`, null, `font-size задаёт размер текста.`]],

    [2, 2, `What does position: absolute do?`, [`Keeps the element in normal flow`, `Fixes the element to the screen`, `Positions it relative to the nearest positioned ancestor`, `Centers the element automatically`], `An absolute element leaves normal flow and is placed relative to its nearest positioned ancestor.`,
      [`position: absolute nima qiladi?`, [`Elementni oddiy oqimda qoldiradi`, `Elementni ekranga mahkamlaydi`, `Uni eng yaqin joylashtirilgan ota-elementga nisbatan joylaydi`, `Elementni avtomatik markazlaydi`], `Absolute element oddiy oqimdan chiqadi va eng yaqin joylashtirilgan ota-elementga nisbatan turadi.`],
      [`Что делает position: absolute?`, [`Оставляет элемент в обычном потоке`, `Фиксирует элемент на экране`, `Позиционирует его относительно ближайшего позиционированного предка`, `Автоматически центрирует элемент`], `Absolute-элемент выходит из потока и позиционируется относительно ближайшего позиционированного предка.`]],
    [2, 1, `Which property controls the stacking order of overlapping elements?`, [`layer`, `z-index`, `stack`, `order-z`], `z-index sets which positioned element appears on top.`,
      [`Qaysi xususiyat ustma-ust tushgan elementlar tartibini boshqaradi?`, null, `z-index qaysi joylashtirilgan element ustda ko‘rinishini belgilaydi.`],
      [`Какое свойство управляет порядком наложения элементов?`, null, `z-index определяет, какой позиционированный элемент окажется сверху.`]],
    [2, 2, `Which display value hides an element and removes it from the layout?`, [`hidden`, `invisible`, `none`, `collapse`], `display: none removes the element from layout; visibility: hidden keeps its space.`,
      [`display ning qaysi qiymati elementni yashiradi va joyini ham olib tashlaydi?`, null, `display: none elementni joyidan olib tashlaydi; visibility: hidden esa joyini saqlaydi.`],
      [`Какое значение display скрывает элемент и убирает его из раскладки?`, null, `display: none убирает элемент из раскладки; visibility: hidden сохраняет его место.`]],
    [2, 1, `In flexbox, which property aligns items along the main axis?`, [`align-items`, `justify-content`, `flex-direction`, `place-self`], `justify-content works on the main axis; align-items works on the cross axis.`,
      [`Flexbox da qaysi xususiyat elementlarni asosiy o‘q bo‘ylab tekislaydi?`, null, `justify-content asosiy o‘q bo‘ylab, align-items esa ko‘ndalang o‘q bo‘ylab ishlaydi.`],
      [`Какое свойство во flexbox выравнивает элементы по главной оси?`, null, `justify-content работает по главной оси, align-items — по поперечной.`]],
    [2, 2, `Which pseudo-class styles an element while the mouse is over it?`, [`:active`, `:focus`, `:hover`, `:visited`], `:hover applies while the pointer is over the element.`,
      [`Qaysi psevdo-klass sichqoncha ustida turganda elementga uslub beradi?`, null, `:hover ko‘rsatkich element ustida turganda ishlaydi.`],
      [`Какой псевдокласс стилизует элемент при наведении мыши?`, null, `:hover применяется, пока курсор находится над элементом.`]],
    [2, 1, `What does 1fr mean in grid-template-columns?`, [`One fixed pixel`, `One fraction of the available space`, `One font row`, `One frame`], `fr is a fraction of the free space in the grid container.`,
      [`grid-template-columns da 1fr nimani anglatadi?`, [`Bitta qat’iy piksel`, `Mavjud bo‘sh joyning bir ulushi`, `Bitta shrift qatori`, `Bitta kadr`], `fr — grid konteynerdagi bo‘sh joyning ulushi.`],
      [`Что означает 1fr в grid-template-columns?`, [`Один фиксированный пиксель`, `Одну долю свободного места`, `Одну строку шрифта`, `Один кадр`], `fr — доля свободного пространства в grid-контейнере.`]],
    [2, 1, `Which selector matches direct children only?`, [`div p`, `div > p`, `div + p`, `div ~ p`], `A > B selects B elements that are direct children of A.`,
      [`Qaysi selektor faqat bevosita farzandlarni tanlaydi?`, null, `A > B — A ning bevosita farzandi bo‘lgan B larni tanlaydi.`],
      [`Какой селектор выбирает только прямых потомков?`, null, `A > B выбирает элементы B, которые являются прямыми потомками A.`]],
    [2, 2, `Which property rounds the corners of an element?`, [`corner-radius`, `border-round`, `border-radius`, `round`], `border-radius rounds the corners.`,
      [`Qaysi xususiyat element burchaklarini yumaloqlaydi?`, null, `border-radius burchaklarni yumaloqlaydi.`],
      [`Какое свойство скругляет углы элемента?`, null, `border-radius скругляет углы.`]],
    [2, 2, `Which media query applies styles on screens up to 600px wide?`, [`@media (min-width: 600px)`, `@media (width: 600px)`, `@media (max-width: 600px)`, `@screen (small)`], `max-width: 600px matches viewports 600px wide or narrower.`,
      [`Qaysi media so‘rov kengligi 600px gacha bo‘lgan ekranlarga uslub beradi?`, null, `max-width: 600px kengligi 600px va undan tor ekranlarga mos keladi.`],
      [`Какой медиазапрос применяет стили на экранах шириной до 600px?`, null, `max-width: 600px подходит для экранов шириной 600px и уже.`]],
    [2, 3, `What does !important do?`, [`Disables the rule`, `Hides the rule`, `Marks a comment`, `Gives the declaration higher priority`], `!important makes a declaration win over normal ones (use sparingly).`,
      [`!important nima qiladi?`, [`Qoidani o‘chiradi`, `Qoidani yashiradi`, `Izohni belgilaydi`, `E’longa yuqoriroq ustuvorlik beradi`], `!important e’lonni oddiylaridan ustun qiladi (kam ishlating).`],
      [`Что делает !important?`, [`Отключает правило`, `Скрывает правило`, `Отмечает комментарий`, `Повышает приоритет объявления`], `!important делает объявление приоритетнее обычных (используйте редко).`]],

    [3, 1, `Which selector has the highest specificity?`, [`A class selector`, `An id selector`, `An element selector`, `The universal selector`], `ids outrank classes, which outrank element selectors.`,
      [`Qaysi selektorning ustuvorligi eng yuqori?`, [`Class selektori`, `Id selektori`, `Element selektori`, `Universal selektor`], `Id lar class lardan, class lar esa element selektorlaridan ustun.`],
      [`Какой селектор имеет наибольшую специфичность?`, [`Селектор класса`, `Селектор id`, `Селектор элемента`, `Универсальный селектор`], `id приоритетнее классов, а классы — селекторов элементов.`]],
    [3, 3, `What does var(--gap) read?`, [`A JavaScript variable`, `A media feature`, `A function called gap`, `A custom property named --gap`], `var() reads the value of a CSS custom property.`,
      [`var(--gap) nimani o‘qiydi?`, [`JavaScript o‘zgaruvchisini`, `Media xususiyatini`, `gap nomli funksiyani`, `--gap nomli maxsus xususiyatni`], `var() CSS maxsus xususiyatining qiymatini o‘qiydi.`],
      [`Что читает var(--gap)?`, [`Переменную JavaScript`, `Медиа-характеристику`, `Функцию gap`, `Пользовательское свойство --gap`], `var() читает значение пользовательского CSS-свойства.`]],
    [3, 2, `Which declaration makes a grid item span from line 1 to line 3 horizontally?`, [`grid-row: 1 / 3`, `grid-span: 3`, `grid-column: 1 / 3`, `column-span: 3`], `grid-column: 1 / 3 spans from grid line 1 to line 3.`,
      [`Qaysi e’lon grid elementini gorizontal 1-chiziqdan 3-chiziqqacha cho‘zadi?`, null, `grid-column: 1 / 3 elementni 1-chiziqdan 3-chiziqqacha cho‘zadi.`],
      [`Какое объявление растягивает элемент сетки по горизонтали от линии 1 до линии 3?`, null, `grid-column: 1 / 3 растягивает элемент от линии 1 до линии 3.`]],
    [3, 1, `What is margin collapsing?`, [`Margins turn into padding`, `Vertical margins of adjacent blocks merge into the larger one`, `Margins turn negative`, `Margins vanish on mobile`], `Adjacent vertical margins combine, and the larger value wins.`,
      [`Margin collapsing (marginlar qo‘shilishi) nima?`, [`Marginlar paddingga aylanadi`, `Qo‘shni bloklarning vertikal marginlari kattasiga qo‘shilib ketadi`, `Marginlar manfiy bo‘ladi`, `Marginlar telefonda yo‘qoladi`], `Qo‘shni vertikal marginlar birlashadi va kattasi saqlanadi.`],
      [`Что такое схлопывание margin?`, [`Margin превращается в padding`, `Вертикальные margin соседних блоков объединяются в больший`, `Margin становятся отрицательными`, `Margin исчезают на мобильных`], `Соседние вертикальные margin объединяются, побеждает большее значение.`]],
    [3, 2, `What does transform: translate(50px, 20px) do?`, [`Scales the element`, `Rotates the element`, `Moves it 50px right and 20px down`, `Skews it by 50 and 20 degrees`], `translate shifts an element along the x and y axes.`,
      [`transform: translate(50px, 20px) nima qiladi?`, [`Elementni kattalashtiradi`, `Elementni aylantiradi`, `Uni 50px o‘ngga va 20px pastga suradi`, `Uni 50 va 20 gradusga egadi`], `translate elementni x va y o‘qlari bo‘ylab siljitadi.`],
      [`Что делает transform: translate(50px, 20px)?`, [`Масштабирует элемент`, `Поворачивает элемент`, `Сдвигает его на 50px вправо и 20px вниз`, `Наклоняет его на 50 и 20 градусов`], `translate сдвигает элемент по осям x и y.`]],
    [3, 2, `Which function keeps a value between a minimum and a maximum?`, [`range()`, `limit()`, `clamp()`, `between()`], `clamp(min, preferred, max) keeps a value within bounds.`,
      [`Qaysi funksiya qiymatni minimum va maksimum orasida ushlab turadi?`, null, `clamp(min, kerakli, max) qiymatni chegarada ushlab turadi.`],
      [`Какая функция удерживает значение между минимумом и максимумом?`, null, `clamp(min, предпочтительное, max) удерживает значение в границах.`]],
    [3, 3, `What does the :not(.a) selector match?`, [`Only elements with class a`, `Elements with id a`, `The first child`, `Elements that do not have class a`], `:not() matches everything that does not match the selector inside it.`,
      [`:not(.a) selektori nimani tanlaydi?`, [`Faqat a class iga ega elementlarni`, `id si a bo‘lgan elementlarni`, `Birinchi farzandni`, `a class iga ega bo‘lmagan elementlarni`], `:not() ichidagi selektorga mos kelmagan hamma narsani tanlaydi.`],
      [`Что выбирает селектор :not(.a)?`, [`Только элементы с классом a`, `Элементы с id a`, `Первый дочерний элемент`, `Элементы без класса a`], `:not() выбирает всё, что не соответствует селектору внутри.`]],
    [3, 1, `Which property animates a smooth change between two states?`, [`animate`, `transition`, `morph`, `tween`], `transition animates property changes over a set duration.`,
      [`Qaysi xususiyat ikki holat orasidagi o‘zgarishni silliq animatsiya qiladi?`, null, `transition xususiyat o‘zgarishini belgilangan vaqt davomida animatsiya qiladi.`],
      [`Какое свойство плавно анимирует переход между двумя состояниями?`, null, `transition анимирует изменение свойств за заданное время.`]],
    [3, 2, `What is the default value of the position property?`, [`relative`, `absolute`, `static`, `fixed`], `Elements are static by default and follow normal flow.`,
      [`position xususiyatining standart qiymati qanday?`, null, `Elementlar odatda static bo‘ladi va oddiy oqimga amal qiladi.`],
      [`Какое значение свойства position по умолчанию?`, null, `По умолчанию элементы static и следуют обычному потоку.`]],
    [3, 3, `In the box model, what is the order from the inside out?`, [`margin, border, padding, content`, `content, margin, border, padding`, `padding, content, border, margin`, `content, padding, border, margin`], `Content is surrounded by padding, then border, then margin.`,
      [`Quti modelida ichkaridan tashqariga tartib qanday?`, null, `Mazmunni padding, keyin border, undan keyin margin o‘rab turadi.`],
      [`Каков порядок слоёв блочной модели изнутри наружу?`, null, `Содержимое окружено padding, затем border, затем margin.`]]
  ],

  javascript: [
    [1, 2, `Which method prints a message to the browser console?`, [`print()`, `echo()`, `console.log()`, `log.console()`], `console.log() writes to the developer console.`,
      [`Qaysi metod xabarni brauzer konsoliga chiqaradi?`, null, `console.log() dasturchi konsoliga yozadi.`],
      [`Какой метод выводит сообщение в консоль браузера?`, null, `console.log() пишет в консоль разработчика.`]],
    [1, 1, `How do you write a single-line comment in JavaScript?`, [`# comment`, `// comment`, `<!-- comment -->`, `** comment`], `// starts a single-line comment.`,
      [`JavaScript da bir qatorli izoh qanday yoziladi?`, null, `// bir qatorli izohni boshlaydi.`],
      [`Как написать однострочный комментарий в JavaScript?`, null, `// начинает однострочный комментарий.`]],

    [2, 2, `How does let differ from var?`, [`let is function-scoped`, `let is always global`, `let is block-scoped`, `let can never change`], `let is block-scoped, while var is function-scoped.`,
      [`let var dan nimasi bilan farq qiladi?`, [`let funksiya doirasida`, `let doim global`, `let blok doirasida`, `let hech qachon o‘zgarmaydi`], `let blok doirasida, var esa funksiya doirasida ishlaydi.`],
      [`Чем let отличается от var?`, [`let ограничен функцией`, `let всегда глобальный`, `let ограничен блоком`, `let никогда не меняется`], `let действует в пределах блока, а var — функции.`]],
    [2, 1, `What does [1, 2, 3].includes(2) return?`, [`2`, `true`, `1`, `false`], `includes() returns true when the item is in the array.`,
      [`[1, 2, 3].includes(2) nima qaytaradi?`, null, `includes() element massivda bo‘lsa true qaytaradi.`],
      [`Что вернёт [1, 2, 3].includes(2)?`, null, `includes() возвращает true, если элемент есть в массиве.`]],
    [2, 1, `Which method removes the last element of an array?`, [`shift()`, `pop()`, `splice()`, `slice()`], `pop() removes and returns the last item; shift() removes the first.`,
      [`Qaysi metod massivning oxirgi elementini o‘chiradi?`, null, `pop() oxirgi elementni o‘chirib qaytaradi; shift() birinchisini o‘chiradi.`],
      [`Какой метод удаляет последний элемент массива?`, null, `pop() удаляет и возвращает последний элемент; shift() — первый.`]],
    [2, 2, `What does the arrow function () => 5 return?`, [`undefined`, `A function`, `5`, `Error`], `An arrow function with an expression body returns that expression.`,
      [`() => 5 arrow funksiyasi nima qaytaradi?`, [`undefined`, `Funksiya`, `5`, `Xato`], `Ifoda tanali arrow funksiya shu ifodani qaytaradi.`],
      [`Что вернёт стрелочная функция () => 5?`, [`undefined`, `Функцию`, `5`, `Ошибку`], `Стрелочная функция с выражением возвращает это выражение.`]],
    [2, 2, `Which value is falsy?`, [`"0"`, `[]`, `0`, `{}`], `0 is falsy; non-empty strings, [] and {} are truthy.`,
      [`Qaysi qiymat falsy (yolg‘on hisoblanadi)?`, null, `0 falsy; bo‘sh bo‘lmagan satr, [] va {} esa truthy.`],
      [`Какое значение ложное (falsy)?`, null, `0 — falsy; непустая строка, [] и {} — истинные.`]],
    [2, 1, `What does Math.round(4.5) return?`, [`4`, `5`, `4.5`, `6`], `Math.round rounds .5 up to the next integer.`,
      [`Math.round(4.5) nima qaytaradi?`, null, `Math.round .5 ni keyingi butun songa yaxlitlaydi.`],
      [`Что вернёт Math.round(4.5)?`, null, `Math.round округляет .5 вверх до следующего целого.`]],
    [2, 2, `Which array method joins items into a string?`, [`merge()`, `concat()`, `join()`, `stringify()`], `join() combines array items into one string.`,
      [`Qaysi massiv metodi elementlarni bitta satrga birlashtiradi?`, null, `join() massiv elementlarini bitta satrga birlashtiradi.`],
      [`Какой метод массива объединяет элементы в строку?`, null, `join() объединяет элементы массива в одну строку.`]],
    [2, 3, `What does event.preventDefault() do?`, [`Reloads the page`, `Removes the event listener`, `Stops all JavaScript`, `Stops the browser's default action for the event`], `For example, it stops a link from navigating or a form from submitting.`,
      [`event.preventDefault() nima qiladi?`, [`Sahifani qayta yuklaydi`, `Hodisa tinglovchisini olib tashlaydi`, `Butun JavaScript ni to‘xtatadi`, `Hodisa uchun brauzerning odatiy harakatini to‘xtatadi`], `Masalan, havolaning o‘tishini yoki formaning yuborilishini to‘xtatadi.`],
      [`Что делает event.preventDefault()?`, [`Перезагружает страницу`, `Удаляет обработчик события`, `Останавливает весь JavaScript`, `Отменяет действие браузера по умолчанию для события`], `Например, останавливает переход по ссылке или отправку формы.`]],
    [2, 1, `What does typeof [] return?`, [`"array"`, `"object"`, `"list"`, `"undefined"`], `Arrays are objects; use Array.isArray() to check for an array.`,
      [`typeof [] nima qaytaradi?`, null, `Massivlar obyekt hisoblanadi; massivni tekshirish uchun Array.isArray() dan foydalaning.`],
      [`Что вернёт typeof []?`, null, `Массивы — это объекты; для проверки используйте Array.isArray().`]],
    [2, 3, `Which operator creates an instance of a class?`, [`make`, `create`, `spawn`, `new`], `new calls the class constructor and returns a new object.`,
      [`Qaysi operator klassdan nusxa (obyekt) yaratadi?`, null, `new klass konstruktorini chaqirib, yangi obyekt qaytaradi.`],
      [`Какой оператор создаёт экземпляр класса?`, null, `new вызывает конструктор класса и возвращает новый объект.`]],

    [3, 2, `What is a closure?`, [`A loop that never ends`, `A function with no parameters`, `A function that remembers variables from its outer scope`, `A way to close the window`], `A closure keeps access to the variables around where it was created.`,
      [`Closure (yopilma) nima?`, [`Hech tugamaydigan sikl`, `Parametrsiz funksiya`, `Tashqi doiradagi o‘zgaruvchilarni eslab qoladigan funksiya`, `Oynani yopish usuli`], `Closure o‘zi yaratilgan joydagi o‘zgaruvchilardan foydalanishni davom ettiradi.`],
      [`Что такое замыкание?`, [`Бесконечный цикл`, `Функция без параметров`, `Функция, запоминающая переменные внешней области видимости`, `Способ закрыть окно`], `Замыкание сохраняет доступ к переменным места, где оно создано.`]],
    [3, 1, `What does Promise.all() do?`, [`Returns the first settled promise`, `Waits for all promises to fulfil, or rejects if any rejects`, `Cancels all promises`, `Runs promises one after another`], `It resolves when every promise resolves and rejects as soon as one rejects.`,
      [`Promise.all() nima qiladi?`, [`Birinchi yakunlangan promise ni qaytaradi`, `Barcha promise lar bajarilishini kutadi yoki bittasi rad etilsa rad etadi`, `Barcha promise larni bekor qiladi`, `Promise larni ketma-ket ishga tushiradi`], `Hammasi bajarilsa bajariladi, bittasi rad etilsa darhol rad etadi.`],
      [`Что делает Promise.all()?`, [`Возвращает первый завершившийся промис`, `Ждёт выполнения всех промисов или отклоняется, если один отклонён`, `Отменяет все промисы`, `Запускает промисы по очереди`], `Выполняется, когда выполнены все промисы, и отклоняется при первом отказе.`]],
    [3, 1, `What does console.log(0.1 + 0.2 === 0.3) print?`, [`true`, `false`, `NaN`, `undefined`], `Floating-point rounding makes 0.1 + 0.2 equal 0.30000000000000004.`,
      [`console.log(0.1 + 0.2 === 0.3) nimani chiqaradi?`, null, `Suzuvchi nuqtali sonlar tufayli 0.1 + 0.2 = 0.30000000000000004 bo‘ladi.`],
      [`Что выведет console.log(0.1 + 0.2 === 0.3)?`, null, `Из-за погрешности чисел с плавающей точкой 0.1 + 0.2 = 0.30000000000000004.`]],
    [3, 3, `What is hoisting?`, [`Variables are deleted after use`, `Functions run twice`, `Code is minified`, `Declarations are moved to the top of their scope before code runs`], `Declarations are processed first, so a function can be called before it appears in the code.`,
      [`Hoisting nima?`, [`O‘zgaruvchilar ishlatilgach o‘chiriladi`, `Funksiyalar ikki marta ishlaydi`, `Kod kichraytiriladi`, `E’lonlar kod ishlashidan oldin o‘z doirasining tepasiga ko‘tariladi`], `E’lonlar oldin qayta ishlanadi, shuning uchun funksiyani yozilishidan oldin chaqirish mumkin.`],
      [`Что такое hoisting (поднятие)?`, [`Переменные удаляются после использования`, `Функции выполняются дважды`, `Код минифицируется`, `Объявления поднимаются в начало своей области видимости до выполнения кода`], `Объявления обрабатываются первыми, поэтому функцию можно вызвать до её описания.`]],
    [3, 2, `What does [...a, ...b] do?`, [`Compares a and b`, `Deletes both arrays`, `Creates a new array with the items of a and b`, `Multiplies the arrays`], `The spread operator expands each array's items into the new array.`,
      [`[...a, ...b] nima qiladi?`, [`a va b ni solishtiradi`, `Ikkala massivni o‘chiradi`, `a va b elementlaridan yangi massiv yaratadi`, `Massivlarni ko‘paytiradi`], `Spread operatori har bir massiv elementlarini yangi massivga yoyadi.`],
      [`Что делает [...a, ...b]?`, [`Сравнивает a и b`, `Удаляет оба массива`, `Создаёт новый массив из элементов a и b`, `Умножает массивы`], `Оператор spread разворачивает элементы каждого массива в новый.`]],
    [3, 1, `What does "use strict" do?`, [`Disables all errors`, `Enables stricter parsing and error handling`, `Makes code run faster`, `Imports a module`], `Strict mode turns some silent mistakes into errors.`,
      [`"use strict" nima qiladi?`, [`Barcha xatolarni o‘chiradi`, `Qat’iyroq tahlil va xatolarni qayta ishlashni yoqadi`, `Kodni tezroq ishlatadi`, `Modulni import qiladi`], `Qat’iy rejim ba’zi jim xatolarni haqiqiy xatoga aylantiradi.`],
      [`Что делает "use strict"?`, [`Отключает все ошибки`, `Включает более строгий разбор и обработку ошибок`, `Ускоряет код`, `Импортирует модуль`], `Строгий режим превращает некоторые «тихие» ошибки в явные.`]],
    [3, 2, `What does [1, 2, 3].reduce((a, b) => a + b, 0) return?`, [`123`, `0`, `6`, `[1, 2, 3]`], `reduce adds the items together: 0 + 1 + 2 + 3 = 6.`,
      [`[1, 2, 3].reduce((a, b) => a + b, 0) nima qaytaradi?`, null, `reduce elementlarni qo‘shadi: 0 + 1 + 2 + 3 = 6.`],
      [`Что вернёт [1, 2, 3].reduce((a, b) => a + b, 0)?`, null, `reduce складывает элементы: 0 + 1 + 2 + 3 = 6.`]],
    [3, 3, `Which statement about == and === is true?`, [`=== converts types first`, `They behave identically`, `== compares only types`, `== converts types before comparing`], `== performs type coercion; === does not.`,
      [`== va === haqidagi qaysi gap to‘g‘ri?`, [`=== avval turlarni o‘zgartiradi`, `Ular bir xil ishlaydi`, `== faqat turlarni solishtiradi`, `== solishtirishdan oldin turlarni o‘zgartiradi`], `== turlarni o‘zgartiradi (coercion); === esa o‘zgartirmaydi.`],
      [`Какое утверждение о == и === верно?`, [`=== сначала приводит типы`, `Они работают одинаково`, `== сравнивает только типы`, `== приводит типы перед сравнением`], `== выполняет приведение типов, а === — нет.`]],
    [3, 1, `What does async/await make easier?`, [`Styling pages`, `Writing promise-based code in a sequential style`, `Declaring classes`, `Creating arrays`], `await lets asynchronous code read like normal top-to-bottom code.`,
      [`async/await nimani osonlashtiradi?`, [`Sahifalarni bezashni`, `Promise ga asoslangan kodni ketma-ket uslubda yozishni`, `Klass e’lon qilishni`, `Massiv yaratishni`], `await asinxron kodni oddiy tepadan pastga o‘qiladigan kodga o‘xshatadi.`],
      [`Что упрощает async/await?`, [`Стилизацию страниц`, `Написание кода на промисах в последовательном стиле`, `Объявление классов`, `Создание массивов`], `await позволяет читать асинхронный код как обычный — сверху вниз.`]],
    [3, 2, `What is event delegation?`, [`Delaying an event with a timer`, `Deleting all events`, `Handling many children's events with one listener on a parent`, `Creating custom events only`], `Events bubble up, so one parent listener can handle all of its children.`,
      [`Event delegation (hodisani topshirish) nima?`, [`Hodisani taymer bilan kechiktirish`, `Barcha hodisalarni o‘chirish`, `Ko‘p farzandlar hodisasini ota-elementdagi bitta tinglovchi bilan boshqarish`, `Faqat maxsus hodisalar yaratish`], `Hodisalar yuqoriga ko‘tariladi, shuning uchun bitta ota-element tinglovchisi hammasini boshqara oladi.`],
      [`Что такое делегирование событий?`, [`Отложить событие по таймеру`, `Удалить все события`, `Обрабатывать события многих потомков одним обработчиком на родителе`, `Создавать только пользовательские события`], `События всплывают, поэтому один обработчик на родителе обслуживает всех потомков.`]]
  ],

  python: [
    [1, 3, `Which function reads text typed by the user?`, [`read()`, `scan()`, `get()`, `input()`], `input() waits for the user to type and returns the text.`,
      [`Qaysi funksiya foydalanuvchi kiritgan matnni o‘qiydi?`, null, `input() foydalanuvchi yozishini kutadi va matnni qaytaradi.`],
      [`Какая функция считывает текст, введённый пользователем?`, null, `input() ждёт ввода пользователя и возвращает текст.`]],
    [1, 1, `What is the result of 7 // 2?`, [`3.5`, `3`, `4`, `2`], `// is floor division, so 7 // 2 is 3.`,
      [`7 // 2 natijasi nima?`, null, `// — butun bo‘lish, shuning uchun 7 // 2 = 3.`],
      [`Каков результат 7 // 2?`, null, `// — целочисленное деление, поэтому 7 // 2 = 3.`]],

    [2, 2, `What does list.append(x) do?`, [`Removes x from the list`, `Sorts the list`, `Adds x to the end of the list`, `Adds x at the start`], `append() adds one item at the end.`,
      [`list.append(x) nima qiladi?`, [`x ni ro‘yxatdan o‘chiradi`, `Ro‘yxatni saralaydi`, `x ni ro‘yxat oxiriga qo‘shadi`, `x ni boshiga qo‘shadi`], `append() oxiriga bitta element qo‘shadi.`],
      [`Что делает list.append(x)?`, [`Удаляет x из списка`, `Сортирует список`, `Добавляет x в конец списка`, `Добавляет x в начало`], `append() добавляет один элемент в конец.`]],
    [2, 1, `What does range(3) produce?`, [`1, 2, 3`, `0, 1, 2`, `0, 1, 2, 3`, `3, 2, 1`], `range(3) counts from 0 up to, but not including, 3.`,
      [`range(3) nimani hosil qiladi?`, null, `range(3) 0 dan boshlab 3 gacha (3 kirmaydi) sanaydi.`],
      [`Что даст range(3)?`, null, `range(3) считает от 0 до 3, не включая 3.`]],
    [2, 3, `Which keyword starts a loop that repeats while a condition is true?`, [`loop`, `repeat`, `for`, `while`], `while repeats as long as its condition stays true.`,
      [`Shart rost bo‘lguncha takrorlanadigan sikl qaysi kalit so‘z bilan boshlanadi?`, null, `while sharti rost ekan, takrorlayveradi.`],
      [`Какое ключевое слово начинает цикл, повторяющийся пока условие истинно?`, null, `while повторяет, пока условие остаётся истинным.`]],
    [2, 2, `What does 'abc'.upper() return?`, [`'abc'`, `'Abc'`, `'ABC'`, `Error`], `upper() returns the string in capital letters.`,
      [`'abc'.upper() nima qaytaradi?`, [`'abc'`, `'Abc'`, `'ABC'`, `Xato`], `upper() satrni bosh harflarda qaytaradi.`],
      [`Что вернёт 'abc'.upper()?`, [`'abc'`, `'Abc'`, `'ABC'`, `Ошибку`], `upper() возвращает строку в верхнем регистре.`]],
    [2, 1, `How do you read the value of key 'a' from dictionary d?`, [`d.a`, `d['a']`, `d(a)`, `d->a`], `Square brackets with the key read the value.`,
      [`d lug‘atidan 'a' kalitining qiymati qanday o‘qiladi?`, null, `Kvadrat qavs ichidagi kalit qiymatni qaytaradi.`],
      [`Как получить значение по ключу 'a' из словаря d?`, null, `Квадратные скобки с ключом возвращают значение.`]],
    [2, 1, `What does 'x' in ['x', 'y'] return?`, [`False`, `True`, `'x'`, `0`], `in checks membership and returns True or False.`,
      [`'x' in ['x', 'y'] nima qaytaradi?`, null, `in tegishlilikni tekshirib, True yoki False qaytaradi.`],
      [`Что вернёт 'x' in ['x', 'y']?`, null, `in проверяет вхождение и возвращает True или False.`]],
    [2, 3, `Which string method splits a string into a list?`, [`join()`, `cut()`, `slice()`, `split()`], `'a,b'.split(',') returns ['a', 'b'].`,
      [`Qaysi satr metodi satrni ro‘yxatga ajratadi?`, null, `'a,b'.split(',') ['a', 'b'] ni qaytaradi.`],
      [`Какой метод строки разбивает её на список?`, null, `'a,b'.split(',') вернёт ['a', 'b'].`]],
    [2, 2, `What does the pass statement do?`, [`Exits the program`, `Raises an error`, `Does nothing; it is a placeholder`, `Skips the next line`], `pass fills a block that must exist but has no code yet.`,
      [`pass operatori nima qiladi?`, [`Dasturdan chiqadi`, `Xato chaqiradi`, `Hech narsa qilmaydi; o‘rin egallovchi`, `Keyingi qatorni o‘tkazib yuboradi`], `pass mavjud bo‘lishi kerak, lekin hali kodi yo‘q blokni to‘ldiradi.`],
      [`Что делает оператор pass?`, [`Завершает программу`, `Вызывает ошибку`, `Ничего не делает; это заглушка`, `Пропускает следующую строку`], `pass заполняет блок, который должен существовать, но пока без кода.`]],
    [2, 1, `What does bool('') return?`, [`True`, `False`, `None`, `Error`], `Empty strings are falsy.`,
      [`bool('') nima qaytaradi?`, [`True`, `False`, `None`, `Xato`], `Bo‘sh satr falsy hisoblanadi.`],
      [`Что вернёт bool('')?`, [`True`, `False`, `None`, `Ошибку`], `Пустая строка считается ложной.`]],
    [2, 2, `Which keyword imports a module?`, [`include`, `using`, `import`, `require`], `import loads a module so its names can be used.`,
      [`Qaysi kalit so‘z modulni import qiladi?`, null, `import modulni yuklaydi va uning nomlaridan foydalanish imkonini beradi.`],
      [`Какое ключевое слово импортирует модуль?`, null, `import загружает модуль, чтобы использовать его имена.`]],

    [3, 2, `What does [x*x for x in range(3)] return?`, [`[1, 4, 9]`, `[0, 2, 4]`, `[0, 1, 4]`, `[0, 1, 2]`], `The squares of 0, 1 and 2 are 0, 1 and 4.`,
      [`[x*x for x in range(3)] nima qaytaradi?`, null, `0, 1 va 2 ning kvadratlari: 0, 1 va 4.`],
      [`Что вернёт [x*x for x in range(3)]?`, null, `Квадраты чисел 0, 1 и 2 — это 0, 1 и 4.`]],
    [3, 1, `What is the __init__ method for?`, [`It deletes the object`, `It initializes a new object when it is created`, `It prints the object`, `It imports a module`], `__init__ runs automatically when an object is created.`,
      [`__init__ metodi nima uchun kerak?`, [`Obyektni o‘chiradi`, `Yangi obyekt yaratilganda uni sozlaydi`, `Obyektni chop etadi`, `Modulni import qiladi`], `__init__ obyekt yaratilganda avtomatik ishlaydi.`],
      [`Для чего нужен метод __init__?`, [`Удаляет объект`, `Инициализирует новый объект при создании`, `Выводит объект на экран`, `Импортирует модуль`], `__init__ вызывается автоматически при создании объекта.`]],
    [3, 3, `What does *args let a function accept?`, [`Only keyword arguments`, `Exactly one argument`, `A pointer to memory`, `Any number of positional arguments`], `*args collects extra positional arguments into a tuple.`,
      [`*args funksiyaga nimani qabul qilish imkonini beradi?`, [`Faqat kalit so‘zli argumentlarni`, `Aynan bitta argumentni`, `Xotiraga ko‘rsatkichni`, `Istalgan sondagi pozitsion argumentlarni`], `*args ortiqcha pozitsion argumentlarni tuple ga yig‘adi.`],
      [`Что позволяет принимать функции *args?`, [`Только именованные аргументы`, `Ровно один аргумент`, `Указатель на память`, `Любое количество позиционных аргументов`], `*args собирает лишние позиционные аргументы в кортеж.`]],
    [3, 2, `What is the with statement useful for?`, [`Creating loops`, `Defining classes`, `Managing resources such as files and closing them automatically`, `Raising exceptions`], `with guarantees cleanup, such as closing a file, even if an error occurs.`,
      [`with operatori nima uchun foydali?`, [`Sikl yaratish uchun`, `Klass e’lon qilish uchun`, `Fayl kabi resurslarni boshqarish va avtomatik yopish uchun`, `Istisno chaqirish uchun`], `with xato bo‘lsa ham fayl kabi resurslarning yopilishini kafolatlaydi.`],
      [`Для чего полезен оператор with?`, [`Для создания циклов`, `Для объявления классов`, `Для управления ресурсами (файлами) и их автоматического закрытия`, `Для вызова исключений`], `with гарантирует освобождение ресурсов, например закрытие файла, даже при ошибке.`]],
    [3, 1, `What does print(bool([]), bool([0])) output?`, [`True False`, `False True`, `False False`, `True True`], `An empty list is falsy; a non-empty list is truthy even if it holds 0.`,
      [`print(bool([]), bool([0])) nimani chiqaradi?`, null, `Bo‘sh ro‘yxat falsy; ichida 0 bo‘lsa ham bo‘sh bo‘lmagan ro‘yxat truthy.`],
      [`Что выведет print(bool([]), bool([0]))?`, null, `Пустой список ложный; непустой — истинный, даже если содержит 0.`]],
    [3, 3, `Which keyword makes a function a generator?`, [`return`, `break`, `lambda`, `yield`], `yield pauses the function and hands back a value on each iteration.`,
      [`Qaysi kalit so‘z funksiyani generatorga aylantiradi?`, null, `yield funksiyani to‘xtatib, har bir iteratsiyada qiymat beradi.`],
      [`Какое ключевое слово делает функцию генератором?`, null, `yield приостанавливает функцию и отдаёт значение на каждой итерации.`]],
    [3, 1, `What is the difference between a list and a tuple?`, [`Tuples are mutable; lists are not`, `Lists are mutable; tuples are not`, `Both are immutable`, `Both are mutable`], `You can change a list in place, but not a tuple.`,
      [`Ro‘yxat (list) va tuple orasida qanday farq bor?`, [`Tuple o‘zgaruvchan, list esa yo‘q`, `List o‘zgaruvchan, tuple esa yo‘q`, `Ikkalasi ham o‘zgarmas`, `Ikkalasi ham o‘zgaruvchan`], `Listni joyida o‘zgartirish mumkin, tuple ni esa yo‘q.`],
      [`Чем список отличается от кортежа?`, [`Кортеж изменяемый, список — нет`, `Список изменяемый, кортеж — нет`, `Оба неизменяемые`, `Оба изменяемые`], `Список можно менять на месте, кортеж — нельзя.`]],
    [3, 2, `What does a @decorator line above a function do?`, [`Deletes the function`, `Converts it into a class`, `Wraps the function with another function`, `Makes the function private`], `A decorator takes a function and returns an enhanced version of it.`,
      [`Funksiya ustidagi @decorator qatori nima qiladi?`, [`Funksiyani o‘chiradi`, `Uni klassga aylantiradi`, `Funksiyani boshqa funksiya bilan o‘raydi`, `Funksiyani yopiq qiladi`], `Dekorator funksiyani oladi va uning kengaytirilgan versiyasini qaytaradi.`],
      [`Что делает строка @decorator над функцией?`, [`Удаляет функцию`, `Превращает её в класс`, `Оборачивает функцию другой функцией`, `Делает функцию приватной`], `Декоратор принимает функцию и возвращает её расширенную версию.`]],
    [3, 1, `What is [1, 2, 3][-1]?`, [`1`, `3`, `2`, `Error`], `Negative indexes count from the end; -1 is the last item.`,
      [`[1, 2, 3][-1] nimaga teng?`, [`1`, `3`, `2`, `Xato`], `Manfiy indekslar oxirdan sanaydi; -1 oxirgi element.`],
      [`Чему равно [1, 2, 3][-1]?`, [`1`, `3`, `2`, `Ошибка`], `Отрицательные индексы считаются с конца; -1 — последний элемент.`]],
    [3, 3, `What does the is operator compare?`, [`Only the values`, `Only the types`, `String lengths`, `Object identity (the same object in memory)`], `== compares values; is checks whether both names refer to the same object.`,
      [`is operatori nimani solishtiradi?`, [`Faqat qiymatlarni`, `Faqat turlarni`, `Satr uzunliklarini`, `Obyekt identifikatorini (xotiradagi bir xil obyektni)`], `== qiymatlarni solishtiradi; is esa ikkala nom bir obyektga ishora qilishini tekshiradi.`],
      [`Что сравнивает оператор is?`, [`Только значения`, `Только типы`, `Длины строк`, `Идентичность объектов (один и тот же объект в памяти)`], `== сравнивает значения; is проверяет, ссылаются ли оба имени на один объект.`]]
  ]
};

TOPICS.forEach(function (t) {
  (MORE[t.id] || []).forEach(function (e) {
    t.questions.push({ lvl: e[0], answer: e[1], q: e[2], options: e[3], explain: e[4] });
    TRANS.uz[t.id].push(e[5]);
    TRANS.ru[t.id].push(e[6]);
  });
});

// ---------- levels and picking a test ----------
var TEST_SIZE = 8;
var LEVELS = { easy: 1, medium: 2, hard: 3 };
var LEVEL_NAME = { easy: "Easy", medium: "Medium", hard: "Hard" };

function currentLevel() {
  var v = null;
  try { v = localStorage.getItem("quizLevel"); } catch (e) {}
  return LEVELS[v] ? v : "easy";
}
function levelPool(topic, level) {
  var out = [];
  topic.questions.forEach(function (q, i) { if ((q.lvl || 1) === LEVELS[level]) out.push(i); });
  return out;
}
function shuffled(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
  }
  return a;
}
// Picks TEST_SIZE questions of the level, preferring ones that were NOT in the previous test.
function pickTest(topic, level) {
  var pool = levelPool(topic, level), key = "quizLast:" + topic.id + ":" + level, last = [];
  try { last = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
  var fresh = shuffled(pool.filter(function (i) { return last.indexOf(i) < 0; }));
  var old = shuffled(pool.filter(function (i) { return last.indexOf(i) >= 0; }));
  var chosen = fresh.concat(old).slice(0, TEST_SIZE);
  try { localStorage.setItem(key, JSON.stringify(chosen)); } catch (e) {}
  return shuffled(chosen);
}
