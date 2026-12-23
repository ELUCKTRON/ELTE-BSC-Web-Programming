
const name = "saeed";

const coach = "coach name"

const coachElement = document.querySelector("#coachShow")
const inputElement = document.querySelector("#coach")
const button = document.querySelector("#button")

button.addEventListener("click", () => {
    console.log(inputElement.value);

    coachElement.innerHTML = inputElement.value
});


//console.log("hello " + name + "!");
console.log(`hello ${name}`);
console.log(`hello ${2 * 2}`);


