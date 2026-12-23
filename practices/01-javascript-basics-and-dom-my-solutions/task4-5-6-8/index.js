const list = []

function addToArray() {
  number = parseFloat(document.getElementById("number").value);
  list.push(number)
  number = document.getElementById("number").value = ""
  document.getElementById("array").innerText = list
}


document.getElementById("number").addEventListener("keypress",function (event) {
  if (event.key === "Enter") { addToArray() }
})

function isPrime(number) {
  if (number < 2) { return false }
  for (let i = 2; i < number - 1; i++) {
    if (number % i == 0) { return false }
  }
  return true
}


function answer() {
  document.getElementById("answer").value =
  `4 - find negative number : ${list.find(x => x < 0)}\n` +
  `5 - count the even numbers : ${list.filter(x => x % 2 == 0).length}\n` +
  `6 - prime numbers : ${list.filter(x => isPrime(x) )}`

}

function calcGCD(num1, num2) {
  if (num1 < num2) {
    extra = num2;
    num2 = num1;
    num1 = extra;
  }

  let residual = num1 % num2

  while (residual > 0) {
    num1 = num2;
    num2 = residual;
    residual = num1 % num2;
  }
  return num2;
}

function gcd() {
  num1 = document.getElementById("number1").value;
  num2 = document.getElementById("number2").value;
  document.getElementById("gcd-result").value = calcGCD(num1,num2);
}
