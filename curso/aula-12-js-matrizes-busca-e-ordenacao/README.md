**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-11-js-objetos-listas-pilhas-e-filas/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-13-dom-telas-formularios-e-localstorage/README.md)

---

# AULA 12 — JS: matrizes, busca (com Map e Set) e ordenação

## Objetivos da aula

- Representar tabelas em **matrizes** (arrays de arrays) e percorrê-las com **laço aninhado**;
- Comparar **busca linear** e **busca binária**, contando as comparações de cada uma;
- Usar **Map** (`set`, `get`, `has`, `delete`) e **Set** (`add`, `has`, `delete`) como o passo seguinte da busca: achar pela **chave**, sem laço;
- Ordenar à mão com **bubble sort** e **selection sort**, acompanhando o passo a passo;
- Usar o `sort` pronto com **comparador** e entender a armadilha do `[10, 9, 1].sort()`;
- Ter uma noção de **Big-O**: linear O(n), binária O(log n), Map/Set O(1);
- **Refatorar** o projeto: juntar os blocos de leitura repetidos em `lerNumero` e `lerTexto`, sem mudar o comportamento;
- No projeto: calendário da semana (matriz), buscas, Map e Set nos lugares certos e as duas ordenações à mão. **CP5: a regra de negócio fica pronta.**

## 12.1 Matriz: uma tabela dentro do JavaScript

Na aula 6, no VisualG, você declarou `grade: vetor[1..6, 1..3] de caractere`: uma tabela com linhas (os dias) e colunas (os turnos). Em JavaScript, uma tabela é um **array de arrays**. Cada posição do array de fora é uma **linha**, e cada linha é um array com as **colunas**:

```javascript
let alunos = ["Ana", "Bruno", "Carla"];
let notas = [
    [8.0, 7.5, 9.0, 6.5],    // linha 0: Ana
    [5.5, 6.0, 7.0, 8.0],    // linha 1: Bruno
    [9.5, 9.0, 10.0, 9.0]    // linha 2: Carla
];
```

```
                    coluna →   0      1      2      3
                            ┌──────┬──────┬──────┬──────┐
   linha 0 (Ana)   notas[0] │ 8.0  │ 7.5  │ 9.0  │ 6.5  │
                            ├──────┼──────┼──────┼──────┤
   linha 1 (Bruno) notas[1] │ 5.5  │ 6.0  │ 7.0  │ 8.0  │
                            ├──────┼──────┼──────┼──────┤
   linha 2 (Carla) notas[2] │ 9.5  │ 9.0  │ 10.0 │ 9.0  │
                            └──────┴──────┴──────┴──────┘

   notas[1][2] → linha 1, coluna 2 → 7.0 (Bruno, 3º bimestre)
```

Leia `notas[1][2]` em dois passos: `notas[1]` é o array do Bruno; `[2]` pega a posição 2 dele. **Primeiro a linha, depois a coluna**, sempre.

```
   VISUALG (começa em 1)                  JAVASCRIPT (começa em 0)
   notas: vetor[1..3, 1..4] de real       let notas = [[...], [...], [...]];
   notas[2, 3] <- 7.0                     notas[1][2] = 7.0;
```

**Criando uma matriz vazia.** Muitas vezes a matriz nasce vazia e é preenchida depois. Faça um laço que cria **uma linha nova** a cada volta. Exemplo: a estante da biblioteca da escola, com 4 prateleiras de 3 lugares:

```javascript
let estante = [];
for (let prateleira = 0; prateleira < 4; prateleira++) {
    estante.push(["", "", ""]);         // cada linha com o seu próprio [ ]
}
estante[0][1] = "Dom Casmurro";         // 1ª prateleira, 2º lugar
```

## 12.2 Laço aninhado

Para visitar todas as células, use um laço para as linhas e, **dentro** dele, outro laço para as colunas. O laço de dentro roda **inteiro** a cada volta do laço de fora: 3 linhas x 4 colunas = 12 voltas.

```javascript
for (let linha = 0; linha < notas.length; linha++) {
    let soma = 0;                                        // zera a cada aluno
    for (let coluna = 0; coluna < notas[linha].length; coluna++) {
        soma = soma + notas[linha][coluna];
    }
    console.log(alunos[linha] + ": média " + (soma / notas[linha].length).toFixed(1));
}
// Ana: média 7.8
// Bruno: média 6.6
// Carla: média 9.4
```

Para a média de cada **bimestre** (coluna), inverta: o laço de fora percorre as colunas e o de dentro as linhas. Outro clássico é a **tabuada em matriz**, em que `tabuada[i][j]` guarda `(i + 1) * (j + 1)`:

```
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15        tabuada[2][3] → 3 x 4 = 12
   4   8  12  16  20
   5  10  15  20  25
```

Os dois exemplos estão em [`exemplos/matriz-notas-e-tabuada.js`](exemplos/matriz-notas-e-tabuada.js). O `padStart(4, " ")` completa cada número com espaços à esquerda para as colunas ficarem alinhadas.

## 12.3 Busca linear x busca binária

**Busca linear:** olhar item por item, do começo ao fim, até achar. Funciona em **qualquer** lista. É o que você faz desde a aula 10 (`siglaJaExiste`, `buscarCurso`, `buscarPorId`, `buscarProfessor`).

**Busca binária:** só funciona em lista **ordenada**. É o jeito de procurar uma palavra no dicionário: abre no meio; se a palavra vem depois, descarta a metade da esquerda; repete com a metade que sobrou.

