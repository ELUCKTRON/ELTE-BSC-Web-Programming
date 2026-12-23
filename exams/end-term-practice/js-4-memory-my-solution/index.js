const inputCircleNumber = document.querySelector("#circle-number");
const buttonStart = document.querySelector("#start");
const divContainer = document.querySelector("#container");
const divOutput = document.querySelector("#output");

// Application state

let canGuess = false;
let solution = [];
let series = [];

let number = 3;

// ========= Utility functions =========

function random(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function toggleHighlight(node) {
  node.classList.toggle("highlight")
  node.addEventListener("animationend", function (e) {
    node.classList.remove("highlight");
  }, {once: true});
}

// =====================================

inputCircleNumber.addEventListener("input", function () {

  number = parseInt(inputCircleNumber.value)
  drawer(number)

})

function drawer(number) {
  const myhtml = Array(number).fill().map( (_,ind) => `<a class="circle" id="a-${ind+1}">${ind+1}</a>` ).join("")
  divContainer.innerHTML = myhtml;
}



buttonStart.addEventListener("click", function () {
  series = []
  solution = []

  drawer(number)


  for (let i = 0; i < 7; i++){
    series.push(random(1, number));
  }
  console.log(series)

  divOutput.innerHTML = "flashing"

  foo();

  divOutput.innerHTML = "your turn"

})


divContainer.addEventListener("click", function (event) {


  const element = event.target


  if (element.matches("a.circle")) {
    const clickedNumber = parseInt(element.getAttribute("id").split("-")[1])
    console.log(clickedNumber);
    solution.push(clickedNumber)

    if (series.length === solution.length) {
      const result = series.every((x, ind) => x === solution[ind])

      if (result) {
        divOutput.innerHTML = "WON"
      } else {
        divOutput.innerHTML = "lost"
      }


     }



  }



})







function random(a, b) {
  return Math.floor(Math.random()*(b-a+1))+a;
}

function foo(i = 0) {
  if (i < series.length) {

    const element = document.querySelector(`#a-${series[i]}`)
    toggleHighlight(element);

    setTimeout(() => foo(i + 1), 1000)
  }
}


// every , some
