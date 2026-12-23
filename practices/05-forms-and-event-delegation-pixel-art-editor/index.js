// DOM Elements
const inputsElement = document.querySelector("#inputs");
const HeightElement = document.querySelector("#input-height");
const WidthElement = document.querySelector("#input-width");
const palletNumberElement = document.querySelector("#pallets-count");

const myCanvasElement = document.querySelector("#myCanvas");
const displayElement = document.querySelector("#display");
const indicatorElement = document.querySelector("#validityIndicator");

const gridElement = document.querySelector("#new-grid");
const palletsElement = document.querySelector("#color-pallet");

const chosenColorElement = document.querySelector("#chosen-color");
const TuggleBorderElement = document.querySelector("#TuggleBorder");
const saveElement = document.querySelector("#save");
const saveJPEGElement = document.querySelector("#saveJPEG");
const savePNGElement = document.querySelector("#savePNG");
const scaleUpElement = document.querySelector("#scaleUp");
const scaleDownElement = document.querySelector("#scaleDown");

const artsElement = document.querySelector("#previews-tables");
const editElement = document.querySelector("#edit");
const deleteElement = document.querySelector("#delete");

// Constants
const height = { min: 5, max: 100 };
const width = { min: 5, max: 100 };

// Global Data
let fullData = []; // List of PixelArt objects
let grid = [];
let pallets = [];
let chosenColor = "gray";
let drawingColor = "";
let selectItem = "";
let currentScale = 1;

// Classes
class PixelArt {
  constructor(grid, pallets) {
    this.grid = grid;
    this.pallets = pallets;
  }
}

// Functions
function initialize(data = null) {


  // Reset grid and pallets
  grid = [];
  pallets = [];

  // Check if conditions for initialization are met
  if (indicatorElement.innerHTML === "Valid" || data !== null) {
    const gridRows = data ? data.grid.length : parseInt(HeightElement.value);
    const gridColumns = data ? data.grid[0].length : parseInt(WidthElement.value);



    // Initialize the grid with either `data` values or default colors
    for (let i = 0; i < gridRows; i++) {
      grid[i] = [];
      for (let j = 0; j < gridColumns; j++) {
        grid[i][j] = data ? data.grid[i][j] : "gray";
      }
    }

    // Initialize the palette with `data` values or default colors
    const paletteCount = data ? data.pallets.length : parseInt(palletNumberElement.value);
    for (let i = 0; i < paletteCount; i++) {
      pallets[i] = data ? data.pallets[i] : "gray";
    }

    // Make the canvas visible
    myCanvasElement.style.visibility = "visible";

    // Draw grid and palette
    drawGrid();
    drawPalette();

    // Add event listeners
    addBoardListeners();

    // Set the chosen color from the input element
    chosenColor = chosenColorElement.value;
  }
}



function createEmptyGrid(rows = 10, columns = 10) {
  return Array.from({ length: rows }, () => Array(columns).fill("gray"));
}

function createDefaultPalette(count = 10) {
  return Array(count).fill("gray");
}

function drawGrid() {
  const draw = grid.map(row => `<tr>${row.map(col => `<td style="background-color: ${col}"></td>`).join('')}</tr>`).join('');
  gridElement.innerHTML = draw;
}

function drawPalette() {
  const draw = pallets.map((color, ind) => `<div class="child-pallet" style="background-color: ${color}" data-id="${ind}"></div>`).join('');
  palletsElement.innerHTML = draw;
}

function updateCell(i, j) {
  const cell = gridElement.rows[i].cells[j];
  cell.style.backgroundColor = grid[i][j];
}

// Local Storage Helpers
function getStoredArts() {
  const storedData = localStorage.getItem("arts");
  return storedData ? JSON.parse(storedData).map(item => new PixelArt(item.grid, item.pallets)) : [];
}

function saveArtsToLocal(arts) {
  localStorage.setItem("arts", JSON.stringify(arts));
}

// Event Listeners
function addBoardListeners() {
  chosenColorElement.addEventListener("change", changeColor);
  TuggleBorderElement.addEventListener("click", toggleBorder);
  saveElement.addEventListener("click", saveArt);
  saveJPEGElement.addEventListener("click", () => exportImage("jpeg"));
  savePNGElement.addEventListener("click", () => exportImage("png"));
  scaleDownElement.addEventListener("click", scaleDown);
  scaleUpElement.addEventListener("click", scaleUp);

  palletsElement.addEventListener("click", handlePaletteClick);
  palletsElement.addEventListener("contextmenu", handlePaletteClick);

  gridElement.addEventListener("mousedown", startEditColor);
  gridElement.addEventListener("mouseup", endEditColor);
  gridElement.addEventListener("contextmenu", (event) => event.preventDefault());
}

