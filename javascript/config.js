import { API_KEY } from "./api.js";

async function charger(url){
    try{
    const response= await fetch(url);

    const data= await response.json(); //conversion en objet js

if(data.Response === "False"){
    console.log("erreur")
    return null
}else{
    console.log("succes")
};
return data
}catch(error){
    console.log("erreur de reseau:"+error)
    return null
}
};

export async function rechercherFilms(titre) {
    const url=`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(titre)}`;
    return charger(url)
};

 export async function obtenirFilm(id) {
    const url=`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`;

    return charger(url)
};
