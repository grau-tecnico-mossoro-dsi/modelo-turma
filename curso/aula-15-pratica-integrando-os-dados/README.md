**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-14-arquivos-txt-e-csv/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-16-pratica-contexto-extra/README.md)

---

# AULA 15 — Prática: microprojetos M5 (turmas) e M6 (professores)

> **Aula prática, em formato de roteiro de laboratório.** Não há conteúdo novo. Você repete o padrão do **M2 (cursos.js)** da aula 13 em mais dois microprojetos, cada um com **mais regras** e **menos ajuda** que o anterior. O professor entrega o HTML e o CSS (`microprojetos/m5-turmas/index.html` e `microprojetos/m6-professores/index.html`); você escreve o `.js`. Trabalhe em dupla: um no teclado e o outro conferindo o roteiro; troquem a cada microprojeto.

## Objetivos da aula

- Reaproveitar a **estrutura** de um `.js` de seção (o padrão do M2) num problema parecido, sem copiar e colar às cegas;
- **M5 Turmas** (`turmas.js`): curso escolhido num `<select>`, nome único, alunos de 1 a 60, a turma precisa continuar cabendo nos laboratórios que já reservou, exclusão bloqueada se tiver reserva;
- **M6 Professores** (`professores.js`): nome completo, exclusão bloqueada se tiver reserva, **busca linear** por parte do nome e **ordem alfabética** com o selection sort do `regras.js`;
- Conferir cada microprojeto com a tabela de **casos de teste** e fazer **um commit para cada um**.

## 15.1 Antes de começar (checklist)

- [ ] `microprojetos/comum/dados.js` e `microprojetos/comum/regras.js` (M0) estão prontos e na sua branch `<sua-pasta>/cp6` no GitHub;
- [ ] M1 (`laboratorios.js`), M2 (`cursos.js`), M3 (`importar.js`) e M4 (`exportar.js`) funcionam, cada um com o seu commit;
- [ ] As pastas `microprojetos/m5-turmas/` e `microprojetos/m6-professores/` (com o `index.html` entregue) estão na sua pasta (`alunos/<sua-pasta>/`);
- [ ] Você abre os microprojetos pelo **Live Server**, a partir da sua pasta (assim todos usam o mesmo `localStorage`).

**Confira o desafio da aula 14.** Abra o M3, importe o arquivo [`exemplos/turmas-com-curso-inexistente.csv`](exemplos/turmas-com-curso-inexistente.csv) renomeado para `turmas.csv` e confira:

- o aviso `Turma SEG04: curso 12 não existe.` aparece (é o `conferirVinculos` do `regras.js`);
- a turma `dsi02` do arquivo entra como `DSI02` (o `toUpperCase()` do `importarTurmas`).

Depois abra o M4 e clique em **Restaurar dados iniciais**. Todos os resultados desta aula usam os dados de exemplo.

## 15.2 Relembrando o padrão do M2

Todo `.js` de seção tem as **mesmas partes**, na mesma ordem. Abra o seu `cursos.js` ao lado e encontre cada uma:

```
   1. AJUDANTES ........ mostrarMensagem, adicionarOpcao, textoDoCurso
   2. MOSTRAR .......... atualizarCursos()   lista + <select> da seção
   3. ATUALIZAR TELA ... atualizarTela()     chama a atualizarCursos()
   4. CONCLUIR ......... concluirCurso(mensagem)
                         salvarDados + limpa os campos + atualizarTela + mensagem
   5. AÇÕES ............ cadastrarCurso(evento), alterarCurso(), excluirCurso(), buscarCurso()
   6. LIGAÇÕES ......... addEventListener de cada botão (e o "submit" do form)
   7. CHAMADA INICIAL .. atualizarCursos();   o que aparece ao abrir a página
```

Hoje os nomes mudam, mas as partes são as mesmas:

