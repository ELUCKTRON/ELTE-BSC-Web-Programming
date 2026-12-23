// App state
const theWord = words[random(0, words.length - 1)];
const guesses = [];
const buttons = "abcdefghijklmnopqrstuvwxyz";

function getWrongGuesses() {
  return guesses.filter(letter => !theWord.includes(letter));
}
function isWin() {
  return theWord.split("")
    .every(letter => guesses.includes(letter));
}
function isLoose() {
  return getWrongGuesses().length === 9;
}

// Utility
function random(a, b) {
  return Math.floor(Math.random() * (b-a+1))+a;
}

// Elements
const divTheWord = document.querySelector("#the-word");
const divLetters = document.querySelector("#letters");
const divScore = document.querySelector("#score");
const divEndOfGame = document.querySelector("#end-of-game");

// Event listeners
divLetters.addEventListener("click", function (e) {
  if (e.target.matches("button")) {
    const button = e.target;
    const letter = button.innerHTML.trim();
    // change the data!!!!!!!!
    guesses.push(letter);
    // imperative
    // button.disabled = true;
    // declarative
    renderWord();
    renderButtons();
    renderScore();
    updateSVG();
    // imperative
    if (isWin() || isLoose()) {
      divLetters.hidden = true;
      divEndOfGame.hidden = false;
      divEndOfGame.querySelector("span").innerHTML = 
        isWin() ? "You win!" : "You loose";
    }
  }
});

// Render
function renderWord() {
  divTheWord.innerHTML = theWord.split("").map(letter =>
    `<span ${isLoose() && !guesses.includes(letter) ? "class=\"missing\"" : ""}>${isLoose() || guesses.includes(letter) ? letter : ""}</span>`
  ).join("");
}
function renderButtons() {
  divLetters.innerHTML = buttons.split("").map(letter =>
    `<button ${guesses.includes(letter) ? "disabled" : ""}>
      ${letter}
    </button>`
  ).join("");
}
function renderScore() {
  const wg = getWrongGuesses().length;
  divScore.innerHTML = `${wg}/9`
}
function updateSVG() {
  const wg = getWrongGuesses().length;
  for (let i = 1; i <= wg; i++) {
    document.querySelector(`svg *:nth-child(${i})`)
      .classList.add("show");
  }
}

// Start
renderWord();
renderButtons();
renderScore();
updateSVG();