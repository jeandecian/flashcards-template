let cards = [];
let isFlipped = false;

const flashcardEl = document.getElementById("flashcard");
const cardFrontEl = document.getElementById("card-front");
const cardBackEl = document.getElementById("card-back");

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
  const card = cards[0];
  cardFrontEl.querySelector("p").textContent = card.front;
  cardBackEl.querySelector("p").textContent = card.back;

  isFlipped = false;
  flashcardEl.classList.remove("is-flipped");
}

function flipCard() {
  isFlipped = !isFlipped;
  if (isFlipped) {
    flashcardEl.classList.add("is-flipped");
  } else {
    flashcardEl.classList.remove("is-flipped");
  }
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

window.flipCard = flipCard;

window.onload = init;
