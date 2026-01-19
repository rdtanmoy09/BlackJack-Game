// writing all the variables

let firstCard = 0;
let secondCard = 0;
let sum = firstCard + secondCard;
let cards = [firstCard, secondCard];
let hasBlackjack = false;
let isAlive = true;
let message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");

// making function and the logic to start the game

function stgame() {
  firstCard = Math.floor(Math.random() * 10) + 1;
  secondCard = Math.floor(Math.random() * 10) + 1;
  sum = firstCard + secondCard;
  cards = [firstCard, secondCard];
  hasBlackjack = false;
  isAlive = true;
  cardsEl.textContent = "Cards: " + cards.join(" ");
  sumEl.textContent = "Sum: " + sum;

  if (sum === 21) {
    hasBlackjack = true;
    message = "Wow!! You got Blackjack!";
  } else if (sum < 21) {
    message = "Do you want a new card?";
  } else {
    message = "You busted! Game over.";
    isAlive = false;
  }
  messageEl.textContent = message;
}

// making function and the logic to restart the game.

function rstate() {
  firstCard = 0;
  secondCard = 0;
  sum = 0;
  cards = [];
  hasBlackjack = false;
  isAlive = true;
  message = "";
  messageEl.textContent = "Want to play a round ?";
  sumEl.textContent = "Sum: ";
  cardsEl.textContent = "Cards: ";
}

// making function and the logic to draw a new card.

function nwcard() {
  if (isAlive === true && hasBlackjack === false) {
    let aNewCard = Math.floor(Math.random() * 10) + 1;
    sum += aNewCard;
    cards.push(aNewCard);
    cardsEl.textContent = "Cards: " + cards.join(" ");
    sumEl.textContent = "Sum: " + sum;

    if (sum === 21) {
      hasBlackjack = true;
      message = "Wow!! You got 21!";
    } else if (sum < 21) {
      message = "Do you want another card?";
    } else {
      message = "You busted! Game over.";
      isAlive = false;
    }
    messageEl.textContent = message;
  }
}