```javascript
function buscaBinaria(lista, procurado) {
    let inicio = 0;
    let fim = lista.length - 1;
    let comparacoes = 0;
    while (inicio <= fim) {
        let meio = Math.floor((inicio + fim) / 2);
        comparacoes = comparacoes + 1;
        if (lista[meio] === procurado) {
            return meio;
        }
        if (lista[meio] < procurado) {
            inicio = meio + 1;      // está à direita: descarta a esquerda
        } else {
            fim = meio - 1;         // está à esquerda: descarta a direita
        }
    }
    return -1;                      // -1 = não encontrou
}
```

Teste de mesa procurando o **57** em `[3, 8, 15, 23, 42, 57, 91]`:

```
   passo │ inicio │ fim │ meio │ lista[meio] │ decisão
   ──────┼────────┼─────┼──────┼─────────────┼──────────────────────
     1   │   0    │  6  │  3   │     23      │ 23 < 57 → inicio = 4
     2   │   4    │  6  │  5   │     57      │ achou na posição 5
```

A linear precisou de **6** comparações (posições 0 a 5); a binária, de **2**. Rode [`exemplos/busca-linear-e-binaria.js`](exemplos/busca-linear-e-binaria.js):

```
linear: achou 57 na posição 5 com 6 comparações
binária: achou 57 na posição 5 com 2 comparações
linear: achou 1000 na posição 999 com 1000 comparações
binária: achou 1000 na posição 999 com 10 comparações
```

O mesmo arquivo joga **adivinhe o número** de 1 a 100 com a estratégia da binária (sempre chutar o meio): acha o 73 em 6 tentativas (50, 75, 62, 68, 71, 73). Com essa estratégia, nunca passa de 7.

**Cuidado:** em lista desordenada, a busca binária dá respostas erradas **sem avisar**. Por isso, antes dela, vem a ordenação.

## 12.4 Map e Set: buscar pela chave, sem laço

A binária já é bem mais rápida que a linear. Mas, quando a pergunta é sempre "**tem** esse?" ou "**qual é** o de id 5?", dá para fazer melhor: guardar os dados de um jeito que a resposta venha **direto pela chave**, sem laço nenhum.

**Set: um saco de valores sem repetição.** Ele responde "esse valor está aqui?":

```javascript
let presentes = new Set();
presentes.add("Ana");
presentes.add("Bruno");
presentes.add("Ana");              // já existe: o add não faz nada

presentes.has("Ana");              // true
presentes.has("Diego");            // false
presentes.size;                    // 2 (o Ana repetido não conta)
presentes.delete("Bruno");         // tira o Bruno
```

Um uso clássico é a **lista de presença sem repetidos**: mesmo que a Ana responda três vezes na chamada, ela entra uma vez só.

**Map: um armário de gavetas com etiqueta.** Cada gaveta tem uma **chave** (a etiqueta) e um **valor** (o que está dentro). Ele responde "o que está guardado na chave X?":

```javascript
const TURNOS = new Map([
    [1, { nome: "Manhã", horario: "08h às 12h" }],
    [2, { nome: "Tarde", horario: "13h30 às 17h30" }],
    [3, { nome: "Noite", horario: "18h30 às 22h30" }]
]);

TURNOS.get(2);                     // { nome: "Tarde", horario: "13h30 às 17h30" }
TURNOS.get(2).horario;             // "13h30 às 17h30"
TURNOS.has(4);                     // false: não existe turno 4
TURNOS.size;                       // 3
```

```
   Map TURNOS                                 Set presentes
   ┌───────┬──────────────────────────┐       ┌─────────────────┐
   │ chave │ valor                    │       │  "Ana"  "Carla" │  só valores,
   ├───────┼──────────────────────────┤       │                 │  sem ordem
   │   1   │ { Manhã, 08h às 12h }    │       │  has("Ana")?    │  e sem repetição
   │   2   │ { Tarde, 13h30 às 17h30 }│       │  → true         │
   │   3   │ { Noite, 18h30 às 22h30 }│       └─────────────────┘
   └───────┴──────────────────────────┘
   get(2) → vai direto na gaveta 2
```

| | Set | Map |
|---|---|---|
| Guarda | valores | pares **chave → valor** |
| Pôr | `add(valor)` | `set(chave, valor)` |
| Pegar | (não pega: só pergunta) | `get(chave)` (ou `undefined`) |
| Perguntar | `has(valor)` | `has(chave)` |
| Tirar | `delete(valor)` | `delete(chave)` |
| Quantos | `size` | `size` |

Repare: é `size`, sem parênteses, e não `length`.

**A lista continua sendo a fonte.** O Map e o Set **não substituem** as listas de objetos: eles são **atalhos** montados a partir delas. Quando a lista muda, o atalho precisa ser montado de novo. Exemplo com os livros da biblioteca da escola (`{ id, titulo, autor, exemplares }`):

```javascript
let livrosPorId = new Map();
for (let i = 0; i < livros.length; i++) {
    livrosPorId.set(livros[i].id, livros[i]);
}
livrosPorId.get(5).titulo;         // "A Hora da Estrela", sem percorrer a lista
```

**Por que é mais rápido?** O Map e o Set calculam, a partir da chave, **onde** o valor está guardado, e vão direto lá. Não importa se são 5 ou 5 mil itens: o trabalho é o mesmo. Rode [`exemplos/map-e-set.js`](exemplos/map-e-set.js): a busca linear do item 1000 faz 1000 comparações; o `get(1000)` vai direto.

