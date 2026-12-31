
// 1. QUESTION BANK
const questions = [
    {
        question: "Which language is used to style web pages?",
        options: ["A. HTML", "B. CSS", "C. Python", "D. C"],
        answer: "B"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "A. Hyper Text Markup Language",
            "B. High Text Machine Language",
            "C. Hyper Tool Multi Language",
            "D. Home Text Markup Language"
        ],
        answer: "A"
    },
    {
        question: "Which language makes websites interactive?",
        options: ["A. HTML", "B. CSS", "C. JavaScript", "D. SQL"],
        answer: "C"
    }
];

// 2. CONNECT HTML ELEMENTS
const startButton = document.querySelector("#start-btn");
const questionElement = document.querySelector("#question");
const optionsElement = document.querySelector("#options");
const counterElement = document.querySelector("#question-counter");
const progressBar = document.querySelector("#progress-bar");

// 3. GAME VARIABLES
let currentQuestion = 0;
let score = 0;

// 4. START BUTTON
startButton.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startButton.style.display = "none";

    showQuestion();
}

// 5. DISPLAY QUESTIONS
function showQuestion() {
    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    counterElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    question.options.forEach(function(option) {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {
            checkAnswer(option[0], button);
        });

        optionsElement.appendChild(button);
    });
}

// 6. CHECK ANSWERS
function checkAnswer(selectedAnswer, button) {
    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
        button.style.backgroundColor = "#16a34a";
        button.textContent += " ✓";
    } else {
        button.style.backgroundColor = "#dc2626";
        button.textContent += " ✗";
    }

    const allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(function(btn) {
        btn.disabled = true;
    });

    setTimeout(function() {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// 7. SHOW RESULTS
function showResult() {
    const percentage = Math.round(
        (score / questions.length) * 100
    );

    let message;

    if (percentage === 100) {
        message = "Perfect score! Amazing work!";
    } else if (percentage >= 60) {
        message = "Great job! Keep it up!";
    } else {
        message = "Good try! Practice makes progress!";
    }

    questionElement.textContent = "Quiz Completed!";

    counterElement.textContent = "YOUR RESULTS";

    progressBar.style.width = "100%";

    optionsElement.innerHTML = `
        <h2>${score} / ${questions.length}</h2>
        <h3>${percentage}%</h3>
        <p>${message}</p>
    `;

    startButton.textContent = "Play Again";
    startButton.style.display = "block";
}
