import { obtenirFilm } from "./config.js";

 const param= new URLSearchParams(window.location.search);
 const id= param.get("i");

 const Films= await obtenirFilm(id);

 
 const detail=document.getElementById("detail");
 const message=document.getElementById("message");


 function info(libelle, valeur){
     const p=document.createElement("p");
     p.textContent=`${libelle}: ${valeur}`;
     return p
 };

 function afficherdetail(film){
    const Title=document.createElement("h2");
    Title.textContent=film.Title;

   

    const poster=document.createElement("img");
    poster.src=film.Poster;
    poster.alt=film.Title;

    
    detail.appendChild(poster);
    detail.appendChild(Title);
    detail.appendChild(info("Annee",film.Year));
    detail.appendChild(info("Acteurs", film.Actors));
    detail.appendChild(info("Genre", film.Genre));
    detail.appendChild(info("sortie", film.Released));
    detail.appendChild(info("Note", film.imdbRating));
    detail.appendChild(info("Resume",film.Plot));

 };

 if(Films===null){
    message.textContent="aucune info dispo";

 }else{
    afficherdetail(Films)
 }




