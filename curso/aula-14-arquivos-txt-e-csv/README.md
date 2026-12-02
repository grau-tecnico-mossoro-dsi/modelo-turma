**Lógica de Programação** · Técnico em Desenvolvimento de Sistemas · Grau Técnico

[← Anterior](../aula-13-dom-telas-formularios-e-localstorage/README.md) · [Índice do curso](../README.md) · [Próxima →](../aula-15-pratica-integrando-os-dados/README.md)

---

# AULA 14 — Arquivos .txt e .csv: microprojetos M3 e M4

## Objetivos da aula

- Entender o que o navegador **pode** e o que **não pode** fazer com arquivos;
- Gerar e baixar um arquivo com a receita `baixarArquivo` (Blob + link de download);
- Alinhar textos com `padEnd` e `padStart`;
- Ler arquivos escolhidos pelo usuário com `<input type="file" multiple>` e a receita `await arquivo.text()`;
- Transformar o texto de um `.csv` numa lista de objetos (`lerCsv`, com o cabeçalho e `objeto[coluna]`) e fazer o caminho de volta (`gerarCsv`);
- Conhecer as armadilhas do `.csv`: `\r\n`, acentos e BOM, cabeçalho, linha vazia, número como texto;
- Mostrar datas **só para exibição** com a receita `dataDoDia`;
- No projeto: fazer os microprojetos **M3** (importar os 5 `.csv` e avisar vínculos quebrados) e **M4** (exportar as reservas da semana e restaurar os dados iniciais).

## 14.1 O navegador e os arquivos: o que pode e o que não pode

Por segurança, uma página **não mexe no seu disco** por conta própria. Imagine um site qualquer lendo os seus documentos ou apagando arquivos. Por isso, o navegador só permite duas coisas:

- **ler** um arquivo que **o usuário escolheu** (botão "Escolher arquivo");
- **gerar um arquivo novo** e entregar como **download** (vai para a pasta Downloads).

O navegador **não regrava** o mesmo arquivo. O fluxo do projeto é sempre:

```
   dados/reservas.csv ──(importar: M3)──► memória + localStorage ──(exportar: M4)──► Downloads/reservas-semana-30-11.csv
     (arquivo original)                    (alterações acontecem aqui)                 (arquivo NOVO)
```

Essa limitação é o motivo de existirem **banco de dados** e **back-end** (um programa no servidor que grava os dados de todo mundo num lugar só). Você conhece os dois nas próximas disciplinas. Por enquanto, o `.csv` é o nosso "banco de dados de brinquedo": os **dados iniciais** e o **backup**.

## 14.2 Gerar e baixar um arquivo: a receita `baixarArquivo`

Gerar um arquivo é montar um **texto** (você sabe fazer desde a aula 8) e entregar para a receita:

```javascript
// [RECEITA] BAIXAR UM ARQUIVO
// Cria um arquivo na memória (Blob), cria um link invisível
// apontando para ele e "clica" no link: o navegador baixa.
// O "\uFEFF" no começo (BOM) avisa ao Excel e ao Bloco de Notas que o texto é UTF-8.
function baixarArquivo(nomeDoArquivo, conteudo) {
    let arquivo = new Blob(["\uFEFF" + conteudo], { type: "text/plain;charset=utf-8" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(arquivo);
    link.download = nomeDoArquivo;
    link.click();
    URL.revokeObjectURL(link.href);
}
```

É **receita**: você usa, não precisa saber escrever. O que importa entender:

- `baixarArquivo("frase.txt", "Olá, turma!\n")` baixa um arquivo `frase.txt` com aquele texto;
- cada `"\n"` no texto vira uma **quebra de linha** no arquivo;
- gerar **não** usa `await` (ler, sim; veja o 14.4).

Exemplo com formulário em [`exemplos/baixar-txt/`](exemplos/baixar-txt/).

## 14.3 Texto alinhado: `padEnd` e `padStart`

Num arquivo `.txt`, as colunas só ficam alinhadas se cada pedaço tiver o mesmo tamanho. Duas funções de texto completam até um tamanho:

```javascript
"Ana".padEnd(10, ".")        // "Ana......."   completa à DIREITA até 10 caracteres
"8.5".padStart(6, " ")       // "   8.5"       completa à ESQUERDA até 6 caracteres
String(7).padStart(2, "0")   // "07"          o clássico das datas e horas
```

O exemplo `baixar-txt` gera esta tabela em `notas.txt`:

