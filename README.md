# React State Checkpoint (Class Component)

Exercice : créer un premier composant **class-based**, un **state** `person` et `shows`, un **toggle** d'affichage, et un **chronomètre** depuis le montage avec `setInterval`.

## Démarrage

```bash
npx create-react-app react-state-checkpoint
cd react-state-checkpoint
npm start
````

## Fichiers modifiés

* `public/index.html` : base HTML minimale
* `src/index.js` : point d'entrée React 18
* `src/index.css` : styles globaux
* `src/App.css` : styles de la carte / profil
* `src/App.js` : **class component** avec `state`, toggle et timer

> Vous pouvez supprimer `App.test.js`, `logo.svg`, `reportWebVitals.js`, `setupTests.js` si inutilisés.

## Ce qui est demandé (et implémenté)

* [x] **Class-based** component (`App` étend `Component`)
* [x] **State** avec :

    * `person = { fullName, bio, imgSrc, profession }`
    * `shows` (booléen)
    * `elapsedSeconds` (compteur)
* [x] **Bouton** qui toggle `shows`
* [x] **Affichage** du profil quand `shows === true`
* [x] **Timer** depuis `componentDidMount` avec `setInterval`, nettoyage dans `componentWillUnmount`
* [x] Formatage **hh:mm:ss** du temps écoulé

## Notes

* Le choix d'un **class component** est volontaire pour pratiquer les *lifecycle methods*.
* `setInterval` est démarré dans `componentDidMount` puis nettoyé dans `componentWillUnmount`.
* Le `setState` utilise la forme fonctionnelle `(prev) => ({ ... })` pour éviter les états obsolètes.
* L'image de profil utilise une URL publique; vous pouvez remplacer `imgSrc` par un fichier local si besoin.

````

---

# 3) Lancement

```bash
npm start
````

Rendez-vous sur `http://localhost:3000`. Cliquez sur **Show Profile** pour afficher/masquer le profil. Le compteur en haut à droite affiche le **temps depuis le montage** du composant.# React-State-Checkpoint
# React-State-Checkpoint
