
const emojis = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍍", "🥝", "🍓"];

let cards = [...emojis, ...emojis];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timerInterval = null;
let timerStarted = false;

const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

function shuffleCards() {
    cards.sort(() => Math.random() - 0.5);
}

function createBoard() {
    gameBoard.innerHTML = "";

    cards.forEach((emoji) => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.value = emoji;
        card.textContent = "?";

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });
}

function startTimer() {
    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");
    }, 1000);
}

function flipCard(card) {
    if (
        lockBoard ||
        card === firstCard ||
        card.classList.contains("matched") ||
        card.textContent !== "?"
    ) return;

    startTimer();

    card.textContent = card.dataset.value;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.value === secondCard.dataset.value) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        resetTurn();

        if (matchedPairs === emojis.length) {
            clearInterval(timerInterval);
            message.textContent = "🎉 Congratulations! You Won!";
        }
    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.textContent = "?";
            secondCard.textContent = "?";

            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function restartGame() {
    clearInterval(timerInterval);

    cards = [...emojis, ...emojis];

    shuffleCards();

    firstCard = null;
    secondCard = null;
    lockBoard = false;
    moves = 0;
    matchedPairs = 0;
    seconds = 0;
    timerStarted = false;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    createBoard();
}

document.getElementById("restartBtn")
    .addEventListener("click", restartGame);

restartGame();
