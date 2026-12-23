
function changeBackgroundColor() {

  const hueElement = document.querySelector("#hue");
  const saturationElement = document.querySelector("#saturation");
  const lightnessElement = document.querySelector("#lightness");
  const backgroundElement = document.querySelector("body");
  const outputElement = document.querySelector("#output");

  const result = `hsl(${hueElement.value},${saturationElement.value}%,${lightnessElement.value}%)`

  outputElement.value = result
  backgroundElement.style.backgroundColor = result;

}
