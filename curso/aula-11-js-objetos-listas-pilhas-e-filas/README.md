**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-10-js-arrays-e-funcoes/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-12-js-matrizes-busca-e-ordenacao/README.md)

---

# AULA 11 — JS: objetos, listas, pilhas e filas

## Objetivos da aula

- Juntar várias informações de uma mesma coisa num **objeto** (`{ nome: "Ana", nota: 8.5 }`);
- Ler e alterar propriedades com **ponto** (`aluno.nome`) e com **colchetes** (`aluno[campo]`);
- Guardar uma lista de objetos num **array de objetos** e percorrê-la com `for`;
- Conhecer três **estruturas de dados**: **lista** (inserir, remover, buscar), **pilha** (o último que entra sai primeiro) e **fila** (o primeiro que entra sai primeiro);
- No projeto: cursos, turmas, professores, laboratórios e reservas como objetos; CRUD de turmas e de professores; exclusão bloqueada por vínculo; nova reserva com conflito, capacidade e regra do sábado; lista de espera (fila) e desfazer (pilha). **CP4.**

## 11.1 O problema: arrays paralelos

No CP3 (aula 10), cada informação do curso morava num array separado:

```javascript
let idsDosCursos    = [1,               2,     3];
let siglasDosCursos = ["ADM",           "BCV", "DSI"];
let nomesDosCursos  = ["Administração", "BCV", "Desenvolvimento de sistemas"];
```

A posição `2` de todos os arrays descreve o mesmo curso (o DSI). Funciona, mas cada operação precisa lembrar de **todos** os arrays. Para excluir o DSI, são três `splice`. Se você esquecer um, os dados "escorregam": a sigla de um curso passa a andar com o nome de outro, e ninguém avisa.

E o problema cresce: hoje chegam as **turmas** (nome, curso, alunos), os **professores** e as **reservas** (professor, turma, laboratório, dia, turno). Com arrays paralelos, a reserva sozinha precisaria de seis arrays.

```
   ANTES (arrays paralelos)                     DEPOIS (lista de objetos)

   idsDosCursos    [ 1   | 2   | 3   ]          cursos
   siglasDosCursos [ ADM | BCV | DSI ]           [0] ──► { id: 1, sigla: "ADM", nome: "Administração" }
   nomesDosCursos  [ Adm | BCV | Des ]           [1] ──► { id: 2, sigla: "BCV", nome: "BCV" }
                                                 [2] ──► { id: 3, sigla: "DSI", nome: "Desenvolvimento de sistemas" }
   excluir = 3 splices                           excluir = 1 splice
```

A solução é guardar **um pacote por curso**. Esse pacote é o **objeto**.

## 11.2 Objeto: um pacote com etiquetas

Um objeto é escrito entre chaves. Dentro, cada informação tem uma **etiqueta** (o nome da propriedade), dois-pontos e o **valor**. As propriedades são separadas por vírgula.

```javascript
let aluno = { nome: "Ana", nota: 8.5, turma: "DSW-1A" };
```

```
            aluno
   ┌──────────┬──────────┐
   │ etiqueta │ valor    │
   ├──────────┼──────────┤
   │ nome     │ "Ana"    │
   │ nota     │ 8.5      │
   │ turma    │ "DSW-1A" │
   └──────────┴──────────┘
```

Compare com o array: no array, o valor é encontrado pela **posição** (`lista[0]`); no objeto, pelo **nome** (`aluno.nome`). Ninguém precisa decorar que "a nota é a posição 1".

```javascript
console.log(aluno.nome);       // Ana
aluno.nota = 9;                // altera
aluno.situacao = "Aprovada";   // cria uma propriedade nova
console.log(aluno.email);      // undefined: essa etiqueta não existe
```

O `undefined` é o jeito do JavaScript dizer "não tem nada com esse nome". Ele não dá erro, então um nome digitado errado (`aluno.nomee`) passa despercebido. Atenção redobrada na digitação.

## 11.3 Ponto ou colchetes?

Existem dois jeitos de acessar uma propriedade, e eles fazem a mesma coisa:

```javascript
aluno.nome        // com ponto: o nome está ESCRITO no código
aluno["nome"]     // com colchetes: o nome é um TEXTO
```

Os colchetes parecem inúteis até o nome da propriedade estar **dentro de uma variável**:

```javascript
let campos = ["nome", "nota", "turma"];
for (let i = 0; i < campos.length; i++) {
    let campo = campos[i];
    console.log(campo + ": " + aluno[campo]);   // aluno["nome"], depois aluno["nota"]...
}
// nome: Ana
// nota: 9
// turma: DSW-1A
```

