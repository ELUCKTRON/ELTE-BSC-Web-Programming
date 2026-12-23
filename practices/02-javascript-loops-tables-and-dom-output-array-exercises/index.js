  const numbers = [5, 2, 15, -3, 6, -8, -2];

  console.log(`a. Assign (map) its square value to each item in numbers array\n ${numbers.map(x => x * x)} `);

  console.log(`b. Find the smallest element of the numbers array!\n${numbers.sort()[0]}`)

  //console.log(numbers.find((x, y) => x < y));


  const matrix = [
    [1, 0, 3],
    [0, 2, 0],
    [4, 5, 6],
    [0, 0, 0],
  ]

  console.log(`c. Give that row index of the matrix, which row is full of 0 value! If there is no such row, write -1 to the console!
    \n${matrix.findIndex(x => x.every(y => y === 0) )}}`)


  const searchResults = {
    "Search": [
      {
        "Title": "The Hobbit: An Unexpected Journey",
        "Year": "2012",
        "imdbID": "tt0903624",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit: The Desolation of Smaug",
        "Year": "2013",
        "imdbID": "tt1170358",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit: The Battle of the Five Armies",
        "Year": "2014",
        "imdbID": "tt2310332",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit",
        "Year": "1977",
        "imdbID": "tt0077687",
        "Type": "movie"
      },
      {
        "Title": "Lego the Hobbit: The Video Game",
        "Year": "2014",
        "imdbID": "tt3584562",
        "Type": "game"
      },
      {
        "Title": "The Hobbit",
        "Year": "1966",
        "imdbID": "tt1686804",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit",
        "Year": "2003",
        "imdbID": "tt0395578",
        "Type": "game"
      },
      {
        "Title": "A Day in the Life of a Hobbit",
        "Year": "2002",
        "imdbID": "tt0473467",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit: An Unexpected Journey - The Company of Thorin",
        "Year": "2013",
        "imdbID": "tt3345514",
        "Type": "movie"
      },
      {
        "Title": "The Hobbit: The Swedolation of Smaug",
        "Year": "2014",
        "imdbID": "tt4171362",
        "Type": "movie"
      }
    ],
    "totalResults": "51",
    "Response": "True"
  }

  console.log(`d. Give those IMDB identifiers (imdbID) from the searchResults lis,
    that belong to movies that are post-2010 (year field) and their type (Type) is movie.\n
  ${searchResults.Search.filter(x => x.Year > 2010 && x.Type === "movie" ).map(x => x.imdbID)}`);

  const hue = document.getElementById("hue");
  const saturation = document.getElementById("saturation");
  const lightness = document.getElementById("lightness");
  const body = document.querySelector("body")

  const hslButton = document.querySelector("#hslButton");

  hslButton.addEventListener("click", writer);

  function writer() {

    const hslColor = `hsl(${hue.value}, ${saturation.value}%, ${lightness.value}%)`
    document.querySelector("#hslOutput").value = hslColor;


    body.style.backgroundColor = hslColor;

  }

  const form = document.querySelector("#inputs");

  form.addEventListener("input", changer);

  function changer() {

    const hslColor = `hsl(${hue.value}, ${saturation.value}%, ${lightness.value}%)`
    body.style.backgroundColor = hslColor;

  }


  function delagate(parent,eventType,selector,handler) {
    parent.addEventListener(eventType,
      function (event) {
        const targetElement = event.target.closest(selector);

        if (parent.contains(targetElement)) {
          handler.call(targetElement,event);
        }
      }
    )
  }

  const parent = document.querySelector("#contacts");


  delagate(parent, "click", "button", butHnadler);

  function butHnadler(event) {

    const buttonData = this.dataset.toggle;

    console.log(buttonData);

    let realParent = this.parentElement;
    while (!realParent.matches("section")) {
      realParent = realParent.parentElement;
    }


    const allchildren = (realParent.children)

    for (let x of allchildren) {

      if (x.matches("p") && x.getAttribute("class") === buttonData) {
        console.log(x.innerHTML)
        x.removeAttribute("hidden");
        break;
      }

    }

    const emailElement = realParent.querySelector(".email");
    if (emailElement) {
      emailElement.removeAttribute("hidden");
    }




  }
