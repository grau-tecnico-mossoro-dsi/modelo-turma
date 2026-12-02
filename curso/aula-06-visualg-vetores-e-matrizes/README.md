**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-05-visualg-repeticao-e-teste-de-mesa/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-07-visualg-procedimentos-e-funcoes/README.md)

---

# AULA 6 — VisualG: vetores e matrizes

## Objetivos da aula

- Entender por que **uma variável por valor** não funciona quando a lista cresce;
- Declarar e usar **vetores** (`vetor[1..n] de tipo`): índice, leitura, escrita e percurso com `para`;
- Usar **vetores paralelos** (a mesma posição descreve a mesma coisa em vetores diferentes);
- Declarar e percorrer **matrizes** (linha x coluna) com **laço aninhado**;
- Conhecer a ideia de **fila** e **pilha** montadas com vetor (só o conceito);
- Fechar o **CP2** com duas micro-entregas: os laboratórios em vetores (listar e buscar) e a grade da semana (dia x turno) em matriz, com conflito de horário.

## 6.1 O problema: dez variáveis para dez números

Na aula 5 você leu várias notas com um laço e calculou a média. Mas a média só precisava da **soma**: cada nota era lida, somada e esquecida. E se, depois da média, fosse preciso mostrar **quais** notas ficaram acima dela? As notas já foram embora.

Com o que sabemos até agora, a saída seria esta:

```
var
   nota1, nota2, nota3, nota4, nota5, nota6, nota7, nota8, nota9, nota10: real
```

Funciona para 10. Para 40 alunos, são 40 variáveis, 40 `leia` e 40 `se`. Não dá para usar o `para`, porque `nota1` e `nota2` são nomes diferentes: o laço não consegue "trocar o número do nome".

A solução é uma variável que guarda **vários valores**, cada um numa **posição numerada**. Essa variável se chama **vetor**.

## 6.2 Vetor: uma variável com gavetas numeradas

Pense num armário com gavetas numeradas. O armário tem **um nome**; cada gaveta tem **um número** (o **índice**) e guarda **um valor**.

```
var
   notas: vetor[1..5] de real
```

```
                 índice:    1       2       3       4       5
                        ┌───────┬───────┬───────┬───────┬───────┐
             notas ───► │  8.5  │  7.0  │  9.2  │  6.8  │ 10.0  │
                        └───────┴───────┴───────┴───────┴───────┘

   notas[3]  →  a gaveta 3  →  9.2
```

Leia a declaração assim: "`notas` é um vetor com posições de **1 até 5**, e todas guardam **real**". Regras do VisualG:

- todas as posições têm o **mesmo tipo** (um vetor de `inteiro` só guarda inteiros);
- o **tamanho é fixo**: decidido no `var`, não muda durante a execução;
- o índice vai entre **colchetes**: `notas[1]`, `notas[i]`, `notas[i + 1]`.

Usar uma posição é igual a usar uma variável comum:

```
notas[1] <- 8.5              // grava na gaveta 1
leia(notas[2])               // o usuário digita o valor da gaveta 2
escreval(notas[1] + notas[2])
```

O grande truque: o índice pode ser uma **variável**. É isso que junta o vetor com o `para` da aula 5:

```
para i de 1 ate 5 faca
   escreva("Nota ", i, ": ")
   leia(notas[i])            // i = 1, depois 2, 3, 4, 5
fimpara
```

Cinco ou quinhentas notas: muda só o número no `var` e no `para`.

> **Atenção:** usar `notas[6]` num vetor `[1..5]` é erro de execução (índice fora do vetor). O VisualG para o programa e mostra a mensagem. Sempre confira os limites do `para`.

## 6.3 Percorrer o vetor: os padrões que você já conhece

Os padrões da aula 5 (contador e acumulador) continuam iguais. A diferença é que agora os valores **ficam guardados** e podemos percorrer o vetor quantas vezes quisermos.

**Exemplo clássico: o maior de 10 números** (arquivo [`exemplos/maior-de-10.alg`](exemplos/maior-de-10.alg)):

```
algoritmo "Maior de 10 numeros"
var
   numeros: vetor[1..10] de inteiro
   i, maior, posicaoDoMaior: inteiro
inicio
   para i de 1 ate 10 faca
      escreva("Digite o número ", i, ": ")
      leia(numeros[i])
   fimpara

   maior <- numeros[1]            // chute inicial: o primeiro
   posicaoDoMaior <- 1
   para i de 2 ate 10 faca        // começa no 2: o 1 já é o chute
      se numeros[i] > maior entao
         maior <- numeros[i]      // achou um maior: ele assume
         posicaoDoMaior <- i
      fimse
   fimpara

   escreval("Maior número: ", maior, " (posição ", posicaoDoMaior, ")")
fimalgoritmo
```

