// AULA 16 (prévia na pasta da aula 13) — Um <select> que muda outro <select> (evento "change").
// Escolheu o leitor: a lista mostra só os livros emprestados a ELE.

let leitores = [
    { id: 1, nome: "Ana" },
    { id: 2, nome: "Bruno" },
    { id: 3, nome: "Carla" }
];

let livros = [
    { id: 1, titulo: "Dom Casmurro" },
    { id: 2, titulo: "O Cortiço" },
    { id: 3, titulo: "Vidas Secas" }
];

let emprestimos = [
    { id: 1, leitor: 1, livro: 2 },
    { id: 2, leitor: 1, livro: 3 },
    { id: 3, leitor: 2, livro: 1 }
];

// Cria um <option> e coloca dentro do <select>
function adicionarOpcao(select, valor, texto) {
    let opcao = document.createElement("option");
    opcao.value = valor;
    opcao.textContent = texto;
    select.appendChild(opcao);
}

function tituloDoLivro(id) {
    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id === id) {
            return livros[i].titulo;
        }
    }
    return "(livro " + id + " não cadastrado)";
}

function emprestimosDoLeitor(idLeitor) {
    let encontrados = [];
    for (let i = 0; i < emprestimos.length; i++) {
        if (emprestimos[i].leitor === idLeitor) {
            encontrados.push(emprestimos[i]);
        }
    }
    return encontrados;
}

function preencherLeitores() {
    let select = document.querySelector("#leitor");
    for (let i = 0; i < leitores.length; i++) {
        adicionarOpcao(select, leitores[i].id, leitores[i].nome);
    }
}

// Roda de novo toda vez que o leitor muda (e depois de cada devolução)
function preencherEmprestimos() {
    let select = document.querySelector("#emprestimo");
    select.textContent = "";   // apaga as opções antigas
    let lista = emprestimosDoLeitor(Number(document.querySelector("#leitor").value));   // .value é texto
    if (lista.length === 0) {
        adicionarOpcao(select, "", "(nenhum livro com este leitor)");
    }
    for (let i = 0; i < lista.length; i++) {
        adicionarOpcao(select, lista[i].id, tituloDoLivro(lista[i].livro));
    }
}

function devolver(evento) {
    evento.preventDefault();
    let idEmprestimo = document.querySelector("#emprestimo").value;
    if (idEmprestimo === "") {
        document.querySelector("#mensagem").textContent = "Este leitor não tem livro para devolver.";
        return;
    }
    for (let i = 0; i < emprestimos.length; i++) {
        if (emprestimos[i].id === Number(idEmprestimo)) {
            document.querySelector("#mensagem").textContent = "Devolvido: " + tituloDoLivro(emprestimos[i].livro) + ".";
            emprestimos.splice(i, 1);
            preencherEmprestimos();
            return;
        }
    }
}

document.querySelector("#leitor").addEventListener("change", preencherEmprestimos);
document.querySelector("#form-devolucao").addEventListener("submit", devolver);

preencherLeitores();
preencherEmprestimos();   // primeira vez: os livros do leitor que já aparece escolhido