**Cuidado (vai doer na aula 13):** `JSON.stringify(new Map())` devolve `"{}"`. Map e Set **não viram texto JSON**, e os dados somem sem nenhum erro. Por isso, quando formos salvar, salvaremos as **listas** e montaremos os atalhos de novo ao carregar.

## 12.5 Bubble sort à mão

O **bubble sort** compara **vizinhos** e troca os dois se estiverem fora de ordem. A cada volta, o maior valor que sobrou "borbulha" até o fim. Passo a passo com `[5, 1, 4, 2, 8]`:

```
   VOLTA 1                                    comparações
   [5  1] 4  2  8    5 > 1? sim, troca → [1, 5, 4, 2, 8]     1
    1 [5  4] 2  8    5 > 4? sim, troca → [1, 4, 5, 2, 8]     2
    1  4 [5  2] 8    5 > 2? sim, troca → [1, 4, 2, 5, 8]     3
    1  4  2 [5  8]   5 > 8? não                              4
                                        o 8 chegou ao lugar ─────► [1, 4, 2, 5, | 8]
   VOLTA 2
   [1  4] 2  5 | 8   1 > 4? não                              5
    1 [4  2] 5 | 8   4 > 2? sim, troca → [1, 2, 4, 5, 8]     6
    1  2 [4  5]| 8   4 > 5? não                              7
                                        o 5 chegou ao lugar ─────► [1, 2, 4, | 5, 8]
   VOLTA 3
   [1  2] 4 | 5  8   não                                     8
    1 [2  4]| 5  8   não                                     9
   VOLTA 4
   [1  2]| 4  5  8   não                                    10
                                                    resultado: [1, 2, 4, 5, 8]
```

Em código, o laço de fora conta as voltas, e o de dentro compara os vizinhos. O `- volta` no limite do laço de dentro evita comparar o fim, que já está no lugar. A troca usa uma variável **auxiliar**, como trocar o suco de dois copos usando um terceiro copo:

```javascript
for (let volta = 0; volta < lista.length - 1; volta++) {
    for (let i = 0; i < lista.length - 1 - volta; i++) {
        if (lista[i] > lista[i + 1]) {
            let auxiliar = lista[i];
            lista[i] = lista[i + 1];
            lista[i + 1] = auxiliar;
        }
    }
}
```

## 12.6 Selection sort à mão

O **selection sort** pensa diferente: a cada volta, **procura o menor** da parte que ainda não está ordenada e o coloca na frente dessa parte. Com a mesma lista:

```
   [5, 1, 4, 2, 8]     menor de tudo: 1      → troca com o 5 → [1 | 5, 4, 2, 8]
   [1 | 5, 4, 2, 8]    menor do resto: 2     → troca com o 5 → [1, 2 | 4, 5, 8]
   [1, 2 | 4, 5, 8]    menor do resto: 4     → já está lá    → [1, 2, 4 | 5, 8]
   [1, 2, 4 | 5, 8]    menor do resto: 5     → já está lá    → [1, 2, 4, 5, 8]
```

```javascript
for (let i = 0; i < lista.length - 1; i++) {
    let menor = i;                                  // posição do menor até agora
    for (let j = i + 1; j < lista.length; j++) {
        if (lista[j] < lista[menor]) {
            menor = j;
        }
    }
    let auxiliar = lista[i];
    lista[i] = lista[menor];
    lista[menor] = auxiliar;
}
```

O laço de dentro é o padrão "encontrar o menor" da aula 10. O selection faz **no máximo uma troca por volta**; o bubble pode trocar várias vezes na mesma volta. Mas os dois fazem o mesmo número de **comparações**: 4 + 3 + 2 + 1 = **10** para 5 itens. Confira em [`exemplos/bubble-e-selection-sort.js`](exemplos/bubble-e-selection-sort.js), que imprime a lista no fim de cada volta.

## 12.7 O `sort` pronto, a armadilha e o comparador

O JavaScript já tem ordenação pronta, mais rápida que as nossas. Mas olhe:

```javascript
let numeros = [10, 9, 1];
numeros.sort();
console.log(numeros);    // [1, 10, 9]   ← errado!
```

Sem nada entre os parênteses, o `sort` transforma tudo em **texto** e ordena como no dicionário: `"10"` vem antes de `"9"` porque o caractere `"1"` vem antes do `"9"`. Para ordenar números, passe uma **função de comparação** (o comparador). Ela recebe dois itens, `a` e `b`, e devolve:

- um número **negativo** → `a` vem antes;
- um número **positivo** → `b` vem antes;
- **zero** → tanto faz.

```javascript
numeros.sort(function (a, b) {
    return a - b;        // crescente: [1, 9, 10]
});

numeros.sort(function (a, b) {
    return b - a;        // decrescente: [10, 9, 1]
});
```

Por que `a - b` funciona? Se `a` é 1 e `b` é 9, `1 - 9 = -8` (negativo): o 1 vem antes. É a única vez no curso em que uma função recebe outra função como parâmetro: escreva sempre nesse formato, `sort(function (a, b) { ... })`.

Com objetos, compare as propriedades. E para **dois critérios**, teste o primeiro e, se empatar, decida pelo segundo. Exemplo: as devoluções da biblioteca, primeiro pelo dia; no mesmo dia, pela hora:

```javascript
devolucoes.sort(function (a, b) {
    if (a.dia !== b.dia) {
        return a.dia - b.dia;
    }
    return a.hora - b.hora;
});
```