Por que o chute inicial é `numeros[1]` e não `0`? Porque, se todos os números forem negativos (temperaturas no inverno, saldo no vermelho), o `0` "ganharia" sem estar na lista.

**Exemplo clássico: inverter um vetor** ([`exemplos/inverter-vetor.alg`](exemplos/inverter-vetor.alg)). Há duas versões:

```
// 1) só MOSTRAR ao contrário: o para anda para trás
para i de 6 ate 1 passo -1 faca
   escreva(valores[i], " ")
fimpara

// 2) INVERTER de verdade: troca o 1º com o 6º, o 2º com o 5º, o 3º com o 4º
para i de 1 ate 3 faca
   auxiliar <- valores[i]
   valores[i] <- valores[6 - i + 1]
   valores[6 - i + 1] <- auxiliar
fimpara
```

A troca precisa da variável `auxiliar`, como trocar o conteúdo de dois copos precisa de um terceiro copo. E o laço vai só até a **metade** (3): se fosse até 6, cada par seria trocado duas vezes e o vetor voltaria ao normal. Faça o teste de mesa com `[1, 2, 3, 4, 5, 6]` para ver.

## 6.4 Vetores paralelos

Um laboratório tem nome **e** capacidade. Um vetor só guarda um tipo. A solução desta fase do curso: **um vetor para cada informação**, usando a **mesma posição** para o mesmo laboratório.

```
var
   nomesLabs: vetor[1..5] de caractere
   capacidades: vetor[1..5] de inteiro
```

```
   posição:        1               2              3             4                    5
              ┌───────────────┬─────────────┬────────────┬───────────────────────┬────────────┐
   nomesLabs  │ Eletrotécnica │ Informática │ Radiologia │ Segurança no trabalho │ Enfermagem │
              ├───────────────┼─────────────┼────────────┼───────────────────────┼────────────┤
   capacidades│      20       │     30      │     15     │          25           │     20     │
              └───────────────┴─────────────┴────────────┴───────────────────────┴────────────┘
                                    ▲ mesma posição = mesmo laboratório
```

Os laboratórios são **espaços físicos**: a escola tem 5 e ninguém cadastra laboratório pelo sistema. Por isso o vetor tem exatamente 5 posições, todas em uso, e o `para` vai de 1 até 5.

Com as **turmas** é diferente: elas são cadastradas. O vetor de turmas tem 20 posições, mas no começo só 2 estão em uso. Por isso existe uma variável **`quantidadeTurmas`**, que diz quantas posições estão ocupadas. Todo `para` de listagem vai de 1 até `quantidadeTurmas`, e não até 20. Cadastrar uma turma nova é **somar 1** em `quantidadeTurmas` e gravar nessa posição.

```
   posição:          1        2        3 ... 20
               ┌─────────┬─────────┬──────────
   nomesTurmas │  ADM09  │  DSI02  │ (vazio)
               ├─────────┼─────────┼──────────
   alunosTurmas│   28    │   24    │ (vazio)
               └─────────┴─────────┴──────────
   quantidadeTurmas = 2
```

Essa ideia volta igualzinha no JavaScript da aula 10, e na aula 11 os vetores paralelos dão lugar aos **objetos**.

## 6.5 Matriz: linhas e colunas

Uma lista tem **uma** dimensão. Uma tabela tem **duas**: linhas e colunas. No VisualG, a tabela se chama **matriz** e é declarada com os dois intervalos:

```
var
   notas: vetor[1..3, 1..4] de real      // 3 linhas (alunos) x 4 colunas (bimestres)
```

```
                     coluna →    1      2      3      4
                              ┌──────┬──────┬──────┬──────┐
   linha 1 (Ana)              │ 8.0  │ 7.5  │ 9.0  │ 6.5  │
                              ├──────┼──────┼──────┼──────┤
   linha 2 (Bruno)            │ 5.5  │ 6.0  │ 7.0  │ 8.0  │
                              ├──────┼──────┼──────┼──────┤
   linha 3 (Carla)            │ 9.5  │ 9.0  │ 10.0 │ 9.0  │
                              └──────┴──────┴──────┴──────┘

   notas[2, 3]  →  linha 2, coluna 3  →  7.0 (Bruno, 3º bimestre)
```

Regra de ouro: **primeiro a linha, depois a coluna**, sempre.

Para visitar todas as células, usamos um `para` **dentro** de outro (**laço aninhado**): o de fora anda nas linhas, o de dentro anda nas colunas.

