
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
// LOAD EXTRA QUESTIONS FROM PYTHON

fetch("questions.json")
    .then(response => response.json())
    .then(extraQuestions => {
    questions.push(...extraQuestions);

    counterElement.textContent =
        `Question 0 of ${questions.length}`;

    console.log("Extra Python questions loaded!");
})
    .catch(error => {
        console.error("Could not load Python questions:", error);
    });


// 2. CONNECT HTML ELEMENTS

const startButton = document.querySelector("#start-btn");
const questionElement = document.querySelector("#question");
const optionsElement = document.querySelector("#options");
const counterElement = document.querySelector("#question-counter");
const progressBar = document.querySelector("#progress-bar");

const memeFeedback = document.querySelector("#meme-feedback");
const memeText = document.querySelector("#meme-text");
const memeImage = document.querySelector("#meme-image");


// 3. AUDIO ELEMENTS

const menuMusic = document.querySelector("#menu-music");
const gameMusic = document.querySelector("#game-music");

const clickSound = document.querySelector("#click-sound");
const correctSound = document.querySelector("#correct-sound");
const wrongSound = document.querySelector("#wrong-sound");
const victorySound = document.querySelector("#victory-sound");
const enableSoundButton = document.querySelector("#enable-sound-btn");
// MUTE BUTTON

const muteButton = document.querySelector("#mute-btn");

let audioMuted = false;

const allAudio = [
    menuMusic,
    gameMusic,
    clickSound,
    correctSound,
    wrongSound,
    victorySound
];

muteButton.addEventListener("click", function() {

    audioMuted = !audioMuted;

    allAudio.forEach(function(audio) {
        audio.muted = audioMuted;
    });

    muteButton.textContent = audioMuted ? "🔇" : "🔊";

    muteButton.setAttribute(
        "aria-label",
        audioMuted ? "Unmute audio" : "Mute audio"
    );

});
// 4. GAME VARIABLES

let currentQuestion = 0;
let score = 0;


// 5. MEME REACTIONS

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


// 6. AUDIO CONTROL FUNCTIONS

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(error => {
        console.log("Sound playback blocked:", error);
    });
}

function playMusic(music) {
    menuMusic.pause();
    gameMusic.pause();
    victorySound.pause();

    menuMusic.currentTime = 0;
    gameMusic.currentTime = 0;
    victorySound.currentTime = 0;

    music.currentTime = 0;

    music.play().catch(error => {
        console.log("Music playback blocked:", error);
});}
   

// 7. MENU MUSIC

// MENU MUSIC

enableSoundButton.style.display = "none";

menuMusic.play().then(() => {
    enableSoundButton.style.display = "none";
}).catch(() => {
    enableSoundButton.style.display = "block";
});

// ENABLE SOUND BUTTON

enableSoundButton.addEventListener("click", function() {
    playMusic(menuMusic);
    enableSoundButton.style.display = "none";
});



// 8. START BUTTON

startButton.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    console.log("Total questions:", questions.length);

    playSound(clickSound);
    playMusic(gameMusic);

    memeFeedback.style.display = "none";
    startButton.style.display = "none";

    showQuestion();
}


// 9. DISPLAY QUESTIONS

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


// 10. CHECK ANSWERS + MEMES + SOUNDS

function checkAnswer(selectedAnswer, button) {
    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {

        score += 10;

        playSound(correctSound);

        button.style.backgroundColor = "#16a34a";
        button.textContent += " ✓";

        memeText.textContent =
            correctReactions[
                Math.floor(Math.random() * correctReactions.length)
            ];

        memeImage.src = "./memes/correct.jpg";

    } else {

        playSound(wrongSound);

        button.style.backgroundColor = "#dc2626";
        button.textContent += " ✗";

        memeText.textContent =
            wrongReactions[
                Math.floor(Math.random() * wrongReactions.length)
            ];

        memeImage.src = "./memes/wrong.jpg";
    }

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


// 11. SHOW RESULTS

function showResult() {

    memeFeedback.style.display = "none";

    // Stop gameplay music and play victory sound
    playMusic(victorySound);

    const percentage = Math.round(
        (score / (questions.length * 10)) * 100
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
        <h2>${score} / ${questions.length * 10}</h2>
        <h3>${percentage}%</h3>
        <p>${message}</p>
    `;

    startButton.textContent = "Play Again";
    startButton.style.display = "block";
}
