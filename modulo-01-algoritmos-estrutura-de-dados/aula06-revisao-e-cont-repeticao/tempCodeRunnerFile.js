//FUP que solicita um numero ao usuario e calcule sua tabuada
const PROMPT = require('prompt-sync')();

let numero = Number(PROMPT('Deseja calcular a tabuada de qual número?'));
for(let i = 0; i <= 10; i++){
    let resultado = numero * i;
    console.log(`${numero} * ${i} = ${resultado}`);
}
