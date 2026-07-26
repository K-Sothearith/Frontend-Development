// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

const dom_prog = document.querySelector("#prog");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
const defaultQuestions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
  {
    title: "What is the brain of Web page (Metaphorically)?",
    choiceA: "HTML",
    choiceB: "CSS",
    choiceC: "Javascript",
    choiceD: "Javascript DOM",
    correct: "D",
  },
  {
    title: "How to link JS to HTML?",
    choiceA: "Link href",
    choiceB: "a href",
    choiceC: "script src",
    choiceD: "img src",
    correct: "C",
  }
];

let questions = JSON.parse(localStorage.getItem("questions"));

if (!Array.isArray(questions) || questions.length === 0) {
  questions = defaultQuestions;
  localStorage.setItem("questions", JSON.stringify(questions));
}

let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view
  show(dom_quiz);
  setupProgressBar();
  renderQuestion(runningQuestionIndex);
  hide(dom_start);
  hide(dom_score);
}

function renderQuestion(questionIndex) {
  // Render the current question on the quiz view
  dom_question.innerHTML = questions[questionIndex].title;

  dom_choiceA.innerHTML = questions[questionIndex].choiceA;
  dom_choiceB.innerHTML = questions[questionIndex].choiceB;
  dom_choiceC.innerHTML = questions[questionIndex].choiceC;
  dom_choiceD.innerHTML = questions[questionIndex].choiceD;

  progressbar();
}

let answer;
function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  if (answer == questions[runningQuestionIndex].correct) score++;
  // runningQuestionIndex++;
  if (runningQuestionIndex < questions.length - 1) {
    runningQuestionIndex++;
    renderQuestion(runningQuestionIndex);
  } else {
    renderScore();
  }
}

function renderScore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  hide(dom_start);
  hide(dom_quiz);
  show(dom_score);

  let avgscore = (score/questions.length) * 100;

  if (avgscore > 80) {
    dom_score.innerHTML = "😊 You got all of the answers correct!!";
  } else if (avgscore >= 60) {
    dom_score.innerHTML = "🙂 Your score passed the average!"
  } else if (avgscore >= 40) {
    dom_score.innerHTML = "😐 At least you passed!"
  } else if (avgscore >= 20) {
    dom_score.innerHTML = "😒 You failed. Do better next time."
  } else {
    dom_score.innerHTML = "😡 You failed badly! Give your all next time"
  }
}

function setupProgressBar() {
  dom_prog.style.gridTemplateColumns = `repeat(${questions.length}, 1fr)`;
  
  dom_prog.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    const step = document.createElement("div");
    step.classList.add("prog-step");
    step.id = "step" + i;
    dom_prog.appendChild(step);
  }
}

function progressbar() {

  for (let i = 0; i < questions.length; i++) {
    const step = document.getElementById("step" + i);
    if (i <= runningQuestionIndex) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  }
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);