**Atenção:** o `sort` **altera a lista original**. Se a ordem original importa (a ordem de cadastro, por exemplo), ordene uma **cópia**: uma lista nova, com os mesmos itens, feita com um `for` e `push`. Os exemplos estão em [`exemplos/sort-com-comparador.js`](exemplos/sort-com-comparador.js).

## 12.8 Big-O leve: quanto trabalho cada algoritmo dá

**Big-O** é o jeito de dizer como o trabalho de um algoritmo **cresce** quando a lista cresce. Não mede segundos (isso depende do computador); mede quantas comparações ele faz. Com `n` itens:

```
   n (itens) │ busca linear │ busca binária │ Map / Set │ bubble / selection
             │  (pior caso) │  (pior caso)  │  get/has  │   n x (n - 1) / 2
   ──────────┼──────────────┼───────────────┼───────────┼────────────────────
        5    │       5      │       3       │     1     │          10
       10    │      10      │       4       │     1     │          45
      100    │     100      │       7       │     1     │       4.950
     1000    │    1000      │      10       │     1     │     499.500
             │    O(n)      │   O(log n)    │   O(1)    │        O(n²)
```

- **O(1), constante:** a lista cresce e o trabalho **não muda**. É o Map e o Set;
- **O(log n), logarítmico:** a lista dobra, o trabalho aumenta **um passo**;
- **O(n), linear:** a lista dobra, o trabalho dobra;
- **O(n²), quadrático:** a lista dobra, o trabalho **quadruplica**. É o custo do laço dentro de laço sobre a mesma lista.

Para os 5 laboratórios da escola, qualquer algoritmo é instantâneo, e o mais fácil de ler ganha. Big-O importa quando a lista é grande: 1 milhão de alunos, por exemplo. O `sort` pronto usa algoritmos mais espertos (O(n log n)) e por isso é o que se usa no dia a dia. Bubble e selection servem para **entender** o que acontece por dentro.

E o preço do Map/Set? Ele ocupa memória a mais e precisa ser **mantido**: toda vez que a lista muda, o atalho é montado de novo. Vale a pena quando a mesma pergunta é feita muitas vezes (como "esse horário está ocupado?").

## 12.9 Projeto da disciplina: a entrega de hoje (CP5)

**Hoje:** o mesmo `alunos/<sua-pasta>/prompt/script.js` do CP4, agora na branch `<sua-pasta>/cp5` (criada a partir da `main`, depois do merge do CP4). São duas partes: primeiro uma **refatoração** (o código muda, o comportamento não); depois, o calendário, as buscas, o Map e o Set e as ordenações. Ao fim desta aula, **a regra de negócio está pronta**; daqui para a frente, o trabalho é tela, arquivos e acabamento.

### O que o programa faz

**Parte 1. Refatorar: os blocos de leitura viram funções.** No fim da aula 11 você contou os blocos de leitura do CP4: na referência são 16. Coloque três deles lado a lado:

```
   opção do menu                 alunos da turma               escolher na lista
   prompt("CURSOS ...")          prompt("Número de...")        prompt(pergunta + ...)
   estaNaFaixa(..., 1, 6)        estaNaFaixa(..., 1, 60)       estaNaFaixa(..., 1, quantidade)
```

O que muda de uma cópia para a outra? Só **a pergunta**, **o mínimo** e **o máximo**. Na aula 10 você aprendeu que o que muda vira **parâmetro**.

1. Todas as leituras de número passam pela `lerNumero` e todas as leituras de texto, pela `lerTexto` (tabela abaixo). As duas devolvem `null` quando o usuário clica em Cancelar.
2. As leituras com regra própria (sigla, nome da turma, alunos, nome completo) viram funções pequenas que chamam a `lerTexto` e acrescentam a regra.
3. A `escolherNaLista` e os menus passam a usar a `lerNumero`. Nos menus, Cancelar continua valendo como Voltar/Sair.
4. As mensagens de erro de leitura ficam padronizadas: "Digite apenas números inteiros.", "Valor inválido. Escolha de 1 a 12." e "Este campo é obrigatório.". As outras mensagens do CP4 não mudam.
5. No alterar, em branco **mantém** o valor atual; no cadastro, em branco é **proibido**.
6. No CP5 de referência sobram **6** blocos `do...while` de leitura, um dentro de cada função de leitura, em vez de 16 espalhados.

**Refatorar** é mudar a **estrutura** do código sem mudar o **comportamento**. Por isso, o jeito certo de fazer é:

1. Antes de mexer, teste todas as opções do menu do CP4 (inclusive o Cancelar em cada pergunta) e anote o que acontece;
2. Escreva `lerNumero` e `lerTexto` e teste as duas **no console** (casos de teste abaixo);
3. Troque **um** bloco por vez e teste aquela pergunta, inclusive o Cancelar;
4. No fim, rode de novo o roteiro do item 1: tudo deve funcionar igual (só as mensagens de erro ficaram padronizadas).

Faça o commit da refatoração **antes** da Parte 2 (veja "Guardar no repositório da turma").

**Parte 2. Calendário, buscas, Map, Set e ordenações.**

