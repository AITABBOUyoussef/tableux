const prompt = require("prompt-sync")();
let tb= [];
lhd = +prompt("donner moi le nombre des nombres de tableux : ");
let k = 1;
for (let i = 0;i< lhd ;i++){
  tb[i]= +prompt("donner un nomber " + k +" ");
  k++;
}
for ( i = 0;i<tb.length;i++){
   console.log( tb[i]*tb[i])
}

