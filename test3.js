 const prompt = require('prompt-sync')();
   let ar =[];
   for( let i =1 ; i<=8; i++){
    let n = +prompt("Enter a number "+ i +":");
    ar.push(n);
   }
   let x = +prompt("Entre a number : ");
   let compteur = 0;
   let verificateur = false;
   for(let i = 0;i<=ar.length;i++)
    if(x==ar[i]){
        verificateur=true;
        compteur=i;
   }

   if(verificateur == true){
    console.log("Je l'ai trouvé et son emplacement est :" , compteur);
   }else{
    console.log("Numéro non trouvé");
   }