1. **Menu principal com 12 opções:** 1 Nova reserva, 2 Cancelar reserva, 3 Desfazer última reserva, 4 Ver reservas, 5 Lista de espera, 6 Calendário da semana, 7 Buscar reserva pelo número, 8 Cursos, 9 Turmas, 10 Professores, 11 Laboratórios, 12 Sair.
2. **Calendário da semana (matriz 6 dias x 3 turnos):** a pessoa escolhe o laboratório ("Calendário de qual laboratório?") e vê a semana dele. Cada horário mostra a turma, "livre" ou, no sábado à tarde e à noite, "fechado".
3. **Buscar reserva pelo número:** lê o número (de 1 a 9999), procura com busca **linear** e com busca **binária** na mesma lista ordenada por id e mostra a reserva e as duas contagens de comparações. Se não achar: "Reserva não encontrada." e as duas contagens.
4. **Map `TURNOS`:** os arrays paralelos `TURNOS` e `HORARIOS` do CP4 viram **um** Map (o do 12.4): `TURNOS.get(2)` devolve `{ nome: "Tarde", horario: "13h30 às 17h30" }`. A chave é o próprio número do turno (1, 2, 3).
5. **Map `laboratoriosPorId`:** id → objeto do laboratório. Como os laboratórios não mudam, ele é montado **uma vez só**, no começo do programa.
6. **Set `siglasCadastradas`:** a pergunta "a sigla já existe?" passa a ser respondida pelo Set, sem laço. Ele é montado de novo depois de cada cadastro, alteração ou exclusão de curso.
7. **Set `horariosOcupados`:** cada reserva vira um texto-chave `"laboratorio-dia-turno"`. A reserva 1 (Informática, quarta, noite) vira `"2-3-3"`. A `horarioLivre` passa a responder pelo Set, sem percorrer as reservas. Quem chama a `horarioLivre` não muda nada.
8. **Toda mudança nas reservas** passa por `adicionarReserva` ou pela nova `removerReserva`. As duas atualizam o `horariosOcupados`. O cancelar e o desfazer passam a usar a `removerReserva`.
9. **Professores por nome (selection sort à mão):** o submenu de professores fica 1 Cadastrar, 2 Listar, 3 Listar por nome, 4 Buscar, 5 Alterar, 6 Excluir, 7 Voltar. "Listar" continua na ordem de cadastro.
10. **Reservas por dia e turno (bubble sort à mão):** "Ver reservas" e "Cancelar reserva" mostram a lista em ordem de dia e, no mesmo dia, de turno. O título do "Ver reservas" fica "RESERVAS DA SEMANA (bubble sort por dia e turno)". No cancelar, a reserva removida é a que a pessoa escolheu na lista **ordenada**.

Nos itens 9 e 10, a ordenação é **à mão** (12.5 e 12.6): o `sort` pronto não vale. Ele só entra na busca do item 3.

Os atalhos, em resumo:

| Atalho | Para quê | Antes (CP4) | Depois (CP5) | Remonta quando |
|---|---|---|---|---|
| `TURNOS` (Map) | nome e horário do turno | dois arrays paralelos | `TURNOS.get(2).horario` | nunca (é constante) |
| `laboratoriosPorId` (Map) | achar o laboratório | laço na lista | `get(id)` | nunca (só leitura) |
| `siglasCadastradas` (Set) | "a sigla já existe?" | laço na lista | `has(sigla)` | `atualizarSiglas()` |
| `horariosOcupados` (Set) | conflito de horário | laço nas reservas | `has("2-3-3")` | `atualizarHorariosOcupados()` |

### Funções que o seu código precisa ter

O nome, os parâmetros e o que a função devolve são **obrigatórios**: na aula 13, boa parte destas funções vai para o `dados.js` e o `regras.js` com o mesmo nome. As funções do CP4 que não aparecem aqui continuam iguais.

**Leitura (Parte 1)**

| Função | Recebe | Devolve |
|---|---|---|
| `lerNumero(pergunta, minimo, maximo)` | o texto do `prompt` e a faixa aceita | um número inteiro de `minimo` a `maximo`, ou `null` se cancelar. Pergunta de novo até ser válido |
| `lerTexto(pergunta, valorAtual)` | o texto do `prompt` e o valor atual (`""` no cadastro) | o texto digitado, sem espaços nas pontas. Em branco: devolve `valorAtual` (no alterar) ou avisa "Este campo é obrigatório." (no cadastro). `null` se cancelar |
| `escolherNaLista(pergunta, textoDaLista, quantidade)` | (igual ao CP4) | a posição escolhida ou `-1`, agora usando a `lerNumero` |
| `lerSigla(pergunta, siglaAtual)` | `siglaAtual` = `""` no cadastro | a sigla em maiúsculas, válida e sem repetir, ou `null` |
| `lerNomeDaTurma(pergunta, turmaAtual)` | `turmaAtual` = o **objeto** da turma no alterar, `null` no cadastro | o nome em maiúsculas, sem repetir, ou `null` |
| `lerAlunos(pergunta, alunosAtual)` | `alunosAtual` = `0` no cadastro | um número de 1 a 60, ou `null` |
| `lerNomeCompleto(pergunta, nomeAtual)` | `nomeAtual` = `""` no cadastro | um nome com pelo menos duas palavras, ou `null` |

**Map e Set**

| Nome | Tipo | O que é / faz |
|---|---|---|
| `TURNOS` | `const`, Map | `1 → { nome: "Manhã", horario: "08h às 12h" }`, `2 → { nome: "Tarde", ... }`, `3 → { nome: "Noite", ... }` |
| `laboratoriosPorId` | Map | id → objeto do laboratório |
| `siglasCadastradas` | Set | as siglas de todos os cursos |
| `horariosOcupados` | Set | um texto `"laboratorio-dia-turno"` por reserva |
| `atualizarSiglas()` | função | esvazia o Set e põe nele a sigla de cada curso |
| `chaveDoHorario(idLaboratorio, dia, turno)` | função | devolve o texto-chave: `chaveDoHorario(2, 3, 3)` → `"2-3-3"` |
| `atualizarHorariosOcupados()` | função | esvazia o Set e põe nele a chave de cada reserva |
| `buscarLaboratorio(id)` | função | o laboratório com aquele id, pelo Map (sem laço), ou `null` |
| `siglaJaExiste(sigla, siglaAtual)` | função | **mudou o 2º parâmetro:** recebe a sigla atual do curso (`""` no cadastro). `true` se a sigla, em maiúsculas, é diferente da atual e já está no Set |
| `horarioLivre(idLaboratorio, dia, turno)` | função | o mesmo do CP4, agora respondendo pelo Set |

