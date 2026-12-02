**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-08-js-primeiro-contato-tipos-e-operadores/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-10-js-arrays-e-funcoes/README.md)

---

# AULA 9 — JavaScript: decisões e laços

## Objetivos da aula

- Decidir com `if`, `else if` e `else` (o `se ... senao` do Portugol);
- Escolher entre várias opções com `switch` (o `escolha ... caso`);
- Tratar o **Cancelar** do `prompt` (`null`) e a digitação inválida (`NaN`, com `isNaN`);
- Repetir com `while`, `do...while` e `for` (o `enquanto`, o `repita` e o `para`);
- Usar contador e acumulador em JavaScript;
- Reconhecer o **operador ternário** e o **`for...of`** ao ler código de outras pessoas (o projeto não usa);
- Montar o **menu principal validado** do projeto, as validações do cadastro de turma com laço e o dia e o turno com `switch`.

## 9.1 Da aula 8 para a aula 9: o JS começa a decidir

Na aula 8, o programa mostrava `A turma cabe? false` e seguia em frente como se nada fosse. Um sistema de verdade precisa **reagir**: se a turma não cabe, avisar e perguntar de novo. Para isso, o JS precisa das duas estruturas que você já conhece do VisualG: **decisão** e **repetição**.

A lógica é a mesma das aulas 4 e 5. Muda só a escrita:

```
 PORTUGOL                                   JAVASCRIPT
 se cond entao ... senao ... fimse          if (cond) { ... } else { ... }
 escolha x  caso 1 ... outrocaso ...        switch (x) { case 1: ... break; default: ... }
 enquanto cond faca ... fimenquanto         while (cond) { ... }
 repita ... ate cond                        do { ... } while (!cond);
 para i de 1 ate n faca ... fimpara         for (let i = 1; i <= n; i++) { ... }
```

As **chaves** `{ }` fazem o papel do `fimse`, `fimenquanto` e `fimpara`: marcam onde o bloco começa e termina.

## 9.2 `if`, `else if`, `else`

```javascript
let alunos = Number(prompt("Número de alunos:"));
let capacidade = 30;

if (alunos <= capacidade) {
    alert("A turma cabe no laboratório.");
} else {
    alert("A turma NÃO cabe: faltam " + (alunos - capacidade) + " lugares.");
}
```

- a condição fica **entre parênteses**;
- o bloco de cada caminho fica **entre chaves**;
- o `else` é opcional.

Quando há **mais de dois caminhos**, encadeamos com `else if`. **Exemplo clássico: aprovado, recuperação ou reprovado** ([`exemplos/classicos/script.js`](exemplos/classicos/script.js)):

```javascript
let media = Number(prompt("Média final do aluno (0 a 10):"));

if (media >= 7) {
    alert("Aprovado");
} else if (media >= 5) {
    alert("Recuperação");
} else {
    alert("Reprovado");
}
```

```
         media >= 7 ? ── sim ──► Aprovado
              │
             não
              ▼
         media >= 5 ? ── sim ──► Recuperação
              │
             não
              ▼
          Reprovado
```

O JS testa **de cima para baixo** e para no **primeiro** caminho verdadeiro. Por isso, no segundo teste, não precisamos escrever `media < 7 && media >= 5`: se chegou ali, já sabemos que a média é menor que 7.

Condições compostas usam os operadores lógicos da aula 8:

```javascript
if (alunos >= 1 && alunos <= 60) { ... }              // e
if (dia < 1 || dia > 6) { ... }                        // ou
if (!confirmou) { ... }                                // não
```

## 9.3 `switch`: o `escolha ... caso`

Quando a decisão compara **uma** variável com **vários valores fixos**, o `switch` fica mais limpo que uma fila de `else if`. **Exemplo clássico: dia da semana.**

```javascript
let numeroDoDia = Number(prompt("Número do dia (1 = segunda ... 5 = sexta):"));
let nomeDoDia = "";

switch (numeroDoDia) {
    case 1:
        nomeDoDia = "Segunda";
        break;
    case 2:
        nomeDoDia = "Terça";
        break;
    // ... casos 3, 4 e 5 ...
    default:
        nomeDoDia = "Dia inválido";
}
```

