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