Leia `aluno[campo]` como "a propriedade de `aluno` cujo nome está guardado em `campo`". **Cuidado:** `aluno.campo` procura uma propriedade chamada literalmente `"campo"`, que não existe (`undefined`). Guarde essa ideia, `objeto[campo]`: ela é o coração da leitura e da geração de `.csv` na aula 14 (`lerCsv` usa o cabeçalho do arquivo como nome dos campos).

## 11.4 Array de objetos

Um array pode guardar objetos. Cada posição é um pacote completo:

```javascript
let contatos = [
    { nome: "Bruno", telefone: "99999-1111" },
    { nome: "Carla", telefone: "99999-2222" },
    { nome: "Diego", telefone: "99999-3333" }
];

console.log(contatos[1].nome);   // Carla
```

Leia `contatos[1].nome` em dois passos: `contatos[1]` é o objeto da Carla; `.nome` pega o nome dele. Percorrer é o mesmo `for` da aula 10:

```javascript
for (let i = 0; i < contatos.length; i++) {
    console.log((i + 1) + ". " + contatos[i].nome + " - " + contatos[i].telefone);
}
```

**A variável aponta para o mesmo objeto.** Quando você guarda um objeto da lista numa variável, não está fazendo uma cópia: a variável é **outra etiqueta para o mesmo pacote**.

```javascript
let carla = contatos[1];
carla.telefone = "98888-0000";
console.log(contatos[1].telefone);   // 98888-0000  ← a lista mudou junto
```

```
   contatos[1] ──┐
                 ├──► { nome: "Carla", telefone: "98888-0000" }
   carla ────────┘
```

É isso que faz o "alterar curso" funcionar: a função pega o objeto escolhido (`let curso = cursos[posicao];`) e muda as propriedades dele direto na lista.

O exemplo completo está em [`exemplos/objetos-e-lista-de-contatos.js`](exemplos/objetos-e-lista-de-contatos.js).

## 11.5 Estruturas de dados: lista, pilha e fila

Uma **estrutura de dados** é um jeito combinado de guardar e usar um grupo de valores. As três de hoje usam o **mesmo** array do JavaScript. O que muda é a **regra de entrada e saída**.

### Lista: entra e sai de qualquer lugar

```javascript
contatos.push({ nome: "Elisa", telefone: "99999-4444" });   // inserir no fim
contatos.splice(0, 1);                                       // remover a posição 0

function buscarContato(nome) {                               // buscar
    for (let i = 0; i < contatos.length; i++) {
        if (contatos[i].nome === nome) {
            return contatos[i];
        }
    }
    return null;   // null = "não encontrei"
}
```

A função devolve o **objeto inteiro** (ou `null`). Quem chamou decide o que fazer com ele: mostrar, alterar ou remover.

### Pilha (LIFO): o último que entra é o primeiro que sai

Pense numa **pilha de pratos**: você coloca no topo e tira do topo. O nome técnico é **LIFO** (*Last In, First Out*). Em JavaScript: `push` empilha no fim (o topo) e `pop` tira do fim.

```
   push("A")     push("B")     push("C")     pop() → "C"    pop() → "B"
                               ┌─────┐
                 ┌─────┐       │  C  │ ← topo
   ┌─────┐       │  B  │       │  B  │       ┌─────┐
   │  A  │       │  A  │       │  A  │       │  B  │       ┌─────┐
   └─────┘       └─────┘       └─────┘       │  A  │       │  A  │
                                             └─────┘       └─────┘
```

O exemplo clássico é o **desfazer** (Ctrl+Z) do editor de texto. Antes de cada mudança, o editor empilha como o texto estava; o desfazer tira do topo, ou seja, volta a **mudança mais recente**:

```javascript
let texto = "";
let historico = [];   // PILHA

function digitar(palavra) {
    historico.push(texto);     // guarda o estado antigo no topo
    texto = texto + palavra;
}

function desfazer() {
    if (historico.length === 0) {
        console.log("Nada para desfazer.");
        return;
    }
    texto = historico.pop();   // volta ao estado do topo
}
```

Rode [`exemplos/pilha-desfazer.js`](exemplos/pilha-desfazer.js) e acompanhe a pilha crescendo a cada `digitar` e encolhendo a cada `desfazer`.

Outros exemplos de pilha: o botão "voltar" do navegador e a pilha de chamadas de funções.

### Fila (FIFO): o primeiro que entra é o primeiro que sai

