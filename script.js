let scores = {1: 0, 2: 0, 3: 0};
let currentPoints = 0;
let activeButton = null;

function openQuestion(points, question) {
    currentPoints = points;
    document.getElementById("question-text").innerText = question;
    document.getElementById("points").innerText = points;
    document.getElementById("popup").style.display = "block";
    activeButton = event.target;
}

function correct() {
    let player = document.getElementById("player").value;
    scores[player] += currentPoints;
    updateScores();
    disableQuestion();
}

function wrong() {
    let player = document.getElementById("player").value;
    scores[player] -= currentPoints;
    updateScores();
    disableQuestion();
}

function updateScores() {
    document.getElementById("p1").innerText = scores[1];
    document.getElementById("p2").innerText = scores[2];
    document.getElementById("p3").innerText = scores[3];
}

function disableQuestion() {
    if (activeButton) activeButton.disabled = true;
    closePopup();
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