| Portugol | JavaScript |
|---|---|
| `escolha numeroDoDia` | `switch (numeroDoDia) {` |
| `caso 1` | `case 1:` |
| `outrocaso` | `default:` |
| `fimescolha` | `}` |

**O `break` é obrigatório** em cada `case`. Sem ele, o JS **continua executando** os casos de baixo (isso se chama "cair" para o próximo caso):

```javascript
switch (2) {
    case 1:
        console.log("um");
    case 2:
        console.log("dois");      // entra aqui...
    case 3:
        console.log("três");      // ...e continua aqui, porque faltou o break!
}
// mostra "dois" e "três"
```

O `switch` compara com `===`: `switch ("2")` **não** entra no `case 2`, porque texto não é igual a número. Por isso o `Number()` antes é essencial.

## 9.4 Quando o usuário clica em Cancelar: `null`

Na aula 8, ficou uma pergunta no ar: o que acontece quando o usuário clica em **Cancelar** no `prompt`? O `prompt` devolve um valor especial: **`null`** ("nada").

```javascript
let nome = prompt("Nome:");
console.log(nome);           // null (se cancelou)
console.log(typeof nome);    // "object" (curiosidade do JS: typeof null é "object")
```

E o `null` causa problemas em cascata:

```javascript
Number(null)        // 0      → como se tivesse digitado zero!
"Turma " + null     // "Turma null"
null.trim()         // ERRO: Cannot read properties of null (reading 'trim')
```

Regra do curso: **teste o `null` logo depois do `prompt`, antes de qualquer outra coisa.**

```javascript
let resposta = prompt("Nome da turma:");
if (resposta === null) {
    alert("Cadastro cancelado.");
} else {
    let nome = resposta.trim();     // trim() tira os espaços do começo e do fim
    alert("Nome: " + nome);
}
```

## 9.5 Quando o usuário digita letras: `isNaN`

O outro problema da aula 8: `Number("abc")` dá `NaN`. E o `NaN` é traiçoeiro: **toda comparação com `NaN` dá `false`**.

```javascript
let alunos = Number("abc");        // NaN
alunos < 1                          // false
alunos > 60                         // false   → passaria numa validação de faixa!
alunos === NaN                      // false   → nem ele é igual a ele mesmo
```

Para perguntar "isso é `NaN`?", existe o **`isNaN()`**. **Exemplo da biblioteca da escola:** cada livro tem de 1 a 20 exemplares.

```javascript
let exemplares = Number(prompt("Exemplares do livro (1 a 20):"));

if (isNaN(exemplares)) {
    alert("Digite apenas números.");
} else if (exemplares < 1 || exemplares > 20) {
    alert("O livro deve ter de 1 a 20 exemplares.");
} else {
    alert("Exemplares: " + exemplares);
}
```

A ordem importa: **primeiro** o `isNaN`, depois a faixa.

### 9.5.1 *Truthy* e *falsy*: o que o `if` entende como verdadeiro

No Portugol, o `se` só aceita uma condição lógica (`verdadeiro` ou `falso`). No JavaScript, o `if` aceita **qualquer valor**: se não for `true` nem `false`, ele converte sozinho. Os valores que viram `false` são chamados de ***falsy*** ("falsos"); todo o resto é ***truthy*** ("verdadeiros").

A lista de *falsy* é curta. São só **6**, e vale decorar:

| Valor *falsy* | Onde aparece no nosso projeto |
|---|---|
| `false` | Uma condição que deu falso |
| `0` | `Number("")` (campo vazio) ou `Number(null)` |
| `""` (texto vazio) | O usuário só apertou Enter no `prompt` |
| `null` | O usuário clicou em **Cancelar** no `prompt` |
| `undefined` | Variável criada sem valor (`let x;`) |
| `NaN` | `Number("abc")` |

**Todo o resto é *truthy***, inclusive alguns que enganam:

```javascript
if ("0")     { }   // entra! "0" é um TEXTO com um caractere, não o número zero
if (" ")     { }   // entra! um espaço já não é texto vazio
if ("false") { }   // entra! é a PALAVRA false, um texto qualquer
if (-5)      { }   // entra! só o 0 é falsy; negativo é truthy
```

