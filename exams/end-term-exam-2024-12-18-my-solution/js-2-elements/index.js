const elements = ["","anemo", "geo", "electro", "dendro", "hydro", "pyro", "cryo"];

const correct = [
  ["anemo", "anemo", "pyro", "pyro"],
  ["geo", "electro", "electro", "geo"],
  ["dendro", "hydro", "dendro", "hydro"],
  ["cryo", "cryo", "cryo", "cryo"]
];

const divElement = document.querySelector("#controls");

const buttonElement = document.querySelector("button");

const inputRowElement = document.querySelector("#rows");
const inputColElement = document.querySelector("#cols");
const outputRow = document.querySelector("#rows-output");
const outputCols = document.querySelector("#cols-output");


const tableElemenet = document.querySelector("table");

//// data

let rows = inputRowElement.value;
let cols = inputColElement.value;
let grid = [];


divElement.addEventListener("input",inputChange)



function inputChange(){

  rows = parseInt(inputRowElement.value)
  outputRow.innerHTML = inputRowElement.value

  cols = parseInt(inputColElement.value)
  outputCols.innerHTML = inputColElement.value

}


buttonElement.addEventListener("click",initialization)

function initialization() {

  console.log("here")

   grid = [];

  for (let i = 0; i < rows; i++) {
    grid[i] = [];
    for (let j = 0; j < cols; j++) {
      grid[i][j] = "";
    }
  }

  drawGrid();

  divElement.style.display = "none"

}





function drawGrid() {

  const draw = grid.map(row => `<tr>${row.map(col => `<td class="${elements[col]}"></td>`).join('')}</tr>`).join('');

  tableElemenet.innerHTML = draw;
}

function ijCoord(td) {
  const j = td.cellIndex
  const tr = td.parentNode
  const i = tr.sectionRowIndex

  return {i,j}
}

function delagate(parent, eventType, selector, handler) {
  parent.addEventListener(eventType, function (event) {
    const targetElement = event.target.closest(selector);
    if (parent.contains(targetElement)) {
      handler.call(targetElement,event)
     }
  }
  )
}


delagate(tableElemenet,"click","td",tableHandler);

function tableHandler(event){

  if (event.target.matches("td")){
    const selected = ijCoord(event.target)
    console.log(selected)

    if(grid[selected.i][selected.j] === ""){
    grid[selected.i][selected.j] = 1
    }else{
        // changed first element with teacher approval to "" so i dont need to use if statement to save time
      grid[selected.i][selected.j] = (grid[selected.i][selected.j] + 1) % elements.length

      console.log(grid[selected.i][selected.j])
    }
  
  }
 

  drawGrid();
}

