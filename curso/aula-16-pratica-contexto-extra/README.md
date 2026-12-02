**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-15-pratica-integrando-os-dados/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-17-projeto-testes-e-readme/README.md)

---

# AULA 16 — Prática: microprojetos M7, M8 e M9 (a agenda)

> **Aula prática, em formato de roteiro de laboratório.** Hoje você escreve as três seções da tela da agenda, a tela principal do app: **M7 Nova reserva**, **M8 Calendário** e **M9 Cancelar e espera**. Como sempre, o professor entrega o HTML e o CSS, e você escreve o `.js`. É a aula mais pesada dos microprojetos: se a turma atrasar, o M9 fica para o começo da aula 17.

## Objetivos da aula

- **M7** (`nova-reserva.js`): o formulário igual ao do app (professor, curso → turma com o evento `"change"`, laboratório, data e turno), as regras da reserva (`motivoDaRecusa`), conflito → **lista de espera** com `confirm`, e o **comprovante `.txt`** (`AAAAMMDDTHHMM-PROFESSOR.txt`);
- **M8** (`calendario.js`): a **matriz** dia × turno (`montarCalendario`) vira uma `<table>`, com um cartão por reserva, `livre` ou `fechado`;
- **M9** (`cancelar-e-espera.js`): cancelar (o primeiro da **fila** assume), desfazer (**pilha**), mostrar a lista de espera e buscar uma reserva pelo número (**busca linear × binária**);
- Fazer uma **revisão de código em dupla**;
- Fechar o **CP6**: microprojetos M0 a M9 prontos, cada um com commit.

## 16.1 Antes de começar (checklist)

- [ ] M0 a M6 prontos e na sua branch `<sua-pasta>/cp6` no GitHub (um commit por microprojeto);
- [ ] O desafio da aula 15 (turmas agrupadas por curso no M5) está pronto, ou anotado como pendente;
- [ ] As pastas `m7-nova-reserva/`, `m8-calendario/` e `m9-cancelar-e-espera/` (com o `index.html` entregue) estão na sua pasta (`alunos/<sua-pasta>/`);
- [ ] **Restaurar dados iniciais** (M4) antes de começar: os resultados esperados usam os dados de exemplo.

As datas deste roteiro (`30/11`, `05/12`) são de um exemplo. As suas dependem da semana em que você testa: o que importa é ser a **semana seguinte**.

## 16.2 Projeto da disciplina: a entrega de hoje, parte 1 (M7 Nova reserva)

**Hoje:** `microprojetos/m7-nova-reserva/nova-reserva.js`, um arquivo **novo**. O professor entrega o HTML (`microprojetos/m7-nova-reserva/index.html`). O formulário `#form-reserva` tem seis `<select>`, na mesma ordem do app real. Os `id` são **obrigatórios**: não mude nenhum.

| Campo | `id` | Opções (texto que aparece) | Valor da opção |
|---|---|---|---|
| Professor(a) | `#res-professor` | `professores`, em **ordem alfabética**: `Carla Mendes` | id do professor |
| Curso | `#res-curso` | `cursos`: `ADM - Administração` | id do curso |
| Turma | `#res-turma` | **só as turmas do curso escolhido**: `ADM09 (28 alunos)`. Curso sem turma: uma opção `(nenhuma turma neste curso)` | id da turma (`""` na opção vazia) |
| Laboratório | `#res-laboratorio` | `laboratorios`: `Eletrotécnica (20 lugares)` | id do laboratório |
| Data | `#res-dia` | os 6 dias da semana seguinte: `Segunda, 30/11` | 1 a 6 |
| Turno | `#res-turno` | o Map `TURNOS`: `Manhã - 08h às 12h` | 1 a 3 |

Embaixo do formulário: `#msg-reserva` (as mensagens) e o botão `#btn-comprovante`.

### Técnica nova: o select que muda outro select

Escolher o curso muda a lista de turmas. Quem avisa que o curso mudou é o evento **`"change"`** (você já usou no `input type="file"` da aula 14). A função que ele chama monta a outra lista de novo. Veja a mesma ideia na **biblioteca da escola**: escolheu o autor, o segundo select mostra só os livros dele.

```javascript
function preencherLivrosDoAutor() {
    let selectDeLivro = document.querySelector("#emp-livro");
    let anterior = selectDeLivro.value;          // 1. guarda o que estava escolhido
    selectDeLivro.textContent = "";              // 2. apaga as opções antigas
    let autor = document.querySelector("#emp-autor").value;
    for (let i = 0; i < livros.length; i++) {    // 3. enche de novo
        if (livros[i].autor === autor) {
            adicionarOpcao(selectDeLivro, livros[i].id, livros[i].titulo);
        }
    }
    selectDeLivro.value = anterior;              // 4. volta para a escolha de antes
    if (selectDeLivro.selectedIndex === -1) {
        selectDeLivro.selectedIndex = 0;
    }
}

document.querySelector("#emp-autor").addEventListener("change", preencherLivrosDoAutor);
```

O passo 4 existe porque os selects são enchidos de novo depois de cada ação. Sem ele, todos voltariam para a primeira opção, e a pessoa teria de escolher tudo de novo. Se o valor de antes não existe mais (o livro é de outro autor), o `selectedIndex` fica `-1` (nada escolhido). Aí o código escolhe a primeira opção. No M7, os passos 1 e 4 se repetem em quatro selects: por isso o passo 4 vira a função `voltarParaEscolha`.

### O que a tela faz

1. **Ao abrir**, enche os seis selects (tabela acima). Dias e turnos não mudam: eles são enchidos **uma vez só**.
2. **Trocar o curso** enche de novo o select de turmas, só com as turmas do curso.
3. Depois de cada reserva, os quatro primeiros selects são enchidos de novo e **continuam** com o que estava escolhido.
4. **Confirmar reserva** confere, nesta ordem, e para na primeira que falhar:
   1. professor não encontrado → `Escolha o professor.`;
   2. turma não encontrada → `Escolha uma turma. Se a lista está vazia, cadastre uma turma para este curso.`;
   3. laboratório não encontrado → `Escolha o laboratório.`;
   4. a `motivoDaRecusa(turma, laboratorio, dia, turno)` devolve um texto que não é `""` → mostra esse texto (sábado à tarde ou à noite, turma que não cabe).