| Parte | M2 Cursos | M5 Turmas | M6 Professores |
|---|---|---|---|
| Texto de um item | `textoDoCurso` | `textoDaTurma` | (dentro de `mostrarProfessores`) |
| Mostrar | `atualizarCursos` | `atualizarTurmas` | `atualizarProfessores` |
| Concluir | `concluirCurso` | `concluirTurma` | `concluirProfessor` |
| Regras do `regras.js` | `siglaValida`, `siglaJaExiste`, `cursoTemTurma` | `turmaJaExiste`, `alunosValidos`, `turmaCabeNasReservas`, `turmaTemReserva` | `nomeCompleto`, `professorTemReserva`, `ordenarPorNome` |
| Mensagens em | `#msg-cursos` | `#msg-turmas` | `#msg-professores` |

As **regras** já existem: você escreveu todas no `regras.js` (M0), a partir do CP5. O `.js` da seção só **lê o formulário**, **chama a regra** e **mostra o resultado**. Se você se pegar escrevendo um laço para saber se a turma tem reserva, pare: a `turmaTemReserva` já faz isso.

**Por que copiar o `mostrarMensagem` e o `adicionarOpcao` de novo?** Cada microprojeto é uma página separada e precisa ter tudo o que usa. Na aula 17, quando as seções forem juntadas numa tela só, essas cópias vão virar **uma só** (no `tela.js`). Por enquanto, copie.

## 15.3 Projeto da disciplina: a entrega de hoje, parte 1 (M5 Turmas)

**Hoje:** `microprojetos/m5-turmas/turmas.js`, um arquivo **novo**. O professor entrega o HTML e o CSS (`microprojetos/m5-turmas/index.html`); você escreve só o `.js`, com as mesmas partes do seu M2 (seção 15.2).

Leia o HTML **antes** de programar. Os `id` abaixo são **obrigatórios**: na aula 17, o mesmo `.js` vai funcionar na tela de cadastros, que tem os **mesmos** `id`. Não mude nenhum.

| `id` | O que é |
|---|---|
| `#form-turma` | O formulário de cadastro (evento `"submit"`) |
| `#turma-curso` | Select com os cursos |
| `#turma-nome`, `#turma-alunos` | Nome e número de alunos da turma nova |
| `#turma-escolhida` | Select com as turmas, para alterar ou excluir |
| `#turma-novo-nome`, `#turma-novos-alunos` | Os valores novos do alterar (ficam **fora** do `<form>`) |
| `#btn-alterar-turma`, `#btn-excluir-turma` | Os botões de alterar e de excluir |
| `#msg-turmas` | As mensagens |
| `#lista-turmas` | O `<pre>` com a lista de turmas |

### O que a tela faz

1. **Ao abrir**, mostra no `#lista-turmas` uma turma por linha, no formato `Id 1 - ADM09 (ADM) - 28 alunos`. A turma guarda o **id** do curso (`curso: 1`); a sigla vem da `siglaDoCurso` do `dados.js`. Sem turmas: `Nenhuma turma cadastrada.`.
2. Enche o `#turma-curso` com os cursos (texto `ADM - Administração`, valor = id do curso) e o `#turma-escolhida` com as turmas (texto = nome, valor = id).
3. **Cadastrar** confere as regras **nesta ordem** e para na primeira que falhar:
   1. o curso escolhido não existe → `Escolha o curso. Se a lista está vazia, cadastre um curso primeiro.`;
   2. o nome está vazio → `O nome é obrigatório.`;
   3. o nome já existe, sem diferença de maiúsculas → `A turma DSI02 já existe.` (o nome em maiúsculas);
   4. os alunos estão vazios, não são número ou estão fora de 1 a 60 → `O número de alunos deve ser de 1 a 60.` (o 60 vem da constante `MAXIMO_DE_ALUNOS`).

   Se passou por todas: a turma nova recebe o id do `proximoId`, o nome em **maiúsculas** e os alunos como **número**. O formulário fica limpo, e a mensagem é `Cadastrada: ` + o texto da turma.