Por isso você vai encontrar, em códigos da internet, coisas assim:

```javascript
let resposta = prompt("Nome da turma:");
if (resposta) {
    alert("Nome: " + resposta);          // entra com qualquer texto preenchido
} else {
    alert("Cancelou ou deixou vazio");   // null (Cancelar) e "" (Enter) caem aqui
}
```

E o `!` (não) também usa essa conversão: `!""` dá `true`, `!"Carla"` dá `false`. Daí o padrão `if (!resposta)`, que significa "se não tem resposta".

Funciona, mas tem dois problemas para quem está começando:

1. **Junta casos diferentes:** `null` (o usuário **desistiu**) e `""` (o usuário **esqueceu** de digitar) caem no mesmo `else`. No nosso sistema, o primeiro deve cancelar o cadastro e o segundo deve perguntar de novo.
2. **Esconde a intenção:** quem lê `if (alunos)` não sabe se você quis dizer "não é zero", "não é `NaN`" ou "não está vazio".

> **Regra do curso:** escreva a comparação completa: `resposta === null`, `nome === ""`, `isNaN(alunos)`, `opcaoValida === false`. É mais longo, mas cada `if` diz exatamente o que testa. *Truthy* e *falsy* são para **reconhecer** no código dos outros, não para usar no projeto.

```javascript
let resposta = prompt("Nome da turma:");
if (resposta === null) {
    alert("Cadastro cancelado.");            // desistiu
} else if (resposta.trim() === "") {
    alert("O nome é obrigatório.");          // esqueceu
} else {
    alert("Nome: " + resposta.trim());
}
```

## 9.6 `while`: repita enquanto

O `while` testa **antes** de entrar (pode rodar zero vezes), como o `enquanto` do VisualG. **Exemplo clássico: adivinhe o número.**

```javascript
const SEGREDO = Math.floor(Math.random() * 10) + 1;   // receita: sorteia de 1 a 10
let palpite = 0;
let tentativas = 0;
let desistiu = false;

while (palpite !== SEGREDO && desistiu === false) {
    let resposta = prompt("Adivinhe o número (1 a 10):");
    if (resposta === null) {
        desistiu = true;                  // Cancelar encerra o jogo
    } else {
        palpite = Number(resposta);
        tentativas++;                     // contador
        if (palpite > SEGREDO) {
            alert("Alto demais.");
        } else if (palpite < SEGREDO) {
            alert("Baixo demais.");
        }
    }
}
```

Repare na variável `desistiu`: um `boolean` que controla o laço é uma **bandeira** (*flag*), como o `livre` da aula 6. Sem ela, o Cancelar viraria `Number(null) = 0`, que nunca é o segredo, e o laço **nunca terminaria**.

> **Laço infinito:** se a condição nunca ficar falsa, a aba congela. Feche a aba (ou o navegador) e confira: algo **dentro** do laço precisa caminhar para encerrar a condição.

## 9.7 `do...while`: o `repita ... ate`

O `do...while` testa **depois**, então roda **pelo menos uma vez**. É a escolha natural para "pergunte até a resposta ser válida":

```javascript
let exemplares = 0;
do {
    exemplares = Number(prompt("Exemplares do livro (1 a 20):"));
    if (isNaN(exemplares) || exemplares < 1 || exemplares > 20) {
        alert("O livro deve ter um número de 1 a 20 exemplares.");
    }
} while (isNaN(exemplares) || exemplares < 1 || exemplares > 20);
```

**Atenção à tradução do Portugol.** O `repita ... ate` diz quando **parar**; o `do...while` diz quando **continuar**. A condição fica **invertida**:

```
 PORTUGOL (para quando for válida)              JAVASCRIPT (continua enquanto for inválida)
 repita                                         do {
    leia(exemplares)                                exemplares = Number(prompt("..."));
 ate (exemplares >= 1) e (exemplares <= 20)     } while (exemplares < 1 || exemplares > 20);
```

Para inverter: `>=` vira `<`, `<=` vira `>`, e o `e` vira `ou` (`||`).

