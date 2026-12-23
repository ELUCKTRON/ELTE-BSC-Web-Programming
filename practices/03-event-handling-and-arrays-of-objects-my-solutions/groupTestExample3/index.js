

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


delagate(document.querySelector("#contacts"), "click", "button", handler);

function handler(event) {

  const data = this.getAttribute('data-toggle');

  let element = this;
  while (!element.matches("section")) {
    element = element.parentElement;
  }

  const emailElement = element.querySelector(".email");
  if (emailElement) {
    emailElement.removeAttribute('hidden');
  }


  const sections = element.children;

  for (let element of sections) {

    if (element.matches("p") && element.getAttribute('class') === data) {

      console.log(`the data-toggle attribute is : ${data}
         and the lable for it was : ${element.innerHTML}
          and the name of this person is : ${sections[0].innerHTML.substring(5)}`);
      element.removeAttribute('hidden');
      break;
     }

  }



}
