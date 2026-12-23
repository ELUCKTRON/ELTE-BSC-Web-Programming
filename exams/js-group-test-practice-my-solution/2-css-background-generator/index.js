// Ids: color1, color2, color3, angle, speed, button, code

const button = document.querySelector("#button");

const speed = document.querySelector("#speed");
const color1 = document.querySelector("#color1");
const color2 = document.querySelector("#color2");
const color3 = document.querySelector("#color3");
const angle = document.querySelector("#angle");
const code = document.querySelector("#code");



button.addEventListener("click",function (event) {
  console.log(speed.value)
  document.body.style.animationDuration = `${speed.value}s`;

  document.body.style.backgroundImage = `linear-gradient(${angle.value}deg, ${color1.value}, ${color2.value}, ${color3.value})`;

  const x = `body {
  background-image: linear-gradient(${angle.value}deg, ${color1.value}, ${color2.value}, ${color3.value});
  background-size: 400% 400%;
  animation: gradient ${speed.value}s ease infinite;
  height: 100vh;
}

@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}`

  code.innerHTML = x;

});