## 9.8 `for`: o `para`

Quando você sabe **quantas vezes** vai repetir, use o `for`. **Exemplo clássico: tabuada.**

```javascript
let numeroDaTabuada = Number(prompt("Tabuada de qual número?"));
let tabuada = "";                           // acumulador de TEXTO
for (let i = 1; i <= 10; i++) {
    tabuada = tabuada + numeroDaTabuada + " x " + i + " = " + (numeroDaTabuada * i) + "\n";
}
alert(tabuada);
```

```
   for ( let i = 1 ;  i <= 10 ;  i++ )
         ─────────    ───────    ───
             │           │        └── PASSO: depois de cada volta (o "de 1 em 1")
             │           └── CONDIÇÃO: continua ENQUANTO for verdadeira
             └── INÍCIO: roda uma vez, antes de tudo
```

É o `para i de 1 ate 10 faca`. Repare no truque do `alert`: em vez de 10 janelas, **acumulamos** as linhas num texto e mostramos uma vez só.

**Contador e acumulador** funcionam como no VisualG. Média de N notas:

```javascript
let soma = 0;                                        // acumulador: nasce FORA do laço
for (let i = 1; i <= quantidade; i++) {
    let nota = Number(prompt("Nota " + i + ":"));
    soma = soma + nota;                              // ou: soma += nota;
}
alert("Média: " + (soma / quantidade).toFixed(1));
```

**Qual laço usar?**

| Situação | Laço |
|---|---|
| Sei quantas vezes (10 notas, tabuada até 10) | `for` |
| Preciso perguntar pelo menos uma vez e repetir se inválido | `do...while` |
| Repito enquanto algo for verdade, podendo não entrar nenhuma vez | `while` |

### 9.8.1 Para reconhecer ao ler código: operador ternário e `for...of`

Duas formas curtas aparecem muito em códigos da internet, em tutoriais e em respostas de IA. **O projeto não usa nenhuma das duas**: elas estão aqui só para você reconhecer quando encontrar.

**Operador ternário** (`condição ? valorSeVerdadeiro : valorSeFalso`). É um `if/else` que **devolve um valor**, escrito numa linha só:

```javascript
let situacao = media >= 7 ? "Aprovado" : "Reprovado";
```

Leia assim: "a média é maior ou igual a 7? Se sim, `"Aprovado"`; se não, `"Reprovado"`". É o mesmo que:

```javascript
let situacao = "";
if (media >= 7) {
    situacao = "Aprovado";
} else {
    situacao = "Reprovado";
}
```

**`for...of`**. Percorre uma lista entregando **cada valor**, sem o contador `i`. As listas (arrays) chegam na aula 10; por enquanto, veja com um texto, que também tem posições:

```javascript
let sigla = "ADM";
for (const letra of sigla) {
    console.log(letra);          // "A", depois "D", depois "M"
}
```

É o mesmo que o `for` clássico:

```javascript
for (let i = 0; i < sigla.length; i++) {
    console.log(sigla[i]);
}
```

> **Regra do curso:** no projeto, use sempre `if/else` e o `for` clássico (`let i = 0; i < ...; i++`). Eles são mais longos, mas mostram cada passo, como o `se` e o `para` do Portugol. O ternário e o `for...of` são para **ler** o código de outras pessoas.

## 9.9 Projeto da disciplina: a entrega de hoje

**Hoje:** o seu `prompt/script.js` da aula 8 vira um **sistema com menu**. O código em sequência da aula 8 sai: o cadastro e a reserva passam para dentro do menu. As constantes da aula 8 ficam.

> Ainda não temos **arrays** nem **funções** (aula 10). Por isso, o sistema guarda **uma** turma em variáveis, e cada validação é escrita no lugar onde é usada. Repare quantas vezes a mesma validação aparece: é o mesmo incômodo da aula 7, e a solução será a mesma.

### O que o programa faz

