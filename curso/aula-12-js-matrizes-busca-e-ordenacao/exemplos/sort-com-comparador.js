// =====================================================
// AULA 12 — sort pronto do JavaScript, a armadilha e o comparador
// Rode no console do navegador (F12) ou no terminal: node sort-com-comparador.js
// =====================================================

// A armadilha: sem comparador, o sort ordena como TEXTO (ordem de dicionário)
let numeros = [10, 9, 1];
numeros.sort();
console.log(numeros);                 // [ 1, 10, 9 ]  errado para números!

// Com comparador: a função recebe dois itens (a e b) e devolve
// negativo -> a vem antes | positivo -> b vem antes | zero -> tanto faz
numeros.sort(function (a, b) {
    return a - b;                     // crescente
});
console.log(numeros);                 // [ 1, 9, 10 ]

numeros.sort(function (a, b) {
    return b - a;                     // decrescente
});
console.log(numeros);                 // [ 10, 9, 1 ]

// Lista de objetos: ordenar pela nota, da maior para a menor
let alunos = [
    { nome: "Ana", nota: 7.5 },
    { nome: "Bruno", nota: 9 },
    { nome: "Carla", nota: 6 }
];
alunos.sort(function (a, b) {
    return b.nota - a.nota;
});
for (let i = 0; i < alunos.length; i++) {
    console.log((i + 1) + "º " + alunos[i].nome + " - " + alunos[i].nota);
}

// Dois critérios: primeiro o dia da devolução; no mesmo dia, a hora
// (exemplo da biblioteca da escola)
let devolucoes = [
    { titulo: "Vidas Secas", dia: 3, hora: 15 },
    { titulo: "Dom Casmurro", dia: 1, hora: 14 },
    { titulo: "Iracema", dia: 3, hora: 9 },
    { titulo: "O Cortiço", dia: 1, hora: 8 }
];
devolucoes.sort(function (a, b) {
    if (a.dia !== b.dia) {
        return a.dia - b.dia;
    }
    return a.hora - b.hora;
});
for (let i = 0; i < devolucoes.length; i++) {
    console.log("dia " + devolucoes[i].dia + ", " + devolucoes[i].hora + "h: " + devolucoes[i].titulo);
}
