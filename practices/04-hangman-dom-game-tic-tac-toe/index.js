let matrix = [];
let roundNumber = 0;


function start() {

  for (let i = 0; i < 3; i++) {
    matrix[i] = [];
   for (let j = 0; j < 3; j++) {
     matrix[i][j] = "-";

   }
  }

  roundNumber = 0;

  const winner = document.querySelector("h2");

  if (winner) {
    document.querySelector("body").removeChild(winner);
   }


  gameLoad();

}

document.querySelector("#start").addEventListener("click",start);




function delagate(parent,eventType,selector,handler) {

  parent.addEventListener(eventType,function (event) {

    const targetElement = event.target.closest(selector);

    if ( parent.contains(targetElement)) {

      handler.call(targetElement,event);
    }

  })

}


delagate(document.querySelector("table"), "click", "td", handler);

function handler(event) {

  const row = this.parentElement.dataset.id;
  const column = this.dataset.id;


  if (roundNumber % 2 == 0) {
    if (matrix[row][column] != "X" && matrix[row][column] != "O") { matrix[row][column] = "X";  roundNumber++; }

  }
  else {
    if (matrix[row][column] != "X" && matrix[row][column] != "O") { matrix[row][column] = "O";  roundNumber++; }

  }



  gameLoad();

    if (isWon(matrix[row][column])) {

    const newElem = document.createElement("h2");
    newElem.innerText = `${matrix[row][column]} HAS WON `
    document.querySelector("body").appendChild(newElem);
   }


}

function gameLoad() {
  const table = document.querySelector("table");

  const string = matrix.map( (x,rowInd) => `<tr data-id="${rowInd}">${x.map( (y,colInd) => `<td data-id="${colInd}">${y}</td>`).join("")}</tr>`).join("");

  table.innerHTML = string;

}

function isWon(target) {
  const first = matrix.some(row => row.every(y => y === target));

  const primaryDiagonal = matrix.map((row, index) => row[index]);
  const secondaryDiagonal = matrix.map((row, index) => row[matrix[index].length - 1 - index]);



  const second = primaryDiagonal.every(x => x === target) || secondaryDiagonal.every(x => x === target);

  let third = false;

  for (let column = 0; column < matrix.length; column++) {

    if (matrix.every(row => row[column] === target)) {
      third = true;
      break;

     }

  }


  return first || second || third;
}