```
ALUNO       NOTA
----------------
Ana.......   8.5
Bruno.....  10.0
Carla.....   7.0
```

O `padStart(2, "0")` vai aparecer de novo hoje: ele transforma `7` em `"07"`, o formato de dia, mês, hora e minuto.

## 14.4 Ler um arquivo: `<input type="file">` e a receita do `await`

Para ler, o usuário escolhe o arquivo num campo próprio:

```html
<label for="arquivo">Escolha um arquivo .txt</label>
<input type="file" id="arquivo" accept=".txt">
```

- `accept=".txt"` (ou `".csv"`) filtra os arquivos mostrados na janela;
- com `multiple`, a pessoa pode escolher **vários** de uma vez (Ctrl + clique).

Quando a pessoa escolhe, o campo dispara o evento **`change`**. A leitura em si é uma receita:

```javascript
// [RECEITA] LER O ARQUIVO ESCOLHIDO
// arquivo.text() demora um pouco (o arquivo precisa ser lido do disco):
// o "await" espera terminar. Toda função que usa await começa com "async".
async function lerArquivo(evento) {
    let arquivo = evento.target.files[0];      // o primeiro arquivo escolhido
    if (arquivo === undefined) {
        return;                                 // a pessoa cancelou a escolha
    }
    let texto = await arquivo.text();

    // daqui para baixo é lógica comum: o arquivo virou um TEXTO
    let linhas = texto.trim().split("\n");
    mostrarResultado("Arquivo: " + arquivo.name + "\nLinhas: " + linhas.length);
}

document.querySelector("#arquivo").addEventListener("change", lerArquivo);
```

Leia assim: **`async` + `await` são a parte da receita**. Ler do disco não é instantâneo; sem o `await`, a variável `texto` receberia uma "promessa de texto" em vez do texto. Depois do `await`, tudo é o que você já sabe: um texto, `split`, laços. Exemplo completo (conta as linhas e mostra a primeira) em [`exemplos/ler-txt/`](exemplos/ler-txt/).

`evento.target.files` é a lista dos arquivos escolhidos: `files[0]` é o primeiro, `files.length` é a quantidade, e cada um tem `.name` (o nome do arquivo).

## 14.5 Do texto para os objetos: `lerCsv`

Na aula 3 você viu que o `.csv` é uma **tabela em texto**: uma linha por registro, colunas separadas por `;`, a primeira linha é o **cabeçalho**. Dois `split` desmontam a tabela:

```javascript
let texto = "id;titulo;exemplares\n1;Dom Casmurro;3\n2;O Cortiço;2\n";
let linhas = texto.trim().split("\n");   // ["id;titulo;exemplares", "1;Dom Casmurro;3", "2;O Cortiço;2"]
let valores = linhas[2].split(";");      // ["2", "O Cortiço", "2"]
```

A ideia do `lerCsv` é usar o **cabeçalho como nome das propriedades**, com o `objeto[campo]` da aula 11:

```
   linhas[0]  "id;titulo;exemplares"   ── split(";") ──►  colunas = ["id", "titulo", "exemplares"]
   linhas[2]  "2;O Cortiço;2"          ── split(";") ──►  valores = ["2", "O Cortiço", "2"]

                registro[colunas[0]] = valores[0]   →  registro["id"]         = "2"
                registro[colunas[1]] = valores[1]   →  registro["titulo"]     = "O Cortiço"
                registro[colunas[2]] = valores[2]   →  registro["exemplares"] = "2"

                registro = { id: "2", titulo: "O Cortiço", exemplares: "2" }
```

```javascript
// Texto de um .csv -> lista de objetos, usando o cabeçalho como nome dos campos
function lerCsv(texto) {
    let linhas = texto.replace("\uFEFF", "").trim().split("\n");
    let colunas = linhas[0].trim().split(";");
    let registros = [];
    for (let i = 1; i < linhas.length; i++) {   // começa em 1 para pular o cabeçalho
        let linha = linhas[i].trim();           // trim tira o \r que o Windows coloca
        if (linha !== "") {
            let valores = linha.split(";");
            let registro = {};
            for (let c = 0; c < colunas.length; c++) {
                registro[colunas[c]] = valores[c];
            }
            registros.push(registro);
        }
    }
    return registros;
}
```

- `replace("\uFEFF", "")` tira o BOM do começo (se houver) e `trim()` tira a linha vazia do fim;
- `linhas[0]` é o cabeçalho: vira a lista `colunas`;
- `registro[colunas[c]] = valores[c]` é o `objeto[coluna] = valor` do desenho.