5. Se passou, monta o **pedido**: `{ id: 0, professor, turma, laboratorio, dia, turno }`, com os **ids** e os números. Depois:
   - horário livre → grava com a `adicionarReserva`, guarda o pedido na global `ultimaReserva` e mostra `Reserva confirmada! ` + o texto da reserva;
   - horário ocupado → pergunta `Horário ocupado. Entrar na lista de espera?` com `confirm`. OK → o pedido entra no **fim** da fila `listaDeEspera` e aparece `Você é o 1º da lista de espera.` (a posição na fila). Cancelar → `Reserva não feita: o horário está ocupado.`.
   - Nos três casos: salva e atualiza a tela.
6. **Baixar comprovante**: sem reserva feita desde que a página abriu → `Faça uma reserva primeiro.`. Com reserva → baixa um `.txt` com o nome `AAAAMMDDTHHMM-PROFESSOR.txt` (a data e a hora **de agora**, o nome do professor em maiúsculas e sem espaços), com as linhas do exemplo de execução.

### Funções que o seu código precisa ter

No topo do arquivo, a global `let ultimaReserva = null;` (ela fica só na memória, não vai para o `localStorage`).

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `mostrarMensagem(seletor, texto)` e `adicionarOpcao(select, valor, texto)` | | nada | Cópias das do M2 |
| `textoDoHorario(dia, turno)` | dia e turno | texto | `"Segunda 30/11, Manhã (08h às 12h)"` (a data vem da `dataDoDia`) |
| `textoDaReserva(reserva)` | uma reserva | texto | `"Nº 5 - Segunda 30/11, Manhã (08h às 12h) - Eletrotécnica - ELT03 - Prof. Carla Mendes"` |
| `voltarParaEscolha(select, valorAnterior)` | o select e o valor de antes | nada | O passo 4 do exemplo da biblioteca |
| `preencherProfessores()`, `preencherCursos()`, `preencherTurmas()`, `preencherLaboratorios()` | nada | nada | Enchem um select cada, com a `voltarParaEscolha` |
| `preencherDiasETurnos()` | nada | nada | Enche o select de dias e o de turnos (sem `voltarParaEscolha`) |
| `atualizarNovaReserva()` | nada | nada | Chama as quatro `preencher...`, com os cursos **antes** das turmas |
| `atualizarTela()` | nada | nada | Chama a `atualizarNovaReserva()` |
| `reservar(evento)` | o evento do `"submit"` | nada | Itens 4 e 5 |
| `nomeDoComprovante(professor)` | o nome do professor | texto | `"20261123T1430-CARLAMENDES.txt"` |
| `baixarComprovante()` | nada | nada | Item 6, com a receita `baixarArquivo(nome, texto)` |

Ligações no fim do arquivo: `"submit"` do `#form-reserva` → `reservar`; `"change"` do `#res-curso` → `preencherTurmas`; `"click"` do `#btn-comprovante` → `baixarComprovante`. Chamada inicial: `preencherDiasETurnos();` e depois `atualizarNovaReserva();`.

Do `regras.js`: `ordenarPorNome`, `turmasDoCurso`, `motivoDaRecusa`, `horarioLivre`, `adicionarReserva`, `dataDoDia`. Do `dados.js`: `buscarPorId`, `buscarLaboratorio`, `nomeDaTurma`, `nomeDoProfessor`, `nomeDoLaboratorio`, `salvarDados`, `baixarArquivo`, `DIAS`, `TURNOS`, `listaDeEspera`.

### Dicas (sem a resposta)

- A `textoDoHorario` e a `textoDaReserva` vêm do seu CP5 (aula 12), com duas mudanças: a data da semana seguinte (`dataDoDia`) e os nomes pelas funções `nomeDa...` do `dados.js`, que não quebram se um id não existir.
- **Divisão das regras:** a `motivoDaRecusa` cuida do que **não tem conserto** (sábado, turma que não cabe). O conflito fica **fora** dela, porque ele tem uma saída: a lista de espera. Por isso o `horarioLivre` é conferido depois, junto com o `confirm`.
- O pedido nasce com `id: 0`. Quem dá o id de verdade é a `adicionarReserva` (ela também guarda o id na pilha `historico`, para o "desfazer" do M9). Na fila, o pedido continua com `id: 0`.
- Valor de select é texto: passe por `Number()` antes de comparar com um id. `turmasDoCurso("3")` não acha nada.
- Data e hora de agora: `new Date()`, com `getFullYear()`, `getMonth()` (janeiro é **0**), `getDate()`, `getHours()` e `getMinutes()`. Os zeros à esquerda vêm do `padStart` (14.3).
- `"Machado de Assis".toUpperCase().split(" ").join("")` dá `"MACHADODEASSIS"`: o `split(" ")` separa nas palavras e o `join("")` cola sem espaço.

### Exemplo de execução

Prof. Carla Mendes, curso ELT, turma ELT03, Eletrotécnica, segunda, manhã, **Confirmar reserva**:

```
Reserva confirmada! Nº 5 - Segunda 30/11, Manhã (08h às 12h) - Eletrotécnica - ELT03 - Prof. Carla Mendes
```

**Baixar comprovante** baixa `20261123T1430-CARLAMENDES.txt` (com a data e a hora em que você clicou):

```
COMPROVANTE DE RESERVA
Reserva nº: 5
Professor: Carla Mendes
Turma: ELT03
Laboratório: Eletrotécnica
Horário: Segunda 30/11, Manhã (08h às 12h)
```

### Casos de teste