4. **Alterar** a turma escolhida. Só muda o campo preenchido: campo vazio = manter o valor atual. Regras, nesta ordem:
   1. nenhuma turma escolhida → `Escolha uma turma.`;
   2. o novo nome é de **outra** turma → `A turma ADM09 já existe.` (o nome da própria turma é aceito);
   3. os novos alunos são inválidos → a mesma mensagem do cadastro;
   4. **regra nova:** com os novos alunos, a turma não cabe em um laboratório que ela já reservou → `Com 31 alunos, a turma não cabe em um laboratório que ela já reservou.`.

   O objeto só muda **depois** de passar por todas as regras. Mensagem: `Alterada: ` + o texto da turma.
5. **Excluir** a turma escolhida: nenhuma turma → `Escolha uma turma.`; turma com reserva → `A turma DSI02 tem reservas e não pode ser excluída.`; senão, pergunta `Excluir a turma DSI02?` com `confirm`. OK → tira a turma da lista e mostra `Turma excluída com sucesso.`; Cancelar → nada muda.
6. Toda mudança é salva no `localStorage` e redesenha a tela. Depois de cadastrar, alterar ou excluir, os campos `#turma-novo-nome` e `#turma-novos-alunos` ficam vazios.

### Funções que o seu código precisa ter

O nome e os parâmetros são **obrigatórios**: a integração da aula 17 junta este arquivo com os outros pelos nomes.

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `mostrarMensagem(seletor, texto)` | o seletor e o texto | nada | Cópia da do M2 |
| `adicionarOpcao(select, valor, texto)` | o select, o valor e o texto | nada | Cópia da do M2 |
| `textoDaTurma(turma)` | uma turma | texto | `"Id 1 - ADM09 (ADM) - 28 alunos"` |
| `atualizarTurmas()` | nada | nada | A lista e os dois select (itens 1 e 2) |
| `atualizarTela()` | nada | nada | Chama a `atualizarTurmas()` |
| `concluirTurma(mensagem)` | a mensagem | nada | Salva, limpa os campos de alterar, atualiza a tela e mostra a mensagem |
| `cadastrarTurma(evento)` | o evento do `"submit"` | nada | Item 3 |
| `alterarTurma()` | nada | nada | Item 4 |
| `excluirTurma()` | nada | nada | Item 5 |

No fim do arquivo: as ligações (`"submit"` do `#form-turma`, `"click"` dos dois botões) e a chamada inicial `atualizarTurmas();`.

As **regras** já existem no seu `regras.js` (M0). O `turmas.js` só lê o formulário, chama a regra e mostra o resultado:

| Regra do `regras.js` | Onde entra |
|---|---|
| `turmaJaExiste(nome, idIgnorado)` | Nome repetido. O `idIgnorado` é o id que a busca pula: `0` no cadastro, o id da própria turma no alterar |
| `alunosValidos(texto)` | Recebe o **texto** do campo, antes do `Number`. Por isso `"abc"` e `""` também são recusados |
| `turmaCabeNasReservas(idTurma, alunos)` | A regra nova do alterar |
| `turmaTemReserva(idTurma)` | Bloqueia a exclusão |

Do `dados.js`: `buscarPorId`, `proximoId`, `siglaDoCurso`, `salvarDados` e `MAXIMO_DE_ALUNOS`.

### Dicas (sem a resposta)

- Cada regra é um `if` que termina com `return`: é assim que o código "para na primeira que falhar".
- Select vazio: `Number("")` dá `0`, e nenhum id é 0. A `buscarPorId` devolve `null`, e uma regra só cobre "não escolheu" e "não tem o que escolher".
- Por que mudar o objeto só no fim do alterar? Se você mudar o nome e **depois** descobrir que os alunos são inválidos, a turma fica meio alterada.
- Para tirar a turma da lista, use o mesmo jeito do `excluirCurso` do seu M2.
- O `form.reset()` limpa só o que está **dentro** do `<form>`. Os campos de alterar estão fora: limpe à mão, na `concluirTurma`.
- Se você se pegar escrevendo um laço para saber se a turma tem reserva, pare: a `turmaTemReserva` já faz isso.

