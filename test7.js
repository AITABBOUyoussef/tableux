const prompt = require("prompt-sync")();
let texte = prompt("Entrez une chaîne :");
let voyelles = ['a','e','i','o','u','y'];
let compteur = 0;

for (let string of texte) {
  if (voyelles.includes(string)) {
    compteur++;
  }
}

console.log("Nombre de voyelles :", compteur);