```
para linha de 1 ate 3 faca
   soma <- 0                               // zera para CADA aluno
   para coluna de 1 ate 4 faca
      soma <- soma + notas[linha, coluna]
   fimpara
   media <- soma / 4
   escreval(alunos[linha], ": média ", media:4:1)
fimpara
```

O laço de dentro roda **inteiro** a cada volta do de fora: 3 x 4 = 12 repetições. O exemplo completo, com o boletim e a média da turma num bimestre (soma de uma **coluna**), está em [`exemplos/matriz-de-notas.alg`](exemplos/matriz-de-notas.alg).

> O `media:4:1` é a formatação de número real do VisualG: 4 espaços no total, 1 casa depois do ponto.

## 6.6 Fila e pilha com vetor (só o conceito)

Duas formas de **organizar** uma lista aparecem o tempo todo em sistemas. Hoje só desenhamos no quadro; o código vem na aula 11, em JavaScript.

**Fila (FIFO: o primeiro a entrar é o primeiro a sair).** Fila do banco, fila de impressão, **lista de espera** do laboratório.

```
   entra pelo FIM                          sai pelo INÍCIO
        │                                        ▲
        ▼                                        │
   ┌────────┬────────┬────────┬────────┐
   │ Carla  │ Rafael │ Juliana│        │   inicio = 1, fim = 3
   └────────┴────────┴────────┴────────┘
       1        2        3        4
```

Com vetor, a fila precisa de duas variáveis: onde ela **começa** e onde ela **termina**. Entrar = `fim <- fim + 1` e gravar em `fila[fim]`. Sair = pegar `fila[inicio]` e fazer `inicio <- inicio + 1`.

**Pilha (LIFO: o último a entrar é o primeiro a sair).** Pilha de pratos, o "desfazer" (Ctrl+Z) do editor, **desfazer a última reserva**.

```
        ┌────────────┐
   4    │            │
        ├────────────┤
   3    │ Reserva 3  │  ◄── topo = 3 (é a próxima a sair)
        ├────────────┤
   2    │ Reserva 2  │
        ├────────────┤
   1    │ Reserva 1  │
        └────────────┘
```

A pilha precisa de uma variável só, o **topo**. Empilhar = `topo <- topo + 1` e gravar. Desempilhar = pegar `pilha[topo]` e fazer `topo <- topo - 1`.

No projeto final, a lista de espera é uma fila e o "desfazer" é uma pilha (aula 11).

## 6.7 Projeto da disciplina: a entrega de hoje (CP2)

Hoje são **dois** arquivos novos e pequenos, um para cada assunto da aula. Com os das aulas 4 e 5, eles formam o **CP2**.

### Parte 1: `portugol/aula06-laboratorios.alg` (vetores)

**O que o programa faz:**

1. Guarda os 5 laboratórios em **vetores paralelos** (seção 6.4): um vetor de nomes e um de capacidades. Os dados são os do `dados/laboratorios.csv`: Eletrotécnica (20), Informática (30), Radiologia (15), Segurança no trabalho (25), Enfermagem (20).
2. Mostra a **lista numerada** dos laboratórios, um por linha.
3. Pergunta quantos lugares o professor precisa e mostra só os laboratórios com **essa capacidade ou mais** (busca linear).
4. Se nenhum servir, mostra "Nenhum laboratório com N lugares ou mais."

Laboratório não tem cadastro: é um espaço físico, só **listamos** e **buscamos**.

**Exemplo de execução:**

```
=== LABORATÓRIOS ===
1. Eletrotécnica - 20 lugares
2. Informática - 30 lugares
3. Radiologia - 15 lugares
4. Segurança no trabalho - 25 lugares
5. Enfermagem - 20 lugares

Quantos lugares você precisa? 25
2. Informática - 30 lugares
4. Segurança no trabalho - 25 lugares
```

**Casos de teste:** `25` → Informática e Segurança no trabalho · `15` → os 5 · `31` → "Nenhum laboratório com 31 lugares ou mais." · `30` → só Informática.

**Dica:** para saber se "ninguém foi encontrado", use um **contador** que começa em 0 antes do laço (seção 6.3).

### Parte 2: `portugol/aula06-grade-da-semana.alg` (matriz)

A grade da semana de **um** laboratório: o de **Informática** (30 lugares). Cada linha da matriz é um **dia** (1 = segunda ... 6 = sábado); cada coluna é um **turno**. A reserva é sempre do turno inteiro, como no app da escola. A célula guarda o nome da **turma** que reservou ou `""` (livre).

