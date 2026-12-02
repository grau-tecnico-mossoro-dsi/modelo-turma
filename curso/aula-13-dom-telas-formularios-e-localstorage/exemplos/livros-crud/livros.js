// AULA 13 — CRUD de livros em formulário: cadastrar, alterar, excluir e buscar.
// Tudo num arquivo só, para ler de cima para baixo. No projeto, os dados
// e as regras ficam no comum/ (dados.js e regras.js) e a tela no .js da seção.

const CHAVE_DO_NAVEGADOR = "aula13.livros";
const MAXIMO_DE_EXEMPLARES = 20;

let livros = [];

// Neste exemplo, os empréstimos são fixos: servem só para a regra do excluir.
let emprestimos = [
    { id: 1, livro: 2, leitor: "Ana" }
];

// ---------- DADOS ----------

function usarLivrosIniciais() {
    livros = [
        { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis", exemplares: 3 },
        { id: 2, titulo: "O Cortiço", autor: "Aluísio Azevedo", exemplares: 2 },
        { id: 3, titulo: "Vidas Secas", autor: "Graciliano Ramos", exemplares: 4 },
        { id: 4, titulo: "Capitães da Areia", autor: "Jorge Amado", exemplares: 1 }
    ];
}

// [RECEITA] o localStorage só guarda TEXTO:
// JSON.stringify transforma a lista em texto; JSON.parse faz o caminho de volta.
function salvarLivros() {
    localStorage.setItem(CHAVE_DO_NAVEGADOR, JSON.stringify(livros));
}

function carregarLivros() {
    let texto = localStorage.getItem(CHAVE_DO_NAVEGADOR);
    if (texto === null) {      // primeira vez: nada salvo ainda
        usarLivrosIniciais();
        salvarLivros();
        return;
    }
    livros = JSON.parse(texto);
}

function buscarLivro(id) {
    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id === id) {
            return livros[i];
        }
    }
    return null;
}

// O próximo id é o maior id + 1 (o padrão "encontrar o maior" da aula 10)
function proximoIdDeLivro() {
    let maior = 0;
    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id > maior) {
            maior = livros[i].id;
        }
    }
    return maior + 1;
}

// ---------- REGRAS (recebem valores e devolvem respostas) ----------

function exemplaresValidos(texto) {
    let numero = Number(texto);
    if (texto === "" || isNaN(numero)) {
        return false;
    }
    if (Math.floor(numero) !== numero) {
        return false;   // 2.5 exemplares não existe
    }
    return numero >= 1 && numero <= MAXIMO_DE_EXEMPLARES;
}

// Título repetido? O livro que está sendo alterado não conta.
function tituloJaExiste(titulo, idIgnorado) {
    for (let i = 0; i < livros.length; i++) {
        let mesmoTitulo = livros[i].titulo.toLowerCase() === titulo.toLowerCase();
        if (mesmoTitulo && livros[i].id !== idIgnorado) {
            return true;
        }
    }
    return false;
}

function livroTemEmprestimo(idLivro) {
    for (let i = 0; i < emprestimos.length; i++) {
        if (emprestimos[i].livro === idLivro) {
            return true;
        }
    }
    return false;
}

// ---------- TELA ----------

function mostrarMensagem(texto) {
    document.querySelector("#msg-livros").textContent = texto;
}

// Cria um <option> e coloca dentro do <select>
function adicionarOpcao(select, valor, texto) {
    let opcao = document.createElement("option");
    opcao.value = valor;
    opcao.textContent = texto;
    select.appendChild(opcao);
}

function textoDoLivro(livro) {
    return "Id " + livro.id + " - " + livro.titulo + " - " + livro.autor + " - " +
        livro.exemplares + " exemplar(es)";
}

// Recebe a lista: mostra todos os livros ou só os encontrados na busca
function mostrarLivros(lista) {
    let texto = "";
    for (let i = 0; i < lista.length; i++) {
        texto = texto + textoDoLivro(lista[i]) + "\n";
    }
    if (texto === "") {
        texto = "Nenhum livro encontrado.";
    }
    document.querySelector("#lista-livros").textContent = texto;
}

// 1. Mostra a seção a partir dos dados: a lista e o <select>
function atualizarLivros() {
    mostrarLivros(livros);
    let select = document.querySelector("#livro-escolhido");
    select.textContent = "";   // apaga as opções antigas
    for (let i = 0; i < livros.length; i++) {
        adicionarOpcao(select, livros[i].id, livros[i].titulo);
    }
}

// 2. Roda depois de CADA mudança nos dados
function atualizarTela() {
    atualizarLivros();
}