Restaure os dados iniciais (M4), abra o M7 e confira, **nesta ordem**:

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | Abrir a página | Professores em ordem alfabética (Carla, Juliana, Marcos, Rafael); curso ADM com as turmas ADM09 a ADM13 e os alunos; 5 laboratórios com os lugares; 6 datas da semana seguinte; 3 turnos; console sem erro |
| 2 | Trocar o curso para **BCV** | A turma mostra `(nenhuma turma neste curso)` |
| 3 | Com o BCV, **Confirmar reserva** | `Escolha uma turma. Se a lista está vazia, cadastre uma turma para este curso.` |
| 4 | ADM11 (30 alunos) na Eletrotécnica (20 lugares) | `A turma não cabe: ADM11 tem 30 alunos e Eletrotécnica tem 20 lugares.` |
| 5 | Qualquer turma no sábado à tarde | `No sábado, só o turno da manhã.` |
| 6 | Prof. Carla, ELT, ELT03, Eletrotécnica, segunda, manhã | `Reserva confirmada! Nº 5 - ...` (exemplo de execução); os selects **continuam** com o que estava escolhido |
| 7 | Prof. Juliana, ADM, ADM10, Informática, segunda, manhã (a reserva nº 2 ocupa) e **Cancelar** no `confirm` | `Reserva não feita: o horário está ocupado.` |
| 8 | O mesmo pedido, com **OK** no `confirm` | `Você é o 1º da lista de espera.` |
| 9 | **Baixar comprovante** | Baixa `AAAAMMDDTHHMM-CARLAMENDES.txt` com a reserva nº 5 (abra no Bloco de Notas: os acentos aparecem certos) |
| 10 | F5 e **Baixar comprovante** sem reservar | `Faça uma reserva primeiro.` |

### Guardar no repositório da turma

```bash
git add microprojetos/m7-nova-reserva
git commit -m "feat: microprojeto M7 de nova reserva"
git push
```

## 16.3 Projeto da disciplina: a entrega de hoje, parte 2 (M8 Calendário)

**Hoje:** `microprojetos/m8-calendario/calendario.js`, um arquivo **novo**. O M8 só **desenha**: a regra do calendário está pronta desde o CP5. A `montarCalendario()` do `regras.js` devolve uma **matriz** de 6 dias × 3 turnos. Cada posição é uma **lista** com as reservas daquele horário, de todos os laboratórios:

```
   calendario[dia - 1][turno - 1]

                 turno 1 (manhã)      turno 2 (tarde)      turno 3 (noite)
   [0] segunda   [ reserva 2 ]        [ ]                  [ ]
   [1] terça     [ ]                  [ reserva 3 ]        [ ]
   [2] quarta    [ ]                  [ ]                  [ reserva 1 ]
   [3] quinta    [ ]                  [ ]                  [ reserva 4 ]
   [4] sexta     [ ]                  [ ]                  [ ]
   [5] sábado    [ ]                  [ ]                  [ ]
```

O `index.html` do M8 já tem a tabela, com as linhas vazias. Os `id` são obrigatórios:

```
   <p id="semana">
   <thead>  <tr id="dias-do-calendario">   ← Turno | Segunda 30/11 | Terça 01/12 | ...
   <tbody>  <tr id="turno-1">              ← Manhã 08h às 12h | célula | célula | ...
            <tr id="turno-2">
            <tr id="turno-3">
```

Repare: a tabela da tela tem os **turnos nas linhas** e os **dias nas colunas** (como no app), o contrário da matriz.

### Técnica nova: uma matriz vira uma `<table>`

Você cria as células com `createElement("th")` (título) e `createElement("td")` (dado), põe o texto com `textContent` e pendura na linha com `appendChild`. O `scope = "col"` e o `scope = "row"` dizem ao leitor de tela que aquele título é de uma coluna ou de uma linha (acessibilidade). Veja na **biblioteca da escola**: quantos livros saíram em cada dia e turno.

```javascript
const DIAS_DA_BIBLIOTECA = ["Seg", "Ter", "Qua", "Qui", "Sex"];
const TURNOS_DA_BIBLIOTECA = ["Manhã", "Tarde"];
// emprestimosDaSemana[dia - 1][turno - 1]
const emprestimosDaSemana = [[3, 1], [0, 2], [4, 0], [1, 1], [2, 5]];

function desenharQuadroDeEmprestimos() {
    for (let turno = 1; turno <= TURNOS_DA_BIBLIOTECA.length; turno++) {
        let linha = document.querySelector("#quadro-turno-" + turno);
        linha.textContent = "";
        let titulo = document.createElement("th");
        titulo.scope = "row";
        titulo.textContent = TURNOS_DA_BIBLIOTECA[turno - 1];
        linha.appendChild(titulo);
        for (let dia = 1; dia <= DIAS_DA_BIBLIOTECA.length; dia++) {
            let celula = document.createElement("td");
            celula.textContent = emprestimosDaSemana[dia - 1][turno - 1] + " livro(s)";
            linha.appendChild(celula);
        }
    }
}
```

- O laço de **fora** é o turno, porque cada turno é uma **linha** da tabela; o de **dentro** é o dia (as colunas).
- O `linha.textContent = ""` apaga as células antigas. Sem ele, cada atualização acrescentaria uma linha inteira ao lado.
- O `"#quadro-turno-" + turno` monta o seletor `#quadro-turno-1`, `#quadro-turno-2`.

### O que a tela faz

1. Acima da tabela, no `#semana`: `Reservas para a semana de 30/11 a 05/12` (a `textoDaSemana` do `regras.js`).
2. Cabeçalho (`#dias-do-calendario`): um `<th>` com `Turno` e um `<th scope="col">` por dia, com `Segunda 30/11`, `Terça 01/12` … `Sábado 05/12`.
3. Cada linha `#turno-1` a `#turno-3`: um `<th scope="row">` com `Manhã 08h às 12h` (nome e horário do `TURNOS`) e um `<td>` por dia.
4. Cada célula, **nesta ordem**: turno não permitido → `fechado`; sem reserva → `livre`; com reservas → **um parágrafo para cada reserva**, no formato `ADM09 · Informática · Rafael Costa` (turma · laboratório · professor).