// Drawing functions
function drawArts() {
  fullData = getStoredArts();
  const artsString = fullData.map((PixelArt, ind) => `
    <table class="preview" data-id="${ind}">
      ${PixelArt.grid.map(row => `<tr>${row.map(col => `<td style="background-color: ${col}"></td>`).join('')}</tr>`).join('')}
    </table>
  `).join('');
  artsElement.innerHTML = artsString;
}

function toggleBorder() {
  const cells = gridElement.querySelectorAll('td');

  cells.forEach(cell => {
    const currentBorder = cell.style.border || "1px solid lightgray";
    const borderWidth = parseInt(currentBorder);

    if (borderWidth > 0) {
      cell.style.border = "0px";
    } else {
      cell.style.border = "1px solid lightgray";
    }
  });
}

function changeColor(event) {
  chosenColor = event.target.value;
}

// Palette Event Handlers
function handlePaletteClick(event) {
  const element = event.target;
  if (element.matches("div")) {
    if (event.button === 0) {
      pallets[element.dataset.id] = chosenColor;
      drawPalette();
    } else if (event.button === 2) {
      event.preventDefault();
      chosenColor = pallets[element.dataset.id];
      chosenColorElement.value = chosenColor;
    }
  }
}

// Art Management Functions
function saveArt() {
  let arts = getStoredArts();
  if (arts.length >= 20) {
    document.querySelector("#saveAlert").innerHTML = "You cannot save more than 20 items. Delete one before saving.";
    return;
  }

  arts.push(new PixelArt(grid, pallets));
  saveArtsToLocal(arts);
  drawArts();
}

function selectPreview(event) {
  const element = event.target.closest("table");
  if (selectItem) { selectItem.style.border = "0px"; }
  element.style.border = "2px solid red";
  selectItem = element;
}

function deleteArts() {
  if (selectItem) {
    let arts = getStoredArts();
    arts.splice(selectItem.dataset.id, 1);
    saveArtsToLocal(arts);
    drawArts();
  }
}

function edit() {
  if (selectItem) {
    let arts = getStoredArts();
    initialize(arts[selectItem.dataset.id]);
  }
}

// Zoom and Scale Functions
function scaleDown() { currentScale -= 0.1; applyScale(); }
function scaleUp() { currentScale += 0.1; applyScale(); }

function applyScale() {
  gridElement.style.transform = `scale(${currentScale})`;
}

// Export Functions
function exportImage(type = "jpeg") {
  const canvas = document.querySelector("#canvas");
  const context = canvas.getContext("2d");

  const cellSize = 40;
  canvas.width = grid[0].length * cellSize;
  canvas.height = grid.length * cellSize;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      const color = grid[i][j];
      if (color !== "gray" || type !== "png") {
        context.fillStyle = color;
        context.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
      }
    }
  }

  const dataURL = canvas.toDataURL(`image/${type}`);
  const link = document.createElement("a");
  link.href = dataURL;
  link.download = `matrix-image.${type}`;
  link.click();
}

// Color Editing Functions
function startEditColor(event) {
  if (event.target.matches("td")) {
    event.preventDefault();
    const { i, j } = ijCoord(event.target);

    grid[i][j] = event.button === 0 ? chosenColor : "gray";
    drawingColor = grid[i][j];

    drawGrid();
    gridElement.addEventListener("mouseover", hoverEditColor);
    gridElement.addEventListener("mouseleave", endEditColor);
  }
}

function hoverEditColor(event) {
  if (event.target.matches("td")) {
    const { i, j } = ijCoord(event.target);
    grid[i][j] = drawingColor;
    updateCell(i, j);
  }
}

function endEditColor() {
  gridElement.removeEventListener("mouseover", hoverEditColor);
  gridElement.removeEventListener("mouseleave", endEditColor);
}

function ijCoord(td) {
  const j = td.cellIndex;
  const i = td.parentNode.sectionRowIndex;
  return { i, j };
}

// Validation Function
function validator(element) {
  const type = element.dataset.type;
  return (type === "height" ? element.value <= height.max && element.value >= height.min :
         type === "width" ? element.value <= width.max && element.value >= width.min :
         palletNumberElement.value >= 1 && palletNumberElement.value <= 20);
}

function handler(event) {
  indicatorElement.innerHTML = validator(HeightElement) && validator(WidthElement)
    ? "Valid"
    : `✖ ${height.min} <= height <= ${height.max} and ${width.min} <= width <= ${width.max} and 1 <= pallet <= 20`;
}

// Add event listeners to the inputs to trigger validation when changed


inputsElement.addEventListener("input", handler);



// Initializations
displayElement.addEventListener("click", () => initialize(null));
artsElement.addEventListener("click", selectPreview);
editElement.addEventListener("click", edit);
deleteElement.addEventListener("click", deleteArts);
drawArts();