Pense na **fila do banco**: quem chega vai para o fim; quem é atendido sai do começo. O nome técnico é **FIFO** (*First In, First Out*). Em JavaScript: `push` entra no fim e **`shift`** tira do **começo** (e devolve o item tirado).

```
   começo                          fim
     ▼                              ▼
   ┌───────┬───────┬───────┐
   │  Ana  │ Bruno │ Carla │  ◄── push("Diego") entra aqui
   └───────┴───────┴───────┘
     │
     └──► shift() → "Ana" sai daqui (foi a primeira a chegar)
```

O exemplo clássico é a **fila de impressão** do laboratório:

```javascript
let filaDeImpressao = [];

function enviarParaImprimir(aluno, arquivo) {
    filaDeImpressao.push({ aluno: aluno, arquivo: arquivo });   // entra no FIM
}

function imprimirProximo() {
    if (filaDeImpressao.length === 0) {
        console.log("A fila está vazia.");
        return;
    }
    let documento = filaDeImpressao.shift();                    // sai do COMEÇO
    console.log("Imprimindo " + documento.arquivo + " de " + documento.aluno);
}
```

Veja o exemplo completo em [`exemplos/fila-impressao.js`](exemplos/fila-impressao.js).

### Resumo das três

```
   ESTRUTURA   ENTRA          SAI                   EXEMPLO
   lista       push (fim)     splice (qualquer)     contatos, cursos, turmas
   pilha       push (topo)    pop (topo)            desfazer, voltar do navegador
   fila        push (fim)     shift (começo)        banco, impressão, lista de espera
```

No VisualG (aula 6), você desenhou pilha e fila no quadro com um vetor e uma variável de controle. Aqui o array do JavaScript cresce e encolhe sozinho, e o `pop` e o `shift` fazem o trabalho.

## 11.6 Projeto da disciplina: a entrega de hoje (CP4)

**Hoje:** o mesmo `alunos/<sua-pasta>/prompt/script.js` do CP3, agora na branch `<sua-pasta>/cp4` (criada a partir da `main`, depois do merge do CP3). Os arrays paralelos viram **listas de objetos**, e o sistema ganha turmas, professores, reservas, lista de espera e desfazer. Faça um commit a cada parte que funcionar.

### Os dados iniciais

Troque os arrays do CP3 por **cinco** listas de objetos com estes dados. Os nomes das listas e das propriedades são **obrigatórios**: eles voltam iguais na aula 13 (`dados.js`) e no app final.

**`laboratorios`** (`id`, `nome`, `capacidade`). Laboratórios são espaços físicos: o sistema só mostra, não cadastra.

| id | nome | capacidade |
|---|---|---|
| 1 | Eletrotécnica | 20 |
| 2 | Informática | 30 |
| 3 | Radiologia | 15 |
| 4 | Segurança no trabalho | 25 |
| 5 | Enfermagem | 20 |

**`cursos`** (`id`, `sigla`, `nome`): os 10 cursos do CP3, na mesma ordem, com `id` de 1 a 10 (1 ADM, 2 BCV, 3 DSI, 4 EIC, 5 ELP, 6 ELT, 7 ENF, 8 FLB, 9 RAD, 10 SEG).

**`turmas`** (`id`, `nome`, `curso`, `alunos`). O campo `curso` guarda o **id** do curso:

| id | nome | curso | alunos |
|---|---|---|---|
| 1 | ADM09 | 1 | 28 |
| 2 | ADM10 | 1 | 25 |
| 3 | ADM11 | 1 | 30 |
| 4 | ADM12 | 1 | 22 |
| 5 | ADM13 | 1 | 18 |
| 6 | DSI02 | 3 | 24 |
| 7 | ELT03 | 6 | 20 |
| 8 | ENF05 | 7 | 18 |
| 9 | RAD02 | 9 | 12 |
| 10 | SEG04 | 10 | 26 |

**`professores`** (`id`, `nome`): 1 Carla Mendes, 2 Rafael Costa, 3 Juliana Alves, 4 Marcos Pereira.

**`reservas`** (`id`, `professor`, `turma`, `laboratorio`, `dia`, `turno`). Dia de 1 a 6 (segunda a sábado); turno 1 manhã, 2 tarde, 3 noite:

| id | professor | turma | laboratorio | dia | turno |
|---|---|---|---|---|---|
| 1 | 1 | 6 | 2 | 3 | 3 |
| 2 | 2 | 1 | 2 | 1 | 1 |
| 3 | 3 | 8 | 5 | 2 | 2 |
| 4 | 4 | 7 | 1 | 4 | 3 |

