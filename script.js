// ===============================
// Communication Interview Chatbot
// Part 4A
// ===============================

// Elements
const chatBox = document.getElementById("chatBox");
const answerInput = document.getElementById("answerInput");
const sendBtn = document.getElementById("sendBtn");
const skipBtn = document.getElementById("skipBtn");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const downloadBtn = document.getElementById("downloadBtn");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("score");
const percentageText = document.getElementById("percentage");
const starsText = document.getElementById("stars");
const resultText = document.getElementById("result");

// Variables
let currentQuestion = 0;
let score = 0;
let skipped = 0;
let interviewStarted = false;
let report = "";

// Disable controls initially
answerInput.disabled = true;
sendBtn.disabled = true;
skipBtn.disabled = true;

// Add Bot Message
function addBotMessage(message) {

    const div = document.createElement("div");
    div.className = "bot-message";
    div.innerHTML = message;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Add User Message
function addUserMessage(message) {

    const div = document.createElement("div");
    div.className = "user-message";
    div.innerHTML = message;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Show Question
function showQuestion() {

    if (currentQuestion >= questions.length) {
        finishInterview();
        return;
    }

    progressText.innerHTML =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        ((currentQuestion / questions.length) * 100) + "%";

    addBotMessage(
        "<b>Question " +
        (currentQuestion + 1) +
        ":</b><br><br>" +
        questions[currentQuestion].question
    );
}

// Start Interview
startBtn.addEventListener("click", () => {

    interviewStarted = true;

    startBtn.style.display = "none";

    answerInput.disabled = false;
    sendBtn.disabled = false;
    skipBtn.disabled = false;

    answerInput.focus();

    addBotMessage("Interview Started! Best of Luck. 😊");

    showQuestion();

});

// Send Button
sendBtn.addEventListener("click", () => {

    submitAnswer();

});

// Enter Key
answerInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        e.preventDefault();

        submitAnswer();

    }

});

// Skip Button
skipBtn.addEventListener("click", function(){

    if(!interviewStarted) return;

    skipped++;

    report +=
    "Question " +
    (currentQuestion + 1) +
    ": Skipped\n\n";

    addUserMessage("⏭️ Question Skipped");

    currentQuestion++;

    showQuestion();

});

// Submit Answer
function submitAnswer(){

    if(!interviewStarted) return;

    const answer = answerInput.value.trim();

    if(answer === ""){

        alert("Please enter your answer.");

        return;

    }

    addUserMessage(answer);

    answerInput.value = "";

    checkAnswer(answer);

}
// ===============================
// Part 4B
// Answer Checking & Feedback
// ===============================

// Check Answer
function checkAnswer(userAnswer) {

    const idealAnswer = questions[currentQuestion].answer;

    // Simple scoring
    if (userAnswer.length >= 20) {

        score++;

        addBotMessage(
            "✅ <b>Good Answer!</b><br><br>" +
            "<div class='feedback'>" +
            "<b>Ideal Answer:</b><br>" +
            idealAnswer +
            "</div>"
        );

        report +=
            "Question " + (currentQuestion + 1) +
            "\nYour Answer: " + userAnswer +
            "\nResult: Correct" +
            "\nIdeal Answer: " + idealAnswer +
            "\n\n";

    } else {

        addBotMessage(
            "❌ <b>Your answer is too short.</b><br><br>" +
            "<div class='feedback'>" +
            "<b>Ideal Answer:</b><br>" +
            idealAnswer +
            "</div>"
        );

        report +=
            "Question " + (currentQuestion + 1) +
            "\nYour Answer: " + userAnswer +
            "\nResult: Needs Improvement" +
            "\nIdeal Answer: " + idealAnswer +
            "\n\n";
    }

    currentQuestion++;

    updateProgress();

    setTimeout(function () {

        showQuestion();

    }, 1200);

}

// Update Progress Bar
function updateProgress() {

    const progress =
        (currentQuestion / questions.length) * 100;

    progressBar.style.width = progress + "%";

    progressText.innerHTML =
        "Question " +
        Math.min(currentQuestion + 1, questions.length) +
        " of " +
        questions.length;

}
// ===============================
// Part 4C
// Final Result, Download & Restart
// ===============================

// Finish Interview
function finishInterview() {

    answerInput.disabled = true;
    sendBtn.disabled = true;
    skipBtn.disabled = true;

    progressBar.style.width = "100%";

    const percentage = ((score / questions.length) * 100).toFixed(1);

    let stars = "";
    let result = "";

    if (percentage >= 80) {
        stars = "★★★★★";
        result = "🎉 PASS - Excellent Communication!";
    } else if (percentage >= 60) {
        stars = "★★★★☆";
        result = "✅ PASS - Good Communication!";
    } else if (percentage >= 40) {
        stars = "★★★☆☆";
        result = "⚠ Average - Needs Improvement";
    } else {
        stars = "★★☆☆☆";
        result = "❌ FAIL - Practice More";
    }

    scoreText.innerHTML =
        "Score : " + score + " / " + questions.length;

    percentageText.innerHTML =
        "Percentage : " + percentage + "%";

    starsText.innerHTML = stars;

    resultText.innerHTML = result;

    resultBox.style.display = "block";

    restartBtn.style.display = "inline-block";
    downloadBtn.style.display = "inline-block";

    report +=
        "\n============================\n" +
        "FINAL RESULT\n" +
        "============================\n" +
        "Score : " + score + "/" + questions.length + "\n" +
        "Skipped : " + skipped + "\n" +
        "Percentage : " + percentage + "%\n" +
        "Result : " + result + "\n";
}

// Download Result
downloadBtn.addEventListener("click", function () {

    const blob = new Blob([report], { type: "text/plain" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "Interview_Result.txt";

    link.click();

    URL.revokeObjectURL(link.href);

});

// Restart Interview
restartBtn.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;
    skipped = 0;
    report = "";
    interviewStarted = false;

    chatBox.innerHTML =
        '<div class="bot-message">👋 Welcome! Click <b>Start Interview</b> to begin your communication interview.</div>';

    resultBox.style.display = "none";

    restartBtn.style.display = "none";
    downloadBtn.style.display = "none";

    startBtn.style.display = "inline-block";

    answerInput.value = "";
    answerInput.disabled = true;

    sendBtn.disabled = true;
    skipBtn.disabled = true;

    progressBar.style.width = "0%";

    progressText.innerHTML =
        "Question 1 of " + questions.length;

});