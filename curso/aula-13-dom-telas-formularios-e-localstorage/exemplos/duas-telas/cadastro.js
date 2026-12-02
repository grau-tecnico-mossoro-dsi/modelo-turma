// AULA 13 — cadastro.js: só a tela de cadastro.
// Os dados (livros) e o salvarDados() vêm do dados.js;
// exemplaresValidos() e textoDoLivro() vêm do regras.js.

function mostrarMensagem(texto) {
    document.querySelector("#mensagem").textContent = texto;
}

function cadastrar(evento) {
    evento.preventDefault();

    let titulo = document.querySelector("#titulo").value.trim();
    let exemplares = document.querySelector("#exemplares").value.trim();

    if (titulo === "") {
        mostrarMensagem("O título é obrigatório.");
        return;
    }
    if (exemplaresValidos(exemplares) === false) {
        mostrarMensagem("Exemplares: um número inteiro de 1 a 20.");
        return;
    }

    let novo = { titulo: titulo, exemplares: Number(exemplares) };
    livros.push(novo);
    salvarDados();                         // salva a cada alteração

    mostrarMensagem("Cadastrado: " + textoDoLivro(novo) + ". Total: " + livros.length);
    document.querySelector("#form-livro").reset();
}

document.querySelector("#form-livro").addEventListener("submit", cadastrar);