### Exemplo de execução

Com os dados iniciais, a página abre assim (lista):

```
Id 1 - ADM09 (ADM) - 28 alunos
Id 2 - ADM10 (ADM) - 25 alunos
...
Id 10 - SEG04 (SEG) - 26 alunos
```

Curso `DSI`, nome `dsi03`, alunos `60`, botão **Cadastrar**:

```
Cadastrada: Id 11 - DSI03 (DSI) - 60 alunos
```

### Casos de teste

Restaure os dados iniciais (M4) e confira, **nesta ordem**:

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | Abrir a página | 10 turmas na lista, com a sigla do curso; 10 cursos no select "Curso"; 10 turmas no select "Turma"; console (F12) sem erro |
| 2 | Cadastrar curso `DSI`, nome `dsi02`, `24` alunos | `A turma DSI02 já existe.` |
| 3 | Cadastrar com alunos `61`, depois `0`, depois `abc` | `O número de alunos deve ser de 1 a 60.` (nas três vezes) |
| 4 | Cadastrar com o nome vazio | `O nome é obrigatório.` |
| 5 | Cadastrar curso `DSI`, nome `dsi03`, `60` alunos | `Cadastrada: Id 11 - DSI03 (DSI) - 60 alunos`; a DSI03 aparece na lista e no select "Turma" |
| 6 | Alterar a `DSI02` para `31` alunos | `Com 31 alunos, a turma não cabe em um laboratório que ela já reservou.` (ela tem reserva na Informática, de 30 lugares) |
| 7 | Alterar a `DSI02` para `30` alunos | `Alterada: Id 6 - DSI02 (DSI) - 30 alunos` |
| 8 | Alterar a `DSI02` com o novo nome `adm09` | `A turma ADM09 já existe.` |
| 9 | Alterar a `DSI02` com o novo nome `dsi02` | `Alterada: Id 6 - DSI02 (DSI) - 30 alunos` (é ela mesma) |
| 10 | Alterar a `ADM09` com os dois campos vazios | `Alterada: Id 1 - ADM09 (ADM) - 28 alunos` (nada muda) |
| 11 | Excluir a `DSI02` | `A turma DSI02 tem reservas e não pode ser excluída.` |
| 12 | Excluir a `DSI03` e clicar em **Cancelar** | Nada muda |
| 13 | Excluir a `DSI03` e confirmar | `Turma excluída com sucesso.` |
| 14 | Apertar **F5** | O que você alterou continua lá |

### Guardar no repositório da turma

Na branch `<sua-pasta>/cp6`, de dentro da sua pasta:

```bash
git add microprojetos/m5-turmas
git commit -m "feat: microprojeto M5 de turmas"
git push
```

## 15.4 Projeto da disciplina: a entrega de hoje, parte 2 (M6 Professores)

**Hoje:** `microprojetos/m6-professores/professores.js`, um arquivo **novo**, com **ainda menos ajuda**: você já fez dois CRUD em formulário. Leia o `microprojetos/m6-professores/index.html` antes de programar.

| `id` | O que é |
|---|---|
| `#form-professor`, `#professor-nome` | O formulário de cadastro e o nome |
| `#professor-escolhido` | Select com os professores, para alterar ou excluir |
| `#professor-novo-nome` | O novo nome do alterar (fora do `<form>`) |
| `#btn-alterar-professor`, `#btn-excluir-professor` | Os botões de alterar e de excluir |
| `#professor-busca`, `#btn-buscar-professor` | O campo e o botão da busca |
| `#btn-professores-cadastro`, `#btn-professores-nome` | Os botões "Ordem de cadastro" e "Ordem alfabética" |
| `#msg-professores` | As mensagens |
| `#lista-professores` | O `<pre>` com a lista |

### O que a tela faz

