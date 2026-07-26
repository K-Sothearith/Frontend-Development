const list = document.getElementById("questionList");
const dialog = document.getElementById("questionDialog");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");

let editIndex = null;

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

if (!questions || questions.length === 0) {
  questions = defaultQuestions;
  localStorage.setItem("questions", JSON.stringify(questions));
}

function renderList() {
  list.innerHTML = "";
  questions.forEach((q, i) => {
    const row = document.createElement("div");
    row.className = "question-item";
    row.innerHTML = `
      <span class="question-text">${q.title}</span>
      <div class="action-btns">
        <button class="btn-icon" onclick="editQuestion(${i})">✏️</button>
        <button class="btn-icon" onclick="deleteQuestion(${i})">🗑️</button>
      </div>
    `;
    list.appendChild(row);
  });
}

addBtn.onclick = () => {
  editIndex = null;
  dialog.showModal();
};

function editQuestion(index) {
  editIndex = index;
  const q = questions[index];
  title.value = q.title;
  A.value = q.choiceA;
  B.value = q.choiceB;
  C.value = q.choiceC;
  D.value = q.choiceD;
  correct.value = q.correct;
  dialog.showModal();
}

saveBtn.onclick = () => {
  const q = {
    title: title.value,
    choiceA: A.value,
    choiceB: B.value,
    choiceC: C.value,
    choiceD: D.value,
    correct: correct.value
  };
  if (editIndex === null) {
    questions.push(q);
  } else {
    questions[editIndex] = q;
  }
  localStorage.setItem("questions", JSON.stringify(questions));
  dialog.close();
  renderList();
};

function deleteQuestion(index) {
  questions.splice(index, 1);
  localStorage.setItem("questions", JSON.stringify(questions));
  renderList();
}

renderList();