1. **Dados de uma turma.** O programa começa com a turma `ADM09`, de 28 alunos. O cadastro troca essa turma por outra. O laboratório continua sendo o de Informática (30 lugares), nas constantes da aula 8.
2. **Menu principal.** O menu repete até o usuário escolher Sair:

   ```
   RESERVA DE LABORATÓRIOS

   1 - Cadastrar turma
   2 - Ver turma
   3 - Nova reserva (laboratório de Informática)
   4 - Sair
   ```

   - Opção com letras: "Digite apenas números." e o menu aparece de novo.
   - Opção fora de 1 a 4, ou com casas decimais (`2.5`): "Opção inválida. Escolha de 1 a 4." e o menu aparece de novo.
   - **Cancelar** no menu vale como Sair.
   - Ao sair: "Até logo!".
3. **Cadastrar turma.** Cada campo é perguntado **até ser válido**:
   - nome obrigatório: "O nome da turma é obrigatório.". Cancelar e um nome só com espaços contam como vazio;
   - alunos de 1 a 60: "A turma deve ter de 1 a 60 alunos.". Letras também recebem essa mensagem.

   Só **depois** das duas leituras o programa troca a turma guardada. No fim: "Turma DSI02 cadastrada com 24 alunos."
4. **Ver turma.** Um `alert` com `TURMA`, uma linha em branco e `ADM09 - 28 alunos`.
5. **Nova reserva.**
   - Lê o dia (1 a 6) até ser válido: "Escolha um dia de 1 a 6.". A pergunta mostra a lista dos dias, de `1 - Segunda` a `6 - Sábado`.
   - Lê o turno (1 a 3) até ser válido: "Escolha um turno de 1 a 3.". A pergunta mostra `1 - Manhã (08h às 12h)`, `2 - Tarde (13h30 às 17h30)` e `3 - Noite (18h30 às 22h30)`.
   - Transforma o número do dia no nome (`Segunda` ... `Sábado`) e o número do turno no nome e no horário (`Tarde` e `13h30 às 17h30`).
   - Confere as regras, **nesta ordem**:
     1. sábado fora da manhã: "No sábado, só o turno da manhã.";
     2. a turma não cabe: "A turma não cabe: ADM09 tem 35 alunos e o laboratório de Informática tem 30 lugares.";
     3. senão, um `confirm` com o resumo (formato no exemplo de execução). OK mostra "Reserva confirmada!"; Cancelar mostra "Reserva cancelada.".

### Constantes e variáveis que o código precisa ter

Além das constantes da aula 8:

| Nome | O que guarda |
|---|---|
| `OPCAO_SAIR` | constante: `4` |
| `nomeDaTurma` | o nome da turma guardada (começa com `"ADM09"`) |
| `alunos` | os alunos da turma guardada (começa com `28`) |
| `opcao` | a opção escolhida no menu |
| `nomeDoDia` | `"Segunda"` ... `"Sábado"` |
| `nomeDoTurno` e `horario` | `"Manhã"` e `"08h às 12h"`, e assim por diante |

### Dicas (sem a resposta)

- O menu tem **dois** laços: um de fora, que repete o menu até Sair, e um de dentro, que repete a pergunta até a opção ser válida (seções 9.6 e 9.7).
- Teste o Cancelar (`null`) **antes** de converter a resposta (seção 9.4).
- Primeiro o `isNaN`, depois a faixa (seção 9.5).
- O resto da divisão de um número inteiro por 1 é sempre 0. Assim você recusa o `2.5`.
- Para o nome, um Cancelar pode virar `""`, e o `trim()` faz um nome só com espaços contar como vazio (seção 9.4).
- O dia e o turno viram texto com `switch` (seção 9.3). É o desafio da aula 4 ("Terça, tarde: 13h30 às 17h30"), agora em JS.
- As regras da reserva são um `if / else if / else` (seção 9.2). A ordem do `if` é a ordem da lista acima.
- O conflito de horário ainda não existe: ele volta na aula 11, quando as reservas forem guardadas numa lista.

### Exemplo de execução

```
prompt   (menu)                       abc
alert    Digite apenas números.
prompt   (menu)                       9
alert    Opção inválida. Escolha de 1 a 4.
prompt   (menu)                       3
prompt   Dia: (lista dos dias)        3
prompt   Turno: (lista dos turnos)    2
confirm  Confirmar a reserva?

         Laboratório de Informática
         Turma ADM09 (28 alunos, sobram 2 lugares)
         Ocupação: 93%
         Quarta, Tarde (13h30 às 17h30)            OK
alert    Reserva confirmada!
prompt   (menu)                       Cancelar
alert    Até logo!
```