**Buscas, ordenação e calendário**

| Função | Recebe | Devolve / faz |
|---|---|---|
| `buscaLinearPorId(lista, id)` | uma lista de objetos com `id` e um número | `{ posicao: ..., comparacoes: ... }`; `posicao` é `-1` se não achou |
| `buscaBinariaPorId(lista, id)` | uma lista **ordenada por id** e um número | o mesmo formato da linear |
| `buscarReservaPeloNumero()` | nada | a opção 7 do menu |
| `copiarLista(lista)` | uma lista | uma **lista nova** com os mesmos itens |
| `ordenarPorNome(lista)` | uma lista de objetos com `nome` | uma cópia em ordem alfabética, sem diferenciar maiúsculas (selection sort) |
| `reservaVemDepois(a, b)` | duas reservas | `true` se `a` vem depois de `b`: primeiro pelo dia; no mesmo dia, pelo turno |
| `ordenarPorDiaETurno(lista)` | uma lista de reservas | uma cópia em ordem de dia e turno (bubble sort) |
| `montarGrade(idLaboratorio)` | o id de um laboratório | uma matriz 6 x 3 (`grade[dia][turno]`, começando em 0): `""` se livre, senão o nome da turma |
| `mostrarCalendario()` | nada | a opção 6 do menu |
| `adicionarReserva(pedido)` | (igual ao CP4) | agora também atualiza o `horariosOcupados` |
| `removerReserva(id)` | o id de uma reserva | remove a reserva e atualiza o `horariosOcupados`; devolve `true`, ou `false` se o id não existe |
| `listaDeProfessores(lista)`, `listaDeReservas(lista)` | a lista a mostrar | a lista numerada **da lista recebida** (agora pode vir ordenada) |

### Dicas (sem a resposta)

- `lerNumero` é **o mesmo bloco** que você já escreveu muitas vezes. A variável começa em `null` ("ainda não tenho o número"), e no fim há um único `return`.
- `lerTexto` tem três saídas para uma resposta: texto preenchido, em branco **com** valor atual, em branco **sem** valor atual.
- As funções `lerSigla`, `lerNomeDaTurma`, `lerAlunos` e `lerNomeCompleto` têm o próprio laço, e a leitura dentro dele é uma chamada à `lerTexto`.
- No código que chama, o teste do Cancelar muda: de `=== 0` (ou `=== -1`) para `=== null`.
- `montarGrade`: crie a matriz vazia como no 12.1 e depois percorra as reservas. O `- 1` existe porque dia e turno são guardados de 1 em diante, e a matriz começa em 0.
- `mostrarCalendario`: laço aninhado (12.2) montando um texto para o `alert`. A `turnoPermitido` diz o que está "fechado".
- `buscaBinariaPorId` é a `buscaBinaria` do 12.3, comparando o `id` de `lista[meio]`.
- A busca binária exige lista ordenada: copie a lista e use `sort(function (a, b) { return a.id - b.id; })`.
- `TURNOS.get(turno)` não precisa do `- 1`. E o Map não tem `length`: use `TURNOS.size`.
- Chame `atualizarSiglas()` e `atualizarHorariosOcupados()` uma vez no começo do programa, antes do menu.
- `ordenarPorNome` é o selection sort do 12.6. Compare os nomes com `toLowerCase()`: sem ele, um nome digitado em minúsculas iria para o fim, porque as maiúsculas vêm antes no computador.
- `ordenarPorDiaETurno` é o bubble sort do 12.5. A pergunta "está fora de ordem?" tem dois critérios, por isso ganha uma função só para ela: a `reservaVemDepois`.
- No cancelar, a posição escolhida é da lista **ordenada**. Remova pelo **id**, porque a posição na lista original é outra.

### Exemplo de execução

Calendário da Informática (opção 6, laboratório 2), com os dados iniciais:

```
CALENDÁRIO DA SEMANA - Informática

Segunda: [Manhã ADM09] [Tarde livre] [Noite livre]
Terça: [Manhã livre] [Tarde livre] [Noite livre]
Quarta: [Manhã livre] [Tarde livre] [Noite DSI02]
Quinta: [Manhã livre] [Tarde livre] [Noite livre]
Sexta: [Manhã livre] [Tarde livre] [Noite livre]
Sábado: [Manhã livre] [Tarde fechado] [Noite fechado]
```

Buscar reserva pelo número (opção 7, número `4`):

```
Nº 4 - Quinta, Noite (18h30 às 22h30) - Eletrotécnica - ELT03 - Prof. Marcos Pereira

Busca linear: 4 comparações
Busca binária: 3 comparações
```

Com 4 reservas a diferença é pequena. Cadastre mais umas dez e procure a última: a linear cresce junto com a lista; a binária quase não muda.

### Casos de teste

**Parte 1, no console** (F12, aba Console, com a página aberta):

