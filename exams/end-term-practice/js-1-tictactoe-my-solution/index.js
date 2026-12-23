const task1 = document.querySelector('#task1');
const task2 = document.querySelector('#task2');
const task3 = document.querySelector('#task3');
const task4 = document.querySelector('#task4');

const game = [
  "XXOO",
  "O OX",
  "OOO ",
];

const a = game.map(x => x.length).every(len => len === game[0].length); // same lenght

task1.innerHTML = a;

const b = game[0].split("").every(char => char === "X" || char === "O");

task2.innerHTML = b;

const xNumber = (game.map(x => x.split("").filter(char => char === "X").length)).reduce((acc, curr) => acc + curr, 0);

const YNumber = (game.map(x => x.split("").filter(char => char === "O").length)).reduce((acc, curr) => acc + curr, 0);

task3.innerHTML = `${xNumber}/${YNumber}`


const index = game.findIndex(row => row.includes("XXX") || row.includes("OOO"));

task4.innerHTML = index

//document.getElementById("task4").textContent = game.findIndex(row => /XXX|OOO/.test(row));
