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

// Ids: list
const mylist = document.querySelector("#list");

const myhtml = students.map( x => `<li>${x.name} <input type="text" data-id="${x.neptun}" value="${x.grade}" "></li>`);

mylist.innerHTML = myhtml


console.table(students);



function delagate(parent, eventType, selector, handler) {

  parent.addEventListener(eventType,
    function (event) {

      const targetElement = event.target.closest(selector);

      if (parent.contains(targetElement)) {

        handler.call(targetElement,event);
      }

    }
  )
}


delagate(mylist, "input", "input", writer);

function writer(event) {

  console.log(this)

  students.forEach(element => {
    if (element.neptun === this.dataset.id) { element.grade = parseFloat( this.value) }
  });

  console.table(students);

}

// const mylist = document.querySelector("#list");
// mylist.innerHTML = students.map(s => `<li data-neptun="${s.neptun}">${s.name}: <input type="number" value="${s.grade}" min="0" max="5"></li>`).join("\n")

// mylist.addEventListener("input", (e) => {
//   const targetNeptun = e.target.parentNode.dataset.neptun

//   const student = students.find(s => s.neptun === targetNeptun)
//   student.grade = e.target.value
// })
