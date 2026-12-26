// =====================================================================
// 1. LAÇO FOR
// =====================================================================
/*
  Use o FOR quando você SABE de antemão quantas vezes quer repetir.
  
  Estrutura:
  for (início; condição; incremento) {
      // código que se repete
  }
  
  - início     → executado UMA vez antes de tudo (geralmente cria o contador)
  - condição   → verificada ANTES de cada repetição. Se for false, para.
  - incremento → executado APÓS cada repetição (geralmente avança o contador)
*/

//FUP que conte de 0 a 10
console.log("Contando...");
for (let i = 0; i <= 10; i++) {
    console.log(i);
}
console.log("Terminei de contar!")

//FUP que calcule a tabuada de 5 
for (let i = 0; i <= 10; i++){
    let resultado = (i * i);
    console.log(`${i} X ${i} = resultado`);
}

//FUP que solicita um numero ao usuario e calcule sua tabuada
const PROMPT = require('prompt-sync')();

let numero = Number(PROMPT('Deseja calcular a tabuada de qual número?'));
for(let i = 0; i <= 10; i++){
    let resultado = numero * i;
    console.log(`${numero} * ${i} = ${resultado}`);
}
