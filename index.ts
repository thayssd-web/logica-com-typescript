const tela = require('readline-sync');

const nome:string = tela.question('Qual é o seu nome? ');
const anoNasc:string = tela.question('Qual o seu ano de nascimento? ');

const idade: number = 2026 - Number(anoNasc);

console.log(`Olá, ${nome}, a sua idade é ${idade} anos.`);

