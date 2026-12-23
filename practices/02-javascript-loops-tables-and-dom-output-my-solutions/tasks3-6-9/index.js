
function tableMaker() {

  const input = parseInt(document.querySelector("#input1").value);
  const output = document.querySelector("#output1")


  let result = "";
  for (let i = 1; i <= input; i++) {

    result = result + `<tr>`

    for (let j = 1; j <= input; j++) {
      result += `<td> ${i * j} </td>`
    }

  }

  result = result + `</tr>`
  //console.log(result);
  output.innerHTML = result

}
// <tr>
// <td> number </td>
//</tr >

const input2 =
Array.from(document.querySelector("#input2").children);

const output2 = document.querySelector("#output2");

const maped = input2.map(x => `<li>${x.href}</li>`);

output2.innerHTML = maped.join("")
//output2.innerHTML = maped.reduce((f,s) => f + s , "")


function putOneIntoOther() {

  const input1element = document.getElementById("input3-1");
  const input2element = document.getElementById("input3-2");

  const input1 = input1element.value.trim();
  const input2 = input2element.value.trim();

  if (input1.length >= input2.length) {
    input2element.value = input1;
  }
  else {
    input1element.value = input2;
  }

}
