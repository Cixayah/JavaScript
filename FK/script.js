// Exercício 1: Crie uma variável chamada nome e atribua "Maria". Crie uma variável idade e atribua 25.
let nome = "Maria";
let idade = 25;

// Exercício 2: Some as variáveis a = 10 e b = 5 e guarde o resultado em soma.
let a = 10;
let b = 5;
let soma = a + b; // soma = 15

// Exercício 3: Verifique se a pessoa é maior de idade (idade >= 18) e imprima a mensagem correspondente.
idade = 20;
if (idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}

// Exercício 4: Imprima os números de 1 a 5 usando um laço for.
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Exercício 5: Crie uma função chamada dobro que retorna o dobro de um número.
function dobro(numero) {
    return numero * 2;
}
console.log(dobro(4)); // 8

// Exercício 6: Trabalhe com arrays usando map e filter.
let numeros = [3, 7, 12, 5, 20];
let dobrados = numeros.map(n => n * 2); // [6, 14, 24, 10, 40]
let maioresQueDez = dobrados.filter(n => n > 10); // [14, 24, 40]

// Exercício 7: Crie um objeto com método.
let pessoa = {
    nome: "João",
    idade: 30,
    apresentar: function () {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
};
console.log(pessoa.apresentar());

// Exercício 8: Função que recebe outra função e aplica em um array.
function aplicarEmArray(arr, func) {
    return arr.map(func);
}
console.log(aplicarEmArray([1, 2, 3], x => x * 3)); // [3, 6, 9]

// Exercício 9: Manipulação do DOM (exemplo para navegador)
// <button id="meuBotao">Clique aqui</button>
// <div id="mensagem"></div>
// document.getElementById("meuBotao").onclick = function() {
//   document.getElementById("mensagem").innerText = "Você clicou no botão!";
// };

// Exercício 10: Função assíncrona com Promise.
function esperar2Segundos() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Finalizado");
        }, 2000);
    });
}
esperar2Segundos().then(msg => console.log(msg));
