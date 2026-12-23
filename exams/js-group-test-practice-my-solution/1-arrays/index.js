// Subtask a.
// What is the highest price in this list?


// const something = [ {}  ,,,,,,,]

 const student = {
  "id":2,
   "name":"student",
   "beauty":100
};




const flatPrizes = [
  {
    "city": "New York",
    "price": 950000,
    "size_sqm": 85,
    "rooms": 3
  },
  {
    "city": "London",
    "price": 780000,
    "size_sqm": 70,
    "rooms": 2
  },
  {
    "city": "Tokyo",
    "price": 120000000,
    "size_sqm": 90,
    "rooms": 4
  },
  {
    "city": "Berlin",
    "price": 550000,
    "size_sqm": 75,
    "rooms": 3
  },
  {
    "city": "Paris",
    "price": 680000,
    "size_sqm": 65,
    "rooms": 2
  },
  {
    "city": "Sydney",
    "price": 950000,
    "size_sqm": 80,
    "rooms": 3
  },
  {
    "city": "Toronto",
    "price": 700000,
    "size_sqm": 72,
    "rooms": 2
  },
  {
    "city": "Shanghai",
    "price": 5000000,
    "size_sqm": 85,
    "rooms": 3
  },
  {
    "city": "Dubai",
    "price": 1800000,
    "size_sqm": 95,
    "rooms": 4
  },
  {
    "city": "Moscow",
    "price": 85000000,
    "size_sqm": 100,
    "rooms": 4
  }
]


// Subtask b.
// What is the average grade of the students?
const students = [
  { "neptun": "abcdef", "name": "Alice", "grade": 5 },
  { "neptun": "G7h2kL", "name": "Bob", "grade": 4 },
  { "neptun": "M9n3pQ", "name": "Charlie", "grade": 3 },
  { "neptun": "R4s5tU", "name": "David", "grade": 2 },
  { "neptun": "V6w7xY", "name": "Eve", "grade": 1 },
  { "neptun": "Z8a9bC", "name": "Frank", "grade": 5 },
  { "neptun": "D1e2fG", "name": "Grace", "grade": 4 },
  { "neptun": "H3i4jK", "name": "Hank", "grade": 3 },
  { "neptun": "L5m6nO", "name": "Ivy", "grade": 2 },
  { "neptun": "P7q8rS", "name": "Jack", "grade": 1 }
];

// Subtask c.
// Is the white queen still on the board?

// "K" for White King, "k" for Black King
// "Q" for White Queen, "q" for Black Queen
// "R" for White Rook, "r" for Black Rook
// "N" for White Knight, "n" for Black Knight
// "B" for White Bishop, "b" for Black Bishop
// "P" for White Pawn, "p" for Black Pawn
const chessboard = [
  ["", "", "", "", "", "k", "", ""],
  ["", "", "", "", "", "p", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "p", "", "", "", "", ""],
  ["", "P", "", "", "", "", "", ""],
  ["", "", "", "N", "", "", "", ""],
  ["", "", "", "", "", "P", "", ""],
  ["", "", "", "", "K", "", "", ""]
];


















// console.log(Math.max(...flatPrizes.map(x => x.price)))

// const grades = students.map(x => x.grade )
// const sum = grades.reduce((x, y) => x + y, 0);
// console.log(parseFloat(sum) / parseFloat(grades.length));

// console.log(chessboard.some(x => x.find(y => y === "Q")))