### Casos de teste

Teste como um usuário chato. O resultado precisa ser o da última coluna.

| Onde | O que digitar | Resultado esperado |
|---|---|---|
| Menu | `0`, `-1`, `9`, `2.5` | "Opção inválida. Escolha de 1 a 4." e o menu de novo |
| Menu | `abc` | "Digite apenas números." e o menu de novo |
| Menu | Cancelar | "Até logo!" e o programa termina |
| Menu | `2` | TURMA / ADM09 - 28 alunos |
| Cadastro | nome só com espaços, depois `DSI02` | "O nome da turma é obrigatório." e a pergunta de novo |
| Cadastro | alunos `70`, depois `trinta`, depois `24` | Duas vezes "A turma deve ter de 1 a 60 alunos."; depois "Turma DSI02 cadastrada com 24 alunos." |
| Reserva (turma de 24) | dia `6`, turno `3` | "No sábado, só o turno da manhã." |
| Reserva (turma de 24) | dia `6`, turno `1` | `confirm` com sobram 6 lugares, ocupação 80%, Sábado, Manhã (08h às 12h) |
| Reserva (turma de 35) | dia `1`, turno `1` | "A turma não cabe: ..." |
| Reserva | dia `7`, depois `2` | "Escolha um dia de 1 a 6." e a pergunta de novo |
| Reserva | turno `0`, depois `1` | "Escolha um turno de 1 a 3." e a pergunta de novo |
| `confirm` | Cancelar | "Reserva cancelada." |

### Guardar no repositório da turma

Ainda na branch `joao-lucas/cp3`, dentro de `alunos/joao-lucas/`:

```
git add prompt/script.js
git commit -m "feat: adiciona menu validado e validacoes do cadastro de turma"
git push
```

## 9.10 Erros comuns

| Sintoma | Causa |
|---|---|
| O `switch` executa dois casos seguidos | Faltou o `break` |
| O `switch` cai sempre no `default` | Comparou texto com número: faltou `Number()` (o `switch` usa `===`) |
| `Cannot read properties of null (reading 'trim')` | O usuário cancelou e o código chamou `.trim()` no `null`; teste o `null` antes |
| Cancelar no menu é aceito como opção | `Number(null)` é `0`; trate o `null` antes de converter |
| Letras passam na validação de faixa | Faltou `isNaN`: comparações com `NaN` dão sempre `false` |
| A aba congelou | Laço infinito: nada dentro do laço torna a condição falsa (o Cancelar é o suspeito nº 1) |
| O `do...while` aceita valor inválido e recusa o válido | Copiou a condição do `repita ... ate` sem **inverter** |
| `else` sem `if` (`Unexpected token 'else'`) | Chave `}` fechada no lugar errado ou `;` depois do `if (...)` |
| O acumulador mostra só o último valor | Declarado **dentro** do laço: nasce de novo a cada volta |
| `if (x = 5)` sempre entra | Usou `=` (atribuição) em vez de `===` (comparação) |
| `if (resposta)` trata Cancelar e campo vazio do mesmo jeito | *Truthy/falsy*: `null` e `""` são ambos *falsy*. Compare explicitamente (`=== null`, `=== ""`) |
| `if (alunos)` recusa o 0, mas aceita texto | Só `0` e `NaN` são *falsy* entre os números; use `isNaN` e a faixa |
| Reserva aceita no sábado à noite | Usou `\|\|` no lugar de `&&` em `dia === SABADO && turno !== MANHA`, ou testou a capacidade antes e esqueceu o sábado |

## 9.11 Exercícios em aula