| Digite | Responda nos `prompt` | Resultado esperado |
|---|---|---|
| `lerNumero("Teste", 1, 5)` | `9`, depois `abc`, depois `3` | "Valor inválido. Escolha de 1 a 5."; "Digite apenas números inteiros."; devolve `3` |
| `lerNumero("Teste", 1, 5)` | Cancelar | `null` |
| `lerTexto("Nome:", "ADM")` | em branco | `"ADM"` |
| `lerTexto("Nome:", "")` | em branco, depois `  Lógica  ` | "Este campo é obrigatório."; devolve `"Lógica"` |
| `lerTexto("Nome:", "")` | Cancelar | `null` |

**Parte 2, no sistema.** Comece **cada linha** com os dados iniciais (recarregue a página com F5):

| Ação | Resultado esperado |
|---|---|
| Menu: `0` | "Valor inválido. Escolha de 1 a 12." |
| Menu: Cancelar | "Até logo!" |
| Cursos → Cadastrar → sigla `adm` | "A sigla ADM já existe." (resposta do Set) |
| Cursos → Alterar → 1 (ADM) → sigla em branco | Mantém ADM, sem acusar sigla repetida |
| Cursos → Cadastrar → `dsw`, "Desenvolvimento web"; depois cadastrar `dsw` de novo | O segundo cadastro recusa: "A sigla DSW já existe." |
| Calendário → 2 (Informática) | A grade do exemplo de execução |
| Calendário → 5 (Enfermagem) | Terça: [Tarde ENF05]; todo o resto livre; sábado à tarde e à noite "fechado" |
| Buscar reserva pelo número → `4` | A reserva Nº 4; linear 4, binária 3 |
| Buscar reserva pelo número → `1` | A reserva Nº 1; linear 1, binária 2 |
| Buscar reserva pelo número → `9` | "Reserva não encontrada."; linear 4, binária 3 |
| Ver reservas | Título "RESERVAS DA SEMANA (bubble sort por dia e turno)"; ordem Nº 2 (segunda), Nº 3 (terça), Nº 1 (quarta), Nº 4 (quinta) |
| Professores → Listar por nome | Carla Mendes, Juliana Alves, Marcos Pereira, Rafael Costa |
| Professores → Listar | A ordem de cadastro: Carla, Rafael, Juliana, Marcos |
| Nova reserva → Rafael, ADM, ADM10, Informática, Segunda, Manhã | "Horário ocupado. Entrar na lista de espera?" (resposta do Set) |
| Cancelar reserva → 1 (na lista ordenada, é a Nº 2, segunda de manhã) → OK; depois a nova reserva da linha acima | "Reserva cancelada com sucesso."; depois "Reserva confirmada!" com a Nº 5 (o Set foi atualizado) |
| Nova reserva → Juliana, ENF, ENF05, Enfermagem, Quarta, Manhã → Desfazer → OK; depois a mesma reserva de novo | "Reserva desfeita."; depois "Reserva confirmada!" (o horário ficou livre) |

### Guardar no repositório da turma

Dois commits, de dentro de `alunos/<sua-pasta>/`. Ao fim da **Parte 1**:

```bash
git add .
git commit -m "refactor: junta os blocos de leitura em lerNumero e lerTexto"
git push
```

Ao fim da **Parte 2**:

```bash
git add .
git commit -m "feat: adiciona calendario, buscas, Map, Set e ordenacoes (CP5)"
git push
```

Agora, abra o Pull Request da branch `<sua-pasta>/cp5` para a `main` e confira o check do Action (só a sua pasta, `node --check` nos `.js`, nenhum arquivo indevido). O professor revisa e comenta no PR; você corrige na mesma branch e faz push de novo, e o professor faz o merge. A partir da aula 13, o trabalho segue numa branch nova, criada do mesmo jeito (`git switch main`, `git pull`, `git switch -c <sua-pasta>/<assunto>`).

## 12.10 Erros comuns

| Sintoma | Causa |
|---|---|
| `Cannot read properties of undefined (reading '0')` | Linha fora da matriz: `grade[6]` não existe (dias vão de 0 a 5). Confira o `- 1` do `dia` e do `turno` |
| Linhas e colunas trocadas no calendário | A ordem é `grade[linha][coluna]`, ou seja, `grade[dia][turno]` |
| A média sai somando os alunos anteriores | A `soma` foi declarada fora do laço de fora; ela precisa zerar a cada linha |
| Busca binária não acha um item que existe | A lista não estava ordenada (ou foi ordenada com `sort()` sem comparador) |
| Busca binária trava a página | Escreveu `inicio = meio` em vez de `meio + 1`: o intervalo nunca encolhe |
| `TURNOS.get(2)` dá `undefined` | A chave foi guardada como texto (`"2"`) e procurada como número (`2`): para o Map, são chaves diferentes |
| `TURNOS.length` dá `undefined` | Map e Set usam `size`, e não `length` |
| Cadastrou a sigla DSW e o sistema aceita outra DSW | Faltou chamar `atualizarSiglas()` depois do `push` |
| Cancelou a reserva e o horário continua "ocupado" | Removeu da lista com `splice` direto, sem `atualizarHorariosOcupados()`. Use `removerReserva` |
| Números ordenados como `1, 10, 9` | `sort()` sem comparador ordena como texto |
| A ordem de cadastro dos professores mudou | Ordenou a lista original; use `copiarLista` antes |
| O bubble sort não ordena tudo | O laço de fora parou cedo, ou faltou trocar as duas posições usando a `auxiliar` |
| Cancelou uma reserva e sumiu outra | Usou a posição da lista **ordenada** no `splice` da lista original; remova pelo id |
| Depois da refatoração, Cancelar não sai da reserva | Ficou um `if (dia === 0)` antigo: a `lerNumero` devolve `null`, então o teste é `=== null` |
| Cancelar no menu trava ou repete o menu | Faltou `if (opcao === null) { opcao = 12; }` logo depois do `lerNumero` do menu |
| A `lerNumero` aceita um valor inválido e devolve `0` | A variável começou em `0`, mas a condição testa `numero === null`: o laço termina na primeira volta. Comece com `let numero = null;` |
| No cadastro, em branco é aceito | Chamou `lerTexto(pergunta, curso.nome)` no cadastro; no cadastro, o valor atual é `""` |

