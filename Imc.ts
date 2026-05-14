import readline from 'readline-sync';

// Limpar a tela
console.clear();

// Formulário de captura de informações

const nome:string = readline.question('Informe o seu nome: ');
const peso:number = Number(readline.question('Informe seu peso (kg): '));
const altura:number = Number(readline.question('Informe sua altura (ex: 1.75): '));
let classificacao:string = '';

// Cálculo do IMC
// A fórmula é peso divido pela altura ao quadrado
const imc = peso / (altura * altura);

// Estrutura de decisão para a classificação
if (imc < 18.5) {
  classificacao = 'Abaixo do peso ⚠️';
} else if (imc >= 18.5 && imc < 25) {
  classificacao = 'Peso normal ✅';
} else if (imc >= 25 && imc < 30) {
  classificacao = 'Sobrepeso 🟠';
} else {
  classificacao = 'Obesidade 🔴';
}


console.log(`Olá, ${nome}! Seu IMC é de ${imc.toFixed(2)} e sua classificação é: ${classificacao}`);

