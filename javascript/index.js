import { obtenirFilm } from "./config.js";

const ids = [
  "tt0111161", "tt0468569", "tt1375666", "tt0816692",
  "tt4154796", "tt0133093", "tt0109830", "tt2015381",
];

const conteneur = document.getElementById("films");

function creerCarte(film) {
  const article = document.createElement("article");

  const poster = document.createElement("img");
  poster.src = film.Poster;
  poster.alt = `Affiche de ${film.Title}`;

  const titre = document.createElement("h2");
  titre.textContent = film.Title;

  const resume = document.createElement("p");
  resume.textContent = film.Plot;

  const lien = document.createElement("a");
  lien.href = `/html/movie.html?i=${film.imdbID}`;
  lien.textContent = "En savoir plus";

  article.append(poster, titre, resume, lien);
  return article;
}

const choisis = ids.sort(() => Math.random() - 0.5).slice(0, 4);

for (const id of choisis) {
  const film = await obtenirFilm(id);
  if (film === null) continue;
  conteneur.appendChild(creerCarte(film));
}