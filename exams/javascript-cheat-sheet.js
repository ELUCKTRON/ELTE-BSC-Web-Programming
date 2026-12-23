/* -------------------------------
   JavaScript Comprehensive Guide
   From Basics to Advanced
--------------------------------- */
/// live server
// 1. Variable Declarations
let name = "John";      // Block-scoped, mutable
const age = 25;         // Block-scoped, immutable
var city = "Tehran";    // Function-scoped

// 2. Basic Data Types
let str = "Hello";          // String
let num = 42;               // Number
let bool = true;            // Boolean
let arr = [1, 2, 3];        // Array
let obj = { key: "value" }; // Object
let und = undefined;        // Undefined
let n = null;               // Null

// 3. Functions
// Simple function
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("World"));

// Arrow function
const sum = (a, b) => a + b;
console.log(sum(5, 3));

// Higher-order function
function operate(a, b, func) {
  return func(a, b);
}
console.log(operate(10, 20, (x, y) => x * y));

/* 4. Array Methods */
const numbers = [1, 2, 3, 4, 5];

// map: Transform each element
const squares = numbers.map(num => num * num);
console.log(squares);

// filter: Filter elements based on condition
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);

// reduce: Accumulate a result
const sumTotal = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sumTotal);

// some: Check if any element meets condition
const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven);

// every: Check if all elements meet condition
const allPositive = numbers.every(num => num > 0);
console.log(allPositive);

// forEach: Iterate without returning
numbers.forEach(num => console.log(num));

/* 5. Sorting */
const people = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 20 },
  { name: "Charlie", age: 25 }
];

// Sort by age
people.sort((a, b) => a.age - b.age);
console.log(people);

// Sort in descending order
numbers.sort((a, b) => b - a);
console.log(numbers);

/* 6. DOM Manipulation */
// Select elements
const btn = document.querySelector("button");
const divs = document.querySelectorAll("div");

// Event delegation
document.body.addEventListener("click", event => {
  if (event.target.matches("button")) {
    console.log("Button clicked!");
  }
});

// Traversing siblings
const firstDiv = document.querySelector("div");
console.log(firstDiv.nextElementSibling); // Next sibling
document.querySelector("div").previousElementSibling; // Previous sibling

// Creating and Appending elements
const newDiv = document.createElement("div");
newDiv.textContent = "Hello DOM!";
document.body.appendChild(newDiv);

/* 7. Callbacks and Promises */
// Callback
function fetchData(callback) {
  setTimeout(() => callback("Data loaded"), 1000);
}
fetchData(data => console.log(data));

// Promise
const fetchPromise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Promise resolved"), 1000);
});
fetchPromise.then(result => console.log(result));

/* 8. Async/Await */
async function fetchDataAsync() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Async/Await result"), 1000);
  });
}
(async () => {
  const result = await fetchDataAsync();
  console.log(result);
})();

/* 9. Classes and Objects */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }
}
const john = new Person("John", 30);
console.log(john.greet());

/* 10. Modules (ES Modules Example) */
// File: math.js
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

// File: main.js
import { add, multiply } from "./math.js";
console.log(add(2, 3));
console.log(multiply(2, 3));

/* 11. Error Handling */
try {
  const risky = JSON.parse("invalid");
} catch (error) {
  console.error("An error occurred:", error.message);
} finally {
  console.log("Execution completed");
}

/* 12. Full Example: Functional Programming */
const data = [
  { id: 1, value: 10 },
  { id: 2, value: 20 },
  { id: 3, value: 30 }
];

const processed = data
  .map(item => ({ ...item, value: item.value * 2 })) // Double values
  .filter(item => item.value > 20) // Filter > 20
  .reduce((acc, curr) => acc + curr.value, 0); // Sum

console.log("Processed Sum:", processed);

/* 13. Final Simple Example */
console.log("Hello, World!");
