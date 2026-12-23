//
const theWord = words[random(0,words.length-1)];
const guesses = [];
const buttons = "abcdefghijklmnopqrstuvwxyz";


// BL
function getwrongGuesses() {
 return guesses.filter(x => !theWord.includes(x));
}

// elements
const divTheWord = document.querySelector("#the-word");
const divLetters = document.querySelector("#letters");
const divScore = document.querySelector("#score");
const svg = document.querySelector("#mySVG");
const divEndofGame = document.querySelector("#end-of-game");


// evenlistener
divLetters.addEventListener("click", function (e) {

  if (e.target.matches("button")) {
    const letter = e.target.innerHTML.trim();
    guesses.push(letter);
    e.target.disabled = true;


    renderButtons();
    renderword();
    renderScore();
    updateSVG();

   }
});

// Utility
function random(a, b) {
  return Math.floor(Math.random() * (b-a+1))+a;
}


function isWin() {
  return theWord.split("").every(x => guesses.includes(x) )
}

function isLost() {
  return getwrongGuesses().length === 9;
}


// render

function renderword() {

  const s = theWord.split("").map(letter => `<span>${guesses.includes(letter) ? letter :"" }</span>`).join("");
  divTheWord.innerHTML = s;
}

function renderButtons() {

  divLetters.innerHTML = buttons.split("").map(button => `<button ${(guesses.includes(button) ? "disabled" : "")}>${button}</button>`).join("");

}

function renderScore() {

  const wg  = getwrongGuesses().length;

  divScore.innerHTML = `${wg}/9`

}



function updateSVG() {
  const wg  = getwrongGuesses().length;
  const paint = svg.children;

  for (let index = 1; index <  Math.min(wg, paint.length); index++) {

    paint[index].classList.add("show");

  }

  if ( isWin() || isLost()) {
    console.log(isWin())
    console.log(isLost())

    divLetters.hidden = true;
    divEndofGame.hidden = false;
    divEndofGame.querySelector("span").innerHTML = isWin() ? "you win" : "you lose";
  }



}

renderword();
renderButtons();
renderScore();
updateSVG();