O `lerCsv` é **genérico**: serve para `livros.csv`, `leitores.csv`, para os cinco `.csv` do projeto ou para qualquer outro, porque não conhece as colunas de antemão. Ele as descobre no cabeçalho.

Repare que **todos os valores são texto** (`"2"`, não `2`). Converter é trabalho de quem chama, porque só ele sabe quais colunas são números (14.7).

## 14.6 Dos objetos para o texto: `gerarCsv`

O caminho de volta: uma lista de objetos e a ordem das colunas viram um texto `.csv`:

```javascript
// Lista de objetos -> texto .csv, só com as colunas pedidas
function gerarCsv(lista, colunas) {
    let texto = colunas.join(";") + "\n";
    for (let i = 0; i < lista.length; i++) {
        let valores = [];
        for (let c = 0; c < colunas.length; c++) {
            valores.push(lista[i][colunas[c]]);
        }
        texto = texto + valores.join(";") + "\n";
    }
    return texto;
}
```

A primeira linha é o cabeçalho (`colunas.join(";")`). O array `colunas` decide **quais** propriedades vão para o arquivo e em que **ordem**. Em [`exemplos/csv-alunos/`](exemplos/csv-alunos/), o programa carrega o `alunos.csv`, calcula a média de cada aluno e exporta `alunos-com-media.csv` com uma coluna a mais. O exemplo usa o mesmo `lerCsv` e o mesmo `gerarCsv`.

## 14.7 As armadilhas do `.csv`

Arquivos reais vêm do Excel, do Google Planilhas, do LibreOffice e do Bloco de Notas, cada um com as suas manias. Estas são as que mais quebram programas:

| Armadilha | O que acontece | Como tratar |
|---|---|---|
| **`\r\n` do Windows** | No Windows, cada linha termina com `\r\n`. O `split("\n")` deixa um `\r` invisível no fim: `"30\r"` não é igual a `"30"` | `trim()` em **cada linha** |
| **Linha vazia no fim** | Quase todo editor deixa um `\n` no fim; o `split` cria uma linha `""` e um registro vazio | `trim()` no **texto inteiro** e pular linha vazia |
| **Cabeçalho** | A linha 0 não é um registro; tratada como dado, vira um livro chamado "titulo" | Laço começando em `i = 1` |
| **Número como texto** | Tudo que vem do arquivo é texto: `"30" > "4"` é **falso** (comparação de texto) e `"2" + "3"` dá `"23"` | `Number()` nas colunas numéricas antes de guardar |
| **Acentos quebrados** (`LaboratÃ³rio` ou `Laborat�rio`) | O arquivo foi lido ou salvo numa codificação diferente de UTF-8 | Na exportação, o BOM (`"\uFEFF"`) da receita; no Excel, salvar como **"CSV UTF-8"**; na leitura, `replace("\uFEFF", "")` |
| **Separador diferente** | Planilhas em inglês (e alguns Google Planilhas) salvam com `,` em vez de `;` | Conferir no Bloco de Notas; trocar o separador ao salvar |
| **Decimal com vírgula** | O Excel brasileiro mostra `8,5`; o `Number("8,5")` dá `NaN` | Usar ponto no arquivo, ou `replace(",", ".")` antes do `Number` |

A regra de ouro: **antes de culpar o código, abra o `.csv` no Bloco de Notas** (ou no VS Code) e olhe o texto de verdade.

A conversão com `Number` fica numa função por arquivo. Exemplo para os livros de uma biblioteca (`livros.csv`, com as colunas `id;titulo;autor;exemplares`):

```javascript
// O que vem do .csv é TEXTO: os números precisam de Number()
function importarLivros(registros) {
    livros = [];
    for (let i = 0; i < registros.length; i++) {
        livros.push({
            id: Number(registros[i].id),
            titulo: registros[i].titulo,
            autor: registros[i].autor,
            exemplares: Number(registros[i].exemplares)
        });
    }
}
```

Repare no `livros = [];` do começo: a importação **substitui** a lista inteira. O que estava antes some.

**Um arquivo cita o outro.** Cada `.csv` é um arquivo separado. O `emprestimos.csv` diz "o livro 7 está com a Ana", mas quem garante que o livro 7 existe no `livros.csv`? Ninguém: o navegador não confere (num banco de dados, a chave estrangeira conferiria). Uma função de regra confere e **devolve** os avisos, sem mostrar nada:

```javascript
// Devolve um aviso para cada empréstimo que cita um livro que não existe
function conferirEmprestimos() {
    let avisos = [];
    for (let i = 0; i < emprestimos.length; i++) {
        if (buscarPorId(livros, emprestimos[i].livro) === null) {
            avisos.push("Empréstimo " + emprestimos[i].id + ": livro " + emprestimos[i].livro + " não existe.");
        }
    }
    return avisos;
}
```

A tela mostra a lista com `avisos.join("\n")` num `<pre>`. O sistema **avisa, mas não recusa**: os arquivos podem chegar em qualquer ordem (os empréstimos antes dos livros, por exemplo).

## 14.8 Datas só para exibição: a receita `dataDoDia`

O sistema **não guarda datas**: guarda só o dia da semana (1 = segunda … 6 = sábado). A data real da **semana seguinte** aparece **apenas na tela** (e no nome do arquivo exportado), calculada por uma receita:

```javascript
// -----------------------------------------------------
// [RECEITA] SEMANA SEGUINTE: DATAS SÓ PARA MOSTRAR NA TELA
// O sistema guarda só o dia (1 a 6). Esta função descobre a
// data desse dia na SEMANA SEGUINTE ("01/12").
// -----------------------------------------------------
function dataDoDia(dia) {
    let hoje = new Date();
    let diasAteASegunda = (8 - hoje.getDay()) % 7;
    if (diasAteASegunda === 0) {
        diasAteASegunda = 7;
    }
    let data = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + diasAteASegunda + dia - 1);
    let diaDoMes = String(data.getDate()).padStart(2, "0");
    let mes = String(data.getMonth() + 1).padStart(2, "0");
    return diaDoMes + "/" + mes;
}

function textoDaSemana() {
    return "Reservas para a semana de " + dataDoDia(1) + " a " + dataDoDia(SABADO);
}
```

`dataDoDia(1)` devolve a data da segunda-feira da semana seguinte (por exemplo, `"30/11"`) e `textoDaSemana()` monta a frase "Reservas para a semana de 30/11 a 05/12". A turma não compara nem soma datas: quem faz conta com o calendário é a receita. Repare no `padStart(2, "0")` do 14.3: sem ele, 1º de dezembro sairia `"1/12"`.

O **comprovante `.txt`** da reserva (`AAAAMMDDTHHMM-PROFESSOR.txt`, como `20261123T1430-CARLAMENDES.txt`) usa as mesmas ferramentas: `padStart` e `baixarArquivo`. Ele é do microprojeto M7 (nova reserva), na aula 16.

## 14.9 Projeto da disciplina: a entrega de hoje

**Hoje:** dois microprojetos. O **M3** importa os 5 `.csv` da pasta `dados/` e avisa os vínculos quebrados. O **M4** exporta as reservas da semana e restaura os dados iniciais. Antes, três trechos entram no `comum/`.

### Passo 0. O que entra no `comum/`

Mais de um microprojeto usa estes trechos. Por isso, eles vão para os arquivos compartilhados do M0:

| Arquivo | O que acrescentar | Quem usa |
|---|---|---|
| `comum/dados.js` | a receita `baixarArquivo` (14.2), **antes** da última linha (`carregarDados();`) | M4 hoje e M7 (comprovante) na aula 16 |
| `comum/regras.js` | a receita `dataDoDia` e a `textoDaSemana` (14.8), no fim | M4 hoje, M7 e M8 na aula 16 |
| `comum/regras.js` | a `conferirVinculos()`, que **você escreve** (contrato no M3, logo abaixo) | M3 hoje |

Teste no console do `comum/index.html`: `dataDoDia(1)` devolve a data da próxima segunda-feira, e `typeof baixarArquivo` devolve `"function"`.

### M3 · Importar os 5 `.csv`

#### O que a tela faz

O HTML entregue tem o campo `<input type="file" id="arquivos" accept=".csv" multiple>`, um `<p id="msg-importar">` para a mensagem e um `<pre id="avisos">` para os vínculos quebrados. Escreva `m3-importar/importar.js`.