1. **Ao abrir**, mostra os professores no `#lista-professores`, na ordem de cadastro, um por linha: `Id 1 - Carla Mendes`. Lista vazia: `Nenhum professor encontrado.`. Enche o `#professor-escolhido` (texto = nome, valor = id).
2. **Cadastrar**: o nome precisa ser completo (nome e sobrenome). Senão → `Digite o nome completo (nome e sobrenome).`. Certo → id do `proximoId`, formulário limpo e `Cadastrado: Ana Souza`.
3. **Alterar** o professor escolhido: nenhum → `Escolha um professor.`; novo nome incompleto → `Digite o novo nome completo (nome e sobrenome).`; certo → `Alterado: ` + o nome novo.
4. **Excluir** o professor escolhido: nenhum → `Escolha um professor.`; com reserva → `Prof. Carla Mendes tem reservas e não pode ser excluído.`; senão, pergunta `Excluir Prof. Ana Souza?` com `confirm`. OK → `Professor excluído com sucesso.`.
5. **Buscar** por **parte** do nome, sem diferença de maiúsculas: `costa` e `COSTA` acham `Rafael Costa`. Mostra só os encontrados na mesma lista.
6. **Ordem alfabética** mostra a lista ordenada pelo nome. **Ordem de cadastro** volta a mostrar a lista como foi cadastrada.
7. Toda mudança é salva no `localStorage`. Depois de cadastrar, alterar ou excluir, o `#professor-novo-nome` fica vazio.

### Funções que o seu código precisa ter

| Função | Recebe | Devolve | O que faz |
|---|---|---|---|
| `mostrarMensagem(seletor, texto)` e `adicionarOpcao(select, valor, texto)` | | nada | Cópias das do M2 |
| `mostrarProfessores(lista)` | uma lista de professores | nada | Mostra **a lista recebida** no `#lista-professores` (item 1) |
| `atualizarProfessores()` | nada | nada | Mostra todos e enche o select |
| `atualizarTela()` | nada | nada | Chama a `atualizarProfessores()` |
| `concluirProfessor(mensagem)` | a mensagem | nada | Salva, limpa o `#professor-novo-nome`, atualiza a tela e mostra a mensagem |
| `cadastrarProfessor(evento)` | o evento do `"submit"` | nada | Item 2 |
| `alterarProfessor()` | nada | nada | Item 3 |
| `excluirProfessor()` | nada | nada | Item 4 |
| `buscarProfessor()` | nada | nada | Item 5: **busca linear** |
| `listarProfessoresPorCadastro()` | nada | nada | Item 6, ordem de cadastro |
| `listarProfessoresPorNome()` | nada | nada | Item 6, ordem alfabética |

Regras do `regras.js`: `nomeCompleto(nome)`, `professorTemReserva(idProfessor)` e `ordenarPorNome(lista)` (o selection sort da aula 12). No fim do arquivo: as 6 ligações (o `"submit"` e os 5 botões) e a chamada inicial `atualizarProfessores();`.

### Dicas (sem a resposta)

- A tela mostra **três** listas no mesmo `<pre>`: todos, o resultado da busca e a ordem alfabética. Por isso a `mostrarProfessores` **recebe** a lista: é o mesmo truque do `mostrarCursos(lista)` do seu M2.
- A busca é o padrão "filtrar" da aula 10: uma lista nova vazia, um laço por **todos** e um `push` em quem passa no teste. Compare os dois textos em minúsculas (`toLowerCase`) e use `includes` para achar **parte** do nome.
- Ela é **linear** porque olha um por um: com 4 professores, 4 comparações; com 400, 400.
- A `ordenarPorNome` devolve uma **cópia** ordenada. Não ordene a própria lista `professores`: a "Ordem de cadastro" se perderia, e seria salva assim no `localStorage`.

### Exemplo de execução

Com os dados iniciais, digite `costa` na busca e clique em **Buscar**:

```
Id 2 - Rafael Costa
```

