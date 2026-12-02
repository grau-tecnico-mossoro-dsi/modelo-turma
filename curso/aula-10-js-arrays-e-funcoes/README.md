**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-09-js-decisoes-e-lacos/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-11-js-objetos-listas-pilhas-e-filas/README.md)

---

# AULA 10 — JavaScript: arrays e funções

## Objetivos da aula

- Guardar listas em **arrays**: índice (começando em **0**), `length`, `push`, `pop`, `splice`, `join`, `includes`;
- Percorrer arrays com o `for` clássico (o `para` do VisualG);
- Criar **funções** com `function`, **parâmetros** e `return`;
- Escrever funções pequenas que **respondem uma pergunta** (`true`/`false`) e usá-las nas validações;
- Diferenciar função que **faz** (procedimento) de função que **devolve** um valor, e `return` de `console.log`;
- Entender o **escopo** básico: o que nasce dentro da função fica dentro dela;
- Fechar o **CP3**: menu validado + CRUD de **cursos** (cadastrar, listar, buscar, alterar, excluir) em arrays paralelos + listar os laboratórios, tudo em funções.

## 10.1 O problema: o código da aula 9

Abra o `script.js` da aula 9 e repare em dois problemas:

1. O sistema guarda **uma** coisa de cada vez: cadastrar uma turma nova **apaga** a anterior.
2. O código é um bloco único e comprido: menu, cadastro, dia e turno, tudo misturado dentro do `switch`. Para achar uma parte, você precisa ler tudo.

São os mesmos dois problemas que o Portugol resolveu nas aulas 6 e 7:

| Problema | No VisualG | No JavaScript (hoje) |
|---|---|---|
| Guardar vários valores | vetor (aula 6) | **array** |
| Dar nome a cada parte do código | procedimento e funcao (aula 7) | **function** |

A maior parte da aula é sobre **funções**: elas são o primeiro grande "travamento" de quem aprende a programar, e o projeto inteiro, daqui para frente, é organizado em funções.

Repare também numa terceira coisa: o mesmo `do...while` de validação aparece várias vezes (opção do menu, nome da turma, alunos, dia, turno...). **Por enquanto, deixe assim.** Hoje cada função faz **uma** coisa simples. Na aula 12, quando você já estiver à vontade com funções, a turma junta essas cópias numa função só.

## 10.2 Array: o vetor do JavaScript

```javascript
let nomes = ["Eletrotécnica", "Informática", "Radiologia"];
let capacidades = [20, 30, 15];
```

```
                 índice:          0               1              2
                        ┌─────────────────┬───────────────┬──────────────┐
             nomes ───► │ Eletrotécnica   │ Informática   │ Radiologia   │
                        └─────────────────┴───────────────┴──────────────┘
       capacidades ───► │       20        │      30       │      15      │
                        └─────────────────┴───────────────┴──────────────┘
```

Diferenças em relação ao vetor do VisualG:

| | VisualG | JavaScript |
|---|---|---|
| Declaração | `nomes: vetor[1..10] de caractere` | `let nomes = [];` (ou já com valores) |
| Primeiro índice | **1** | **0** |
| Último índice | o tamanho declarado | `nomes.length - 1` |
| Tamanho | fixo | **cresce e diminui** (`push`, `splice`) |
| Quantos itens em uso | variável `quantidadeLabs` | `nomes.length` (o próprio array sabe) |

```javascript
console.log(nomes[0]);                  // Eletrotécnica
console.log(nomes[2]);                  // Radiologia
console.log(nomes.length);              // 3
console.log(nomes[nomes.length - 1]);   // o último: Radiologia
console.log(nomes[5]);                  // undefined → posição que não existe (não dá erro!)
capacidades[1] = 32;                    // troca o valor da posição 1
```

Repare: no VisualG, acessar fora do vetor **para** o programa; no JS, devolve `undefined` e segue em frente, o que esconde o erro. Atenção redobrada aos limites.

**Arrays paralelos**, como os vetores paralelos da aula 6: a posição 0 de `nomes` e a posição 0 de `capacidades` descrevem o mesmo laboratório. (Na aula 11, os objetos resolvem isso de um jeito melhor.)

## 10.3 Percorrer com `for`

O `for` clássico é o `para` do VisualG, ajustado para começar em 0:

```
 PORTUGOL                                  JAVASCRIPT
 para i de 1 ate quantidadeLabs faca       for (let i = 0; i < nomes.length; i++) {
    escreval(i, ". ", nomes[i])                console.log((i + 1) + ". " + nomes[i]);
 fimpara                                   }
```

