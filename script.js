let cards = [];
let currentIndex = 0;
let isFlipped = false;

const flashcardEl = document.getElementById("flashcard");
const cardFrontEl = document.getElementById("card-front");
const cardBackEl = document.getElementById("card-back");
const statusEl = document.getElementById("status");

function parseCSV(data) {
  const lines = data.trim().split("\n");
  if (lines.length <= 1) return [];

  const cardData = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const parts = line.split(/,(.*)/s);
    if (parts.length >= 2) {
      const front = parts[0].trim();
      const back = parts[1].trim();
      cardData.push({ front, back });
    }
  }

  return cardData;
}

function renderCard() {
  const card = cards[currentIndex];
  cardFrontEl.querySelector("p").textContent = card.front;
  cardBackEl.querySelector("p").textContent = card.back;

  const total = cards.length;
  statusEl.textContent = `Card ${currentIndex + 1} of ${total}`;

  isFlipped = false;
  flashcardEl.classList.remove("is-flipped");
}

function prevCard() {
  if (cards.length === 0) return;
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  renderCard();
}

function flipCard() {
  isFlipped = !isFlipped;
  if (isFlipped) {
    flashcardEl.classList.add("is-flipped");
  } else {
    flashcardEl.classList.remove("is-flipped");
  }
}

function nextCard() {
  if (cards.length === 0) return;
  currentIndex = (currentIndex + 1) % cards.length;
  renderCard();
}

function shuffleCards() {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  currentIndex = 0;
  renderCard();
  statusEl.textContent += " (Shuffled)";
}

function init() {
  fetch("data.csv")
    .then((response) => {
      return response.text();
    })
    .then((data) => {
      cards = parseCSV(data);
      renderCard();
    });
}

window.prevCard = prevCard;
window.flipCard = flipCard;
window.nextCard = nextCard;
window.shuffleCards = shuffleCards;

window.onload = init;
