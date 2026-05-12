const prompt = require('prompt-sync')()

const nome: string = prompt('Qual é o seu nome? ')
const anoNascimento: number = Number(
  prompt('Qual o seu ano de nascimento? ')
)

const idade = 2026 - anoNascimento

console.log('Olá, ' + nome + ' a sua idade é ' + idade + ' anos')
