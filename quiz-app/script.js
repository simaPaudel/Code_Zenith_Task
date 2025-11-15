const questions = [
  {
    question: "Which keyword declares a block-scoped variable in ES6?",
    options: ["var", "let", "const", "define"],
    answer: 1
  },
  {
    question: "Which method is used to fetch data asynchronously?",
    options: ["setTimeout", "fetch()", "map()", "alert()"],
    answer: 1
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Dynamic Output Module", "Document Oriented Mapping"],
    answer: 0
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  current.options.forEach((opt, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option-btn";
    btn.addEventListener("click", () => selectAnswer(i));
    li.appendChild(btn);
    optionsEl.appendChild(li);
  });
}

function selectAnswer(selected) {
  const correct = questions[currentIndex].answer;
  if (selected === correct) {
    score++;
  }
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
    nextBtn.disabled = true;
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  document.getElementById("quiz-box").classList.remove("hidden");
  showQuestion();
  nextBtn.disabled = true;
});

// Init
showQuestion();
nextBtn.disabled = true;
