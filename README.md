# mini-projet-cinema
 BOOMCINEMA

 Votre cinéma de proximité

BOOMCINEMA est une application web qui permet aux utilisateurs de découvrir, rechercher et consulter des informations sur des films et des séries.

Ce projet a été réalisé dans le cadre d'un mini-projet de développement web. Il a pour objectif de mettre en pratique les connaissances acquises en HTML, CSS et JavaScript, notamment la manipulation du DOM et l'utilisation d'une API externe.

 Fonctionnalités

- **Page d'accueil :** présentation de BOOMCINEMA et découverte des films et séries tendance.
- **page de Recherche :** possibilité de rechercher des films et des séries à partir de leur titre.
- **page movie :** consultation des informations détaillées d'un film sélectionné.
- **Navigation :** passage entre les différentes pages de l'application.
- **Données dynamiques :** récupération des informations cinématographiques grâce à l'API OMDb.

 Technologies utilisées

- **HTML:** structure des différentes pages.
- **CSS :** mise en forme et adaptation de l'interface.
- **JavaScript :** interactions, manipulation du DOM et gestion des données.
- **Fetch API :** communication avec une API externe.
- **Async/Await :** gestion des opérations asynchrones.
- **OMDb API :** récupération des informations sur les films et les séries.
- **Git & GitHub :** gestion des versions et hébergement du code source.

## Configuration de la clé API

Pour utiliser BoomCinema, vous devez posséder votre propre clé API OMDb.

### Étapes à suivre

1. Rendez-vous sur https://www.omdbapi.com/apikey.aspx pour obtenir votre clé API.
2. Téléchargez ou clonez le projet depuis GitHub.
3. Dans le dossier `javascript/`, copiez le fichier `api.example.js`.
4. Renommez la copie en `api.js`.
5. Ouvrez `api.js` et remplacez `VOTRE_CLE_API` par votre clé personnelle.

Exemple :

```javascript
export const API_KEY = "VOTRE_CLE_PERSONNELLE";
```

6. Enregistrez le fichier.
7. Lancez le projet avec Live Server.



lien du depot GITHUB:https://github.com/stanislassing/mini-projet-cinema.git
