const emojis = ["🍎", "🍌", "🍒", "🍇", "🍍", "🥝"];
let cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

const game = document.getElementById("game");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");
const movesDisplay = document.getElementById("moves");
const restartBtn = document.getElementById("restart-btn");

let flipped = [];
let matched = [];
let moves = 0;
let seconds = 0;
let timer;
let gameStarted = false;

// Create cards
function createBoard() {
  game.innerHTML = "";
  cards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.textContent = "❓";
    card.addEventListener("click", handleClick);
    game.appendChild(card);
  });
}

// Start timer
function startTimer() {
  timer = setInterval(() => {
    seconds++;
    timerDisplay.textContent = seconds;
  }, 1000);
}

// Handle card clicks
function handleClick(e) {
  const card = e.target;

  if (!gameStarted) {
    startTimer();
    gameStarted = true;
  }

  if (flipped.length === 2 || flipped.includes(card) || matched.includes(card)) return;

  card.classList.add("flipped");
  card.textContent = card.dataset.emoji;
  flipped.push(card);

  if (flipped.length === 2) {
    moves++;
    movesDisplay.textContent = moves;

    const [first, second] = flipped;
    if (first.dataset.emoji === second.dataset.emoji) {
      matched.push(first, second);
      flipped = [];
      if (matched.length === cards.length) {
        clearInterval(timer);
        message.textContent = `🎉 You Win in ${seconds}s and ${moves} moves! 🎉`;
      }
    } else {
      setTimeout(() => {
        flipped.forEach((c) => {
          c.classList.remove("flipped");
          c.textContent = "❓";
        });
        flipped = [];
      }, 800);
    }
  }
}

// Restart game
restartBtn.addEventListener("click", () => {
  clearInterval(timer);
  seconds = 0;
  moves = 0;
  matched = [];
  flipped = [];
  gameStarted = false;

  timerDisplay.textContent = "0";
  movesDisplay.textContent = "0";
  message.textContent = "";

  cards.sort(() => Math.random() - 0.5);
  createBoard();
});

// Initialize
createBoard();