### Funções que o seu código precisa ter

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `mostrarCabecalhoDoCalendario()` | nada | nada | Item 2 |
| `preencherCelula(celula, reservasDoHorario, dia, turno)` | o `<td>`, a lista daquele horário, o dia e o turno | nada | Item 4 |
| `atualizarCalendario()` | nada | nada | Itens 1 a 3: chama a `mostrarCabecalhoDoCalendario` e a `montarCalendario`, e usa a `preencherCelula` em cada célula |
| `atualizarTela()` | nada | nada | Chama a `atualizarCalendario()` |

Chamada inicial: `atualizarCalendario();`. Do `regras.js`: `montarCalendario`, `turnoPermitido`, `textoDaSemana`, `dataDoDia`. Do `dados.js`: `DIAS`, `TURNOS`, `nomeDaTurma`, `nomeDoLaboratorio`, `nomeDoProfessor`.

### Dicas (sem a resposta)

- Vários cartões na mesma célula: crie um `<p>` para cada reserva e pendure na célula com `appendChild`.
- O `fechado` vem **antes** do `livre`: o sábado à tarde também tem lista vazia.
- O número de dias e de turnos vem do `DIAS.length` e do `TURNOS.size`, e não de um `6` ou `3` escrito no código.
- Se a reserva aparece no dia seguinte, confira o `- 1` em `calendario[dia - 1][turno - 1]`.

### Exemplo de execução

Com os dados iniciais, a linha da manhã fica assim:

```
Manhã 08h às 12h | ADM09 · Informática · Rafael Costa | livre | livre | livre | livre | livre
```

### Casos de teste

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | Abrir com os dados iniciais | Acima da tabela: `Reservas para a semana de 30/11 a 05/12` (com as datas da sua semana seguinte) |
| 2 | Olhar o cabeçalho | `Turno`, `Segunda 30/11`, `Terça 01/12` … `Sábado 05/12` |
| 3 | Olhar as células | Segunda/manhã `ADM09 · Informática · Rafael Costa`; terça/tarde `ENF05 · Enfermagem · Juliana Alves`; quarta/noite `DSI02 · Informática · Carla Mendes`; quinta/noite `ELT03 · Eletrotécnica · Marcos Pereira`; sábado à tarde e à noite `fechado`; o resto `livre` |
| 4 | Fazer a reserva nº 5 do M7 (Carla, ELT03, Eletrotécnica, segunda, manhã) e apertar F5 no M8 | A segunda/manhã mostra **dois** cartões (ADM09 e ELT03), um embaixo do outro |
| 5 | Abrir o console (F12) | Sem erro |

### Guardar no repositório da turma

```bash
git add microprojetos/m8-calendario
git commit -m "feat: microprojeto M8 do calendario da semana"
git push
```

## 16.4 Projeto da disciplina: a entrega de hoje, parte 3 (M9 Cancelar e espera)

**Hoje:** `microprojetos/m9-cancelar-e-espera/cancelar-e-espera.js`, um arquivo **novo**. Aqui voltam as estruturas da aula 11 (fila e pilha) e as buscas da aula 12. Os `id` do `index.html` são obrigatórios:

| `id` | O que é |
|---|---|
| `#cancelar-reserva` | Select com as reservas |
| `#btn-cancelar`, `#btn-desfazer` | Os botões de cancelar e de desfazer |
| `#msg-cancelar` | As mensagens de cancelar e de desfazer |
| `#espera` | O `<pre>` com a lista de espera |
| `#busca-numero`, `#btn-buscar` | O campo e o botão da busca pelo número |
| `#resultado-busca` | O `<pre>` com o resultado da busca |

### O que a tela faz

1. **Ao abrir**, enche o `#cancelar-reserva` com as reservas **em ordem de dia e turno** (texto = o texto da reserva, valor = id).
2. Mostra a **fila** no `#espera`, uma linha por pedido, na ordem da fila: `1º - Prof. Juliana Alves - Informática, Segunda 30/11, Manhã (08h às 12h)`. Fila vazia → `A lista de espera está vazia.`.
3. **Cancelar**: nenhuma reserva → `Não há reserva para cancelar.`. Senão, pergunta com `confirm` (`Cancelar esta reserva?`, uma linha em branco e o texto da reserva). OK → tira a reserva, a **fila anda** (o primeiro pedido cujo horário ficou livre assume), salva, atualiza a tela e mostra `Reserva cancelada.` + a frase da fila, se alguém assumiu: `Reserva cancelada. A reserva passou para Prof. Juliana Alves (lista de espera).`.
4. **Desfazer** a **última** reserva feita (a **pilha** `historico`): pilha vazia → `Não há reserva para desfazer.`. Senão, pergunta `Desfazer a última reserva feita?` com `confirm`. OK → desfaz, salva, atualiza a tela e mostra a mensagem que a `desfazerUltimaReserva` devolve (`Reserva nº 5 desfeita.`).
5. **Buscar pelo número**: texto vazio ou que não é número → `Digite o número da reserva.`. Senão, faz a busca **linear** e a **binária** na mesma lista, **ordenada por id**, e mostra no `#resultado-busca` três linhas: o texto da reserva (ou `Reserva não encontrada.`) e as comparações de cada busca.

### Funções que o seu código precisa ter

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `mostrarMensagem`, `adicionarOpcao`, `textoDoHorario`, `textoDaReserva` | | | Cópias das do M7 (por enquanto, cada microprojeto tem a sua) |
| `atualizarCancelarEEspera()` | nada | nada | Itens 1 e 2 |
| `atualizarTela()` | nada | nada | Chama a `atualizarCancelarEEspera()` |
| `cancelar()` | nada | nada | Item 3 |
| `desfazer()` | nada | nada | Item 4 |
| `buscarReserva()` | nada | nada | Item 5 |

Ligações: `#btn-cancelar` → `cancelar`; `#btn-desfazer` → `desfazer`; `#btn-buscar` → `buscarReserva`. Chamada inicial: `atualizarCancelarEEspera();`.

Toda a regra já está no `regras.js`; o M9 só junta as frases e mostra:

| Regra do `regras.js` | O que faz |
|---|---|
| `ordenarPorDiaETurno(lista)` | O bubble sort da aula 12; devolve uma cópia |
| `removerReserva(id)` | Tira a reserva e atualiza o Set de horários ocupados |
| `atenderListaDeEspera()` | Procura, do começo da fila para o fim, o primeiro pedido cujo horário ficou livre e transforma em reserva. Devolve `" A reserva passou para Prof. ... (lista de espera)."` ou `""` |
| `desfazerUltimaReserva()` | Faz o `pop` do `historico` e devolve a mensagem |
| `copiarLista(lista)` | Devolve uma cópia da lista |
| `buscaLinearPorId(lista, id)` e `buscaBinariaPorId(lista, id)` | Devolvem `{ posicao, comparacoes }`; `posicao` é `-1` se não achou |
| `somenteDigitos(texto)` | Confere o número digitado |

### Dicas (sem a resposta)

- A frase da fila começa com um espaço: basta juntar `"Reserva cancelada."` com o que a `atenderListaDeEspera()` devolve.
- O `cancelar` e o `desfazer` mexem nos dados: terminam com `salvarDados()` e `atualizarTela()`, como no M7.
- A busca binária **só funciona com a lista ordenada por id**. Não dependa de a lista `reservas` já estar em ordem: ordene uma **cópia** com o `sort` e o comparador da aula 12 (12.7), e faça as duas buscas nela.
- `"\n"` dentro do texto quebra a linha num `<pre>` (é assim que saem as três linhas do resultado).

### Exemplo de execução

Com os dados iniciais, buscar `3`:

```
Nº 3 - Terça 01/12, Tarde (13h30 às 17h30) - Enfermagem - ENF05 - Prof. Juliana Alves
Busca linear: 3 comparação(ões)
Busca binária: 2 comparação(ões)
```

### Casos de teste

Restaure os dados iniciais (M4), abra o M9 e confira, **nesta ordem**:

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | Abrir a página | O select mostra as 4 reservas na ordem nº 2 (segunda, manhã), nº 3 (terça, tarde), nº 1 (quarta, noite), nº 4 (quinta, noite); a fila mostra `A lista de espera está vazia.` |
| 2 | **Desfazer** | `Não há reserva para desfazer.` (com os dados iniciais, a pilha está vazia) |
| 3 | Buscar `3` | A reserva da ENF05; linear 3, binária 2 (exemplo de execução) |
| 4 | Buscar `4` | A reserva da ELT03; linear 4, binária 3 |
| 5 | Buscar `9` | `Reserva não encontrada.` (e as comparações) |
| 6 | Buscar `abc` e buscar com o campo vazio | `Digite o número da reserva.` |
| 7 | No M7, peça a Informática na segunda de manhã para a Prof. Juliana (ADM10) e entre na lista de espera. No M9, aperte F5 | A fila mostra `1º - Prof. Juliana Alves - Informática, Segunda 30/11, Manhã (08h às 12h)` |
| 8 | Cancelar a reserva nº 2 e confirmar | `Reserva cancelada. A reserva passou para Prof. Juliana Alves (lista de espera).`; a fila fica vazia e a reserva nº 5 (Juliana) aparece no select |
| 9 | **Desfazer** e confirmar | `Reserva nº 5 desfeita.` (a última reserva criada foi a que veio da fila) |
| 10 | Abrir o M8 e apertar F5 | O calendário mostra o resultado de tudo isso |

### Guardar no repositório da turma

```bash
git add microprojetos/m9-cancelar-e-espera
git commit -m "feat: microprojeto M9 de cancelar e lista de espera"
git push
```

## 16.5 Revisão de código em dupla

Com o M7 e o M8 prontos (o M9 também, se deu tempo), troque de computador com a dupla do lado. Cada um lê o código do outro por **15 minutos**, com este checklist, e anota o que encontrou (sem mexer no código do colega).

| # | Pergunta | Sim/Não |
|---|---|---|
| 1 | Os microprojetos abrem sem erro vermelho no console (F12)? | |
| 2 | Os `id` do HTML entregue continuam os mesmos (nenhum foi trocado para "fazer funcionar")? | |
| 3 | Os nomes de variáveis e funções dizem o que guardam/fazem (`reservasDoHorario`, e não `x`)? | |
| 4 | Cada função faz **uma** tarefa? Alguma passou de ~30 linhas? | |
| 5 | O `.js` da seção **não** repete uma regra que já está no `regras.js` (laço procurando conflito, por exemplo)? | |
| 6 | Os valores dos `<select>` passam por `Number()` antes de comparar com um id? | |
| 7 | Toda alteração nos dados termina com `salvarDados()`? | |
| 8 | Na tela, só `textContent` (nenhum `innerHTML` com dados)? | |
| 9 | Os `addEventListener` estão todos juntos, no fim do arquivo? | |
| 10 | Há código comentado "morto" ou `console.log` de teste esquecido? | |
| 11 | As mensagens dizem **o que fazer** ("Escolha o professor.") e não só "Erro"? | |
| 12 | Cada microprojeto tem o seu commit, com uma mensagem que diz o que foi feito? | |

Como dar o retorno: comece por **uma coisa boa** do código, depois no máximo **três** sugestões, sempre apontando a linha. "Na linha 42, se a lista de turmas está vazia, aparece `Cannot read properties of null`" ajuda; "seu código está ruim" não ajuda ninguém.

## 16.6 CP6: o que precisa estar no GitHub

```
   microprojetos/
   ├── comum/dados.js, comum/regras.js .......... M0
   ├── m1-laboratorios/laboratorios.js ......... M1
   ├── m2-cursos/cursos.js ..................... M2
   ├── m3-importar/importar.js ................. M3
   ├── m4-exportar-e-restaurar/exportar.js ..... M4
   ├── m5-turmas/turmas.js ..................... M5
   ├── m6-professores/professores.js ........... M6
   ├── m7-nova-reserva/nova-reserva.js ......... M7
   ├── m8-calendario/calendario.js ............. M8
   └── m9-cancelar-e-espera/cancelar-e-espera.js M9
```

Cada microprojeto com o **seu** commit, e todos abrindo sem erro no console. Se o M9 não ficou pronto hoje, ele é a primeira tarefa da aula 17, antes da integração.