Dois detalhes que causam o famoso erro "de um a mais ou a menos":

- começa em `i = 0`;
- a condição é `i < nomes.length` (**menor**, sem igual): com 3 itens, os índices válidos são 0, 1 e 2.

E na tela o usuário vê `i + 1`: ninguém fala "laboratório zero".

**Exemplos clássicos** ([`exemplos/classicos/script.js`](exemplos/classicos/script.js)):

```javascript
let numeros = [12, 7, 30, 5, 18, 9];

// SOMA (acumulador)
let soma = 0;
for (let i = 0; i < numeros.length; i++) {
    soma = soma + numeros[i];
}                                            // 81

// MAIOR VALOR (chute inicial = o primeiro)
let maior = numeros[0];
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}                                            // 30

// CONTAR PARES (contador)
let quantidadeDePares = 0;
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        quantidadeDePares++;
    }
}                                            // 3
```

São os mesmos padrões das aulas 5 e 6. O que mudou foi só a escrita.

## 10.4 Operações de array

```javascript
let turmas = ["1DS", "2DS", "3DS"];

turmas.push("4DS");              // adiciona no FIM       → ["1DS", "2DS", "3DS", "4DS"]
let removida = turmas.pop();     // remove do FIM e devolve → removida = "4DS"
turmas.splice(1, 1);             // na posição 1, remove 1 item → ["1DS", "3DS"]
turmas.join(", ");               // junta tudo num texto  → "1DS, 3DS"
turmas.includes("3DS");          // existe?               → true
```

```
   splice(posição, quantos)          antes:  ["1DS", "2DS", "3DS"]
                                                       ▲
   turmas.splice(1, 1)                         remove 1 a partir do índice 1
                                     depois: ["1DS", "3DS"]   (o "3DS" desce para o índice 1)
```

O `push` é o cadastro (entra no fim); o `splice` é a exclusão (sai do meio, e os de trás "andam" uma posição). Em **arrays paralelos**, o `splice` precisa ser feito em **todos** os arrays, na mesma posição; senão, os dados se desencontram.

**`includes` também funciona em texto.** Junto com `toLowerCase()` (tudo em minúsculas), ele faz a busca por parte do nome:

```javascript
"Desenvolvimento de sistemas".includes("sistemas")                 // true
"Administração".includes("admin")                                   // false (maiúscula!)
"Administração".toLowerCase().includes("admin")                     // true
```

## 10.5 Função: um bloco de código com nome

Uma função em JS tem a mesma ideia do procedimento e da funcao do VisualG:

```javascript
function mostrarLinha() {
    console.log("------------------------------");
}
```

```
   function  mostrarLinha  ( )  {  ...  }
   ────────  ────────────  ───  ─────────
       │          │         │       └── CORPO: o que a função faz
       │          │         └── PARÂMETROS (aqui, nenhum)
       │          └── NOME: um verbo que diz o que ela faz
       └── palavra que avisa "aqui começa uma função"
```

**Declarar não é executar** (igual à aula 7). O bloco acima não faz nada sozinho. Ele só roda quando alguém **chama** a função, escrevendo o nome com os parênteses:

```javascript
mostrarLinha();      // agora sim: aparece a linha no console
mostrarLinha();      // de novo
```

```
   código principal                  function mostrarLinha()
   ────────────────                  ───────────────────────
   mostrarLinha();  ──── chama ────► console.log("-----");
                    ◄─── volta ────  }
   próxima linha...
```

Esquecer os parênteses é um erro silencioso: `mostrarLinha;` (sem `()`) não chama nada e não dá erro.

## 10.6 Parâmetros e argumentos

```javascript
function somar(a, b) {
    return a + b;
}

somar(3, 4);      // a = 3, b = 4
somar(10, 20);    // a = 10, b = 20
```

- **Parâmetros** (`a`, `b`): as "variáveis de entrada" declaradas entre os parênteses. No JS, sem tipo;
- **Argumentos** (`3`, `4`): os valores enviados na chamada, copiados para os parâmetros **na mesma ordem**.

Lado a lado com o VisualG:

```
 PORTUGOL                                  JAVASCRIPT
 funcao soma(a, b: inteiro): inteiro       function somar(a, b) {
 inicio                                        return a + b;
    retorne a + b                          }
 fimfuncao
```

Se você chamar com **menos** argumentos, o parâmetro que faltou vale `undefined` (e `3 + undefined` dá `NaN`). Se chamar com **mais**, os extras são ignorados. O JS não avisa: confira a ordem e a quantidade.

