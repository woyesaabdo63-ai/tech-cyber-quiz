const questions = [
    {
        question: "What does 'HTTP' stand for?",
        options: [
            "HyperText Transfer Protocol",
            "High Tech Transmission Process",
            "Hyperlink Text Transfer Program",
            "Host Transfer Text Protocol"
        ],
        answer: 0,
        explanation: "HTTP stands for HyperText Transfer Protocol, the foundation of data communication on the World Wide Web."
    },
    {
        question: "Which attack involves tricking users into revealing sensitive info via fake emails?",
        options: [
            "DDoS Attack",
            "SQL Injection",
            "Phishing",
            "Brute Force"
        ],
        answer: 2,
        explanation: "Phishing uses disguised emails or websites to steal passwords, credit cards, or personal data."
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: [
            "<js>",
            "<script>",
            "<javascript>",
            "<link>"
        ],
        answer: 1,
        explanation: "The <script src='...'></script> tag is used to embed or reference executable JavaScript code."
    },
    {
        question: "What is the primary purpose of a VPN?",
        options: [
            "Increase internet download speed",
            "Encrypt internet traffic and hide IP address",
            "Clean computer viruses",
            "Store files in the cloud"
        ],
        answer: 1,
        explanation: "A Virtual Private Network (VPN) encrypts your connection and masks your IP address for privacy."
    },
    {
        question: "What does XSS stand for in web security?",
        options: [
            "XML System Security",
            "Cross-Site Scripting",
            "External Server Sync",
            "X-ray Security Scan"
        ],
        answer: 1,
        explanation: "Cross-Site Scripting (XSS) allows attackers to inject malicious scripts into trusted websites."
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const explanationEl = document.getElementById("explanation");
const nextBtn = document.getElementById("next-btn");
const timeEl = document.getElementById("time");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
}

function loadQuestion() {
    resetState();
    const q = questions[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectAnswer(index, button));
        optionsEl.appendChild(button);
    });

    startTimer();
}

function resetState() {
    clearInterval(timer);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    optionsEl.innerHTML = "";
    explanationEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoRevealAnswer();
        }
    }, 1000);
}

function selectAnswer(selectedIndex, selectedBtn) {
    clearInterval(timer);
    const correctIndex = questions[currentQuestion].answer;
    const allButtons = optionsEl.querySelectorAll(".option-btn");

    allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correctIndex) {
            btn.classList.add("correct");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    showExplanation();
}

function autoRevealAnswer() {
    const correctIndex = questions[currentQuestion].answer;
    const allButtons = optionsEl.querySelectorAll(".option-btn");
    allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correctIndex) btn.classList.add("correct");
    });
    showExplanation();
}

function showExplanation() {
    explanationEl.textContent = "💡 " + questions[currentQuestion].explanation;
    explanationEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
}

document.getElementById("restart-btn").addEventListener("click", startQuiz);

document.getElementById("share-btn").addEventListener("click", () => {
    const shareText = `I scored ${score}/${questions.length} on the Tech & Cybersecurity Quiz! Can you beat my score?`;
    navigator.clipboard.writeText(shareText);
    alert("Result copied to clipboard! Paste it on WhatsApp, X, or Facebook to challenge friends.");
});

startQuiz();
