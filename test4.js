const prompt=require("prompt-sync")();
   let tb =[];
   for( let i =1 ; i<=3; i++){
    let n = prompt("Entrer une chaîne "+ i +" :");
    tb.push(n);
   }
   let x = prompt("Entrez une chaîne à rechercher :");
   let counter = 0
   let checker = false;
   for(let i = 0;i<=tb.length;i++){
    if(x===tb[i]){
        checker = true;
        counter = i
    }else{
        
    }
   }
   if(checker == true){
    console.log("La chaîne "+ x +" est trouvé et sa position est "+ counter +"")
   }else{
    console.log("La chaîne pas trouvée .")
   }