Leia a reserva 1 assim: "a professora 1 (Carla) reservou para a turma 6 (DSI02) o laboratório 2 (Informática) na quarta (dia 3), à noite (turno 3)". Os campos `curso`, `professor`, `turma` e `laboratorio` guardam o **id**, nunca o nome. A reserva guarda a **turma**, não o curso: o curso é descoberto pela turma. E o número de alunos fica na **turma**, não é digitado a cada reserva. Guardar cada informação **num lugar só** é a ideia de **normalização**, que você vai ver em Banco de Dados.

No topo do arquivo ficam as constantes (o app da escola só reserva **turno inteiro**, de 4 horas), um contador de id para cada lista e as duas estruturas novas:

```javascript
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const TURNOS = ["Manhã", "Tarde", "Noite"];
const HORARIOS = ["08h às 12h", "13h30 às 17h30", "18h30 às 22h30"];
const SABADO = 6;
const MANHA = 1;
const MAXIMO_DE_ALUNOS = 60;

let proximoIdCurso = 11;
let proximoIdTurma = 11;
let proximoIdProfessor = 5;
let proximoIdReserva = 5;

let listaDeEspera = [];   // FILA
let historico = [];       // PILHA: ids das reservas feitas
```

### O que o programa faz

1. **Menu principal:** 1 Nova reserva, 2 Cancelar reserva, 3 Desfazer última reserva, 4 Ver reservas, 5 Lista de espera (o desafio 11.9), 6 Cursos, 7 Turmas, 8 Professores, 9 Laboratórios, 10 Sair. Opção inválida: "Digite apenas números." ou "Opção inválida. Escolha de 1 a 10.". Cancelar no menu vale como Sair ("Até logo!").
2. **Submenus:** Cursos (1 Cadastrar, 2 Listar, 3 Buscar, 4 Alterar, 5 Excluir, 6 Voltar), Turmas (1 Cadastrar, 2 Listar, 3 Alterar, 4 Excluir, 5 Voltar) e Professores (1 Cadastrar, 2 Listar, 3 Buscar, 4 Alterar, 5 Excluir, 6 Voltar). No submenu, Cancelar vale como Voltar.
3. **Escolher da lista:** toda escolha (curso, turma, professor, laboratório, dia, turno, reserva) mostra uma **lista numerada** e aceita só um número da lista. Cancelar em qualquer pergunta volta ao menu **sem gravar nada**.
4. **Cursos:** o mesmo CRUD do CP3, agora com objetos. A sigla tem de 2 a 4 letras (a `siglaValida` do desafio da aula 10), é guardada em maiúsculas e não pode repetir. Um curso **com turmas** não pode ser excluído: "O curso ADM tem turmas e não pode ser excluído.".
5. **Turmas:** o curso é escolhido da lista numerada. O nome é obrigatório, guardado em maiúsculas e não pode repetir ("A turma ADM09 já existe."). O número de alunos vai de 1 a 60 ("O número de alunos deve ser de 1 a 60."). No alterar, em branco mantém o valor atual, e a turma precisa continuar cabendo nos laboratórios que já reservou ("Com 35 alunos, a turma não cabe em um laboratório que ela já reservou."). Uma turma **com reserva** não pode ser excluída ("A turma DSI02 tem reservas e não pode ser excluída.").
6. **Professores:** nome completo, com pelo menos duas palavras ("Digite o nome completo (nome e sobrenome)."). A busca é por parte do nome, como a busca de cursos. Um professor **com reserva** não pode ser excluído ("Prof. Carla Mendes tem reservas e não pode ser excluído.").
7. **Nova reserva:** pergunta na ordem do app da escola: professor → curso → turma → laboratório → dia → turno. Depois de escolher o curso, só aparecem as turmas **daquele** curso; se ele não tem turmas: "O curso BCV não tem turmas cadastradas.". As regras, nesta ordem:
   - a turma não cabe: "A turma não cabe: DSI02 tem 24 alunos e Radiologia tem 15 lugares.";
   - sábado à tarde ou à noite: "No sábado, só o turno da manhã.";
   - horário livre: grava e mostra "Reserva confirmada!" com o texto da reserva;
   - horário ocupado (**conflito** = mesmo laboratório, mesmo dia e mesmo turno): pergunta com `confirm` "Horário ocupado. Entrar na lista de espera?". Se sim, o pedido entra no **fim** da fila: "Você é o 1º da lista de espera.".