**Entregar o CP6 com um Pull Request:**

1. Faça o último `git push` na branch `<sua-pasta>/cp6`.
2. No GitHub, abra o repositório da turma. Clique em **Compare & pull request** (ou em **Pull requests** → **New pull request**).
3. Base: `main`. Compare: `<sua-pasta>/cp6`. Título: `CP6 - <seu nome>`. Clique em **Create pull request**.
4. Espere o GitHub Action terminar. Ele confere três coisas: o PR só mexe na **sua** pasta, todo `.js` passa no `node --check` (sem erro de sintaxe) e não há arquivo indevido. Se ficar vermelho, abra os detalhes, corrija, faça commit e `git push` **na mesma branch**: o PR atualiza sozinho.
5. O professor revisa e comenta no PR. Corrija na mesma branch, do mesmo jeito.
6. O professor faz o merge. Depois, traga as novidades: `git switch main` e `git pull`.

## 16.7 Extra opcional (para depois da integração)

A partir da aula 17, quem terminar a integração e os testes pode fazer **um extra**. O extra é **opcional**: ele não substitui nenhum item obrigatório. Faça no `app/` integrado (não nos microprojetos), porque os arquivos citados abaixo são os das telas finais (`regras.js`, `turmas.js`, `nova-reserva.js`, `calendario.js`, `tela.js`).

| Extra | O que faz | Onde mexe |
|---|---|---|
| A. Busca avançada | Ignora acentos ("administracao" acha "Administração") e combina 2 critérios | `regras.js` + `turmas.js` + HTML em `cadastros.html` |
| B. Turma em dois laboratórios | A mesma turma não pode estar em dois laboratórios no mesmo turno | `regras.js` (`motivoDaRecusa` e `atenderListaDeEspera`) |
| C. Professor em dois laboratórios | O mesmo professor não pode estar em dois laboratórios no mesmo turno | `regras.js` + `reservar()` do `nova-reserva.js` + `atenderListaDeEspera` |
| D. Reserva recorrente | A mesma reserva em vários dias de uma vez | `nova-reserva.js` + HTML em `index.html` |
| E. Resumo de ocupação | Mostra na agenda "4 de 80 horários ocupados (5%)" | `regras.js` + `atualizarCalendario()` do `calendario.js` + HTML em `index.html` |

Regra de ouro: **regra vai no `regras.js`; campo e botão vão no `.js` da seção**. Os nomes de função sugeridos abaixo ajudam o professor a achar o seu código; os `id` do HTML também.

**Antes de programar, responda às 4 perguntas** (num comentário no topo do arquivo em que vai mexer):

```
   1. DADO     →  Preciso guardar algo novo? Em que variável? Vem de um .csv?
   2. REGRA    →  Que função decide? Ela é nova ou muda uma que já existe?
   3. TELA     →  Que campos/botões entram? Em qual tela (.html) e em qual .js?
   4. SALVAR   →  O dado novo precisa ir para o localStorage?
```

### Extras B e C: ninguém está em dois lugares ao mesmo tempo

O conflito do sistema olha só o **laboratório**. Nos dados de exemplo, a `DSI02` tem reserva na Informática na quarta à noite, e nada impede de reservar a **mesma** `DSI02` na Segurança no trabalho, no **mesmo** horário.

**O que fazer:**

| Função nova (`regras.js`) | Devolve |
|---|---|
| `turmaOcupadaNoHorario(idTurma, dia, turno)` (extra B) | `true` se a turma já tem reserva nesse dia e turno, em **qualquer** laboratório |
| `professorOcupadoNoHorario(idProfessor, dia, turno)` (extra C) | O mesmo, para o professor |

- **B.** A regra entra na `motivoDaRecusa`, que já recebe a turma. A reserva é **recusada**, sem oferecer a lista de espera (o problema não é o laboratório). Mensagem: `A turma DSI02 já tem reserva em outro laboratório nesse horário.`.
- **C.** A `motivoDaRecusa` **não** recebe o professor. Por isso a conferência fica no `reservar()` do `nova-reserva.js`, depois do motivo e **antes** do `horarioLivre`. Mensagem: `Prof. Carla Mendes já tem reserva em outro laboratório nesse horário.`.
- **Atenção:** a lista de espera também precisa respeitar a regra. Senão, ao cancelar, o primeiro da fila assume o horário sem passar pelo formulário e fura a regra. Mude a condição da `atenderListaDeEspera`.

**Dica:** é a mesma busca linear das regras que você já tem, com **três** condições juntas (`&&`): mesma turma (ou professor), mesmo dia e mesmo turno.

**Casos de teste (dados iniciais):**

| Extra | Ação | Resultado esperado |
|---|---|---|
| B | Reservar a `DSI02` na Segurança no trabalho (25 lugares), quarta, noite | Recusada: `A turma DSI02 já tem reserva em outro laboratório nesse horário.` |
| B | Reservar a `DSI02` na Segurança no trabalho, quinta, noite | Confirmada (a DSI02 não tem reserva nesse horário) |
| B | Pôr a `DSI02` na fila da Informática, segunda, manhã; reservar a `DSI02` na Segurança, segunda, manhã; cancelar a reserva nº 2 | `Reserva cancelada.`, sem frase da fila: a DSI02 continua na fila |
| C | Prof. Carla Mendes, ELT03, Eletrotécnica, quarta, noite | Recusada: `Prof. Carla Mendes já tem reserva em outro laboratório nesse horário.` |
| C | Prof. Carla Mendes, ELT03, Eletrotécnica, quinta, manhã | Confirmada |

### Extra D: reserva recorrente

**O que fazer:** a mesma reserva (professor, turma, laboratório e turno do formulário "Nova reserva") em **vários dias** de uma vez. O campo Data é ignorado: os dias vêm de seis caixas de marcar. Cada dia passa pelas **mesmas** regras da reserva comum (`motivoDaRecusa`, `horarioLivre`, `adicionarReserva`). Um horário ocupado **não** vai para a lista de espera: ele só aparece como "ocupado".

