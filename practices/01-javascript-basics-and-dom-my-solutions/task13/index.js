const temp = []

function addToArray() {
  number = parseFloat(document.getElementById("number").value);
  temp.push(number)
  number = document.getElementById("number").value = ""
  document.getElementById("array").innerText = temp
}

function firstDiff(number) {
  for (let i = 0; i < temp.length - 1; i++) {
    if (temp[i + 1] - temp[i] >= number) { return temp[i+1] }
  }
  return "there was no difference "
}

// onst firstHighDiff = temp.find((x, i, arr) => i > 0 && x - arr[i - 1] >= 10) || 0;

function answer() {document.getElementById("answer").value =
  `a) freezing : ${temp.filter(x => x <= 0)}\n` +
  `b) put a C text at the end : ${temp.map(x => x.toString() + "C")}\n` +
  `c) highest temp : ${Math.max(...temp)}\n` +
  `d) how many times below 20 : ${temp.filter(x => x < 20).length}\n` +
  `e) is there value over 40 ? : ${temp.filter(x => x > 40).length > 0}\n` +
  `f) decide if its positive : ${temp.map(x => x > 0)}\n`+
  `g) enter the first value when temp go 10 higher : ${firstDiff(10)}`

}

document.getElementById("number").addEventListener("keypress",function (event) {
  if (event.key === "Enter") { addToArray() }
})

/*
console.log(`a) freezing : ${temp.filter(x => x <= 0)}`)

console.log(`b) put a C text at the end : ${temp.map(x => x.toString() + "C")} `)

console.log(`c) highest temp : ${Math.max(...temp)} `)

console.log(`d) how many times below 20 : ${temp.filter(x => x < 20).length}}`)

console.log(`e) is there value over 40 ? : ${temp.filter(x => x > 40).length > 0}`)

console.log(`f) decide if its positive : ${temp.map(x => x > 0)}`)

*/
