const form = document.querySelector("form");
const divContainer = document.querySelector(".container");

let M = 0
form.querySelectorAll("input").forEach( element => {
  const consumption = parseInt(element.dataset.consumption)

  M += consumption
});

console.log(M)



function calculator() {
  let N = []


form.querySelectorAll("input").forEach( element => {
  const consumption = parseInt(element.dataset.consumption)

  const value = parseInt(element.value)

  const maxVal = parseInt(element.getAttribute("max"))

  ci = parseInt((value / maxVal) * consumption)


  const id = element.getAttribute("id")

  const label = document.querySelector(`label[for="${id}"]`);

  label.style.width = `${(ci / M) * 100}%`

  N.push(ci)
});


console.log(N)

}

calculator();


function delagate(parent,eventType,selector,handler) {

  parent.addEventListener(eventType,function (event) {

    const targetElement = event.target.closest(selector);

    if ( parent.contains(targetElement)) {

      handler.call(targetElement,event);
    }

  })

}


delagate(form, "input", "input", calculator);






// divContainer.querySelectorAll("label").forEach(element => {




//  })