Um array também pode ser argumento:

```javascript
function media(lista) {
    let total = 0;
    for (let i = 0; i < lista.length; i++) {
        total = total + lista[i];
    }
    return total / lista.length;
}

media([8, 7, 9]);          // 8
media(numeros);            // 13.5
```

A mesma função serve para **qualquer** lista: é para isso que existem os parâmetros.

## 10.7 `return`: a função devolve um valor

O `return` é o `retorne` do VisualG: ele **devolve** um valor para quem chamou e **encerra** a função na hora.

```javascript
function ehPar(numero) {
    return numero % 2 === 0;
}

let resposta = ehPar(10);          // resposta = true
if (ehPar(7)) {                    // a chamada vira o valor: if (false)
    alert("par");
}
```

A chamada de uma função com `return` **vira o valor devolvido**, e pode ir para qualquer lugar onde caberia um valor: numa variável, num `if`, dentro de um `alert`, como argumento de outra função (`somar(somar(1, 2), 3)` dá 6).

**`return` x `console.log`: a confusão nº 1 da aula.**

```javascript
function mostrarDobro(numero) {
    console.log(numero * 2);       // MOSTRA no console
}

function dobro(numero) {
    return numero * 2;             // DEVOLVE para quem chamou
}

let a = mostrarDobro(5);   // aparece 10 no console... mas a = undefined
let b = dobro(5);          // não aparece nada... mas b = 10
console.log(b + 1);        // 11
```

| | `console.log` | `return` |
|---|---|---|
| Para quem? | Para o **programador** ler no F12 | Para o **código** que chamou a função |
| O valor pode ser usado depois? | Não | Sim (guardar, somar, comparar) |
| Encerra a função? | Não | Sim |

Regra prática: função que **calcula** algo usa `return`. O `console.log` é para você conferir o que está acontecendo.

**Vários `return`, um por caminho.** Como o `return` encerra a função, ele serve para "sair mais cedo":

```javascript
function textoDaCapacidade(capacidade) {
    if (capacidade === 0) {
        return "sem lugares";
    }
    return capacidade + " lugares";
}
```

E uma função **sem** valor no `return` (só `return;`) simplesmente para ali. O projeto usa isso quando o usuário cancela no meio do cadastro.

## 10.8 Procedimento x função no JavaScript

No VisualG há duas palavras (`procedimento` e `funcao`). No JS, **tudo é `function`**; a diferença está no `return`:

| VisualG | JavaScript | Exemplo no projeto |
|---|---|---|
| `procedimento` (faz uma tarefa) | `function` **sem** `return` de valor | `listarCursos()`, `cadastrarCurso()` |
| `funcao` (devolve um valor) | `function` **com** `return valor` | `estaNaFaixa(...)`, `listaDeCursos()` |

Uma função sem `return` devolve `undefined`. Por isso `let x = listarCursos();` não faz sentido: ela **mostra** a lista, mas não **devolve** nada.

## 10.9 Escopo: o que nasce dentro, fica dentro

```javascript
function calcularVagas(capacidade, alunos) {
    let vagas = capacidade - alunos;     // vagas é LOCAL
    return vagas;
}

console.log(calcularVagas(30, 25));      // 5
console.log(vagas);                      // ERRO: vagas is not defined
```

É a variável local da aula 7. O que é declarado **dentro** da função (com `let`, ou como parâmetro) **nasce** quando ela é chamada e **some** quando ela termina. Quem está fora não enxerga.

Já o que é declarado **fora** de todas as funções (no topo do `script.js`) é **global**: todas as funções enxergam. No projeto, os arrays dos cursos ficam globais, porque todas as funções do CRUD trabalham com eles.

```
   ┌─────────────── script.js (global) ────────────────────┐
   │ let siglasDosCursos = [...];                           │
   │ let nomesDosCursos = [...];                            │
   │                                                        │
   │   ┌── function cadastrarCurso() ───────────────────┐  │
   │   │ let sigla, nome (locais)                       │  │
   │   │ enxerga siglasDosCursos, nomesDosCursos        │  │
   │   └────────────────────────────────────────────────┘  │
   │                                                        │
   │   ┌── function estaNaFaixa(numero, minimo, maximo) ┐  │
   │   │ parâmetros (locais)                            │  │
   │   └────────────────────────────────────────────────┘  │
   └────────────────────────────────────────────────────────┘
```

Regra do curso: dados do sistema (os arrays) são globais; todo o resto (contadores, respostas do `prompt`, auxiliares) é local. Assim, duas funções podem ter uma variável `resposta` cada uma, sem que uma estrague a outra.

