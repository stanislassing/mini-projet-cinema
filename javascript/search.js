import {rechercherFilms} from "./config.js";

const input=document.getElementById("input");
const message=document.getElementById("message");
const contains=document.getElementById("contains");
const formulaire= document.getElementById("formulaire");

function creeCartes(film){
    const carte= document.createElement("div");

    const titre= document.createElement("h2");
    titre.textContent=film.Title;
    const lien=document.createElement("a");
    lien.href=`./movie.html?i=${film.imdbID}`;
    lien.textContent="voir details";


    if(film.Poster !=="N/A"){
    const Poster= document.createElement("img");
    Poster.src=film.Poster;
    Poster.alt=film.Title;
    carte.appendChild(Poster)
};

carte.appendChild(titre);
carte.appendChild(lien);
return carte
};

formulaire.addEventListener("input", async function () {
    const resultat = await rechercherFilms(input.value);

    if(resultat== null){
        message.textContent="aucun film trouver";
        contains.innerHTML=""
    }else{
        message.innerHTML="";
        contains.innerHTML="";
        resultat.Search.forEach(function(film) {
          const carte= creeCartes(film);
            contains.appendChild(carte)
        
        });

    }
    
});

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();
});
