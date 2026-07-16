const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

const questionText = document.getElementById("question-text");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const scoreText = document.getElementById("score-text");
const resultScore = document.getElementById("result-score");
const resultMessage = document.getElementById("result-message");
const questionCount = document.getElementById("question-count");

let currentQuestion = 0;
let score = 0;
let answered = false;

questionCount.textContent = quizQuestions.length;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  answered = false;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.classList.add("hidden");
  answersBox.innerHTML = "";

  const item = quizQuestions[currentQuestion];
  questionText.textContent = item.question;
  progressText.textContent = `السؤال ${currentQuestion + 1} من ${quizQuestions.length}`;
  scoreText.textContent = `الدرجة: ${score}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = `${["أ", "ب", "ج", "د"][index]}) ${option}`;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersBox.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;

  const item = quizQuestions[currentQuestion];
  const buttons = [...document.querySelectorAll(".answer-btn")];

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
  });

  if (selectedIndex === item.answer) {
    score++;
    selectedButton.classList.add("correct");
    feedback.textContent = "إجابة صحيحة";
    feedback.classList.add("success");
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = `إجابة غير صحيحة. الصحيح هو: ${item.options[item.answer]}`;
    feedback.classList.add("error");
  }

  scoreText.textContent = `الدرجة: ${score}`;
  nextBtn.textContent =
    currentQuestion === quizQuestions.length - 1 ? "عرض النتيجة" : "السؤال التالي";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const percentage = Math.round((score / quizQuestions.length) * 100);
  resultScore.textContent = `${score} من ${quizQuestions.length} — ${percentage}%`;

  if (percentage >= 90) {
    resultMessage.textContent = "ممتاز جداً، لديك إلمام قوي بموضوع البيئة الاستراتيجية.";
  } else if (percentage >= 75) {
    resultMessage.textContent = "نتيجة جيدة جداً، مع مراجعة بسيطة ستصل إلى مستوى ممتاز.";
  } else if (percentage >= 60) {
    resultMessage.textContent = "نتيجة جيدة، يُنصح بمراجعة النقاط التي أخطأت فيها.";
  } else {
    resultMessage.textContent = "تحتاج إلى مراجعة المحاضرة ثم إعادة الاختبار مرة أخرى.";
  }
}

function goHome() {
  resultScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
homeBtn.addEventListener("click", goHome);
