

function delagate(parent , type , selector , handler) {

  parent.addEventListener(type, function (event) {
    const targetElement = event.target.closest(selector);

    if (this.contains(targetElement)) {
      handler.call(targetElement,event);
     }

  })
}

delagate(document,"click","a",handler);
function handler(event) {

  if (!this.href.includes("elte.hu")) {
    event.preventDefault();

  }

}


delagate(document.querySelector("#task2"), "keydown", "input.number", clearNotNumber);

function clearNotNumber(event) {

  // if used with even of input
 // const input = this.value;
 // const check = this.value.split('').some(x => isNaN(x) == true);
  if (isNaN(parseFloat(event.key)) && !["Backspace", "ArrowLeft", "ArrowRight", "Tab"].includes(event.key)) {
    //this.value = "";
    event.preventDefault();
   }
}


document.querySelectorAll("p").forEach(x => x.style.visibility = "hidden");

delagate(document.querySelector(".faq"),"click","h2",toggle);

function toggle(event) {

  // const children = this.parentNode.children;

  // for (let i = 0; i < children.length; i++) {
  //   const element = children[i];
  //   if (element === this) {


  //     children[i + 1].style.visibility = (children[i + 1].style.visibility == "visible")? "hidden" : "visible" ;
  //    }

  // }

  // another way

  const sibiling = this.nextElementSibling;

  if ( sibiling && sibiling.tagName === "P") {
    sibiling.style.visibility = (sibiling.style.visibility === "visible") ? "hidden" : "visible";
  }


}