## 10.10 Funções pequenas que respondem perguntas

Uma **função de pergunta** recebe um valor e responde `true` ou `false`. Ela **não pergunta nada ao usuário** e **não mostra nada**. **Exemplo da biblioteca da escola:** cada estante tem uma sigla de 3 letras maiúsculas, como `HIS` (história) ou `MAT` (matemática).

```javascript
function somenteMaiusculas(texto) {
    if (texto === "") {
        return false;
    }
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];
        if (letra < "A" || letra > "Z") {
            return false;
        }
    }
    return true;
}

function temTamanho(texto, tamanho) {
    return texto.length === tamanho;
}
```

Repare no `return false` dentro do laço: na primeira letra errada, a função já responde e termina. O `return true` só acontece depois de olhar **todas** as letras.

Como não perguntam nem mostram nada, as duas são fáceis de testar no console (F12):

```javascript
somenteMaiusculas("HIS")       // true
somenteMaiusculas("His")       // false
somenteMaiusculas("")          // false
temTamanho("HIS", 3)           // true
temTamanho("HIST", 3)          // false
```

Quem **pergunta** e **insiste** continua sendo o `do...while` da aula 9. A diferença é que agora o `if` lê como uma frase:

```javascript
let sigla = "";
let cancelou = false;
do {
    let resposta = prompt("Sigla da estante (3 letras maiúsculas, ex.: HIS):");
    if (resposta === null) {
        cancelou = true;
    } else if (somenteMaiusculas(resposta.trim()) === false) {
        alert("Use só letras maiúsculas, sem acento.");
    } else if (temTamanho(resposta.trim(), 3) === false) {
        alert("A sigla tem 3 letras.");
    } else {
        sigla = resposta.trim();
    }
} while (sigla === "" && cancelou === false);
```

Leia a condição do laço em voz alta: "repita enquanto **ainda não tenho** a sigla **e** o usuário **não cancelou**". O próprio `""` serve de sinal de "ainda não tenho", porque uma sigla vazia nunca é válida.

```
   prompt ──► null? ──── sim ──► cancelou = true ────────────────────┐
                │                                                     │
               não                                                    │
                ▼                                                     │
      somenteMaiusculas? ── não ──► alert("Use só letras...") ───────┤
                │                                                     │
               sim                                                    ▼
                ▼                                               sigla === ""
          temTamanho? ──── não ──► alert("A sigla tem 3 letras") ► e não cancelou?
                │                                               │          │
               sim                                             sim        não
                ▼                                               │          │
          sigla = resposta.trim() ──────────────────────────────┘          ▼
                                                       (volta ao prompt)  segue o código
```

É o "dividir para conquistar" da aula 7: cada função resolve um problema **pequeno**. Uma função que perguntasse, validasse, repetisse e tratasse o Cancelar ao mesmo tempo faria quatro coisas; aqui cada parte tem o seu lugar.

No projeto de hoje (seção 10.11), você escreve duas funções de pergunta do mesmo jeito: `somenteDigitos` (o desafio da aula 9, agora como função) e `estaNaFaixa`. A leitura com `do...while` e `cancelou` fica igual à de cima.

## 10.11 Projeto da disciplina: a entrega de hoje

Hoje o projeto chega ao **CP3**: o menu validado, o CRUD de **cursos** (cadastrar, listar, buscar, alterar, excluir) com os cursos em **arrays paralelos** e a lista dos **laboratórios**, tudo organizado em **funções**. O roteiro é o README que você escreveu na aula 7: cada procedimento ou função do `.alg` vira uma `function`.

**Hoje:** o seu `prompt/script.js` é reorganizado em funções. A turma da aula 9 sai por enquanto: ela volta na aula 11, junto com os professores e as reservas. As constantes da aula 8 podem ficar no topo.

Por que cursos? O laboratório é um **espaço físico**: a escola não cria um laboratório novo pelo sistema. Por isso os laboratórios só são **listados**. Quem muda de verdade são os cursos, as turmas e os professores.

### Dados que o programa precisa conhecer

Os dados ficam em **arrays globais** (seção 10.9), com estes nomes:

| Array | Conteúdo inicial |
|---|---|
| `nomesDosLaboratorios` | `"Eletrotécnica"`, `"Informática"`, `"Radiologia"`, `"Segurança no trabalho"`, `"Enfermagem"` |
| `capacidadesDosLaboratorios` | `20`, `30`, `15`, `25`, `20` |
| `idsDosCursos` | `1` a `10` |
| `siglasDosCursos` | os 10 cursos da tabela abaixo |
| `nomesDosCursos` | os 10 cursos da tabela abaixo |

