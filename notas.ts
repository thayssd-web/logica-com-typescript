const n1 = 8;
const n2 = 7;
const n3 = 8;

// Cálculo da média
const media = (n1 + n2 + n3) / 3;

// .toFixed(1) limita para uma casa decimal (ex: 7.6)
// Usamos 'media' sem acento para coincidir com a declaração da variável
console.log('A média é de ' + media.toFixed(1));

// Exemplo de condicional usando a negação lógica
if (!(media >= 7)) {
    console.log("Situação: Recuperação ❌");
} else {
    console.log("Situação: Aprovado ✅");
}