```
               MANHÃ        TARDE           NOITE
              08h-12h    13h30-17h30    18h30-22h30
   Seg  │             │              │              │
   Ter  │   ADM09     │              │              │
   Qua  │             │              │    DSI02     │
   Qui  │             │              │              │
   Sex  │             │   ADM09      │              │
   Sáb  │             │   fechado    │   fechado    │  ◄── sábado: só de manhã
```

**O que o programa faz:**

1. No início, a grade inteira fica livre (`""`).
2. Menu validado (o mesmo jeito da aula 5): **1 - Reservar**, **2 - Ver grade da semana**, **3 - Sair**.
3. **Reservar** lê o nome da turma, o número de alunos (1 a 60), o dia (1 a 6) e o turno (1 a 3). Dado inválido pergunta de novo. Depois, confere **três regras, nesta ordem**:
   - sábado só de manhã;
   - a turma cabe nos 30 lugares;
   - o horário está **livre** (a célula está vazia). Se estiver ocupado, mostra **qual turma** ocupa.

   Se passar nas três, grava o nome da turma na célula e mostra quantos lugares sobram.
4. **Ver grade** mostra um dia por linha, com os 3 turnos lado a lado: `[livre]`, `[nome da turma]` ou `[fechado]` (sábado à tarde e à noite).

**Exemplo da grade depois de duas reservas:**

```
Colunas: manhã | tarde | noite
Dia 1: [livre] [livre] [livre]
Dia 2: [ADM09] [livre] [livre]
Dia 3: [livre] [livre] [DSI02]
Dia 4: [livre] [livre] [livre]
Dia 5: [livre] [livre] [livre]
Dia 6: [livre] [fechado] [fechado]
```

**Dicas (sem a resposta):**

- Para deixar a grade livre e para mostrar a grade, use **laço aninhado** (seção 6.5): o de fora nos dias, o de dentro nos turnos.
- Na hora de mostrar, use `escreva` dentro do laço de dentro e `escreval("")` só no fim de cada dia.
- O **conflito** com a matriz é simples: o mesmo laboratório, no mesmo dia e turno, é **uma célula só**. Se ela não está vazia, o horário está ocupado.

### Roteiro de teste do CP2 (é o roteiro que o professor usa)

| Passo | Entrada | Resultado esperado |
|---|---|---|
| 1 | Menu `0` e `9` | "Opção inválida" e o menu de novo |
| 2 | Reservar ADM09, 28 alunos, dia 2, turno 1 | Confirmada, sobram 2 |
| 3 | Reservar DSI02, 24 alunos, dia 2, turno 1 | Recusada: ocupado pela ADM09 |
| 4 | Reservar DSI02, 24 alunos, dia 6, turno 3 | Recusada: sábado só de manhã |
| 5 | Reservar AUD01, 35 alunos, dia 1, turno 1 | Recusada: não cabe (35 para 30) |
| 6 | Reservar ADM11, 30 alunos, dia 4, turno 2 | Confirmada, sobram 0 |
| 7 | Reservar ENF05, 18 alunos, dia 7, depois dia 3, turno 3 | Pergunta o dia de novo; confirmada, sobram 12 |
| 8 | Ver grade | ADM09 no dia 2 de manhã, ENF05 no dia 3 à noite, ADM11 no dia 4 à tarde; sábado à tarde e à noite com `[fechado]` |

### Guardar e abrir o Pull Request do CP2

Na branch do CP2 (`<sua-pasta>/cp2`), de dentro da sua pasta:

```
git add portugol/aula06-laboratorios.alg portugol/aula06-grade-da-semana.alg
git commit -m "feat: adiciona laboratorios em vetores e grade da semana"
git push
```

Abra o PR da branch `<sua-pasta>/cp2` para a `main`, com o título `CP2 - <sua-pasta>` (aula 3, seção 3.5, item 5). O PR tem os 4 arquivos das aulas 4, 5 e 6. Espere o check ficar **✔**. Quando o professor comentar, corrija com um commit novo na mesma branch: o PR se atualiza sozinho.

## 6.8 Erros comuns