8. **Cancelar reserva:** lista numerada das reservas, `confirm` e remoção ("Reserva cancelada com sucesso."). Sem reservas: "Nenhuma reserva para cancelar.". Depois de cancelar, a **lista de espera** é atendida.
9. **Lista de espera (FILA):** quando um horário fica livre, o **primeiro da fila que quer aquele horário** vira reserva: "Lista de espera: a reserva passou para Prof. Carla Mendes.". Os outros continuam esperando, na mesma ordem.
10. **Desfazer última reserva (PILHA):** desfaz a reserva **mais recente** (com `confirm`): "Reserva desfeita.". Se a pessoa desistir no `confirm`, nada muda e a reserva continua sendo a próxima a desfazer. Se ela já tinha sido cancelada: "Essa reserva já tinha sido cancelada.". Sem nada para desfazer: "Não há reserva para desfazer.". Depois de desfazer, a lista de espera é atendida.
11. **Ver reservas:** "RESERVAS DA SEMANA" e uma reserva por linha. Sem reservas: "Nenhuma reserva na semana.".

O texto de uma reserva tem este formato:

```
Nº 1 - Quarta, Noite (18h30 às 22h30) - Informática - DSI02 - Prof. Carla Mendes
```

### Funções que o seu código precisa ter

O nome, os parâmetros e o que a função devolve são **obrigatórios**: o CP5 (aula 12), o `regras.js` (aula 13) e o app final usam estas funções com o mesmo nome. Você pode criar outras funções de ajuda.

**Perguntas e buscas**

| Função | Recebe | Devolve / faz |
|---|---|---|
| `somenteDigitos(texto)`, `estaNaFaixa(numero, minimo, maximo)` | (iguais ao CP3) | `true` ou `false` |
| `siglaValida(sigla)` | um texto | `true` se tem de 2 a 4 letras, sem número nem acento (desafio da aula 10) |
| `nomeCompleto(nome)` | um texto | `true` se tem pelo menos duas palavras (`"Carla  Mendes"`, com dois espaços, também vale) |
| `buscarPorId(lista, id)` | qualquer lista de objetos com `id` e um número | o **objeto** com aquele `id`, ou `null` |
| `escolherNaLista(pergunta, textoDaLista, quantidade)` | a pergunta, o texto da lista numerada e o tamanho da lista | a **posição** escolhida (0 = o item 1), ou `-1` se cancelar |

**Textos e listas numeradas** (só montam e devolvem texto; não mostram nada)

| Função | Devolve |
|---|---|
| `textoDoLaboratorio(laboratorio)` | `"Informática - 30 lugares"` |
| `textoDoCurso(curso)` | `"ADM - Administração"` |
| `textoDaTurma(turma)` | `"ADM09 (ADM) - 28 alunos"` |
| `textoDoHorario(dia, turno)` | `"Quarta, Noite (18h30 às 22h30)"` |
| `textoDaReserva(reserva)` | a linha do exemplo acima |
| `listaDeLaboratorios()`, `listaDeCursos()`, `listaDeProfessores()`, `listaDeReservas()`, `listaDeDias()`, `listaDeTurnos()` | a lista numerada, uma linha por item: `"1. ADM - Administração"` |
| `listaDeTurmas(lista)` | a lista numerada **da lista recebida** (na reserva, só as turmas de um curso) |

**Regras de cadastro e de vínculo**

| Função | Recebe | Devolve |
|---|---|---|
| `siglaJaExiste(sigla, idIgnorado)` | a sigla e o id do curso que está sendo alterado (`0` no cadastro) | `true` se outro curso já tem a sigla (sem diferenciar maiúsculas) |
| `turmaJaExiste(nome, idIgnorado)` | o nome e o id da turma alterada (`0` no cadastro) | `true` se outra turma já tem o nome |
| `cursoTemTurma(idCurso)` | o id do curso | `true` se alguma turma é desse curso |
| `turmaTemReserva(idTurma)` | o id da turma | `true` se alguma reserva é dessa turma |
| `professorTemReserva(idProfessor)` | o id do professor | `true` se alguma reserva é desse professor |
| `turmaCabeNasReservas(idTurma, alunos)` | o id da turma e o novo número de alunos | `true` se a turma cabe em **todos** os laboratórios que já reservou |
| `turmasDoCurso(idCurso)` | o id do curso | uma **lista nova** só com as turmas desse curso |

**Regras da reserva, fila e pilha**