| id | Sigla | Nome |
|---|---|---|
| 1 | ADM | Administração |
| 2 | BCV | BCV |
| 3 | DSI | Desenvolvimento de sistemas |
| 4 | EIC | EIC |
| 5 | ELP | ELP |
| 6 | ELT | Eletrotécnica |
| 7 | ENF | Enfermagem |
| 8 | FLB | FLB |
| 9 | RAD | Radiologia |
| 10 | SEG | Segurança no trabalho |

São os cursos e laboratórios do app real da escola (os mesmos dos `.csv` da pasta `dados/`). A posição 0 dos três arrays de cursos é o mesmo curso (id 1, ADM, Administração). O **id** identifica o curso e nunca muda, mesmo que a sigla ou o nome mudem. Uma variável `proximoIdCurso`, que começa em `11`, guarda o id do próximo curso cadastrado.

### O que o programa faz

1. **Menu principal.** Repete até o usuário escolher Sair:

   ```
   RESERVA DE LABORATÓRIOS

   1 - Cadastrar curso
   2 - Listar cursos
   3 - Buscar curso
   4 - Alterar curso
   5 - Excluir curso
   6 - Listar laboratórios
   7 - Sair
   ```

   Aceita só dígitos (os espaços do começo e do fim são ignorados): letras, sinal, ponto ou vazio mostram "Digite apenas números.". Número fora de 1 a 7 mostra "Opção inválida. Escolha de 1 a 7.". Cancelar vale como Sair. Ao sair: "Até logo!".
2. **Listar laboratórios.** Um `alert` com `LABORATÓRIOS` e a lista numerada: `1. Eletrotécnica - 20 lugares`.
3. **Listar cursos.** Um `alert` com `CURSOS` e a lista numerada: `1. ADM - Administração`. Sem cursos: "Nenhum curso cadastrado.".
4. **Cadastrar curso.** Lê a sigla e depois o nome, cada um até ser válido:
   - sigla vazia: "A sigla é obrigatória.";
   - sigla que já existe, sem diferenciar maiúsculas: "A sigla ADM já existe.";
   - nome vazio: "O nome é obrigatório.";
   - a sigla é guardada **em maiúsculas** (`dsw` vira `DSW`);
   - Cancelar em qualquer leitura sai do cadastro **sem gravar nada**;
   - no fim: "Curso cadastrado: DSW - Desenvolvimento web". O curso novo recebe o `proximoIdCurso`.
5. **Buscar curso.** Lê o texto procurado (vazio: "Digite o que deseja procurar."). Um curso aparece se a **sigla** for igual ao texto **ou** se o **nome** contiver o texto, sem diferenciar maiúsculas. O resultado mantém o número da lista. Título do `alert`: `RESULTADO DA BUSCA`. Sem resultado: "Nenhum curso encontrado.".
6. **Alterar curso.** O usuário escolhe o curso **pela lista numerada**. Depois, a nova sigla e o novo nome: **em branco mantém** o valor atual. A sigla nova não pode repetir a de **outro** curso, mas manter a própria sigla é aceito. O id não muda. No fim: "Curso alterado: DSW - Desenvolvimento web para a internet".
7. **Excluir curso.** O usuário escolhe o curso pela lista numerada e **confirma** ("Excluir BCV - BCV?"). Só com OK o curso sai dos **três** arrays: "Curso excluído com sucesso.".
8. **Escolher da lista** (alterar e excluir). A pergunta mostra a lista numerada. Letras: "Digite apenas números."; número fora da lista: "Escolha de 1 a 10." (o máximo é o tamanho da lista). Cancelar volta ao menu sem mudar nada.

### Funções que o seu código precisa ter