| Sintoma | Causa |
|---|---|
| Erro "índice fora dos limites" (ou parecido) | O `para` passou do tamanho do vetor, ou o índice ficou 0. No VisualG o vetor começa em **1** |
| A listagem de turmas mostra linhas vazias | O `para` foi até 20 em vez de até `quantidadeTurmas` |
| A turma nova apaga a última | Esqueceu de somar 1 em `quantidadeTurmas` **antes** de gravar |
| Nome e capacidade "trocados" de laboratório | Vetores paralelos com posições diferentes: gravou o nome em `i` e a capacidade em `i + 1` |
| O vetor invertido volta igual ao original | O laço de troca foi até o fim em vez de parar na metade |
| A troca perde um valor | Faltou a variável auxiliar |
| Matriz com valores no lugar errado | Inverteu linha e coluna: é `grade[dia, turno]`, nessa ordem |
| A grade sai toda numa linha só | Faltou o `escreval("")` depois do laço de dentro |
| Reserva aceita no sábado à noite | A regra do sábado ficou depois da gravação na grade, ou usou `ou` no lugar de `e` em `(dia = 6) e (turno <> 1)` |
| Reserva aceita em horário ocupado | Comparou `grade[dia, turno] <> ""` ao contrário, ou a grade não foi inicializada com `""` |
| A média do aluno soma as notas do anterior | `soma <- 0` ficou **fora** do laço de fora |

## 6.9 Exercícios em aula

1. **Cinco temperaturas.** Leia 5 temperaturas num vetor e mostre: a média, a maior, a menor e quantas ficaram acima da média (precisa percorrer o vetor duas vezes).
2. **Notas acima da média.** Leia 8 notas e mostre a lista numerada só das notas maiores ou iguais à média da turma.
3. **Procurar um nome.** Leia 5 nomes num vetor. Depois, leia um nome para procurar e mostre "Encontrado na posição X" ou "Não encontrado". Use uma variável `logico` como bandeira.
4. **Vetor ao contrário em outro vetor.** Leia 6 números em `original` e copie para `invertido` de trás para frente (sem usar troca). Mostre os dois.
5. **Tabuada em matriz.** Monte uma matriz `tabuada[1..10, 1..10]` onde cada célula guarda `linha * coluna` e mostre a tabela linha por linha.
6. **Matriz de vendas.** Uma loja tem 3 vendedores e 4 semanas. Leia as vendas numa matriz `[1..3, 1..4]` e mostre o total de cada vendedor (soma da linha) e o total de cada semana (soma da coluna).
7. **(Projeto) Maior laboratório.** No fim do seu `aula06-laboratorios.alg`, mostre o laboratório de **maior capacidade** (nome e capacidade), usando o padrão do "maior" da seção 6.3.
8. **(Projeto) Dia mais cheio.** No seu `aula06-grade-da-semana.alg`, crie uma opção no menu que percorre a grade e mostra qual dia da semana tem **mais turnos ocupados**. Dica: um contador por dia (zera a cada linha) e o padrão do "maior".

## 6.10 Desafio para a próxima aula

**Ocupação da semana.** No seu `alunos/<sua-pasta>/portugol/aula06-grade-da-semana.alg`, crie uma nova opção no menu, antes do Sair: **"Ocupação da semana"**. Ela percorre a grade inteira (laço aninhado), conta quantos horários estão ocupados e mostra o percentual:

```
ocupação = horários ocupados / 16 * 100
```

Por que 16? São 5 dias (segunda a sexta) x 3 turnos = 15, mais a manhã de sábado = **16 horários** que podem ser reservados. Mostre com uma casa decimal, por exemplo `Ocupação da semana: 18.8%` (3 de 16). Declare a variável do percentual como `real`.

Faça o commit e o push na branch do CP2 (o commit entra no PR do CP2) e traga funcionando: na aula 7, esta conta vira uma função (exercício 8).

## 6.11 Resumo

- **Vetor** = uma variável com várias posições do **mesmo tipo**; no VisualG, `vetor[1..n] de tipo` e o índice começa em **1**;
- O índice pode ser uma variável: **vetor + `para`** percorre a lista inteira;
- Padrões sobre vetores: acumular, contar, maior/menor (chute inicial = 1º elemento), procurar (com bandeira), inverter (troca com auxiliar até a metade);
- **Vetores paralelos**: a mesma posição descreve o mesmo item; quando a lista cresce, uma variável (como `quantidadeTurmas`) diz quantas posições estão em uso;
- **Matriz** = tabela: `vetor[1..L, 1..C] de tipo`, acesso `m[linha, coluna]`, percorrida com **laço aninhado**;
- **Fila** (FIFO) e **pilha** (LIFO) podem ser montadas com vetor + variáveis de controle (código na aula 11);
- No projeto: `aula06-laboratorios.alg` (vetores paralelos, lista numerada, busca por capacidade) e `aula06-grade-da-semana.alg` (grade `[6, 3]` com sábado, capacidade e conflito). **CP2** = as micro-entregas das aulas 4, 5 e 6, num Pull Request da branch `<sua-pasta>/cp2`.
