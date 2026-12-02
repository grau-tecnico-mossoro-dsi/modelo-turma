// AULA 13 — lista.js: só a tela da lista.
// Os livros cadastrados na OUTRA tela aparecem aqui porque o dados.js
// carregou tudo do localStorage ao abrir a página. O textoDoLivro vem do regras.js.

function mostrarLista() {
    let texto = "";
    for (let i = 0; i < livros.length; i++) {
        texto = texto + (i + 1) + ". " + textoDoLivro(livros[i]) + "\n";
    }
    if (texto === "") {
        texto = "Nenhum livro cadastrado.";
    }
    document.querySelector("#lista").textContent = texto;
}

function apagarTodos() {
    if (confirm("Apagar todos os livros?")) {
        livros = [];
        salvarDados();
        mostrarLista();
    }
}

document.querySelector("#btn-limpar").addEventListener("click", apagarTodos);

mostrarLista();