O nome, os parâmetros e o que a função devolve são **obrigatórios**: nas aulas 11 e 12, o código cresce a partir deles.

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `somenteDigitos(texto)` | um texto | `true` ou `false` | `true` se o texto não é vazio e só tem dígitos |
| `estaNaFaixa(numero, minimo, maximo)` | um número e a faixa | `true` ou `false` | `true` se o número está entre o mínimo e o máximo (inclusive) |
| `siglaJaExiste(sigla, posicaoIgnorada)` | uma sigla e uma posição | `true` ou `false` | `true` se **outra** posição já usa essa sigla, sem diferenciar maiúsculas |
| `textoDoCurso(posicao)` | uma posição | texto | `"ADM - Administração"` |
| `listaDeCursos()` | nada | texto | A lista numerada, uma linha por curso |
| `listarCursos()` | nada | nada | Mostra a lista (ou "Nenhum curso cadastrado.") |
| `listarLaboratorios()` | nada | nada | Mostra a lista dos laboratórios |
| `escolherCurso(pergunta)` | o texto da pergunta | posição ou `-1` | Mostra a pergunta com a lista e devolve a **posição** no array do curso escolhido (o número visto menos 1), ou `-1` se o usuário cancelar |
| `cadastrarCurso()` | nada | nada | Item 4 |
| `buscarCurso()` | nada | nada | Item 5 |
| `alterarCurso()` | nada | nada | Item 6 |
| `excluirCurso()` | nada | nada | Item 7 |
| `menuPrincipal()` | nada | nada | Item 1. A chamada `menuPrincipal();` é a **única** linha fora das funções que executa algo |

As três primeiras são **funções de pergunta** (seção 10.10): não usam `prompt` nem `alert`.

### Dicas (sem a resposta)

- A `somenteDigitos` é o desafio da aula 9 dentro de uma função. Ela tem o mesmo formato da `somenteMaiusculas` da seção 10.10, com `"0"` e `"9"` no lugar de `"A"` e `"Z"`.
- Toda leitura que insiste usa o bloco `do...while` com `cancelou` da seção 10.10. Depois do bloco, se o usuário cancelou, um `return;` sai da função (seção 10.7).
- **Busca linear** é olhar um por um, do começo ao fim, até achar. O `return true` sai assim que encontra; o `return false` só acontece depois de olhar **todos**.
- O `posicaoIgnorada` existe por causa do **alterar**: ao manter a sigla `ADM` do próprio curso ADM, ela não pode contar como repetida. No cadastro, passe `-1`, uma posição que não existe.
- O `push` e o `splice` são feitos nos **três** arrays de cursos, sempre juntos (seção 10.4).
- Na busca, `toLowerCase()` e `includes` fazem a busca por parte do nome (seção 10.4).
- O número que o usuário vê começa em 1; a posição no array começa em 0.
- No menu, zere a `opcao` no começo de cada volta. Sem isso, a opção da volta anterior encerra o laço de dentro antes de perguntar.
- No `estaNaFaixa` da escolha, o máximo é o tamanho da lista. Assim a mesma função serve com 10 ou com 11 cursos.

### Exemplo de execução

```
prompt   (menu)                                1
prompt   Sigla do curso (ex.: ADM):            adm
alert    A sigla ADM já existe.
prompt   Sigla do curso (ex.: ADM):            dsw
prompt   Nome do curso:                        (Enter)
alert    O nome é obrigatório.
prompt   Nome do curso:                        Desenvolvimento web
alert    Curso cadastrado: DSW - Desenvolvimento web
prompt   (menu)                                2
alert    CURSOS

         1. ADM - Administração
         2. BCV - BCV
         ...
         10. SEG - Segurança no trabalho
         11. DSW - Desenvolvimento web
prompt   (menu)                                Cancelar
alert    Até logo!
```

### Casos de teste

**Funções de pergunta.** Teste no console (F12) antes de seguir:

| Chamada | Esperado |
|---|---|
| `somenteDigitos("25")` | `true` |
| `somenteDigitos("2a")` | `false` |
| `somenteDigitos("")` | `false` |
| `estaNaFaixa(70, 1, 60)` | `false` |
| `estaNaFaixa(60, 1, 60)` | `true` |
| `siglaJaExiste("adm", -1)` | `true` (cadastro de um ADM novo: recusa) |
| `siglaJaExiste("adm", 0)` | `false` (alterar o próprio ADM mantendo a sigla: aceita) |
| `textoDoCurso(2)` | `"DSI - Desenvolvimento de sistemas"` |

**Roteiro do CP3.** Siga na ordem, com o programa recém-aberto:

| Passo | O que fazer | Resultado esperado |
|---|---|---|
| 1 | Menu: `0`, `9`, `abc`, `-1`, `2.5`, vazio | Todos recusados: "Opção inválida. Escolha de 1 a 7." para `0` e `9`; "Digite apenas números." para o resto |
| 2 | Listar cursos e listar laboratórios | 10 cursos; 5 laboratórios |
| 3 | Cadastrar: sigla vazia, depois `adm` | "A sigla é obrigatória."; "A sigla ADM já existe." |
| 4 | Cadastrar: sigla `dsw`, nome vazio, depois "Desenvolvimento web" | "O nome é obrigatório."; depois "Curso cadastrado: DSW - Desenvolvimento web" |
| 5 | Listar cursos | `11. DSW - Desenvolvimento web` |
| 6 | Buscar `adm`, depois `segur` | `1. ADM - Administração` (pela sigla); `10. SEG - Segurança no trabalho` (pelo nome) |
| 7 | Buscar `xyz` | "Nenhum curso encontrado." |
| 8 | Alterar o 11: sigla em branco, nome novo | A sigla continua DSW; o nome muda |
| 9 | Alterar o 11: sigla `ADM`, depois Cancelar | "A sigla ADM já existe."; o Cancelar volta ao menu sem mudar nada |
| 10 | Excluir o 2 e clicar em Cancelar no `confirm` | Nada muda |
| 11 | Excluir o 2 e confirmar; listar | "Curso excluído com sucesso."; o antigo 3 (DSI) virou o 2 |
| 12 | Alterar: na lista, `0`, depois `12`, depois Cancelar | Duas vezes "Escolha de 1 a 10." (agora são 10 cursos); nada muda |
| 13 | Começar um cadastro e clicar em Cancelar no nome | Nada é gravado |
| 14 | Cancelar no menu | "Até logo!" |

### Guardar no repositório da turma

Dentro de `alunos/joao-lucas/`, na branch `joao-lucas/cp3`:

```
git add prompt/script.js
git commit -m "feat: adiciona CRUD de cursos em funcoes"
git push
```

Agora, abra o Pull Request da branch `joao-lucas/cp3` para a `main` e confira o check do Action. O Action confere três coisas: você só mexeu na sua pasta, os `.js` passam no `node --check` e não há arquivo indevido. Se o check falhar, corrija na mesma branch e faça push de novo: o PR atualiza sozinho. O professor revisa e comenta no PR; você corrige na mesma branch, e o professor faz o merge.

## 10.12 Erros comuns

| Sintoma | Causa |
|---|---|
| A função nunca roda | Foi declarada mas não foi chamada, ou foi chamada sem os parênteses (`menuPrincipal;`) |
| Variável recebe `undefined` | A função não tem `return` (só tem `console.log` ou `alert`) |
| Resultado `NaN` numa função de conta | Chamou com menos argumentos: o parâmetro que faltou é `undefined` |
| Argumentos "trocados" | A ordem da chamada é diferente da ordem dos parâmetros |
| `x is not defined` fora da função | A variável é local da função |
| Código depois do `return` não roda | O `return` encerra a função na hora |
| O primeiro curso nunca aparece | O `for` começou em `i = 1` |
| `undefined` no fim da lista | O `for` usou `i <= siglasDosCursos.length` em vez de `<` |
| Excluiu o curso errado | Esqueceu de fazer `numero - 1` para virar posição |
| Sigla de um curso com o nome de outro | `splice` ou `push` feito em só **um** dos arrays paralelos |
| A busca não acha "admin" | Faltou `toLowerCase()` em um dos lados |
| `ADM` e `adm` cadastrados como cursos diferentes | Faltou `toUpperCase()` ao guardar ou ao comparar no `siglaJaExiste` |
| No alterar, manter a própria sigla dá "já existe" | Passou `-1` em vez da `posicao` do curso para o `siglaJaExiste` |
| O menu aparece uma vez e depois some (ou repete a mesma opção sem perguntar) | Faltou `opcao = 0;` no começo da volta: a opção anterior já faz o laço de dentro terminar |
| A aba congelou numa leitura | O bloco `null` não marca `cancelou = true`, ou o `else` final não guarda o valor lido |
| Cancelar no meio do cadastro grava mesmo assim | Faltou `if (cancelou === true) { return; }` depois de uma das leituras |
| `somenteDigitos(" 2")` dá `false` | O espaço não é dígito: faltou `.trim()` antes de chamar |

## 10.13 Exercícios em aula

1. **Maior e menor.** Crie as funções `maiorValor(lista)` e `menorValor(lista)` e teste com `[12, 7, 30, 5, 18, 9]` e com `[-3, -8, -1]`.
2. **Contar pares com função.** Crie `contarPares(lista)` usando a função `ehPar(numero)` dentro do laço.
3. **Saudação.** Crie `saudacao(nome, periodo)` que **devolve** "Bom dia, Ana!" (período 1), "Boa tarde, Ana!" (2) ou "Boa noite, Ana!" (3). Use o valor devolvido num `alert`.
4. **Return ou console.log?** Sem rodar, diga o que aparece no console:
   ```javascript
   function triplo(n) { console.log(n * 3); }
   function quadrado(n) { return n * n; }
   let x = triplo(2);
   let y = quadrado(3);
   console.log(x, y, quadrado(y));
   ```