1. **Positivo, negativo ou zero.** Leia um número e mostre se ele é positivo, negativo ou zero. Se o usuário digitar letras, mostre "Isso não é um número".
2. **Calculadora com `switch`.** Leia dois números e uma operação (`+`, `-`, `*`, `/`) e mostre o resultado. Divisão por zero deve dar uma mensagem de erro. (O `switch` também funciona com texto: `case "+":`.)
3. **Contagem regressiva.** Com `for`, mostre num único `alert` a contagem de 10 até 1 e depois "Fogo!". Dica: `i--`.
4. **Senha com 3 tentativas.** A senha correta é `"1234"`. Use `while` para pedir a senha até acertar ou errar 3 vezes. Trate o Cancelar.
5. **Soma até zero.** Leia números até o usuário digitar 0 (valor sentinela). Mostre a soma, a quantidade de números e a média. Se o primeiro número já for 0, mostre "Nenhum número digitado" (evite dividir por zero).
6. **Pares de 1 a N.** Leia N (validado com `do...while`, de 1 a 100) e mostre quantos números pares existem de 1 a N e a soma deles.
7. **(Projeto) Recusar nome repetido.** No cadastro, se o nome digitado for igual ao da turma atual, mostre "Já existe uma turma com esse nome" e pergunte de novo. Compare sem diferenciar maiúsculas (`toLowerCase()`).
8. **(Projeto) Resumo da semana.** Acrescente ao menu a opção "Resumo da semana": cada nova reserva confirmada conta +1 num contador e soma 4 horas num acumulador (cada reserva é um turno inteiro de 4 h); o resumo mostra o total de reservas, o total de horas e quantos dos **16 horários** da semana foram usados.
9. **Entra ou não entra?** Sem rodar o código, diga se o `if (valor)` **entra** ou **não entra** para cada `valor`. Depois confira no console. Por fim, reescreva o `if` com comparações explícitas para que só um nome preenchido entre.

   `0` · `"0"` · `""` · `" "` · `null` · `"false"` · `-1` · `NaN` · `Number("")`

## 9.12 Desafio para a próxima aula

**Só dígitos no menu.** Hoje o menu aceita algumas respostas que não deveria: `" 2"` (com espaço) vira `2`, e o vazio é tratado como "opção inválida" em vez de "campo vazio". Mude a validação do menu para aceitar **somente dígitos** e mostrar a mensagem certa para cada erro:

| O usuário digitou | Mensagem |
|---|---|
| `""` (vazio) | "Digite uma opção." |
| `"1a"`, `" 2"`, `"-1"`, `"2.5"` | "Digite apenas números." |
| `"0"`, `"9"` | "Opção inválida. Escolha de 1 a 4." |

Dica: um texto também tem posições, como um vetor. `resposta[0]` é o primeiro caractere e `resposta.length` é o tamanho. Percorra o texto com `for` e confira se **cada** caractere está entre `"0"` e `"9"` (`letra < "0" || letra > "9"` quer dizer "não é dígito"). Use uma bandeira `somenteDigitos`.

Commit e push na branch `joao-lucas/cp3`: na aula 10, essa verificação vira uma função.

## 9.13 Resumo

- `if (cond) { } else if (cond) { } else { }`: testa de cima para baixo e para no primeiro verdadeiro;
- `switch` compara uma variável com valores fixos (usando `===`); cada `case` precisa de `break`; `default` é o `outrocaso`;
- Cancelar no `prompt` devolve **`null`**: teste antes de converter ou de usar `.trim()`;
- `Number("abc")` é **`NaN`**, e comparações com `NaN` dão `false`: use **`isNaN()`** antes da faixa;
- *Falsy* são só 6 valores: `false`, `0`, `""`, `null`, `undefined`, `NaN`; o resto é *truthy* (até `"0"` e `" "`). Reconheça no código dos outros, mas no projeto compare explicitamente;
- `while` testa antes; `do...while` testa depois e roda ao menos uma vez (condição **invertida** em relação ao `repita ... ate`); `for` quando o número de voltas é conhecido;
- Contador e acumulador nascem **fora** do laço; bandeiras (`boolean`) deixam a condição legível;
- Operador ternário (`cond ? a : b`) e `for...of`: só para **reconhecer** ao ler código; o projeto usa `if/else` e o `for` clássico;
- No projeto: menu principal em `do...while` com validação, cadastro de turma com laços, dia e turno com `switch`, regras do sábado e da capacidade com `if`.
