const questions = [
  { q: "What is HTML?", options: ["Programming Language", "Markup Language", "Database", "Operating System"], answer: 1 },
  { q: "What is CSS?", options: ["Cascading Style Sheets", "Computer Style System", "Creative Style Sheets", "Color Style System"], answer: 0 },
  { q: "Which tag creates a paragraph?", options: ["<h1>", "<p>", "<div>", "<br>"], answer: 1 },
  { q: "Which tag contains page metadata?", options: ["<body>", "<footer>", "<head>", "<main>"], answer: 2 },
  { q: "Which HTML tag contains visible webpage content?", options: ["<head>", "<title>", "<meta>", "<body>"], answer: 3 },
  { q: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
  { q: "Which tag displays an image?", options: ["<image>", "<picture>", "<img>", "<src>"], answer: 2 },
  { q: "Which tag creates an ordered list?", options: ["<ul>", "<ol>", "<li>", "<dl>"], answer: 1 },
  { q: "Which HTML element collects user information?", options: ["<form>", "<table>", "<section>", "<span>"], answer: 0 },
  { q: "What is the main difference between HTML and CSS?", options: ["Both are databases", "HTML is for structure, CSS is for styling", "CSS creates databases", "HTML is for styling"], answer: 1 },
  { q: "What is a CSS selector?", options: ["A database", "A property value", "A pattern used to select HTML elements", "An HTML tag"], answer: 2 },
  { q: "What is the CSS box model?", options: ["Content, padding, border and margin", "Only height and width", "Color and font", "Only margin"], answer: 0 },
  { q: "Which symbol is used for a class selector?", options: ["#", ".", "*", "&"], answer: 1 },
  { q: "Which CSS layout system is one-dimensional?", options: ["Grid", "Table", "Flexbox", "Float"], answer: 2 },
  { q: "Which CSS layout system works with rows and columns?", options: ["Flexbox", "CSS Grid", "Inline", "Float"], answer: 1 },
  { q: "What is responsive web design?", options: ["A website that works only on computers", "A website that adapts to different screen sizes", "A website without images", "A website with animations only"], answer: 1 },
  { q: "What is the use of margin?", options: ["Space outside an element's border", "Space inside an element", "Text color", "Font size"], answer: 0 },
  { q: "What is the use of padding?", options: ["Outside spacing", "Inside spacing between content and border", "Background image", "Text alignment"], answer: 1 },
  { q: "Which CSS rule is used for media queries?", options: ["@import", "@font-face", "@media", "@keyframes"], answer: 2 },
  { q: "Which HTML element links an external stylesheet?", options: ["<style src='style.css'>", "<css>", "<script>", "<link rel='stylesheet' href='style.css'>"], answer: 3 }
];

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let quizSubmitted = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const submitButton = document.getElementById("submit");
const resultElement = document.getElementById("result");

function showQuestion() {
  const q = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  document.getElementById("question-number").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("progress-text").textContent =
    `${Math.round(progress)}% Completed`;
  document.getElementById("progress-bar").style.width = `${progress}%`;

  questionElement.textContent = q.q;
  optionsElement.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.setAttribute("aria-pressed", userAnswers[currentQuestion] === index);
    if (userAnswers[currentQuestion] === index) button.classList.add("selected");
    button.disabled = quizSubmitted;
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  previousButton.disabled = currentQuestion === 0 || quizSubmitted;
  nextButton.disabled = currentQuestion === questions.length - 1 || quizSubmitted;
}

function selectAnswer(index) {
  if (quizSubmitted) return;
  userAnswers[currentQuestion] = index;
  showQuestion();
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

function submitQuiz() {
  if (quizSubmitted) return;

  const unanswered = userAnswers.filter(answer => answer === null).length;
  if (unanswered > 0) {
    alert(`Please answer all questions. ${unanswered} question(s) remaining.`);
    return;
  }

  const score = questions.reduce((total, question, index) =>
    total + (userAnswers[index] === question.answer ? 1 : 0), 0);
  const percentage = Math.round((score / questions.length) * 100);
  quizSubmitted = true;

  resultElement.innerHTML = `
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
    <p>Percentage: ${percentage}%</p>
    <p>${percentage >= 50 ? "Great job! Keep learning!" : "Keep practicing! You can improve!"}</p>
    <button type="button" id="view-answers">View Correct Answers</button>
    <button type="button" id="restart">Restart Quiz</button>
    <div id="answer-review"></div>
  `;

  submitButton.disabled = true;
  showQuestion();
  document.getElementById("view-answers").addEventListener("click", showAnswers);
  document.getElementById("restart").addEventListener("click", restartQuiz);
}

function showAnswers() {
  const review = document.getElementById("answer-review");
  review.innerHTML = "<h3>Answer Review</h3>";

  questions.forEach((question, index) => {
    const isCorrect = userAnswers[index] === question.answer;
    const item = document.createElement("div");
    item.className = "review-item";
    const heading = document.createElement("strong");
    heading.textContent = `${index + 1}. ${question.q}`;
    const answer = document.createElement("p");
    answer.textContent = `Correct answer: ${question.options[question.answer]}`;
    const status = document.createElement("p");
    status.className = isCorrect ? "correct" : "incorrect";
    status.textContent = isCorrect ? "Your answer: Correct" :
      `Your answer: ${question.options[userAnswers[index]]} — Incorrect`;
    item.append(heading, answer, status);
    review.appendChild(item);
  });
}

function restartQuiz() {
  currentQuestion = 0;
  userAnswers = Array(questions.length).fill(null);
  quizSubmitted = false;
  resultElement.innerHTML = "";
  submitButton.disabled = false;
  showQuestion();
}

previousButton.addEventListener("click", previousQuestion);
nextButton.addEventListener("click", nextQuestion);
submitButton.addEventListener("click", submitQuiz);

showQuestion();
