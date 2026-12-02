// AULA 13 — regras.js: carregado em TODAS as telas, DEPOIS do dados.js
// e ANTES do script da tela. Aqui ficam as regras, que não mexem na tela:
// recebem valores e DEVOLVEM respostas.

// Exemplares: texto com um número inteiro de 1 a 20
function exemplaresValidos(texto) {
    let numero = Number(texto);
    if (texto === "" || isNaN(numero)) {
        return false;
    }
    return Math.floor(numero) === numero && numero >= 1 && numero <= 20;
}

function textoDoLivro(livro) {
    return livro.titulo + " - " + livro.exemplares + " exemplar(es)";
}