// Toda mudança termina igual: salva, limpa os campos de alterar e mostra de novo
function concluirLivro(mensagem) {
    salvarLivros();
    document.querySelector("#livro-novo-titulo").value = "";
    document.querySelector("#livro-novos-exemplares").value = "";
    atualizarTela();
    mostrarMensagem(mensagem);
}

function cadastrarLivro(evento) {
    evento.preventDefault();   // sem isso a página recarrega
    let titulo = document.querySelector("#livro-titulo").value.trim();
    let autor = document.querySelector("#livro-autor").value.trim();
    let exemplares = document.querySelector("#livro-exemplares").value.trim();

    if (titulo === "") {
        mostrarMensagem("O título é obrigatório.");
        return;
    }
    if (tituloJaExiste(titulo, 0)) {   // 0: nenhum livro tem id 0, então nenhum é ignorado
        mostrarMensagem("O livro " + titulo + " já está cadastrado.");
        return;
    }
    if (autor === "") {
        mostrarMensagem("O autor é obrigatório.");
        return;
    }
    if (exemplaresValidos(exemplares) === false) {
        mostrarMensagem("Exemplares: um número inteiro de 1 a " + MAXIMO_DE_EXEMPLARES + ".");
        return;
    }

    let livro = { id: proximoIdDeLivro(), titulo: titulo, autor: autor, exemplares: Number(exemplares) };
    livros.push(livro);
    document.querySelector("#form-livro").reset();
    concluirLivro("Cadastrado: " + textoDoLivro(livro));
}

// Campo em branco = mantém o valor antigo. O id nunca muda.
function alterarLivro() {
    let livro = buscarLivro(Number(document.querySelector("#livro-escolhido").value));
    if (livro === null) {
        mostrarMensagem("Escolha um livro.");
        return;
    }
    let titulo = document.querySelector("#livro-novo-titulo").value.trim();
    let exemplares = document.querySelector("#livro-novos-exemplares").value.trim();

    if (titulo !== "" && tituloJaExiste(titulo, livro.id)) {
        mostrarMensagem("O livro " + titulo + " já está cadastrado.");
        return;
    }
    if (exemplares !== "" && exemplaresValidos(exemplares) === false) {
        mostrarMensagem("Exemplares: um número inteiro de 1 a " + MAXIMO_DE_EXEMPLARES + ".");
        return;
    }
    if (titulo !== "") {
        livro.titulo = titulo;
    }
    if (exemplares !== "") {
        livro.exemplares = Number(exemplares);
    }
    concluirLivro("Alterado: " + textoDoLivro(livro));
}

// Regra: livro emprestado não pode ser excluído
function excluirLivro() {
    let livro = buscarLivro(Number(document.querySelector("#livro-escolhido").value));
    if (livro === null) {
        mostrarMensagem("Escolha um livro.");
        return;
    }
    if (livroTemEmprestimo(livro.id)) {
        mostrarMensagem("O livro " + livro.titulo + " está emprestado e não pode ser excluído.");
        return;
    }
    if (confirm("Excluir o livro " + livro.titulo + "?")) {
        livros.splice(livros.indexOf(livro), 1);
        concluirLivro("Livro excluído com sucesso.");
    }
}

// A busca NÃO muda a lista livros: monta uma lista nova só para mostrar
function buscarLivroPorTexto() {
    let procurado = document.querySelector("#livro-busca").value.trim().toLowerCase();
    let encontrados = [];
    for (let i = 0; i < livros.length; i++) {
        let achouNoTitulo = livros[i].titulo.toLowerCase().includes(procurado);
        let achouNoAutor = livros[i].autor.toLowerCase().includes(procurado);
        if (achouNoTitulo || achouNoAutor) {
            encontrados.push(livros[i]);
        }
    }
    mostrarLivros(encontrados);
}

function mostrarTodosOsLivros() {
    document.querySelector("#livro-busca").value = "";
    mostrarLivros(livros);
}

// 3. Liga os botões: o NOME da função, sem parênteses
document.querySelector("#form-livro").addEventListener("submit", cadastrarLivro);
document.querySelector("#btn-alterar-livro").addEventListener("click", alterarLivro);
document.querySelector("#btn-excluir-livro").addEventListener("click", excluirLivro);
document.querySelector("#btn-buscar-livro").addEventListener("click", buscarLivroPorTexto);
document.querySelector("#btn-todos-livros").addEventListener("click", mostrarTodosOsLivros);

// 4. A primeira exibição, ao abrir a página
carregarLivros();
atualizarLivros();
