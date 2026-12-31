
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

const memeFeedback = document.querySelector("#meme-feedback");
const memeText = document.querySelector("#meme-text");
const memeImage = document.querySelector("#meme-image");

// 3. GAME VARIABLES
let currentQuestion = 0;
let score = 0;

// 4. MEME REACTIONS
const correctReactions = [
    "BIG BRAIN ENERGY 🧠",
    "ABSOLUTE GENIUS 🔥",
    "YOU COOKED! 🍳"
];

const wrongReactions = [
    "BRO WHAT WAS THAT 💀",
    "THE ANSWER WAS RIGHT THERE 😭",
    "NOT YOUR DAY, HUH?"
];

// 5. START BUTTON
startButton.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    memeFeedback.style.display = "none";
    startButton.style.display = "none";

    showQuestion();
}

// 6. DISPLAY QUESTIONS
function showQuestion() {
    const question = questions[currentQuestion];

    memeFeedback.style.display = "none";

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

// 7. CHECK ANSWERS + MEMES
function checkAnswer(selectedAnswer, button) {
    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;

        button.style.backgroundColor = "#16a34a";
        button.textContent += " ✓";

        memeText.textContent =
            correctReactions[
                Math.floor(Math.random() * correctReactions.length)
            ];

        memeImage.src = "./memes/correct.jpg";

    } else {
        button.style.backgroundColor = "#dc2626";
        button.textContent += " ✗";

        memeText.textContent =
            wrongReactions[
                Math.floor(Math.random() * wrongReactions.length)
            ];

        memeImage.src = "./memes/wrong.jpg";
    }

    // DEBUGGING
    console.log("Meme image path:", memeImage.src);

    memeImage.onload = function() {
        console.log("Meme loaded successfully!");
        console.log("Image width:", memeImage.naturalWidth);
    };

    memeImage.onerror = function() {
        console.log("Meme failed to load!");
    };

    memeFeedback.style.display = "block";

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
    }, 2000);
}

// 8. SHOW RESULTS
function showResult() {
    memeFeedback.style.display = "none";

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