HTML para o `index.html`, depois do `<p id="msg-reserva">`:

```html
<h3>Reserva recorrente</h3>
<p>Preencha o formulário acima (o campo Data é ignorado) e marque os dias:</p>
<p>
    <input type="checkbox" id="rec-dia-1"> <label for="rec-dia-1">Segunda</label>
    <input type="checkbox" id="rec-dia-2"> <label for="rec-dia-2">Terça</label>
    <input type="checkbox" id="rec-dia-3"> <label for="rec-dia-3">Quarta</label>
    <input type="checkbox" id="rec-dia-4"> <label for="rec-dia-4">Quinta</label>
    <input type="checkbox" id="rec-dia-5"> <label for="rec-dia-5">Sexta</label>
    <input type="checkbox" id="rec-dia-6"> <label for="rec-dia-6">Sábado</label>
</p>
<button type="button" id="btn-recorrente">Reservar nos dias marcados</button>
<pre id="resultado-recorrente"></pre>
```

Função sugerida: `reservarRecorrente()`, ligada ao `#btn-recorrente`. Uma caixa de marcar responde com `.checked` (`true` ou `false`).

**Regras e mensagens:**

1. Professor, turma ou laboratório não escolhido → as mesmas mensagens do `reservar()`.
2. Nenhum dia marcado → `Marque pelo menos um dia.` no `#msg-reserva`.
3. Para cada dia marcado, uma linha no `#resultado-recorrente`: `Segunda: reservado (nº 5)`, `Quarta: ocupado, não reservado` ou `Sábado: não reservado. ` + o motivo.
4. No fim: salva, atualiza a tela e mostra `Reserva recorrente concluída. Confira o resultado de cada dia.` no `#msg-reserva`.

**Por que um objeto novo a cada dia?** Se você fizesse `base.dia = dia; adicionarReserva(base);`, as reservas seriam **o mesmo objeto**: no fim, todas ficariam com o último dia marcado.

```
   reservas ──► [ r1 , r2 , r3 , base , base ]
                                  ▲      ▲
                                  └──────┴── a mesma caixa, duas setas até ela
```

Pense também no **Desfazer**: ele desfaz só a última reserva criada, ou seja, só um dos dias. Anote a sua decisão no README.

**Casos de teste (dados iniciais):**

| Ação | Resultado esperado |
|---|---|
| DSI02, Informática, noite; marcar segunda, quarta, sexta e sábado | `Segunda: reservado (nº 5)`, `Quarta: ocupado, não reservado`, `Sexta: reservado (nº 6)`, `Sábado: não reservado. No sábado, só o turno da manhã.` |
| Nenhum dia marcado | `Marque pelo menos um dia.` |
| Depois do primeiro caso, abrir o calendário | A DSI02 aparece na segunda e na sexta à noite, cada uma com o seu dia |

### Extra A: busca avançada de turmas

**O que fazer:** na seção de turmas (`cadastros.html`), uma busca com **dois** critérios ao mesmo tempo: parte do **nome do curso**, sem diferença de acentos e de maiúsculas, **e** turmas que cabem em um número de lugares.

HTML para o `cadastros.html`, na seção de turmas, antes do `<p id="msg-turmas">`:

```html
<h3>Busca avançada</h3>
<p>
    <label for="av-curso">Parte do nome do curso</label> <input id="av-curso">
    <label for="av-lugares">Lugares no laboratório</label> <input id="av-lugares" inputmode="numeric">
    <button type="button" id="btn-busca-avancada">Buscar</button>
</p>
```

| Função sugerida | Onde | O que faz |
|---|---|---|
| `semAcentos(texto)` | `regras.js` | Devolve o texto em minúsculas e sem acentos: `"Administração"` → `"administracao"` |
| `buscaAvancadaDeTurmas()` | `turmas.js` | Lê os dois campos e mostra no `#lista-turmas` as turmas que passam nos **dois** critérios |

**Regras e mensagens:**

1. Lugares em branco = qualquer tamanho de turma (até `MAXIMO_DE_ALUNOS`).
2. Lugares que não são número → `Os lugares devem ser um número.` no `#msg-turmas`.
3. Turma de curso que não existe (sobra de um `.csv`) não quebra a busca: ela só não aparece.
4. No `#msg-turmas`: `Busca: curso com "administracao" e até 25 alunos`. Nenhuma turma → `Nenhuma turma encontrada.` na lista.

**Por que os acentos atrapalham?** `"administração".includes("administracao")` é `false`: para o computador, `ç` e `c` são letras diferentes. Uma saída é ter duas strings em que a letra acentuada e a letra sem acento estão na **mesma posição**:

```javascript
const COM_ACENTO = "áàâãäéèêëíìîïóòôõöúùûüç";
const SEM_ACENTO = "aaaaaeeeeiiiiooooouuuuc";
```

As duas strings precisam ter **o mesmo tamanho** (23 letras): se faltar uma, todas as trocas depois dela saem erradas. O `indexOf` diz a posição de uma letra numa string.

**Casos de teste (dados iniciais):**

| Curso | Lugares | Resultado esperado |
|---|---|---|
| `administracao` | `25` | `ADM10` (25), `ADM12` (22) e `ADM13` (18) |
| `ADMINISTRAÇÃO` | (vazio) | As 5 turmas de ADM |
| `seguranca` | `20` | `Nenhuma turma encontrada.` (a SEG04 tem 26 alunos) |
| `adm` | `abc` | `Os lugares devem ser um número.` |

### Extra E: resumo de ocupação

**O que fazer:** abaixo da tabela da agenda, a frase `4 de 80 horários ocupados (5%)`, atualizada a cada reserva, cancelamento ou desfazer.

HTML para o `index.html`, logo depois da `</table>`: `<p id="resumo"></p>`.

| Função sugerida | Onde | Devolve |
|---|---|---|
| `horariosDaSemana()` | `regras.js` | Quantos horários **um** laboratório tem na semana |
| `resumoDeOcupacao()` | `regras.js` | A frase do resumo |

A `atualizarCalendario()` do `calendario.js` mostra a frase no `#resumo`.