## 12.11 Exercícios em aula

1. **Matriz de notas.** Com a matriz do 12.1, mostre a maior nota da turma e de quem ela é (laço aninhado + padrão "maior").
2. **Cinema.** Crie uma matriz 4 x 5 de `"L"` (livre). Marque com `"X"` as poltronas `[0][2]`, `[1][1]` e `[3][4]`. Mostre o mapa no console, uma linha por fileira, e quantas poltronas estão livres.
3. **Lista de presença com Set.** A chamada teve as respostas `["Ana", "Bruno", "Ana", "Carla", "Bruno", "Ana", "Diego"]`. Com um Set, diga quantos alunos vieram e se a "Elisa" veio. Depois faça um Map `faltas` com nome → número de faltas (`{ Ana: 0, Elisa: 3 }`) e mostre as faltas da Elisa com `get`.
4. **Bubble sort no papel.** Ordene `[7, 3, 9, 1, 5]` à mão, desenhando cada comparação como no 12.5. Quantas comparações e quantas trocas? Depois confira trocando a lista do exemplo.
5. **Selection sort no papel.** Ordene `["Pedro", "Ana", "Lia", "Caio"]` à mão com selection sort, desenhando cada volta como no 12.6.
6. **Adivinhe com binária.** No jogo de 1 a 100, quantas tentativas a estratégia do meio leva para achar o 1? E o 100? Por que nunca passa de 7?
7. **A armadilha.** Antes de rodar, escreva o que `[25, 100, 3].sort()` devolve. Rode, explique o resultado e corrija com o comparador.
8. **(Projeto) Ocupação de um laboratório.** No `mostrarCalendario()`, conte as células ocupadas da grade (laço aninhado + contador) e mostre no fim: "2 de 16 horários ocupados (13%)". São 16 horários porque o sábado só tem a manhã (6 x 3 = 18, menos 2 fechados). Use `toFixed(0)`.
9. **(Projeto) Professores com reserva.** Mostre quantos professores **diferentes** têm reserva na semana. Percorra as reservas e coloque cada `reserva.professor` num Set; a resposta é o `size`.

## 12.12 Desafio para a próxima aula

**Quantas trocas o bubble sort fez?** Na `ordenarPorDiaETurno()`, além de ordenar, conte quantas **trocas** aconteceram. Como a função já devolve a lista ordenada, guarde a contagem numa variável global `trocasDoUltimoBubble` (zerada no começo da função) e mostre-a no título do `verReservas()`:

```
RESERVAS DA SEMANA (bubble sort por dia e turno: 2 troca(s))
```

Depois teste três situações e anote os números: (a) as reservas iniciais; (b) cancele tudo e faça as reservas **já em ordem** de dia e turno; (c) faça as reservas em ordem **inversa** (sábado primeiro). Responda num comentário no código: em qual caso o bubble sort faz mais trocas? E o número de comparações muda? Extra: acrescente a flag `houveTroca`, que para o laço de fora quando uma volta inteira não troca nada, e veja as comparações caírem no caso (b).

## 12.13 Resumo

- Matriz = array de arrays; acesso `matriz[linha][coluna]`; cada linha criada com o seu próprio `[ ]`;
- Laço aninhado: o de dentro roda inteiro a cada volta do de fora;
- Busca linear: olha um por um, funciona sempre, O(n). Busca binária: descarta metade a cada passo, O(log n), **exige lista ordenada**;
- **Set** (`add`, `has`, `delete`, `size`): valores sem repetição, responde "tem?". **Map** (`set`, `get`, `has`, `delete`, `size`): chave → valor. Os dois respondem pela chave, sem laço: O(1);
- No projeto, a lista é a **fonte** e o Map/Set é um **atalho** montado a partir dela; quando a lista muda, o atalho é montado de novo. Map e Set **não viram JSON**;
- Bubble sort: compara vizinhos e troca. Selection sort: acha o menor e põe na frente. Os dois fazem n x (n - 1) / 2 comparações, O(n²);
- `sort()` sem comparador ordena como texto (`[10, 9, 1]` vira `[1, 10, 9]`); com números, use `sort(function (a, b) { return a - b; })`;
- O `sort` altera a lista original; para preservar a ordem, ordene uma cópia;
- **Refatorar** = mudar a estrutura sem mudar o comportamento: os blocos de leitura repetidos viram `lerNumero(pergunta, minimo, maximo)` e `lerTexto(pergunta, valorAtual)`, que devolvem `null` no Cancelar;
- No projeto: calendário da semana (matriz 6 x 3), busca linear x binária, `TURNOS` e `laboratoriosPorId` (Map), `siglasCadastradas` e `horariosOcupados` (Set), `ordenarPorNome` (selection) e `ordenarPorDiaETurno` (bubble). **Regra de negócio pronta (CP5).**