| Função | Recebe | Devolve / faz |
|---|---|---|
| `turnoPermitido(dia, turno)` | dois números | `false` só no sábado à tarde ou à noite (a mesma regra da aula 7) |
| `turmaCabe(turma, laboratorio)` | dois **objetos** | `true` se os alunos da turma cabem no laboratório |
| `horarioLivre(idLaboratorio, dia, turno)` | três números | `true` se nenhuma reserva tem o mesmo laboratório, dia e turno |
| `adicionarReserva(pedido)` | o objeto do pedido (com `id: 0`) | dá o próximo id ao pedido, grava em `reservas` e empilha o id no `historico` |
| `atenderListaDeEspera()` | nada | passa para `reservas` o primeiro pedido da fila cujo horário está livre (com o aviso) |
| `novaReserva()`, `cancelarReserva()`, `desfazerUltimaReserva()`, `verReservas()` | nada | as opções 1 a 4 do menu |
| `menuCursos()`, `menuTurmas()`, `menuProfessores()`, `menuPrincipal()` | nada | os menus. A última linha do arquivo chama `menuPrincipal();` |

Toda reserva nova passa pela `adicionarReserva`, inclusive a que sai da lista de espera. O pedido nasce com `id: 0`: o id de verdade só é dado quando ele vira reserva.

### Dicas (sem a resposta)

- `buscarPorId` é a `buscarContato` do 11.5, comparando o `id` em vez do nome.
- `escolherNaLista` é o `escolherCurso` do CP3. O que mudava de uma escolha para a outra vira parâmetro (aula 10).
- `turmasDoCurso` é o padrão "filtrar": começa com uma lista vazia e faz `push` das turmas que servem.
- `turnoPermitido` cabe numa linha, como na aula 7: "não é sábado **ou** é de manhã".
- Para ler uma reserva em texto, troque cada id pelo objeto com `buscarPorId` (11.4: `buscarPorId(turmas, reserva.turma).nome`).
- Na `nomeCompleto`, o `split(" ")` quebra o texto nos espaços: `"Carla  Mendes"` vira `["Carla", "", "Mendes"]`. Conte só as partes que não são vazias.
- A fila guarda pedidos de **vários** horários. Por isso, o `shift` não serve: percorra a fila do começo e tire com `splice` o primeiro pedido que couber. A ordem de chegada continua valendo:

```
   fila: [ Rafael: Informática, seg, manhã | Juliana: Enfermagem, ter, tarde | Carla: Informática, seg, manhã ]
   cancelou: Informática, segunda, manhã
   percorre: Rafael cabe? SIM → sai da fila e vira reserva (Carla continua esperando)
```

- O `historico` guarda **ids**. Desfazer é um `pop`; se a pessoa desistir no `confirm`, devolva o id ao topo com `push`.
- As leituras de texto continuam **no formato do CP3** (`do...while` + `cancelou`), uma cópia para cada pergunta. Sim, vai ficar repetido. Guarde a sensação: ela abre a aula 12.

### Exemplo de execução

Uma reserva que entra na lista de espera e depois assume o horário (cada linha é um `prompt`, `confirm` ou `alert`):

```
Menu → 1 (Nova reserva)
Professor:     1. Carla Mendes ... 4. Marcos Pereira        → 1
Curso:         1. ADM - Administração ... 10. SEG - ...      → 3
Turma:         1. DSI02 (DSI) - 24 alunos                   → 1
Laboratório:   1. Eletrotécnica - 20 lugares ...            → 2
Dia:           1. Segunda ... 6. Sábado                     → 3
Turno:         1. Manhã (08h às 12h) ... 3. Noite (...)     → 3
confirm: Horário ocupado. Entrar na lista de espera?        → OK
alert:   Você é o 1º da lista de espera.

Menu → 2 (Cancelar reserva)
Qual reserva deseja cancelar?
  1. Nº 1 - Quarta, Noite (18h30 às 22h30) - Informática - DSI02 - Prof. Carla Mendes
  2. Nº 2 - Segunda, Manhã (08h às 12h) - Informática - ADM09 - Prof. Rafael Costa
  ...                                                       → 1
confirm: Cancelar esta reserva? (Nº 1 ...)                  → OK
alert:   Reserva cancelada com sucesso.
alert:   Lista de espera: a reserva passou para Prof. Carla Mendes.

Menu → 4 (Ver reservas): a reserva Nº 1 sumiu e apareceu a Nº 5, da Carla, na quarta à noite.
```

### Casos de teste

Comece **cada linha** com os dados iniciais (recarregue a página com F5).

