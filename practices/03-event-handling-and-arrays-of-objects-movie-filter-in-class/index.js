/*
ui  done
data done
even handlers

*/


movies = [
  {
    "id": 1,
      "title": "Inception",
      "year": 2010,
      "director": "Christopher Nolan"
  },
  {
    "id": 2,
      "title": "The Matrix",
      "year_of_release": 1999,
      "director": "The Wachowskis"
  },
  {
    "id": 3,
      "title": "Parasite",
      "year_of_release": 2019,
      "director": "Bong Joon-ho"
  },
  {
    "id": 4,
      "title": "The Godfather",
      "year_of_release": 1972,
      "director": "Francis Ford Coppola"
  },
  {
    "id": 5,
      "title": "Spirited Away",
      "year_of_release": 2001,
      "director": "Hayao Miyazaki"
  }
]


const input = document.querySelector("#filter");
const list = document.querySelector("#list");
const details = document.querySelector("#details");

input.addEventListener("input",onFilter);

function onFilter(e) {

  const filterText = input.value;

  const filterMovie = movies.filter(
    m => m.title.toUpperCase().includes(filterText.toUpperCase())
  );

  console.log(filterMovie);

  list.innerHTML = filterMovie.map(m => `<li data-id="${m.id}">${m.title}</li>`).join("");


// toUpperCase if we want to change it
}


 list.addEventListener("mouseover", onHover);

function onHover(e) {
  if (e.target.matches("li")) {
    const id = parseInt(e.target.dataset.id);

    const movie = movies.find(m => m.id === id);

    console.log(movie.director)


    details.innerHTML = `<h2>${movie.title}</h2>
    <p>${movie.director} (${movie.year}) </p>
    `

}
}