5. **Lista de compras.** Comece com `let compras = [];`. Com um laço, leia itens até o usuário cancelar (`push` em cada um). Depois, mostre a lista numerada (com uma função `listaNumerada(lista)` que **devolve** o texto) e pergunte qual item remover (`splice`).
6. **Média da turma.** Leia N notas num array (N validado com o bloco `do...while` + `somenteDigitos` + `estaNaFaixa`, de 1 a 40) e mostre a média, a maior nota e quantas ficaram acima da média, usando as funções `media`, `maiorValor` e uma nova `contarAcimaDe(lista, valor)`.
7. **(Projeto) Total de lugares.** Crie `totalDeLugares()` que **devolve** a soma de todas as capacidades dos laboratórios e mostre-o no fim da listagem dos laboratórios: "Total: 110 lugares em 5 laboratórios".
8. **(Projeto) Nome de curso repetido.** No cadastro, recuse um **nome** de curso que já existe (sem diferenciar maiúsculas). Crie `nomeDeCursoJaExiste(nome, posicaoIgnorada)`, no mesmo formato do `siglaJaExiste`.
9. **Função de pergunta.** Crie `ehNomeValido(texto)` que devolve `false` para `null` e para texto vazio (ou só com espaços) e `true` para o resto. Teste no console com `null`, `""`, `"   "` e `"Administração"`. Depois, use-a no bloco do nome do cadastro.

## 10.14 Desafio para a próxima aula

**Validar a sigla: só letras, de 2 a 4.** Hoje o cadastro aceita `A`, `ADMIN1` e `12`. A regra do projeto é: a sigla tem **de 2 a 4 letras**, sem número, espaço ou acento.

- Crie a função de pergunta `siglaValida(sigla)`, que devolve `true` ou `false` (sem `prompt` nem `alert`, como a `somenteDigitos`);
- dica: transforme em maiúsculas e confira, letra por letra, se cada uma está entre `"A"` e `"Z"` (o mesmo truque do `somenteDigitos`, que confere entre `"0"` e `"9"`);
- use-a no cadastro e no alterar, com a mensagem "A sigla deve ter de 2 a 4 letras.";
- teste no console: `siglaValida("ADM")` → `true`; `siglaValida("a")`, `siglaValida("ADMIN")`, `siglaValida("AD1")` e `siglaValida("ÁGU")` → `false`.

Por fim, **conte** quantos blocos `do...while` de validação o seu `script.js` tem e anote o número no `README.md` da sua pasta (`alunos/joao-lucas/README.md`). Esse número volta na aula 12.

Commit e push na branch `joao-lucas/cp3` (o PR aberto recebe o commit novo). Depois do merge, comece o CP4:

```
git switch main
git pull
git switch -c joao-lucas/cp4
```

Na aula 11, os arrays paralelos viram **objetos**, e chegam as turmas, os professores e as reservas.

## 10.15 Resumo

- **Array**: lista entre `[ ]`; índice começa em **0**; o último é `length - 1`; fora dos limites dá `undefined`;
- Percorrer: `for (let i = 0; i < lista.length; i++)`; na tela, mostre `i + 1`;
- `push` (fim), `pop` (tira do fim), `splice(posicao, 1)` (tira do meio), `join` (vira texto), `includes` (existe?); em texto, `toLowerCase().includes(...)` faz busca parcial;
- **Função**: `function nome(parametros) { ... }`; declarar não é executar; chamar = `nome(argumentos)`;
- `return` **devolve** o valor e encerra a função; `console.log` só **mostra**. Sem `return`, a função devolve `undefined`;
- Procedimento = função sem `return` de valor; função = com `return`;
- **Escopo**: o que é declarado dentro da função é local; os arrays do sistema ficam globais;
- **Funções de pergunta** (`somenteDigitos`, `estaNaFaixa`, `siglaJaExiste`) recebem um valor e devolvem `true`/`false`, sem `prompt` nem `alert`; a leitura com `do...while` + `cancelou` fica em quem chama;
- **Busca linear**: olhar um por um até achar (`siglaJaExiste`, `buscarCurso`);
- No projeto: laboratórios só listados; cursos em arrays paralelos com `textoDoCurso`, `listaDeCursos`, `listarCursos`, `escolherCurso`, `cadastrarCurso`, `alterarCurso`, `buscarCurso`, `excluirCurso`, `listarLaboratorios`, `menuPrincipal`. **CP3.**