1. A pessoa escolhe um ou mais `.csv` (Ctrl + clique). Para cada arquivo, o programa lê o texto e transforma em registros com o `lerCsv` (14.5).
2. O **nome** do arquivo decide qual lista é trocada: `laboratorios.csv`, `cursos.csv`, `turmas.csv`, `professores.csv` ou `reservas.csv`. Outro nome é ignorado.
3. A importação **substitui** a lista inteira: o que estava antes some.
4. As colunas numéricas passam por `Number()`. A **sigla** do curso e o **nome** da turma passam por `toUpperCase()`, como no cadastro. Assim, o Set de siglas e o "nome único" da turma continuam funcionando com um `.csv` escrito à mão.
5. As reservas importadas ficam em **ordem de id** (a busca binária precisa disso). A fila (`listaDeEspera`) e a pilha (`historico`) ficam **vazias**: o desfazer e a espera das reservas antigas não fazem mais sentido.
6. Depois de cada importação, os atalhos (Map e Sets) são montados de novo com `atualizarIndices()`.
7. No fim: salva no navegador, mostra no `#msg-importar` a frase `Importados: cursos.csv (10) turmas.csv (10)` (nome e quantidade de registros de cada arquivo; `[ignorado: alunos.csv]` para nome desconhecido) e mostra os avisos de vínculo.
8. Vínculo quebrado: o sistema **avisa, mas não recusa**. O `#avisos` mostra `ATENÇÃO: confira os arquivos.` e um aviso por linha. Sem aviso, o `#avisos` fica vazio.

#### Funções que o seu código precisa ter

| Arquivo | Função | Recebe | Devolve / faz |
|---|---|---|---|
| `importar.js` | `mostrarMensagem(seletor, texto)` | seletor e texto | A mesma do M2 |
| `importar.js` | `lerCsv(texto)` | o texto do arquivo | A lista de registros (14.5) |
| `importar.js` | `importarLaboratorios(registros)` | os registros | Troca `laboratorios`: `id` e `capacidade` com `Number` |
| `importar.js` | `importarCursos(registros)` | os registros | Troca `cursos`: `id` com `Number`, `sigla` em maiúsculas |
| `importar.js` | `importarTurmas(registros)` | os registros | Troca `turmas`: `id`, `curso` e `alunos` com `Number`, `nome` em maiúsculas |
| `importar.js` | `importarProfessores(registros)` | os registros | Troca `professores`: `id` com `Number` |
| `importar.js` | `importarReservas(registros)` | os registros | Troca `reservas` (todas as colunas são números), ordena por id e esvazia `listaDeEspera` e `historico` |
| `importar.js` | `importarPeloNome(nomeDoArquivo, registros)` | o nome do arquivo e os registros | Chama a importação certa e `atualizarIndices()`; devolve `true`. Nome desconhecido: devolve `false` e não muda nada |
| `importar.js` | `mostrarAvisosDeVinculo()` | nada | Chama a `conferirVinculos()` e mostra o resultado no `#avisos` (regra 8) |
| `regras.js` | `conferirVinculos()` | nada | Uma **lista** de avisos (texto). Vazia se está tudo certo |

Os avisos da `conferirVinculos`, nesta ordem (primeiro as turmas, depois as reservas):

| Situação | Aviso |
|---|---|
| Turma de um curso que não existe | `Turma XYZ01: curso 99 não existe.` |
| Reserva de um professor que não existe | `Reserva 3: professor 15 não existe.` |
| Reserva de uma turma que não existe | `Reserva 3: turma 40 não existe.` |
| Reserva de um laboratório que não existe | `Reserva 3: laboratório 9 não existe.` |

#### A receita da leitura (entregue pronta)

Cole no fim do `importar.js`. Ela lê cada arquivo com `await` e usa as suas funções:

```javascript
// [RECEITA] ler arquivos escolhidos: o "await" espera o arquivo terminar de carregar
async function carregarArquivos(evento) {
    let arquivos = evento.target.files;
    let mensagem = "Importados:";
    for (let i = 0; i < arquivos.length; i++) {
        let texto = await arquivos[i].text();
        let registros = lerCsv(texto);
        if (importarPeloNome(arquivos[i].name, registros)) {
            mensagem = mensagem + " " + arquivos[i].name + " (" + registros.length + ")";
        } else {
            mensagem = mensagem + " [ignorado: " + arquivos[i].name + "]";
        }
    }
    salvarDados();
    mostrarMensagem("#msg-importar", mensagem);
    mostrarAvisosDeVinculo();
}


document.querySelector("#arquivos").addEventListener("change", carregarArquivos);
```