**Regras:**

1. Um laboratório tem **16 horários** na semana (5 dias × 3 turnos + a manhã de sábado). Não escreva `16` no código (um **número mágico**): **conte** com um laço aninhado por dias e turnos e a própria regra do sábado (`turnoPermitido`). Se a regra mudar, a conta muda junto.
2. Total = horários de um laboratório × número de laboratórios. Percentual sem casas decimais (`toFixed(0)`).
3. Sem laboratórios, o total é 0 e a divisão daria `NaN`. Nesse caso, a frase é `Nenhum laboratório cadastrado.`.

**Casos de teste:**

| Situação | Resultado esperado |
|---|---|
| Dados iniciais (4 reservas, 5 laboratórios) | `4 de 80 horários ocupados (5%)` |
| Mais uma reserva | `5 de 80 horários ocupados (6%)` |
| Nenhum laboratório: no console (F12), `laboratorios.splice(0)` e depois `resumoDeOcupacao()` (sem salvar; o F5 traz os dados de volta) | `Nenhum laboratório cadastrado.` |

Teste o extra com 3 casos (normal, limite e inválido), acrescente os testes no `TESTES.md` (aula 17) e explique o extra no README.

## 16.8 Erros comuns

| Sintoma | Causa |
|---|---|
| O select de turmas não muda ao trocar o curso | Faltou o `addEventListener("change", preencherTurmas)` no `#res-curso`, ou foi usado `"click"` |
| O select de turmas mostra as turmas de **todos** os cursos | Faltou o `Number()` no valor do curso: `turmasDoCurso("3")` compara `3 === "3"`, que é `false`; ou foi usado `turmas` em vez de `turmasDoCurso` |
| Depois de reservar, todos os selects voltam para a primeira opção | Faltou a `voltarParaEscolha` (ou o `anterior` foi lido **depois** de apagar o select) |
| Dias e turnos aparecem repetidos a cada reserva | A `preencherDiasETurnos` foi posta dentro da `atualizarNovaReserva`; ela roda uma vez só |
| A reserva é feita, mas o horário continua "livre" para a próxima | Fez `reservas.push` direto em vez de `adicionarReserva` (o Set `horariosOcupados` não foi atualizado) |
| Sábado à noite aceito | O `if (motivo !== "")` não tem `return` |
| O comprovante sai como `...-CARLA MENDES.txt` | Faltou o `split(" ").join("")` |
| O calendário ganha uma linha a mais a cada atualização | Faltou o `linha.textContent = ""` antes de desenhar |
| O calendário mostra a reserva no dia seguinte | Faltou o `- 1` em `calendario[dia - 1][turno - 1]` |
| Ao cancelar, a fila não anda | Faltou chamar a `atenderListaDeEspera()` depois da `removerReserva` |
| Busca binária "não encontra" uma reserva que existe | A lista não estava ordenada por id; ordene a cópia antes de buscar |
| A fila feita no M7 não aparece no M9 | A aba do M9 estava aberta antes; aperte F5 |

## 16.9 Exercícios em aula

1. **Teste de mesa da `voltarParaEscolha`.** Um select tem as opções de valor `"1"`, `"2"` e `"3"`, e o `valorAnterior` é `"5"`. Quanto vale o `selectedIndex` depois da primeira linha? E no fim?
2. **Matriz.** Com os dados iniciais, o que tem em `montarCalendario()[2][2]`? E em `montarCalendario()[5][1]`? Por que a célula do sábado à tarde mostra `fechado`, e não `livre`?
3. **Busca binária à mão.** Com as reservas de id `[1, 2, 3, 4]`, faça o teste de mesa da busca do nº `4`: valores de `inicio`, `fim` e `meio` em cada volta e o total de comparações.
4. **Pilha.** Com os dados iniciais, faça duas reservas no M7 (nº 5 e nº 6). No M9, desfaça duas vezes. Quais reservas saem, e em que ordem? Por que isso é uma pilha?
5. **(Projeto) M8.** Mostre no `#semana` também o número de reservas: "Reservas para a semana de 30/11 a 05/12 (4 reservas)".
6. **(Projeto) M9.** Quando não houver nenhuma reserva, o select de cancelar mostra a opção `(nenhuma reserva)`, como o `(nenhuma turma neste curso)` do M7.

## 16.10 Desafio para a próxima aula

**O mapa das funções repetidas.** Na aula 17 você vai juntar todos os `.js` das seções nas 3 telas. Prepare-se: no VS Code, aperte `Ctrl+Shift+F` (procurar em todos os arquivos), procure cada nome abaixo e preencha a tabela com os arquivos em que a função aparece.

| Função | Em quais `.js` ela aparece? |
|---|---|
| `function mostrarMensagem` | |
| `function adicionarOpcao` | |
| `function textoDoHorario` | |
| `function textoDaReserva` | |
| `function atualizarTela` | |

Traga a tabela na aula 17 (no caderno ou num arquivo `integracao.md` na sua pasta). Se o M9 não ficou pronto, termine-o também.

## 16.11 Resumo

- M7: seis selects; o `"change"` do curso enche de novo as turmas (`turmasDoCurso`); a `voltarParaEscolha` mantém o que estava escolhido; `motivoDaRecusa` para o que não tem conserto, `horarioLivre` + `confirm` para a lista de espera; comprovante com `nomeDoComprovante` + `baixarArquivo`;
- M8: a matriz `montarCalendario()` vira `<table>` com laço aninhado (turno fora, dia dentro), `createElement`, `appendChild` e `textContent`; `fechado` vem antes de `livre`;
- M9: cancelar → a **fila** anda (`atenderListaDeEspera`); desfazer → a **pilha** (`historico`); busca linear × binária numa cópia ordenada por id;
- O `.js` da seção só lê, chama a regra e mostra; as regras estão no `regras.js` desde o M0;
- CP6: M0 a M9 prontos, cada um com commit, entregues por Pull Request da branch `<sua-pasta>/cp6` para a `main`;
- Os extras são **opcionais** e ficam para depois da integração.
