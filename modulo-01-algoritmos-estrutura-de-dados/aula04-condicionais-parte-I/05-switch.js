// ============================================================
// BLOCO 6 — SWITCH (quando há muitas opções fixas)
// ============================================================
// O switch é como um cardápio: você escolhe uma opção e ele executa o item correspondente.
// É mais legível que vários else if quando os valores são exatos e fixos.
// Internamente, o switch usa igualdade estrita (===) para comparar os cases.

// Sintaxe:
// switch (expressão) {
//   case valor1: ... break;
//   case valor2: ... break;
//   default: ...  break;   ← executado se nenhum case bater (equivale ao else)
// }

let diaDaSemana = new Date().getDay();  // 0=domingo, 1=segunda, ..., 6=sábado

switch (diaDaSemana) {
    case 0:
        console.log("Domingo: dia de descanso ");
        break;
    case 1:
        console.log("Segunda-feira: começo de semana! ");
        break;
    case 2:
        console.log("Terça-feira: seguindo em frente.");
        break;
    case 3:
        console.log("Quarta-feira: metade da semana! ");
        break;
    case 4:
        console.log("Quinta-feira: quase lá!");
        break;
    case 5:
        console.log("Sexta-feira: FINALMENTE! ");
        break;
    case 6:
        console.log("Sábado: fim de semana! ");
        break;
    default:
        console.log("Dia inválido.");
        break;
}
// IMPORTANTE: sem o break, o código "cai" no próximo case automaticamente.
// Esse comportamento se chama "fall-through" e é uma fonte clássica de bugs.

// Exemplo: Nível de acesso — um uso clássico do switch:
let nivelAcesso = 2;  // 1=admin, 2=editor, 3=visitante

switch (nivelAcesso) {
    case 1:
        console.log("Acesso TOTAL — pode fazer tudo");
        break;
    case 2:
        console.log("Acesso RESTRITO — pode editar conteúdo");
        break;
    case 3:
        console.log("Acesso SOMENTE LEITURA");
        break;
    default:
        console.log("Nível de acesso inválido!");
        break;
}