O M3 é uma seção de **ação**: ela não mostra nenhuma lista, então não tem `atualizarX()` nem `atualizarTela()`. Para ver o resultado da importação, abra o M1 ou o M2: eles carregam o `localStorage` ao abrir.

#### Dicas (sem a resposta)

- As cinco `importar...` seguem o formato da `importarLivros` do 14.7.
- Ordenar as reservas por id: `sort` com comparador (aula 12).
- `importarPeloNome` é uma cadeia de `if / else if` pelo nome do arquivo.
- `conferirVinculos` segue o formato da `conferirEmprestimos` do 14.7. Use `buscarPorId` para cursos, professores e turmas, e `buscarLaboratorio` para os laboratórios.
- E o próximo id depois de importar? O `proximoId(lista)` do M0 já resolve: ele procura o maior id da lista **agora**.

#### Exemplo de execução

```
Escolher: cursos.csv  laboratorios.csv  professores.csv  reservas.csv  turmas.csv
→ Importados: cursos.csv (10) laboratorios.csv (5) professores.csv (4) reservas.csv (4) turmas.csv (10)
  (nenhum aviso)

Escolher: turmas.csv com a linha 11;XYZ01;99;20 no fim
→ Importados: turmas.csv (11)
  ATENÇÃO: confira os arquivos.
  Turma XYZ01: curso 99 não existe.
```

#### Casos de teste

| Ação | Resultado esperado |
|---|---|
| Escolher os 5 arquivos da pasta `dados/` | `Importados:` com os 5 nomes e as quantidades 10, 5, 4, 4, 10 (a ordem pode mudar); nenhum aviso |
| Escolher um arquivo com outro nome (`alunos.csv` da aula) | `Importados: [ignorado: alunos.csv]`; nada muda |
| Importar só um `cursos.csv` com a linha `11;DSW;Desenvolvimento Web` a mais | `Importados: cursos.csv (11)`; o DSW aparece no M2 |
| Importar um `cursos.csv` com a sigla `dsw` minúscula | No M2, a sigla aparece `DSW` |
| No console, depois de importar: `typeof reservas[0].id` | `"number"` |
| Importar um `turmas.csv` com a linha `11;XYZ01;99;20` | O aviso `Turma XYZ01: curso 99 não existe.` |
| Importar um `.csv` salvo no Windows (`\r\n`) ou com BOM | Mesmo resultado do arquivo original |

#### Guardar no repositório da turma

```bash
git add .
git commit -m "feat: importa os 5 arquivos csv e avisa vinculos quebrados (M3)"
git push
```

### M4 · Exportar as reservas e restaurar

#### O que a tela faz

O HTML entregue tem os botões `#btn-exportar-reservas` e `#btn-restaurar` e um `<p id="msg-exportar">`. Escreva `m4-exportar-e-restaurar/exportar.js`.

1. A **única** exportação do sistema é a das reservas da semana. Laboratórios, cursos, turmas e professores não são exportados.
2. **Exportar** baixa o arquivo `reservas-semana-DD-MM.csv`, em que `DD-MM` é a data da **segunda-feira** da semana seguinte (por exemplo, `reservas-semana-30-11.csv`).
3. O arquivo tem as colunas `id;professor;turma;laboratorio;dia;turno`, as mesmas do `reservas.csv` de entrada e **na mesma ordem**. Assim, ele pode ser importado de novo no M3.
4. As reservas saem em ordem de **dia e turno**. A lista `reservas` continua em ordem de id.
5. Depois de exportar, mostra `Arquivo reservas-semana-30-11.csv gerado com 4 reservas.`
6. **Restaurar** pede confirmação (`Apagar os dados salvos neste navegador e voltar aos dados de exemplo?`). Se a pessoa aceitar, volta aos dados iniciais e mostra `Dados iniciais restaurados.`

#### Funções que o seu código precisa ter

| Função | Recebe | Devolve / faz |
|---|---|---|
| `mostrarMensagem(seletor, texto)` | seletor e texto | A mesma do M2 |
| `gerarCsv(lista, colunas)` | a lista e os nomes das colunas | O texto `.csv` (14.6) |
| `nomeDoArquivoDeReservas()` | nada | `"reservas-semana-30-11.csv"` (com a data da próxima segunda-feira) |
| `exportarReservas()` | nada | Regras 2 a 5 |
| `restaurar()` | nada | Regra 6 |

No fim do arquivo: um `addEventListener("click", ...)` para cada botão.

#### Dicas (sem a resposta)

