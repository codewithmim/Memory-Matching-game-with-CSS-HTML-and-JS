const gameBoard = document.getElementById("game-board");
const timerElement = document.getElementById("timer");
const resetButton = document.getElementById("reset");
const notificationElement = document.getElementById("notification");
const notificationMessage = document.getElementById("notification-message");
const closeNotificationButton = document.getElementById("close-notification");

// Game state variables
let timer;
let time = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

// Array to card values
const cardArray = ["A", "B", "C", "D", "E", "F", "G", "H"];
const shuffledCards = [...cardArray, ...cardArray].sort(
  () => Math.random() - 0.5
);

//  Starts or resets the timer
function startTimer() {
  time = 0;
  timerElement.textContent = `Time: ${time}s`;
  clearInterval(timer);
  timer = setInterval(() => {
    time++;
    timerElement.textContent = `Time: ${time}s`;
  }, 1000);
}

// Resets the entire game
function resetGame() {
  gameBoard.innerHTML = "";
  shuffledCards.sort(() => Math.random() - 0.5);
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  matchedPairs = 0;
  startTimer();
  createCards();
  hideNotification();
}

// Creates and adds cards to the board
function createCards() {
  shuffledCards.forEach((value) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = value;

    const front = document.createElement("div");
    front.classList.add("card-face", "front");
    front.textContent = value;

    const back = document.createElement("div");
    back.classList.add("card-face", "back");

    card.appendChild(front);
    card.appendChild(back);
    card.addEventListener("click", handleCardClick);
    gameBoard.appendChild(card);
  });
}

// Handles card click events
function handleCardClick() {
  if (lockBoard || this === firstCard || this.classList.contains("flip"))
    return;
  this.classList.add("flip");
  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

// Checks if two cards match
function checkForMatch() {
  const isMatch = firstCard.dataset.value === secondCard.dataset.value;
  if (isMatch) {
    disableCards();
    matchedPairs++;

    if (matchedPairs === cardArray.length) {
      clearInterval(timer);
      setTimeout(() => {
        showNotification(
          `Congratulations! You've completed the game in ${time}s.`
        );
      }, 500);
    }
  } else {
    unflipCards();
  }
}

// Disables matched cards
function disableCards() {
  firstCard.removeEventListener("click", handleCardClick);
  secondCard.removeEventListener("click", handleCardClick);
  resetBoard();
}

// Unflips unmatched cards
function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1500);
}

// Resets the board state
function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Shows a notification message
function showNotification(message) {
  notificationMessage.textContent = message;
  notificationElement.classList.remove("hidden");
  notificationElement.style.display = "block";
}

// Hides the notification message
function hideNotification() {
  notificationElement.classList.add("hidden");
  notificationElement.style.display = "none";
}

// click listener
closeNotificationButton.addEventListener("click", hideNotification);
resetButton.addEventListener("click", resetGame);

resetGame();