| Ação | Resultado esperado |
|---|---|
| Menu: `abc`, depois `11` | "Digite apenas números."; "Opção inválida. Escolha de 1 a 10." |
| Desfazer última reserva, logo no início | "Não há reserva para desfazer." |
| Cursos → Excluir → 1 (ADM) | "O curso ADM tem turmas e não pode ser excluído." |
| Cursos → Excluir → 2 (BCV) → OK | "Curso excluído com sucesso." (o BCV não tem turmas) |
| Turmas → Cadastrar → curso 1 → nome `adm09` | "A turma ADM09 já existe." e pergunta de novo |
| ... nome `adm14` → alunos `70`, depois `20` | "O número de alunos deve ser de 1 a 60."; "Turma cadastrada: ADM14 (ADM) - 20 alunos" |
| Turmas → Excluir → 6 (DSI02) | "A turma DSI02 tem reservas e não pode ser excluída." |
| Turmas → Alterar → 6 (DSI02) → nome em branco → alunos `35` | "Com 35 alunos, a turma não cabe em um laboratório que ela já reservou." |
| Professores → Cadastrar → `Ana`, depois `Ana Souza` | "Digite o nome completo (nome e sobrenome)."; "Professor cadastrado: Ana Souza" |
| Professores → Excluir → 1 (Carla) | "Prof. Carla Mendes tem reservas e não pode ser excluído." |
| Nova reserva → curso 2 (BCV) | "O curso BCV não tem turmas cadastradas." |
| Nova reserva → Juliana, DSI, DSI02, Radiologia | "A turma não cabe: DSI02 tem 24 alunos e Radiologia tem 15 lugares." |
| Nova reserva → Marcos, ELT, ELT03, Eletrotécnica, Sábado, Noite | "No sábado, só o turno da manhã." |
| Nova reserva → Rafael, ADM, ADM10, Informática, Terça, Manhã | "Reserva confirmada!" + "Nº 5 - Terça, Manhã (08h às 12h) - Informática - ADM10 - Prof. Rafael Costa" |
| ... depois Desfazer → OK; Desfazer de novo | "Reserva desfeita."; "Não há reserva para desfazer." |
| Nova reserva igual à do exemplo de execução, depois cancelar a Nº 1 | O pedido sai da fila e vira a reserva Nº 5 |
| Nova reserva → Cancelar na pergunta da turma | Volta ao menu; Ver reservas continua com 4 |

### Guardar no repositório da turma

Faça um commit a cada parte que funcionar (dados, cursos, turmas, professores, reserva, fila, pilha). No fim, de dentro de `alunos/<sua-pasta>/`:

```bash
git add .
git commit -m "feat: adiciona turmas, professores, reservas, fila e pilha (CP4)"
git push
```

Agora, abra o Pull Request da branch `<sua-pasta>/cp4` para a `main` e confira o check do Action (só a sua pasta, `node --check` nos `.js`, nenhum arquivo indevido). O professor revisa e comenta no PR; você corrige na mesma branch e faz push de novo, e o professor faz o merge. Depois do merge, comece o CP5:

```bash
git switch main
git pull
git switch -c <sua-pasta>/cp5
```

**Para pensar até a próxima aula:** conte quantos blocos de leitura (`do...while` que pergunta e valida) o seu CP4 tem. No CP4 de referência são **16**. Compare-os: o que muda de um para o outro? Guarde a resposta: ela abre a aula 12.

## 11.7 Erros comuns

| Sintoma | Causa |
|---|---|
| `undefined` ao ler uma propriedade | Nome digitado errado (`turma.alnos`) ou objeto sem aquela etiqueta |
| `objeto.campo` dá `undefined` dentro do laço | Usou ponto com uma variável; o certo é `objeto[campo]` |
| `Cannot read properties of null (reading 'nome')` | A busca (`buscarPorId`) devolveu `null` (não achou) e o código usou o resultado sem testar |
| `SyntaxError: Unexpected identifier` no objeto | Faltou a vírgula entre duas propriedades ou entre dois objetos da lista |
| Alterou uma variável e a lista mudou "sozinha" | A variável aponta para o mesmo objeto da lista (11.4). Aqui isso é o desejado |
| A reserva mostra o número em vez do nome da turma | A reserva guarda o **id**; faltou `buscarPorId(turmas, reserva.turma).nome` |
| `buscarPorId(cursos, "3")` devolve `null` | O id é número e foi comparado com texto: `3 === "3"` é falso. Use `Number(...)` |
| A reserva mostrou turmas de outro curso | Passou `turmas` em vez de `turmasDoCurso(curso.id)` para a `listaDeTurmas` |
| Excluiu um curso que tinha turmas | Faltou chamar `cursoTemTurma` antes do `confirm` |
| Duas reservas no mesmo laboratório, dia e turno | O `horarioLivre` comparou só o laboratório e o dia, ou não foi chamado antes do `adicionarReserva` |
| O desfazer tirou a reserva errada | Usou `shift` (começo) em vez de `pop` (topo) |
| A lista de espera atende o último que chegou | Usou `pop` em vez de percorrer do começo (ou `shift`) |
| Duas turmas com o mesmo id | Esqueceu de somar 1 em `proximoIdTurma` depois do `push` |
| Cancelar no meio da reserva continua perguntando | Faltou o `if (posicao === -1) { return; }` depois de um dos `escolherNaLista` |