- A data vem da `dataDoDia(1)`. A barra de `"30/11"` vira hífen com `replace`, porque `/` não pode aparecer em nome de arquivo.
- A ordem de dia e turno já existe: o bubble sort `ordenarPorDiaETurno` da aula 12, no `regras.js`. Ele devolve uma **cópia**.
- Para baixar: a receita `baixarArquivo(nome, texto)` do `comum/dados.js`.
- A `restaurarDadosIniciais` do M0 já existe: aqui ela ganha o botão e o `confirm`.

#### Exemplo de execução

`reservas-semana-30-11.csv` aberto no Bloco de Notas, com os dados iniciais:

```
id;professor;turma;laboratorio;dia;turno
2;2;1;2;1;1
3;3;8;5;2;2
1;1;6;2;3;3
4;4;7;1;4;3
```

#### Casos de teste

| Ação | Resultado esperado |
|---|---|
| Exportar com os dados iniciais | Baixa `reservas-semana-DD-MM.csv` com a data da próxima segunda-feira; mensagem com 4 reservas |
| Abrir o arquivo no Bloco de Notas | Cabeçalho `id;professor;turma;laboratorio;dia;turno`; reservas na ordem 2, 3, 1, 4 (segunda de manhã, terça à tarde, quarta à noite, quinta à noite) |
| Abrir o arquivo no Excel ou no Planilhas | Colunas separadas e sem acento quebrado |
| No console, depois de exportar: `reservas[0].id` | 1 (a lista continua em ordem de id) |
| Restaurar e cancelar o `confirm` | Nada muda |
| Cadastrar um curso no M2, Restaurar e aceitar | `Dados iniciais restaurados.`; no M2 (F5), o curso novo sumiu |

**Teste de ida e volta (M2 + M3 + M4):** cadastre um curso no M2; importe `dados/cursos.csv` no M3 e veja o curso novo sumir (a importação **substitui** a lista); exporte as reservas no M4, restaure os dados iniciais, renomeie o arquivo exportado para `reservas.csv` e importe no M3: as 4 reservas voltam, sem aviso.

#### Guardar no repositório da turma

```bash
git add .
git commit -m "feat: exporta as reservas da semana e restaura os dados iniciais (M4)"
git push
```

## 14.10 Erros comuns

| Sintoma | Causa |
|---|---|
| O arquivo baixado está vazio ou com `undefined` | O texto foi montado com uma variável errada; teste o texto com `console.log` antes de baixar |
| `baixarArquivo is not defined` | A receita não foi colada no `comum/dados.js` (ou ficou **depois** de um erro que parou o arquivo) |
| `dataDoDia is not defined` ou `conferirVinculos is not defined` | Faltou colar no `comum/regras.js` |
| `texto.split is not a function` | Faltou o `await` em `arquivo.text()`: a variável recebeu uma "promessa", não o texto |
| `await is only valid in async functions` | A função que usa `await` não começa com `async` |
| Um laboratório chamado "nome" com capacidade "capacidade" | O laço do `lerCsv` começou em `i = 0` (leu o cabeçalho como dado) |
| Um registro com tudo `undefined` no fim | Linha vazia no fim do arquivo: faltou `trim()` no texto ou o `if (linha !== "")` |
| Depois de importar, `buscarPorId` não acha nada e aparece "(turma 6 não cadastrada)" | O id ficou texto (`"6"`): `"6" === 6` é falso. Faltou `Number()` |
| A última coluna não bate (`"30\r"`) | Arquivo do Windows: faltou `trim()` em cada linha |
| `LaboratÃ³rio` no Excel | O arquivo foi aberto sem saber que é UTF-8: falta o BOM na exportação |
| A primeira coluna se chama `"\uFEFFid"` e `registro.id` dá `undefined` | Leitura de um arquivo com BOM sem o `replace("\uFEFF", "")` e sem `trim()` no cabeçalho (o `trim` também remove o BOM) |
| `[ignorado: reservas-semana-30-11.csv]` ou `[ignorado: cursos (1).csv]` | A importação decide pelo **nome**: renomeie para `reservas.csv`, `cursos.csv`... |
| Importei, mas o M2 não mudou | O M2 já estava aberto: aperte F5 nele (cada página carrega o `localStorage` ao abrir) |
| Depois de importar o `cursos.csv`, uma sigla repetida passa no M2 | Faltou o `atualizarIndices()` no `importarPeloNome` (o Set de siglas ficou com os cursos antigos) |
| Escolhi o mesmo arquivo de novo e nada aconteceu | O `change` só dispara quando a escolha **muda**: aperte F5 e escolha de novo |