### Casos de teste

Restaure os dados iniciais (M4) e confira, **nesta ordem**:

| # | Ação | Resultado esperado |
|---|---|---|
| 1 | Abrir a página | 4 professores na lista e no select, na ordem Carla, Rafael, Juliana, Marcos; console sem erro |
| 2 | Cadastrar `Ana` | `Digite o nome completo (nome e sobrenome).` |
| 3 | Cadastrar `Ana Souza` | `Cadastrado: Ana Souza`; ela aparece como `Id 5 - Ana Souza` |
| 4 | **Ordem alfabética** | Ana Souza, Carla Mendes, Juliana Alves, Marcos Pereira, Rafael Costa |
| 5 | **Ordem de cadastro** | Volta para Carla, Rafael, Juliana, Marcos, Ana |
| 6 | Buscar `COSTA` | Só `Id 2 - Rafael Costa` |
| 7 | Buscar `xyz` | `Nenhum professor encontrado.` |
| 8 | Buscar com o campo vazio | Todos os 5 professores |
| 9 | Alterar a Ana Souza para `Ana` | `Digite o novo nome completo (nome e sobrenome).` |
| 10 | Excluir a Carla Mendes | `Prof. Carla Mendes tem reservas e não pode ser excluído.` |
| 11 | Excluir a Ana Souza e confirmar | `Professor excluído com sucesso.` |
| 12 | Apertar **F5** | Tudo continua como você deixou |

### Guardar no repositório da turma

```bash
git add microprojetos/m6-professores
git commit -m "feat: microprojeto M6 de professores"
git push
```

## 15.5 Os microprojetos conversam pelo `localStorage`

Todos os microprojetos carregam o mesmo `dados.js` e abrem no mesmo Live Server. Por isso o `localStorage` é o mesmo: o que um salva, o outro carrega. Faça este teste em 3 abas:

1. No **M2**, cadastre o curso `QUI` - `Química`.
2. No **M5**, aperte F5: o `QUI - Química` aparece no select "Curso". Cadastre a turma `QUI01` com 20 alunos.
3. Volte ao **M2**, aperte **F5** e tente excluir o `QUI`: "O curso QUI tem turmas e não pode ser excluído." O M2 nunca viu a tela de turmas, mas a regra `cursoTemTurma` enxerga a turma, porque ela está nos dados salvos.

Repare no **F5**: cada página só carrega os dados quando abre (`carregarDados()`, no fim do `dados.js`). Uma aba aberta antes da mudança continua com os dados **antigos na memória**. Se você excluir o `QUI` no M2 **sem** o F5, a regra não enxerga a `QUI01` e deixa excluir; e o `salvarDados` dessa aba ainda grava a lista antiga de turmas por cima da nova. Regra prática: trocou de microprojeto, aperte F5. Na aula 17, as seções vão ficar na **mesma** página e esse problema some.

## 15.6 Erros comuns

| Sintoma | Causa |
|---|---|
| `Uncaught ReferenceError: turmas is not defined` | O `<script>` do `dados.js` não carregou: confira se o arquivo está em `microprojetos/comum/dados.js` (o HTML usa `../comum/dados.js`) |
| `turmaJaExiste is not defined` | A função não está no seu `regras.js` (M0); confira com o `regras.js` do CP5 |
| `Cannot read properties of null (reading 'addEventListener')` | Um `id` no `querySelector` está diferente do HTML (por exemplo, `#btn-alterar` no lugar de `#btn-alterar-turma`) |
| A lista mostra `(curso 12 não cadastrado)` | Uma turma aponta para um curso que não existe (sobrou do teste do M3); restaure os dados iniciais |
| A turma é cadastrada com o nome em minúsculas e depois aparece repetida | Faltou o `toUpperCase()` ao guardar o nome; a `turmaJaExiste` compara em maiúsculas |
| A turma é cadastrada com `"24"` (texto) e a regra de capacidade falha | Faltou o `Number(alunos)` ao montar o objeto |
| Alterar a DSI02 para o próprio nome dá "já existe" | Chamou `turmaJaExiste(nome, 0)` no alterar; passe `turma.id` |
| A ordem alfabética estraga a "Ordem de cadastro" | A ordenação mexeu na lista `professores`; use a `ordenarPorNome`, que devolve uma cópia |
| A mensagem pisca e some ao cadastrar | Faltou `evento.preventDefault()` no `cadastrar...` |
| O curso novo do M2 não aparece no M5 | A aba do M5 estava aberta antes; aperte F5 |

