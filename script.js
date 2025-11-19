let isFlipped = false;

const flashcardEl = document.getElementById("flashcard");

function flipCard() {
  isFlipped = !isFlipped;
  if (isFlipped) {
    flashcardEl.classList.add("is-flipped");
  } else {
    flashcardEl.classList.remove("is-flipped");
  }
}

window.flipCard = flipCard;
