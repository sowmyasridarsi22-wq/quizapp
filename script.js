const questions = [

{
question: "Which language is used for web page structure?",
answers: [
{text: "HTML", correct: true},
{text: "CSS", correct: false},
{text: "Python", correct: false},
{text: "Java", correct: false}
]
},

{
question: "Which language is used for styling websites?",
answers: [
{text: "JavaScript", correct: false},
{text: "CSS", correct: true},
{text: "C++", correct: false},
{text: "SQL", correct: false}
]
},

{
question: "Which company developed JavaScript?",
answers: [
{text: "Google", correct: false},
{text: "Microsoft", correct: false},
{text: "Netscape", correct: true},
{text: "Apple", correct: false}
]
},

{
question: "What does DOM stand for?",
answers: [
{text: "Document Object Model", correct: true},
{text: "Data Object Management", correct: false},
{text: "Digital Output Method", correct: false},
{text: "Desktop Oriented Model", correct: false}
]
},

{
question: "Which tag is used to create a hyperlink?",
answers: [
 {text: "<a> (Anchor Tag)", correct: true},
{text: "<img> (Image Tag)", correct: false},
{text: "<div> (Division Tag)", correct: false},
{text: "<p> (Paragraph Tag)", correct: false}
]
}

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {

currentQuestionIndex = 0;
score = 0;

nextButton.innerHTML = "Continue";
scoreContainer.innerHTML = "";

showQuestion();

}

function showQuestion() {

resetState();

let currentQuestion = questions[currentQuestionIndex];

document.getElementById("question-count").innerText =
`${currentQuestionIndex + 1}/${questions.length}`;

document.getElementById("progress-fill").style.width =
`${((currentQuestionIndex + 1) / questions.length) * 100}%`;

questionElement.innerHTML = currentQuestion.question;

currentQuestion.answers.forEach(answer => {

const button = document.createElement("button");

button.innerHTML = answer.text;

button.classList.add("btn");

if (answer.correct) {
button.dataset.correct = answer.correct;
}

button.addEventListener("click", selectAnswer);

answerButtons.appendChild(button);

});

}

function resetState() {

nextButton.style.display = "none";

while (answerButtons.firstChild) {
answerButtons.removeChild(answerButtons.firstChild);
}

}

function selectAnswer(e) {

const selectedBtn = e.target;

const isCorrect =
selectedBtn.dataset.correct === "true";

if (isCorrect) {

selectedBtn.classList.add("correct");

score++;

} else {

selectedBtn.classList.add("wrong");

}

Array.from(answerButtons.children).forEach(button => {

if (button.dataset.correct === "true") {

button.classList.add("correct");

}

button.disabled = true;

});

nextButton.style.display = "block";

}

function showScore() {

resetState();

questionElement.innerHTML = "";

document.getElementById("question-count").innerHTML =
"Completed";

document.getElementById("progress-fill").style.width =
"100%";

scoreContainer.innerHTML = `

<div class="final-score">
${score}/${questions.length}
</div>

<div class="result-text">
${score === 5
? "🏆 Perfect Score! Outstanding!"
: score >= 3
? "🎉 Great Job! Keep Learning!"
: "🚀 Good Attempt! Practice More!"}
</div>

`;

nextButton.innerHTML = "Restart Quiz";
nextButton.style.display = "block";

}

function handleNextButton() {

currentQuestionIndex++;

if (currentQuestionIndex < questions.length) {

showQuestion();

} else {

showScore();

}

}

nextButton.addEventListener("click", () => {

if (currentQuestionIndex < questions.length) {

handleNextButton();

} else {

startQuiz();

}

});

startQuiz();