## 11.8 Exercícios em aula

1. **Ficha do aluno.** Crie o objeto `aluno` com nome, idade e curso. Mostre um `alert` "Ana, 17 anos, curso DSW". Depois altere a idade e crie a propriedade `cidade`.
2. **Boletim com colchetes.** Dado `let boletim = { portugues: 7, matematica: 9, logica: 10 };` e `let materias = ["portugues", "matematica", "logica"];`, use um `for` com `boletim[materia]` para mostrar cada nota e calcular a média.
3. **Lista de contatos.** Com um array de objetos `{ nome, telefone }`, faça as funções `listarContatos()`, `buscarContato(nome)` (devolve o objeto ou `null`) e `removerContato(nome)` (busca a posição e usa `splice`).
4. **Pilha de pratos.** Simule com `push` e `pop`: empilhe "azul", "verde", "vermelho"; tire dois; empilhe "branco". Antes de rodar, escreva no caderno qual prato está no topo no final. Depois confira.
5. **Fila do banco.** Faça um menu com `prompt`: 1 Chegou cliente (lê o nome, `push`), 2 Chamar próximo (`shift`, mostra o nome), 3 Ver fila (lista numerada), 4 Sair. Trate a fila vazia.
6. **(Projeto) Teste de mesa das regras.** Com os dados iniciais do 11.6, diga, **sem rodar**, o que acontece com cada pedido: (a) ADM10 (25 alunos) na Informática, segunda, manhã; (b) ADM10 na Informática, segunda, tarde; (c) ADM09 (28) na Segurança no trabalho (25), terça, manhã; (d) RAD02 (12) na Radiologia, sábado, noite; (e) ENF05 (18) na Eletrotécnica, quinta, manhã. Depois confira no sistema.
7. **(Projeto) Turmas por curso.** Na listagem de cursos, mostre quantas turmas cada curso tem: "1. ADM - Administração (5 turmas)". Use `turmasDoCurso(curso.id).length`.

## 11.9 Desafio para a próxima aula

**Lista de espera com posição.** Crie a função `verListaDeEspera()` (opção 5 do menu) que mostra a fila **na ordem de chegada**, com a posição de cada professor, o laboratório, o dia e o turno por extenso:

```
LISTA DE ESPERA

1º - Prof. Carla Mendes - Informática, Terça, Manhã (08h às 12h)
2º - Prof. Rafael Costa - Enfermagem, Segunda, Tarde (13h30 às 17h30)
```

Regras: se a fila estiver vazia, mostre "A lista de espera está vazia."; use `buscarPorId` (que devolve o objeto) para trocar os ids do professor e do laboratório pelos nomes; use os arrays `DIAS`, `TURNOS` e `HORARIOS` para o texto do horário. Extra: acrescente no fim "Total: N pedido(s) na fila".

## 11.10 Resumo

- Objeto = pacote de informações com etiquetas: `{ nome: "Ana", nota: 8.5 }`;
- `objeto.nome` quando o nome está escrito no código; `objeto[campo]` quando o nome está numa variável;
- Array de objetos substitui os arrays paralelos: um `splice` remove o curso inteiro;
- Guardar um objeto da lista numa variável **não copia**: alterar a variável altera a lista;
- Lista: `push`, `splice`, busca com `for`. Pilha (LIFO): `push` + `pop`. Fila (FIFO): `push` + `shift`;
- No projeto: as ligações entre listas guardam o **id** (`buscarPorId` traz o objeto); `escolherNaLista` serve para qualquer lista; exclusão bloqueada por vínculo; reserva com `turnoPermitido`, `turmaCabe` e `horarioLivre` (conflito = mesmo laboratório, dia e turno); lista de espera = fila; desfazer = pilha.
