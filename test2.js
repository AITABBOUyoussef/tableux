const prompt = require("prompt-sync")();
let numbers = [];
let somme = 0;

for(let i=0; i<10; i++) {
    let numb = +prompt("Enter a number :");
    numbers.push(numb);
    somme = somme +numb;
}

let aver = somme / 10;

console.log("The numbers is :", numbers);
console.log("The sum is :",somme);
console.log("The average is :",aver);