## 15.7 Exercícios em aula

1. **Teste de mesa.** Com os dados iniciais, quanto vale `turmaJaExiste("dsi02", 0)`? E `turmaJaExiste("dsi02", 6)`? Explique a diferença.
2. **Teste de mesa.** Com os dados iniciais, quanto vale `turmaCabeNasReservas(6, 31)`? E `turmaCabeNasReservas(9, 31)` (a RAD02)? Por que a RAD02 pode ter 31 alunos se ela é a menor turma?
3. **Select vazio.** No console do M5, digite `Number("")`. O que aparece? Por que isso faz a `buscarPorId` devolver `null` quando não há curso no select?
4. **Selection sort à mão.** Faça o teste de mesa de `ordenarPorNome` com a lista `[Rafael Costa, Carla Mendes, Juliana Alves]`. Escreva a lista depois de cada volta do laço de fora.
5. **(Projeto) M6.** Na busca, mostre em `#msg-professores` quantos professores foram encontrados, por exemplo `"1 professor(es) encontrado(s)."`.
6. **(Projeto) M5.** Depois de cadastrar, a mensagem também diz quantas turmas o curso tem agora, por exemplo `"Cadastrada: Id 11 - DSI03 (DSI) - 60 alunos. O curso DSI tem 2 turma(s)."`. Dica: a `turmasDoCurso` do `regras.js` devolve uma lista.

## 15.8 Desafio para a próxima aula

**No M5, mostre as turmas agrupadas por curso.** Troque a lista do `#lista-turmas` por uma lista em que cada curso aparece uma vez, com as turmas dele embaixo. Cursos sem turma não aparecem. Com os dados iniciais, o começo fica assim:

```
ADM - Administração
   ADM09 (28 alunos)
   ADM10 (25 alunos)
   ADM11 (30 alunos)
   ADM12 (22 alunos)
   ADM13 (18 alunos)
DSI - Desenvolvimento de sistemas
   DSI02 (24 alunos)
ELT - Eletrotécnica
   ELT03 (20 alunos)
...
```

Dicas: escreva uma função `textoDasTurmasPorCurso()` que **devolve** o texto; um laço pelos cursos e, para cada curso, a `turmasDoCurso(curso.id)` do `regras.js`. Use a função dentro da `atualizarTurmas`, no lugar do laço que monta a lista. Pense: quantas comparações a `turmasDoCurso` faz no total, com 10 cursos e 10 turmas?

Commit com a mensagem `feat: mostra as turmas agrupadas por curso no M5`.

## 15.9 Resumo

- Um `.js` de seção tem sempre as mesmas partes: ajudantes, mostrar (`atualizarX`), `atualizarTela`, concluir, ações, ligações e chamada inicial;
- O `.js` da seção **não** tem regra de negócio: ele lê o formulário, chama a regra do `regras.js` e mostra o resultado;
- Regras em ordem, uma por vez, com `return` na primeira que falhar; o objeto só muda **depois** de passar por todas;
- `turmaJaExiste(nome, idIgnorado)`: 0 no cadastro, o id da própria turma no alterar;
- Busca linear por parte do nome: `toLowerCase` + `includes` + `push` numa lista nova; ordem alfabética com a `ordenarPorNome`, que devolve uma **cópia**;
- Os microprojetos dividem o mesmo `localStorage`: o que um salva, o outro carrega (depois de um F5).
