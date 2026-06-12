const questions = [
  {
    question: "Qual prática ajuda a preservar o solo?",
    answers: ["Desmatamento", "Rotação de culturas", "Queima de resíduos"],
    correct: 1,
  },
  {
    question: "O uso de tecnologia no campo pode:",
    answers: ["Aumentar desperdício", "Reduzir produtividade", "Melhorar eficiência"],
    correct: 2,
  },
  {
    question: "Sustentabilidade no agro significa:",
    answers: ["Produzir sem pensar no futuro", "Equilibrar produção e meio ambiente", "Apenas exportar mais"],
    correct: 1,
  },
];

let currentQuestion = 0;

function showTime() {
  const el = document.getElementById("currentTime");
  if (el) el.innerHTML = new Date().toLocaleTimeString("pt-BR");
}

function renderQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer;
    button.onclick = () => checkAnswer(index);
    answers.appendChild(button);
  });
}

function checkAnswer(index) {
  const feedback = document.getElementById("feedback");
  if (index === questions[currentQuestion].correct) {
    feedback.innerText = "Resposta correta!";
    feedback.style.color = "green";
  } else {
    feedback.innerText = "Tente novamente!";
    feedback.style.color = "red";
  }
}

function nextQuestion() {
  currentQuestion = (currentQuestion + 1) % questions.length;
  document.getElementById("feedback").innerText = "";
  renderQuestion();
}

function calculateImpact() {
  const area = Number(document.getElementById("area").value) || 0;
  const economia = Number(document.getElementById("economia").value) || 0;
  const result = (area * economia).toFixed(2);
  document.getElementById("result").innerText =
    `Economia estimada: ${result}% considerando ${area} hectares.`;
}

showTime();
setInterval(showTime, 1000);
renderQuestion();