## 14.11 Exercícios em aula

1. **Frase em arquivo.** Rode `exemplos/baixar-txt/`. Abra o `frase.txt` baixado no Bloco de Notas. Depois faça o arquivo ter a frase **três vezes**, uma por linha.
2. **Contar palavras.** No exemplo `ler-txt`, mostre também quantas **palavras** o arquivo tem (dica: `split(" ")` em cada linha não vazia).
3. **`padStart` à mão.** Sem rodar, escreva o resultado de: `String(5).padStart(2, "0")`, `"Lab".padEnd(6, "*")`, `String(123).padStart(2, "0")`. Depois confira no console.
4. **Lista de alunos em `.csv`.** Crie um array de objetos `{ nome, turma, nota }` com 4 alunos e baixe `alunos.csv` com o `gerarCsv`. Abra no Excel ou no Planilhas e confira as colunas e os acentos (use um nome com acento).
5. **Teste de mesa do `lerCsv`.** Para o texto `"nome;idade\r\nAna;17\r\nBia;18\r\n"`, escreva o valor de `linhas`, `colunas` e de cada `registro` criado. O que aconteceria sem o `trim()` da linha?
6. **(Projeto) Número vindo do arquivo.** Copie `dados/turmas.csv` para fora do repositório, mude o número de alunos da `DSI02` para `35` e importe a cópia no M3. No console do M0 (`comum/index.html`), rode `motivoDaRecusa(buscarPorId(turmas, 6), buscarLaboratorio(2), 1, 2)`. A regra da capacidade funcionou com o número vindo do arquivo? No fim, clique em "Restaurar dados iniciais" no M4.
7. **(Projeto) Ida e volta com uma reserva nova.** No console do M0, rode `adicionarReserva({ id: 0, professor: 1, turma: 9, laboratorio: 3, dia: 5, turno: 1 }); salvarDados()`. Exporte no M4 e confira no Bloco de Notas: em que posição a reserva nova aparece, e por quê? Depois restaure, renomeie o arquivo para `reservas.csv` e importe no M3. A reserva nova voltou?

## 14.12 Desafio para a próxima aula

**Uma turma de um curso que não existe.** Faça o `conferirVinculos` trabalhar:

- copie `dados/turmas.csv` para **fora** do repositório (por exemplo, na Área de Trabalho), sem mudar o nome do arquivo;
- no Bloco de Notas, acrescente no fim a linha `11;XYZ01;99;20` (a turma XYZ01 do curso 99, que não existe);
- importe a cópia no M3 e mostre o aviso. Anote o texto exato que apareceu;
- responda: (a) por que o sistema **avisa** e não **recusa** a importação? (b) o que `siglaDoCurso(99)` devolve no console, e por que essa função existe? (c) copie também o `dados/cursos.csv`, acrescente a linha `99;XYZ;Curso de teste` e importe: o aviso some?
- no fim, clique em "Restaurar dados iniciais" no M4.

## 14.13 Resumo

- O navegador só **lê** o que o usuário escolhe e só **gera** arquivos novos (download); não regrava o original. Daí a necessidade de banco de dados e back-end;
- Gerar: montar o texto com `"\n"` e chamar a receita `baixarArquivo(nome, texto)` (no `comum/dados.js`). Não usa `await`;
- Ler: `<input type="file" multiple>` + evento `change` + receita `async` / `await arquivo.text()`;
- `lerCsv`: `trim` + `split("\n")` + cabeçalho + `split(";")` + `registro[colunas[c]] = valores[c]`; laço desde `i = 1`;
- `gerarCsv(lista, colunas)`: o caminho de volta, com `join(";")`;
- Armadilhas: `\r\n` → `trim` em cada linha; linha vazia → `trim` no texto; cabeçalho → `i = 1`; número como texto → `Number`; acentos → BOM e "CSV UTF-8";
- Datas só para exibir: receita `dataDoDia` (no `comum/regras.js`), com `padStart(2, "0")`;
- M3: `importarPeloNome` escolhe a importação pelo nome do arquivo; `atualizarIndices()` depois de importar; `conferirVinculos` avisa ids que não existem;
- M4: `reservas-semana-DD-MM.csv` em ordem de dia e turno; "Restaurar dados iniciais" com `confirm`.
