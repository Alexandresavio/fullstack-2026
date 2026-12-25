/***
 * FUP que solicite ao usuário a inserção de dois valores (um de cada vez)
 * e mostre para ele duas opções: 1- Somar ou 2- Subtrair
 */
const prompt = require('prompt-sync')();

let valor1 = Number(prompt("Informe o primeiro: "));
let valor2 = Number(prompt("Digite o segundo valor: "));

console.log("------------------------------------------------------");
console.log("|                 MENU DE OPERAÇÕES                  |");
console.log("------------------------------------------------------");
console.log("| 1 - Somar                                          |");                                   
console.log("| 2 - Subtrair                                       |");
console.log("| 3 - Multiplicar                                    |");
console.log("| 4 - Dividir                                        |");
console.log("------------------------------------------------------");

let operacao = Number(prompt("Escolha uma opção: "));
let resultado;

console.log("------------------------------------------------------");

switch (operacao) {

    case 1:
        resultado = (valor1 + valor2);
        console.log(`A soma de ${valor1} e ${valor2} é igual a: ${resultado}`);
        break;

    case 2:
        resultado = (valor1 - valor2);
        console.log(`A subtração de ${valor1} e ${valor2} é igual a: ${resultado}`);
        break;

    case 3:
        resultado = (valor1 * valor2);
        console.log(`A multiplicação de ${valor1} e ${valor2} é igual a: ${resultado}`);
        break;

    case 4:
        if (valor2 === 0) {
            console.log("Não é possível dividir por zero!");
        } else {
            resultado = valor1 / valor2;
            console.log(`A divisão de ${valor1} e ${valor2} é igual a: ${resultado}`);
        }
        break;

    default:
        console.log("Operação inválida!");
        break;
}