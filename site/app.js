// Quiz flow: one question at a time, then a score screen.
// Questions live in questions.js. This file only runs the quiz.

var BEST_SCORE_KEY = "cdl-quiz-best-score";

var round = [];
var questionIndex = 0;
var correctCount = 0;
var answerLocked = false;

var quizEl = document.getElementById("quiz");
var scoreEl = document.getElementById("score");
var progressLabel = document.getElementById("progress-label");
var progressFill = document.getElementById("progress-fill");
var questionEl = document.getElementById("question");
var answersEl = document.getElementById("answers");
var feedbackEl = document.getElementById("feedback");
var resultEl = document.getElementById("result");
var explanationEl = document.getElementById("explanation");
var sectionEl = document.getElementById("section");
var nextButton = document.getElementById("next");
var scoreCorrectEl = document.getElementById("score-correct");
var scoreLineEl = document.getElementById("score-line");
var scoreMessageEl = document.getElementById("score-message");
var bestScoreEl = document.getElementById("best-score");
var restartButton = document.getElementById("restart");

nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", startQuiz);

startQuiz();

function startQuiz() {
  var problem = checkQuestions();
  if (problem) {
    showDataProblem(problem);
    return;
  }

  round = shuffle(QUESTIONS).map(function (item) {
    return {
      question: item.question,
      choices: shuffle(item.choices),
      answer: item.answer,
      explanation: item.explanation,
      section: item.section
    };
  });

  questionIndex = 0;
  correctCount = 0;
  scoreEl.hidden = true;
  quizEl.hidden = false;
  showQuestion();
  window.scrollTo(0, 0);
}

function checkQuestions() {
  if (typeof QUESTIONS === "undefined" || !QUESTIONS.length) {
    return "No questions found. Open questions.js and add at least one.";
  }

  for (var i = 0; i < QUESTIONS.length; i++) {
    var item = QUESTIONS[i];
    if (!item.choices || item.choices.indexOf(item.answer) === -1) {
      return "Question " + (i + 1) + " has an answer that is not in its choices list.";
    }
  }

  return "";
}

function showDataProblem(message) {
  quizEl.hidden = false;
  scoreEl.hidden = true;
  progressLabel.textContent = "Check questions.js";
  progressFill.style.width = "0%";
  questionEl.textContent = message;
  answersEl.textContent = "";
  feedbackEl.hidden = true;
  nextButton.hidden = true;
}

function showQuestion() {
  var item = round[questionIndex];
  answerLocked = false;

  progressLabel.textContent = "Question " + (questionIndex + 1) + " of " + round.length;
  progressFill.style.width = ((questionIndex + 1) / round.length * 100) + "%";
  questionEl.textContent = item.question;

  answersEl.textContent = "";
  for (var i = 0; i < item.choices.length; i++) {
    answersEl.appendChild(makeChoiceButton(letterFor(i), item.choices[i]));
  }

  feedbackEl.hidden = true;
  resultEl.textContent = "";
  explanationEl.textContent = "";
  sectionEl.textContent = "";
  nextButton.hidden = true;
}

function makeChoiceButton(letter, text) {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "choice";

  var badge = document.createElement("span");
  badge.className = "letter";
  badge.textContent = letter;

  var label = document.createElement("span");
  label.className = "choice-text";
  label.textContent = text;

  button.appendChild(badge);
  button.appendChild(label);
  button.addEventListener("click", function () {
    pickAnswer(text);
  });
  return button;
}

function pickAnswer(choice) {
  if (answerLocked) {
    return;
  }
  answerLocked = true;

  var item = round[questionIndex];
  var isCorrect = choice === item.answer;
  if (isCorrect) {
    correctCount += 1;
  }

  var buttons = answersEl.querySelectorAll(".choice");
  for (var i = 0; i < buttons.length; i++) {
    var buttonText = buttons[i].querySelector(".choice-text").textContent;
    buttons[i].disabled = true;
    if (buttonText === item.answer) {
      buttons[i].classList.add("correct");
    } else if (buttonText === choice) {
      buttons[i].classList.add("wrong");
    } else {
      buttons[i].classList.add("dim");
    }
  }

  resultEl.textContent = isCorrect ? "Correct" : "Not quite";
  resultEl.className = isCorrect ? "result good" : "result bad";
  explanationEl.textContent = item.explanation;
  sectionEl.textContent = "Colorado CDL manual, section " + item.section;
  feedbackEl.hidden = false;

  nextButton.textContent = questionIndex === round.length - 1 ? "See your score" : "Next";
  nextButton.hidden = false;

  // Keep the Next button on screen after the explanation, including on a phone.
  if (nextButton.scrollIntoView) {
    nextButton.scrollIntoView({ behavior: "smooth", block: "end" });
  }
}

function goNext() {
  if (!answerLocked) {
    return;
  }
  if (questionIndex >= round.length - 1) {
    showScore();
    return;
  }
  questionIndex += 1;
  showQuestion();
  window.scrollTo(0, 0);
}

function showScore() {
  var total = round.length;
  var saved = saveBest(correctCount, total);

  scoreCorrectEl.textContent = String(correctCount);
  scoreLineEl.textContent = "out of " + total;
  scoreMessageEl.textContent = scoreMessage(correctCount, total);

  if (saved.best) {
    var bestLine = "Best score on this device: " + saved.best.correct + " out of " + saved.best.total + ".";
    if (saved.isNew && saved.stored) {
      bestLine = "New best score saved on this device. " + bestLine;
    }
    bestScoreEl.textContent = bestLine;
  } else {
    bestScoreEl.textContent = "Best score stays on this device after you finish a quiz.";
  }

  progressLabel.textContent = "Finished";
  progressFill.style.width = "100%";
  quizEl.hidden = true;
  scoreEl.hidden = false;
  window.scrollTo(0, 0);
}

function scoreMessage(correct, total) {
  var percent = Math.round((correct / total) * 100);
  if (correct === total) {
    return "Perfect on this set. " + percent + " percent.";
  }
  if (percent >= 80) {
    return percent + " percent. That is a solid score on this practice set. Look back at any explanation you missed.";
  }
  if (percent >= 60) {
    return percent + " percent. You are getting there. The explanations are the part worth rereading.";
  }
  return percent + " percent. This set is hard. Read the explanation on each miss, then try again.";
}

function readBest() {
  try {
    var raw = localStorage.getItem(BEST_SCORE_KEY);
    if (!raw) {
      return null;
    }
    var data = JSON.parse(raw);
    if (!data || typeof data.correct !== "number" || typeof data.total !== "number" || data.total <= 0) {
      return null;
    }
    return data;
  } catch (err) {
    return null;
  }
}

// Returns the best score and whether this quiz set a new one.
// stored is false when the browser blocks localStorage.
function saveBest(correct, total) {
  var best = readBest();
  var isNew = !best || (correct / total) > (best.correct / best.total);
  if (!isNew) {
    return { best: best, isNew: false, stored: true };
  }

  best = { correct: correct, total: total };
  try {
    localStorage.setItem(BEST_SCORE_KEY, JSON.stringify(best));
    return { best: best, isNew: true, stored: true };
  } catch (err) {
    return { best: best, isNew: true, stored: false };
  }
}

function shuffle(list) {
  var copy = list.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function letterFor(index) {
  return "ABCDEFGH"[index] || String(index + 1);
}
