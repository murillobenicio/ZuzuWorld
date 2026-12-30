# Guia de testes locais — Livro de Momentos Especiais

Este guia permite executar e validar a capa inicialmente fechada, a abertura animada do livro, as fotografias, a paginação, os oito quizzes e os bloqueios de capítulos. O `README.md` principal permanece com seu conteúdo original.

**Respostas em ordem de capítulo** — Na feira, na frente do correio · Joguei uma pokebola e disse 'EU ESCOLHO VOCÊ' · Petit Gâteau · Onibus Xique que Ficamos bem na Janela · Tun-Tun Saur com a Sua · Chikorita · Ben 10 · Maquina de Arroz. A posição dos botões é aleatória.

## 1. Comece aqui: execução em menos de dois minutos

No Linux deste projeto, abra um terminal e execute:

```bash
cd /home/murillo/Documentos/ChatGPT/MyGirlFriend
npm run dev
```

1. Mantenha o terminal aberto.
2. Abra a URL **Local** impressa pelo servidor, normalmente [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Se a porta estiver ocupada, o servidor escolhe outra e informa o novo endereço.
3. Aguarde o carregamento inicial e responda **`monkey day`** à pergunta de entrada.
4. Role até **Momentos Especiais**.
5. Confira que apenas a capa está visível e clique em **Toque para abrir**.
6. Erre as duas alternativas de entrada e depois clique em **Na feira, na frente do correio**.
7. Confira o destravamento, a abertura animada da capa e a primeira página.
8. Leia as três páginas do Capítulo Um e clique em **Próximo capítulo**. Escolha **Joguei uma pokebola e disse 'EU ESCOLHO VOCÊ'**.
9. Avance por Novo encontro, Aniversário e Visita. Responda **Petit Gâteau** para abrir Cinema e Passeio. Depois de Passeio, escolha **Onibus Xique que Ficamos bem na Janela** para abrir Niver da Agatha, Epitácio e Japão.
10. Na URL local, avance de Japão até Natal conforme Q10. Clique **Em Breve** para conferir o cadeado final.

Para desligar o servidor, volte ao terminal e pressione **Ctrl+C**. Para recomeçar a experiência do zero, basta atualizar a página.

## 2. Pré-requisitos e versões

Você precisa de **um navegador e apenas um servidor estático**. Escolha Python **ou** Node; não é necessário instalar ambos.

| Ferramenta | Recomendação para este roteiro | Quando é necessária |
| --- | --- | --- |
| Python | Python **3.12 ou superior**; o servidor foi conferido com **3.14.4** | Caminho sem dependências externas, com `http.server` |
| Node.js | **24.x LTS** atualizado; **26.x LTS** também é uma opção | Somente para executar `npx serve` ou conferir sintaxe |
| Node.js existente | **22.x** também pode ser usado neste projeto; o ambiente tinha **22.22.1** | Não é necessário trocar de runtime só para usar o servidor Python |
| npm/npx | Versões fornecidas com a instalação do Node | Para baixar e executar `serve@14` |
| Chrome ou Edge | Canal estável atualizado; referência conservadora de compatibilidade: **120+** | Navegadores recomendados para seguir as instruções de DevTools deste guia |
| Firefox | Canal estável atualizado; referência de compatibilidade: **120+** | Segunda implementação para conferir layout e interação |
| Safari | Versão estável atual do sistema; referência de compatibilidade: **17+** | Conferência adicional em macOS/iPhone/iPad |

Os números dos navegadores são referências conservadoras para reproduzir os recursos usados, não versões atuais nem mínimos formalmente certificados pelo projeto. Prefira sempre a versão estável atualizada. O livro usa, entre outros recursos, `inert`, `matchMedia`, Grid e animações CSS; confira a [documentação de compatibilidade de `inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert).

As linhas Node 22, 24 e 26 e seu ciclo de suporte constam no [calendário oficial do Node.js](https://github.com/nodejs/Release). Node é uma ferramenta opcional de desenvolvimento: o JavaScript da aplicação roda no navegador.

Confira o que já está instalado:

```bash
python3 --version
node --version
npm --version
npx --version
```

No Windows, teste `py -3 --version`. Se um comando não existir, use o caminho alternativo abaixo. Instaladores oficiais: [Python](https://www.python.org/downloads/) e [Node.js](https://nodejs.org/en/download).

O projeto agora possui um `package.json` com o comando **`npm run dev`**. O script usa `npx serve@14`: não exige `npm install`, mas o primeiro uso precisa de internet para baixar o servidor para o cache do npm. Não há build, banco de dados, `.env` ou migrações. A alternativa Python abaixo continua disponível sem baixar pacotes.

## 3. Abra o diretório certo

Todos os comandos seguintes devem partir da pasta que contém estes arquivos:

```text
ZuzuWorld/
├── index.html
├── package.json
├── livro.css
├── livro.js
├── README.md
├── README_TEST.md
├── imagens/
└── musica/
```

Linux deste ambiente:

```bash
cd /home/murillo/Documentos/ChatGPT/MyGirlFriend/ZuzuWorld
pwd
ls index.html livro.css livro.js
```

Em outro computador, substitua o caminho pelo local do seu clone. No PowerShell:

```powershell
Set-Location "C:\caminho\para\ZuzuWorld"
Get-Item index.html, livro.css, livro.js
```

Com `npm run dev`, você pode usar tanto a pasta `MyGirlFriend` quanto `ZuzuWorld`: o `package.json` da pasta superior encaminha o comando ao projeto. Para os comandos Python ou npx executados diretamente, use a pasta `ZuzuWorld`. Não inicie esses servidores dentro de `imagens/`. Caso veja uma lista de diretórios em vez do site, confirme a raiz servida.

## 4. Suba um servidor: escolha uma opção

### Comando npm disponível nas duas pastas

Na pasta superior:

```bash
cd /home/murillo/Documentos/ChatGPT/MyGirlFriend
npm run dev
```

Ou diretamente no repositório:

```bash
cd /home/murillo/Documentos/ChatGPT/MyGirlFriend/ZuzuWorld
npm run dev
```

Escolha um dos caminhos e execute uma única instância. Mantenha o terminal aberto, use a URL Local exibida e encerre com Ctrl+C. Não é necessário iniciar Python em outro terminal. Se a porta 8000 estiver ocupada, `serve` seleciona outra porta livre e mostra o endereço.

### Opção A — Python, sem baixar pacotes

Linux/macOS:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Windows, com o launcher do Python:

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

Se sua instalação expõe Python 3 como `python`, confirme com `python --version` e use:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:8000/](http://127.0.0.1:8000/). O módulo pertence à biblioteca padrão; não precisa de `pip install`. Veja a [documentação oficial de `http.server`](https://docs.python.org/3/library/http.server.html).

### Opção B — Node.js e `npx serve`

```bash
npx --yes serve@14 . --listen tcp://127.0.0.1:8000 --no-clipboard
```

Na primeira execução, o npx precisa de internet para buscar o pacote no registro npm. A opção `--yes` dispensa a pergunta de instalação temporária; não instala dependências no projeto. `--no-clipboard` evita mensagens de erro de área de transferência. Confira a URL realmente impressa no terminal: `serve` pode selecionar outra porta se a solicitada estiver ocupada.

Referências: [uso oficial de serve](https://github.com/vercel/serve/blob/main/readme.md) e [opções oficiais da CLI](https://github.com/vercel/serve/blob/main/source/utilities/cli.ts).

Não use `--single`/`-s`: este site não tem roteamento de SPA, e reescrever um recurso ausente para HTML pode mascarar um 404 de JavaScript ou imagem. Não é necessário ativar `--cors`.

### Origem HTTP e arquivos estáticos

Use a URL HTTP do servidor, em vez de abrir por `file://`. Assim, HTML, CSS, JavaScript, imagens e música compartilham a mesma origem e os caminhos relativos funcionam de modo consistente. O livro não faz chamadas a API nem precisa de configuração de CORS. Não é necessário alterar as proteções do navegador.

Em outro terminal, confira o servidor e os dois arquivos novos:

```bash
curl -I http://127.0.0.1:8000/
curl -I http://127.0.0.1:8000/livro.css
curl -I http://127.0.0.1:8000/livro.js
```

Espere **200 OK**. No painel Network do navegador, **304** também é normal quando o arquivo vem do cache. No PowerShell, se `curl` for um alias, use `curl.exe` ou:

```powershell
Invoke-WebRequest -Uri http://127.0.0.1:8000/livro.js -Method Head | Select-Object StatusCode
```

## 5. Prepare uma sessão limpa

1. Abra a página, aguarde o carregamento e digite `monkey day` na entrada original.
2. Clique em **Entrar 💜**. Se usar Enter e a música não iniciar, clique na página; o áudio depende das permissões de reprodução do navegador.
3. Abra DevTools com **F12** ou **Ctrl+Shift+I**; no macOS, **Cmd+Option+I**.
4. Em **Network**, marque **Disable cache** enquanto DevTools estiver aberto e mantenha a rede em **No throttling** para a primeira rodada.
5. Em **Console**, limpe as mensagens anteriores para distinguir novos erros.
6. Para testar animações completas, confirme que a preferência por movimento reduzido está desligada. Ela será testada separadamente.

O livro mantém progresso e acerto apenas em memória. Atualizar a página reinicia tudo, inclusive a entrada, e deixa o livro fechado novamente. Voltar às memórias não fecha o livro nem reinicia os acertos durante a mesma visita. Voltar do Capítulo Dois para o Um também preserva o desbloqueio da transição.

## 6. Roteiro desktop: capa, pergunta e leitura

Use uma área de conteúdo de aproximadamente **1280 × 900 px**, zoom em **100%**. Acima de 760 px, fotografias e narrativa ficam lado a lado.

| Teste | Ação | Resultado esperado |
| --- | --- | --- |
| L01 — Capa fechada | Role até Momentos Especiais | Somente a capa “O começo de nós”; interior, fotos e paginação ocultos |
| L02 — Pedir a chave | Clique na capa ou ative-a por Enter/Espaço | O diálogo “Onde nos encontramos?” aparece antes de qualquer abertura; a capa continua fechada ao fundo |
| L03 — Cancelar | Clique Voltar à capa ou pressione Escape | Diálogo fechado, foco na capa e livro ainda trancado; um novo clique permite tentar novamente |
| L04 — Abrir | Responda corretamente com a resposta da feira em frente ao correio | Primeiro o cadeado destranca, depois a capa gira e revela a página 1 |
| L05 — Primeira página | Aguarde a abertura | **Primeira Impressão**, **01 / 03**, botão Anterior desabilitado |
| L06 — Fotografias | Clique nas três miniaturas | Foto principal, contador e seleção mudam; o texto permanece |
| L07 — Virada | Clique Próxima página | **Início de um Sonho**, **02 / 03**, com animação de folha |
| L08 — Cliques rápidos | Tente repetir durante uma transição | Nenhuma abertura duplicada nem salto de página; controles temporariamente desabilitados |
| L09 — Terceira página | Avance novamente | **Destino?**, **03 / 03**, texto completo e botão Próximo capítulo |
| L10 — Transição | Na página 3, clique Próximo capítulo | Novo quiz “Como foi nosso pedido de namoro?”, mantendo o Capítulo Dois bloqueado |
| L11 — Capítulo Dois | Acerte a resposta da pokebola | Cadeado destranca e a página **Novo encontro**, **01 / 03**, aparece com três fotos |
| L12 — Aniversário | Avance uma página | **Aniversário**, **02 / 03**, outras três fotos; botão Próxima página, sem selo final |
| L13 — Visita | Avance após Aniversário | **Visita**, **03 / 03**, três fotos de `imagens/visita/` e botão Próximo capítulo no servidor local |
| L14 — Capítulo 03 | Avance após Visita e acerte Petit Gâteau | Cinema 01 / 02 e Passeio 02 / 02 |
| L15 — Capítulo 04 | Avance após Passeio e acerte a resposta do ônibus | Niver da Agatha, Epitácio e Japão, cada página com três fotos |
| L16 — Quizzes | Avance depois de Japão | Cada novo capítulo exige um acerto na primeira entrada |
| L17 — Final | Clique Em Breve após Natal | Cadeado permanente final |

O quiz é a chave de entrada do livro. **Nenhuma fotografia ou narrativa deve aparecer antes do acerto.** A capa e a pergunta não contam como páginas: o primeiro capítulo continua tendo exatamente três páginas narrativas, cada uma apresentada como uma dupla no desktop.

Após o acerto, o destravamento dura aproximadamente **1,1 segundo**; em seguida, a capa abre em cerca de **1,35 segundo**. Durante essas duas etapas, os controles ficam bloqueados. Ao terminar, o foco vai para a primeira página. A virada das páginas dura cerca de **0,6 segundo**. Com movimento reduzido ativado, as mudanças dispensam as animações e suas esperas.

## 7. Quizzes e navegação entre capítulos

Em uma visita nova, clique na capa fechada. A pergunta deve aparecer em um diálogo, antes da abertura:

> Onde nos encontramos?

Os botões devem manter exatamente estes textos:

1. **Na feira, na frente do correio**
2. **Na rodoviária**
3. **No começo da Feira**

### Q01 — No começo da Feira incorreta

Clique **No começo da Feira**. Deve aparecer uma mensagem pedindo outra tentativa, com destaque de erro e um movimento breve do cadeado. O livro permanece fechado: fotos, narrativa e navegação não são reveladas. A opção 1 continua disponível.

### Q02 — Na rodoviária incorreta

Sem recarregar, clique **Na rodoviária**. O destaque acompanha a alternativa recém-escolhida; a mensagem de erro continua e o livro permanece fechado. Não há limite de tentativas.

### Q03 — Na feira, na frente do correio correta abre o livro

Clique **Na feira, na frente do correio**.

- A mensagem confirma **Na feira, na frente do correio** e a alternativa recebe destaque de acerto.
- As alternativas e Voltar à capa ficam temporariamente desabilitados. Escape não interrompe o destravamento.
- O arco dourado sobe e gira; o halo desaparece.
- O diálogo fecha e a capa executa a abertura animada.
- A primeira tela revelada é **Primeira Impressão**, **01 / 03**, com suas fotografias e texto.
- **Em Breve não aparece nesse momento:** ele fica para o fim da leitura disponível.

### Q04 — Novo quiz entre os capítulos

Depois da página **Destino?**, **03 / 03**, clique **Próximo capítulo**. O diálogo deve perguntar exatamente:

> Como foi nosso pedido de namoro?

As alternativas devem ser botões com estes textos exatos, sem alteração de aspas ou acentos:

1. **Durante o GeekDay no meio do shopping**
2. **Antes que eu fosse embora da sua casa na luz da noite**
3. **Joguei uma pokebola e disse 'EU ESCOLHO VOCÊ'**

As listas identificam o conteúdo das respostas. A ordem na tela é sorteada a cada abertura.

### Q05 — Duas respostas incorretas

1. Clique **Durante o GeekDay no meio do shopping**. Deve haver erro e tentativa disponível; o cabeçalho continua no Capítulo Um e as fotos novas não aparecem.
2. Clique **Antes que eu fosse embora da sua casa na luz da noite**. O bloqueio permanece. O acerto da entrada do livro não pode valer para esse segundo quiz.
3. Clique **Voltar à leitura**, ou pressione Escape: retorna à página 3 do Capítulo Um, sem destrancar o Dois.
4. Clique Próximo capítulo novamente: a pergunta e os três botões devem reaparecer, sem feedback ou animação de acerto herdados do quiz anterior.

### Q06 — Resposta correta libera o Capítulo Dois

Clique **Joguei uma pokebola e disse 'EU ESCOLHO VOCÊ'**.

- Somente a resposta da pokebola deve ser aceita.
- O cadeado executa a animação de destravamento; alternativas e retorno ficam bloqueados durante o movimento.
- Em seguida, ocorre a virada para **CAPÍTULO 02**, título **Novo encontro**, indicador **01 / 03**.
- As três fotos de `imagens/novoEncontro/` aparecem simultaneamente, com a narrativa no lado oposto no desktop.
- O livro não repete a animação da capa nem volta à primeira página do Capítulo Um.

### Q07 — Layout e fotos das três páginas do Capítulo Dois

| Página | Pastas e arquivos | Resultado esperado |
| --- | --- | --- |
| Novo encontro, 01 / 03 | `imagens/novoEncontro/1.jpeg`, `2.jpeg`, `3.jpeg` | Duas fotos em retrato e uma paisagem em um arranjo de três molduras; nenhuma miniatura substitui as fotos visíveis |
| Aniversário, 02 / 03 | `imagens/niver/1.jpeg`, `2.jpeg`, `3.jpeg` | Uma paisagem maior e duas menores no desktop, todas visíveis e acompanhadas da narrativa |
| Visita, 03 / 03 | `imagens/visita/1.jpeg`, `2.jpeg`, `3.jpeg` | Três molduras simultâneas, com enquadramento completo e leitura vertical no celular |

Clique Próxima página em Novo encontro. Confirme que o título muda para Aniversário, o contador passa a **02 / 03** e as três fotos são substituídas pelo conjunto `niver`. Avance mais uma vez: o título deve mudar para **Visita**, o contador para **03 / 03**, e as fotos para as três de `imagens/visita/`. Volte para Aniversário e avance novamente, verificando que não há salto direto ao cadeado. As imagens usam `object-fit: contain`, preservando o enquadramento completo. No mobile estreito, as três molduras se empilham para manter a leitura das fotografias.

Os textos pessoais fornecidos ficam em `capitulos[1].paginas` no `livro.js`, divididos em parágrafos e preservando as palavras originais. Confira a narrativa do segundo encontro na primeira página e a visita à família e o aniversário na segunda. Os blocos devem crescer com o conteúdo, sem truncamento, inclusive no celular.

A narrativa de **Visita** contém o texto pessoal fornecido, começando com “Não muito tempo depois fui conhecer toda a sua família.” e terminando com “Mas foi excelente o final de semana.”. Confira os quatro parágrafos completos ao lado das três fotos no desktop e abaixo delas no celular, sem cortes ou sobreposição com o selo final.

### Q08 — Capítulo 3, Cinema e Passeio

O quiz é obrigatório em todos os ambientes. Recarregue a página para começar sem acertos anteriores.

1. Execute `npm run dev`, entre no site e resolva os quizzes da capa e do pedido de namoro. Avance até **Visita**.
2. Em DevTools → Network, filtre por `Cinema/`. Clique **Próximo capítulo**. A página deve continuar em **Visita** sem carregar fotos de Cinema. Confira a pergunta exata “Comemos algo muito gostoso na feira quando antes de sair juramos pegar só um PASTEL. O que é?” e os três botões em ordem aleatória.
3. Clique **Shawarma**. O botão deve indicar erro, o cadeado deve tremer e a mensagem deve permitir nova tentativa. O diálogo continua aberto.
4. Clique **Bolo da Matilda**. Confira o mesmo erro e o cadeado fechado. Use **Voltar à leitura** e confirme o retorno a Visita. Clique **Próximo capítulo** novamente. A pergunta deve voltar sem o erro anterior.
5. Clique **Petit Gâteau**. Somente essa opção deve abrir o cadeado. Durante a animação, os botões ficam desativados. Aguarde a virada para **CAPÍTULO 03 · PÁGINA 01**, **Cinema**, com indicador **01 / 02** e o parágrafo que começa com “Tivemos vários encontros” e termina com “JOJO POSES!”. Confira “HOMEM ARANHA UM NOVO DIA” e “JEAN” em caixa alta. Com movimento reduzido, o acesso ocorre sem espera.
6. Confira a foto horizontal acima dos dois retratos à esquerda e o título à direita. Role até todas as fotos para ativar o carregamento sob demanda. Confira `imagens/Cinema/1.jpeg` (1296 × 729), `2.jpeg` e `3.jpeg` (729 × 1296 cada), com C maiúsculo e sem erro 404. No Console, após a rolagem, o resultado deve ser true.

```js
Array.from(document.querySelectorAll('#livro-mosaico img'), img =>
  img.complete && img.naturalWidth > 0 && img.src.includes('/imagens/Cinema/')
).filter(Boolean).length === 3
```

7. Em Cinema, confirme que o selo final está oculto. Troque o filtro em Network para `Pastel/`, clique **Próxima página** e acompanhe a virada para **CAPÍTULO 03 · PÁGINA 02** com indicador **02 / 02**, sem outro quiz. Confira o título **Passeio** e a narrativa original, de “E obvio que não podia faltar” até “Você dormia tão fofinha no meu colo...”. Preserve as reticências após “horário” e “colo”.
8. Role pelas três fotos. Confira `imagens/Pastel/2.jpeg` (1296 × 729) acima de `1.jpeg` e `3.jpeg` (729 × 1296 cada), todas sem cortes ou erros 404. O P maiúsculo é necessário no Linux. No Console, confirme que o resultado é `true`.

```js
['2', '1', '3'].every((id, i) => {
  const foto = document.querySelectorAll('#livro-mosaico img')[i]
  return foto?.complete && foto.naturalWidth > 0 && foto.src.endsWith('/imagens/Pastel/' + id + '.jpeg')
})
```

9. Simule 390 × 844 e 320 × 640 em DevTools. Use **Anterior** para rever Cinema e avance novamente. Até 760 px, confira uma foto por linha nas duas páginas, seguida da área narrativa, sem rolagem lateral. Em 761 e 1280 px, confira o retorno à página dupla, com fotos à esquerda e texto à direita. Em cada largura, leia os dois parágrafos até o fim e compare com os campos `texto` do Capítulo 3 em `livro.js`. Verifique se as linhas estão legíveis e completas, sem cortes, sobreposição com fotos ou selo, nem texto provisório.
10. Em Passeio, confirme que o selo final continua oculto. O botão **Próximo capítulo** deve abrir o quiz do Capítulo 4.

### Q09 — Capítulo 4 e transição para Halloween

1. Confira a pergunta “Fomos do que a primeira vez que você foi conhecer meus pais?” com Passeio ao fundo. A página deve permanecer em **02 / 02** até o acerto.
2. Clique **Carro** e depois **Andando**. Em cada tentativa, confira o aviso de erro, o movimento do cadeado e a possibilidade de tentar novamente. Nenhuma foto de Agatha deve aparecer.
3. Pressione Escape ou clique **Voltar à leitura**. Confirme o retorno a Passeio e reabra o quiz. O erro anterior deve desaparecer.
4. Escolha **Onibus Xique que Ficamos bem na Janela**. Somente essa opção deve destrancar o cadeado. Aguarde a animação e a virada para **CAPÍTULO 04 · PÁGINA 01**. Com movimento reduzido a troca é imediata.
5. Em DevTools → Network, filtre por Img. Role até cada foto para ativar o carregamento sob demanda. Avance com **Próxima página** e confira os nove JPEGs sem erro 404. Os nomes das pastas distinguem maiúsculas e minúsculas. Confira os títulos e leia cada narrativa até a última palavra. Compare com os campos `texto` em `livro.js`, incluindo as risadas e a pontuação.

| Indicador | Pasta | Ordem dos arquivos | Em tela grande |
| --- | --- | --- | --- |
| 01 / 03  · **Niver da Agatha** | `imagens/Agatha/` | 2.jpeg, 1.jpeg, 3.jpeg | Horizontal acima dos retratos |
| 02 / 03  · **Epitácio** | `imagens/Carro/` | 1.jpeg, 2.jpeg, 3.jpeg | Duas horizontais à esquerda e retrato à direita na folha de fotos |
| 03 / 03  · **Japão** | `imagens/JAPAN/` | 3.jpeg, 1.jpeg, 2.jpeg | Horizontal acima dos retratos |

6. Em cada página, execute o trecho abaixo no Console após rolar. Confira três caminhos da pasta esperada e dimensões positivas em todas as linhas.

```js
console.table([...document.querySelectorAll('#livro-mosaico img')].map(img => ({
  arquivo: img.getAttribute('src'), largura: img.naturalWidth, altura: img.naturalHeight
})))
```

7. Simule 320 × 640, 390 × 844 e 760 × 900. Confira o botão longo do quiz, a coluna de três fotos sem cortes ou rolagem lateral e a área narrativa abaixo. Em 761 e 1280 px, confirme o retorno à dupla com a narrativa à direita.
   Em cada largura, verifique **Passeio**, **Niver da Agatha**, **Epitácio** e **Japão**. Confira os títulos completos e o texto abaixo das fotos no celular ou à direita no desktop, sem cortes, sobreposição ou campos provisórios. Niver da Agatha termina em “quarto affs!”. Em Epitácio, confira desde “Bom você me viu dirigindo” até “aakakakka para me despedir”. Em Japão, confirme que “embora kaakakak” aparece no fim do texto.

8. Use **Anterior** para rever Epitácio, Niver da Agatha e Passeio. Volte a Japão sem repetir o quiz. Confirme que o botão indica **Próximo capítulo** e o selo final ainda não aparece.

### Q10 — Quizzes e páginas dos capítulos 5 a 8

1. Execute `npm run dev`, abra a URL indicada e recarregue para limpar os acertos. As perguntas são obrigatórias também em localhost.
2. Abra DevTools → Network, marque **Disable cache**, selecione **Img** e recarregue. Use o filtro `/Cotidiano|Sua|Vestibular|MesVersario|Etec|Formatura|PosFesta|Colacao|Natal/`. Nenhuma dessas fotos deve ser solicitada na capa ou nos capítulos 1 a 4. Os oito quizzes continuam obrigatórios.
3. Em **Japão**, clique **Próximo capítulo**. Repita na última página de cada capítulo até Natal. Confira as perguntas e os textos dos botões.

| Destino | Pergunta | Alternativa | Alternativa | Alternativa | Correta por texto |
| --- | --- | --- | --- | --- | --- |
| 5 | O que é melhor que 67? | Relâmpago Mcqueen | Super Mario | Tun-Tun Saur com a Sua | Tun-Tun Saur com a Sua |
| 6 | Quem é o ser que deveria ser atropelado? | Popurin | Chikorita | Cloe | Chikorita |
| 7 | Quem derrubou a velha? | Ben 10 | Guilherme | Zuzu | Ben 10 |
| 8 | O que a Agatha ganhou da sua Vó? | Maquina de Lavar | Maquina de Arroz | Dinheiro | Maquina de Arroz |

   Para cada quiz, tente as duas opções erradas e confirme que o cadeado continua fechado, com mensagem de erro e sem novas fotos. Use **Voltar à leitura** ou Escape e reabra o diálogo. Confira que o erro sumiu. Acerte e aguarde o destravamento e a virada para a primeira página. Dentro do capítulo, **Próxima página** deve avançar sem pergunta.

4. Confira os dois níveis de título em todas as nove páginas. O nome em `#livro-capitulo-nome` permanece fixo dentro do capítulo. Entre o rótulo numérico e o ornamento, o `h3#pagina-titulo` deve mostrar o texto das três legendas da página, sem a numeração das fotos. Compare com Aniversário, Passeio e Epitácio na mesma largura. Confira fonte, tamanho, cor, alinhamento, margens e divisória. O título da folha deve permanecer visível, sem a classe `livro-sr`. Use a tabela abaixo para conferir o capítulo e a pasta. Para o título da folha, consulte a tabela de legendas na seção de conferência. Role até as três fotos de cada página. Os caminhos abaixo são relativos a `imagens/`.

| Capítulo | Título do capítulo | Indicador | Pasta | Ordem das fotos |
| --- | --- | --- | --- | --- |
| 05 | Halloween | 01 / 03 | `Cotidiano/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 05 | Halloween | 02 / 03 | `Sua/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 05 | Halloween | 03 / 03 | `Vestibular/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 06 | Nosso Dia | 01 / 02 | `MesVersario/` | 3.jpeg, 1.jpeg, 2.jpeg |
| 06 | Nosso Dia | 02 / 02 | `Etec/` | 3.jpeg, 1.jpeg, 2.jpeg |
| 07 | O Grande Dia | 01 / 03 | `Formatura/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 07 | O Grande Dia | 02 / 03 | `PosFesta/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 07 | O Grande Dia | 03 / 03 | `Colacao/` | 1.jpeg, 2.jpeg, 3.jpeg |
| 08 | Natal | 01 / 01 | `Natal/` | 3.jpeg, 1.jpeg, 2.jpeg |

5. No Console, execute o trecho abaixo depois da rolagem. Espere três linhas da pasta atual com dimensões positivas e `lazy`. Na primeira passagem, confirme no Network que nenhuma pasta futura foi requisitada. Ao terminar, confira 27 JPEGs distintos, sem 404. Com **Fast 4G**, a navegação deve continuar disponível durante o carregamento. Restaure a rede e o cache depois.

```js
console.table([...document.querySelectorAll('#livro-mosaico img')].map(img => ({
  caminho: img.getAttribute('src'), modo: img.loading,
  largura: img.naturalWidth, altura: img.naturalHeight
})))
```

6. Em 1280 e 761 px, confira as fotos à esquerda e a narrativa completa à direita. Em 760, 390 e 320 px, confirme uma foto por linha, seguida do texto completo, sem cortes nem rolagem lateral. Confira especialmente os três retratos na última página de Halloween e nas duas últimas de O Grande Dia. Na segunda página de Halloween, confira duas paisagens e um retrato.
   Em cada largura, percorra as nove páginas e compare o texto exibido com o último argumento de `paginaComFotos` em `livro.js`. Confira a primeira e a última linha, a pontuação, os espaços e as risadas. Não deve haver parágrafos vazios, reticências automáticas, cortes ou sobreposição com o número da página.

   - **Halloween, página 2** — confira as aspas retas em `"Sua"` e o trecho `TUDO ERRADO`.
   - **Nosso Dia, página 1** — leia até “nunca mais vi o mundo da mesma forma.” e confira o espaço em `comi ,fico`.
   - **O Grande Dia, páginas 1 e 3** — a primeira começa com `"O GRANDE DIA",` e termina em “um pouco melhor.”. A terceira termina em “guardar com carinho.”. Confira a quebra das linhas sem barras de escape e sem rolagem horizontal.
   - **Natal** — a narrativa deve terminar em “espero que se repita mais vezes kkkk” antes do cadeado.

   Em 1280, 761, 760, 390 e 320 px, compare o tamanho do livro antes e depois de virar a página. Espere as fontes carregarem e a animação terminar. Na mesma largura, confirme que a altura de `#livro-interior` permanece igual. Compare especialmente Nosso Dia 01 e O Grande Dia 01 e 03 com as páginas curtas. Verifique se o ajuste da fonte respeita o espaço do título, inclusive quando ocupa duas linhas. A narrativa começa abaixo da divisória e termina antes do fólio ou do selo de Natal, sem cortes nem rolagem interna.

7. Somente em **Natal** deve aparecer **Em Breve**. Clique **Em Breve** e confira o cadeado fechado, sem quiz ou avanço. **Voltar às memórias** retorna a Natal. Use **Anterior** nove vezes para chegar a Japão. Avance de novo até Halloween. Ao recarregar, confirme que o livro volta fechado.
8. Releia os capítulos na mesma visita. Cada acerto deve continuar válido até recarregar a página.

### Q11 — Voltar entre capítulos e reiniciar

1. Em Visita, clique Anterior: volta a Aniversário (**02 / 03**). Clique Anterior novamente: volta a Novo encontro (**01 / 03**).
2. Em Novo encontro, clique Anterior: volta a Destino?, última página do Capítulo Um, com indicador **03 / 03**.
3. Clique Próximo capítulo: volta diretamente a Novo encontro, sem repetir o quiz já resolvido.
4. Recarregue o site. A capa volta fechada e todos os acertos são perdidos.

## 8. Responsividade: simular celular no navegador

No Chrome/Edge, abra DevTools e clique no ícone de celular/tablet, ou use **Ctrl+Shift+M**; no macOS, **Cmd+Shift+M**. Selecione **Responsive** e digite largura e altura. O Console sozinho não redimensiona a tela: use a barra de dispositivos. Veja o [guia oficial de Device Mode](https://developer.chrome.com/docs/devtools/device-mode).

Faça estas verificações sem recarregar entre cada tamanho:

| Área de conteúdo | Formato esperado | Verificação principal |
| --- | --- | --- |
| 1280 × 900 | Dupla | Fotos à esquerda e narrativa à direita |
| 761 × 900 | Dupla | Último tamanho antes da conversão; texto e controles dentro da página |
| 760 × 900 | Vertical | Fotos acima, narrativa abaixo; sem lombada vertical dividindo o conteúdo |
| 390 × 844 | Vertical | Leitura confortável, miniaturas acessíveis e botões de navegação sem corte |
| 360 × 800 | Vertical | Alternativas do quiz quebram linha sem ultrapassar as bordas |
| 320 × 740 | Vertical compacta | Nenhum botão ou linha do livro exige rolagem horizontal |

Roteiro móvel:

1. Recarregue, entre e confirme que a capa cabe na largura. Toque nela: o quiz deve aparecer com o livro ainda fechado ao fundo. Role o diálogo se necessário e teste as duas alternativas incorretas antes da correta. Só depois do acerto a capa abre. Na página 1, selecione as três fotografias por toque simulado.
2. Role verticalmente até o texto; confirme que nenhum parágrafo foi truncado.
3. No rodapé, avance: a página seguinte deve começar do topo do livro. O posicionamento é imediato para evitar que uma rolagem em andamento desloque os botões durante o toque.
4. Observe a transição lateral discreta usada no mobile; a dobra 3D fica reservada ao desktop.
5. Na página 3 do Capítulo Um, clique Próximo capítulo, teste as respostas erradas e a correta do quiz do pedido de namoro. Confirme que a alternativa longa cabe ou quebra linha dentro do botão.
6. Confira Novo encontro, Aniversário e Visita: três fotos por página, narrativa abaixo e nenhuma rolagem horizontal. Em até 500 px, as fotos se empilham em uma coluna.
7. Repita Q08, Q09 e Q10 em modo móvel, da saída de Visita ao cadeado final.
8. Gire para paisagem e volte: página e desbloqueios devem ser preservados sem recarregar. Confira também que os oito quizzes rolam quando necessário e seus botões de retorno funcionam.

No Console, confira o layout sem modificar o estado:

```javascript
({
  largura: innerWidth,
  colunas: getComputedStyle(document.querySelector('#livro-dupla')).gridTemplateColumns,
  transbordamentoHorizontal: document.documentElement.scrollWidth > innerWidth
})
```

Espere uma coluna em até 760 px, duas acima disso e `transbordamentoHorizontal: false`. A quantidade de pixels das colunas depende da barra de rolagem e da largura disponível.

A emulação não reproduz integralmente o hardware ou a reprodução de mídia de um aparelho real. Se tiver acesso, faça uma rodada adicional em um celular físico, principalmente para toque, orientação e áudio.

## 9. Teclado, foco e movimento reduzido

### Teclado

1. Com o livro fechado, use **Tab** e **Shift+Tab**: somente a capa deve ser alcançável dentro da seção. Ative-a por **Enter** ou **Espaço**: o foco deve ir ao diálogo. Tab percorre seus controles, sem alcançar a página ao fundo. Após acertar e abrir, percorra as miniaturas e os botões do livro.
2. Confirme a presença do contorno de foco.
3. Use **Enter** ou **Espaço** para selecionar fotos, virar páginas e responder ao quiz.
4. Confirme que alternativas ocultas ou desabilitadas não entram na sequência de foco.
5. Se usar leitor de tela, confira os anúncios curtos da página atual, do erro/acerto e do cadeado final.

As setas esquerda/direita do teclado não são atalhos de paginação implementados. Use os botões nativos.

### Preferência por movimento reduzido

No Chrome/Edge, abra o menu de comandos de DevTools (**Ctrl+Shift+P** ou **Cmd+Shift+P**), procure **Show Rendering** e, no painel Rendering, configure **Emulate CSS media feature prefers-reduced-motion: reduce**. Referência: [efeitos de renderização do Chrome DevTools](https://developer.chrome.com/docs/devtools/rendering/apply-effects).

Confira no Console:

```javascript
matchMedia('(prefers-reduced-motion: reduce)').matches
```

O resultado deve ser `true`. Reinicie a sessão e ative a capa: o quiz continua obrigatório. Ao acertar, o livro deve abrir sem giro ou espera de animação. Repita uma virada: o conteúdo muda sem movimento 3D. No quiz, não deve haver tremor ou animação do arco. O gabarito por texto continua igual mesmo com os botões embaralhados. O cadeado final continua permanente. O atraso visual do acerto é removido nesse modo. Ao terminar, restaure **No emulation** e a rede sem limitação.

## 10. Depuração prática

### Arquivos e responsabilidades

| Arquivo | Onde investigar |
| --- | --- |
| `index.html` | Capa, diálogo compartilhado, interior inicialmente oculto, recipiente das colagens e array `memorias` original |
| `livro.css` | Frente e verso da capa, abertura em perspectiva, dupla, modo vertical, molduras, cadeados e movimento reduzido |
| `livro.js` | Estado inicial `capa`, `pedirChave()`, `abrirLivro()`, `capitulos`, `quizzes`, gabaritos por alternativa, navegação e estado final |

### Inspecionar a tela atual

Cole no Console:

```javascript
(() => {
  const visivel = id => document.getElementById(id).getClientRects().length > 0;
  return {
  capaVisivel: visivel('livro-entrada'),
  interiorVisivel: visivel('livro-interior'),
  aberturaEmAndamento: document.querySelector('#livro-shell').classList.contains('livro-abrindo'),
  pagina: document.querySelector('#livro-pagina-label').textContent,
  titulo: document.querySelector('#pagina-titulo').textContent,
  capitulo: document.querySelector('#livro-capitulo-numero').textContent,
  fotoPrincipal: visivel('livro-foto') ? document.querySelector('#livro-foto').getAttribute('src') : null,
  colagemVisivel: visivel('livro-mosaico'),
  fotosDaColagem: [...document.querySelectorAll('#livro-mosaico img')].map(img => img.getAttribute('src')),
  leituraVisivel: visivel('livro-dupla'),
  quizVisivel: visivel('livro-portao'),
  futuroVisivel: visivel('livro-futuro'),
  transicaoOcupada: document.querySelector('#livro-shell').getAttribute('aria-busy') || document.querySelector('#livro-capa').getAttribute('aria-busy'),
  feedback: document.querySelector('#quiz-feedback').textContent
  };
})()
```

O rótulo da página existe mesmo quando a leitura está oculta; interprete-o junto com os campos de visibilidade. Antes do clique, `capaVisivel` deve ser `true`, e `interiorVisivel`, `leituraVisivel`, `quizVisivel` e `futuroVisivel`, `false`. Enquanto a pergunta está visível, `quizVisivel` e `capaVisivel` são `true`, mas `interiorVisivel` e `leituraVisivel` continuam `false`: a capa permanece fechada atrás do diálogo. Durante a abertura após o acerto, capa e interior coexistem, mas o interior continua inerte. Depois, a leitura ou o cadeado futuro ficam visíveis e o quiz permanece oculto. `transicaoOcupada` volta a `null` depois de abrir ou virar uma página.

### Conferir carregamento pela própria página

```javascript
Promise.all(['index.html', 'livro.css', 'livro.js'].map(async caminho => {
  const resposta = await fetch(caminho, { cache: 'no-store' });
  return {
    caminho,
    status: resposta.status,
    tipo: resposta.headers.get('content-type')
  };
})).then(console.table)
```

Espere status 200 e tipos compatíveis: HTML, CSS e JavaScript. Um arquivo `.js` retornando HTML indica raiz/caminho errado ou reescrita do servidor.

### Acompanhar cliques reais

Estes utilitários são exclusivos do Console do Chrome/Edge DevTools, não funções globais da aplicação. Referência: [Console Utilities API](https://developer.chrome.com/docs/devtools/console/utilities/).

```javascript
monitorEvents(document.querySelector('#livro-abrir'), 'click')
monitorEvents(document.querySelector('#livro-avancar'), 'click')
monitorEvents(document.querySelector('[data-resposta]'), 'click')
```

Clique nos controles pela interface e observe os eventos no Console. Para inspecionar o listener do primeiro botão:

```javascript
getEventListeners(document.querySelector('[data-resposta]')).click
```

Para pausar quando esse listener executar, já com o quiz visível:

```javascript
debug(getEventListeners(document.querySelector('[data-resposta]')).click[0].listener)
```

O seletor acima inspeciona o primeiro botão visível no diálogo. Com a execução pausada no clique, confira `alternativaDoBotao.get(botao)`. Compare `texto` e `correta` após reabrir o quiz. Retome com F8 e encerre a inspeção com os comandos abaixo.

```javascript
undebug(getEventListeners(document.querySelector('[data-resposta]')).click[0].listener)
unmonitorEvents(document.querySelector('#livro-abrir'), 'click')
unmonitorEvents(document.querySelector('#livro-avancar'), 'click')
unmonitorEvents(document.querySelector('[data-resposta]'), 'click')
```

No Firefox/Safari, use os breakpoints de eventos e de linhas do depurador. As funções internas do livro ficam em uma closure: `estado`, `pedirChave()`, `abrirLivro()`, `virarPagina()` e `mostrarTela()` não estão disponíveis diretamente em `window`. Use breakpoints em `livro.js` para inspecioná-las. Remover `hidden` ou `inert` manualmente não é um teste válido de abertura ou desbloqueio.

### Conferir sintaxe e integridade

Na raiz, com Node e Git disponíveis:

```bash
node --check livro.js
git diff --check
git diff --exit-code -- README.md
```

Os dois primeiros devem terminar sem erros. O último deve terminar sem diff, confirmando que o README principal não foi alterado. Não existe script `npm test` ou suíte automatizada de navegador configurada: este documento é o roteiro de aceitação manual, e `node --check` valida somente sintaxe.

## 11. Resolução de problemas

### Porta 8000 ocupada

Use outra porta, sem encerrar processos desconhecidos:

```bash
python3 -m http.server 8001 --bind 127.0.0.1
```

Ou:

```bash
npx --yes serve@14 . --listen tcp://127.0.0.1:8001 --no-clipboard
```

Abra [http://127.0.0.1:8001/](http://127.0.0.1:8001/) e ajuste a porta dos comandos `curl`. Para identificar quem está usando a porta original:

Linux:

```bash
ss -ltnp 'sport = :8000'
```

macOS:

```bash
lsof -nP -iTCP:8000 -sTCP:LISTEN
```

PowerShell:

```powershell
Get-NetTCPConnection -LocalPort 8000 -State Listen
```

### Conexão recusada ou página não abre

- Confirme que o terminal do servidor continua aberto e sem erro de inicialização.
- Confira a porta impressa pelo servidor, especialmente se estiver usando `serve`.
- Use exatamente `127.0.0.1` no mesmo computador em que iniciou o servidor.
- Em containers, WSL ou execução remota, use o encaminhamento de porta apropriado do ambiente. O loopback de outra máquina não é o mesmo servidor.

### Node/npx indisponível ou PowerShell bloqueia `npx.ps1`

Se Node foi instalado agora, reabra o terminal e confira `node --version`. No PowerShell, use o executável `.cmd` para evitar o bloqueio do wrapper `.ps1`, sem mudar a política de execução do sistema:

```powershell
npx.cmd --yes serve@14 . --listen tcp://127.0.0.1:8000 --no-clipboard
```

Se a primeira instalação do pacote falhar por rede, proxy ou acesso ao registro npm, use a opção Python; ela não baixa dependências externas. Não há necessidade de instalar `serve` globalmente nem usar privilégios de administrador.

### Livro sem estilo, sem texto ou sem botões funcionando

O clique na capa abre o quiz. Verifique os eventos de `#livro-abrir` e `[data-resposta]`. O primeiro acerto abre a capa e os demais viram a página. A navegação fica bloqueada durante cada animação.

1. Em Network, procure `livro.css` e `livro.js`; ambos devem carregar com 200/304.
2. Abra [livro.js no servidor local](http://127.0.0.1:8000/livro.js): deve aparecer JavaScript, não a página HTML.
3. Confira que iniciou o servidor na raiz do clone e que os dois arquivos novos existem.
4. Procure o primeiro erro vermelho do Console; erros posteriores podem ser consequência dele.
5. Se aparecer `memorias is not defined`, confira a ordem dos scripts: `livro.js` é carregado depois do script inline que declara os dados em `index.html`.

### Gabarito antigo ou mudança que não aparece

1. Com DevTools aberto, marque Network → Disable cache.
2. Recarregue com **Ctrl+Shift+R**, ou **Cmd+Shift+R** no macOS.
3. Confira em Sources se `livro.js` tem uma única alternativa com `correta: true` por pergunta e se a função `sortearAlternativas` está presente.
4. Se necessário, faça **Empty cache and hard reload** no menu do botão de recarregar do Chrome/Edge com DevTools aberto.
5. Abra uma janela privada para comparar sem reutilizar o cache normal.

O projeto não usa service worker, `localStorage` ou cookies para guardar o quiz. Uma recarga reinicia o estado; limpar dados do site não é necessário para tentar novamente. Limpar cache HTTP e reiniciar o estado são operações distintas.

### Fotos, vídeo, fontes ou música falham

- Preserve maiúsculas/minúsculas e extensões dos caminhos. Em Linux, `1.jpeg` e `1.JPEG` são nomes diferentes.
- Confirme as nove fotos originais e as nove do Capítulo Dois em `imagens/novoEncontro/`, `imagens/niver/` e `imagens/visita/`. No Linux, `novoEncontro` deve manter exatamente essa capitalização. Um erro 404 nessas fotos novas precisa ser corrigido.
- `video1.mp4` e `video3.mp4` já estavam ausentes no clone original: os dois 404 da abertura são uma limitação anterior à refatoração. Não confunda esses erros específicos com falhas novas de `livro.css`, `livro.js` ou das fotos.
- Google Fonts precisa de rede. Sem ela, há fontes alternativas; o livro continua navegável.
- O vídeo central tem cerca de 56 MiB e o áudio cerca de 9,5 MiB. A barra de entrada é visual e não mede o download real. Use No throttling na primeira validação.
- Música silenciosa pode ser política de autoplay ou aba silenciada; faça um clique na página e confira o áudio no navegador. O livro não depende de áudio para funcionar.

### Animação não aparece ou navegação parece travada

- Confira `matchMedia('(prefers-reduced-motion: reduce)').matches`: com `true`, a ausência de movimento é intencional.
- Durante a virada, os controles ficam desabilitados por uma fração de segundo. Aguarde a conclusão antes de clicar novamente.
- Confira `aria-busy` no diagnóstico do Console; deve desaparecer ao terminar.
- Se o JavaScript estiver pausado em um breakpoint, pressione F8 antes de avaliar o funcionamento.
- Se Japão exibir Em Breve ou abrir Halloween sem perguntar, recarregue sem cache e confira a versão de `livro.js` em Network.

## Conferência de legendas, dimensões, fundo e quizzes

- [ ] Nos capítulos 5 a 8, confira três molduras por folha. Cada `figure` deve conter uma imagem completa e um `figcaption` centralizado em Caveat, com a cor e o tamanho usados no Capítulo 4. A mesma frase da tabela se repete com os prefixos **01 ·**, **02 ·** e **03 ·**, pela ordem visual. No desktop e no celular, compare o título da folha com cada legenda, ignorando apenas o prefixo numérico e o ponto separador. Como nos capítulos 2 a 4, os três textos devem coincidir exatamente com o título, inclusive em acentos e maiúsculas. Ao avançar e voltar, confira que o título acompanha as fotos sem mudar o nome do capítulo.

| Capítulo | Página | Título da folha e legenda após o número |
| --- | --- | --- |
| 5 | 1 | Em Venceslau |
| 5 | 2 | No Halloween |
| 5 | 3 | Pela cidade |
| 6 | 1 | Nosso mês juntos |
| 6 | 2 | Na EGS |
| 7 | 1 | A festa |
| 7 | 2 | Depois da festa |
| 7 | 3 | Fim de uma fase |
| 8 | 1 | Nosso primeiro Natal |

- [ ] Abra o livro e espere as fontes carregarem. Compare as 20 páginas em uma largura por vez. Teste 1280, 1001, 1000, 761, 760, 481, 480, 390, 371, 370 e 320 px. Espere a virada terminar e pelo menos 150 ms após cada redimensionamento. O tamanho externo deve permanecer igual na mesma largura. A capa fechada e os diálogos têm dimensões próprias.
- [ ] Compare Passeio e Aniversário com Epitácio, Nosso Dia 01 e O Grande Dia 01 e 03. A fonte pode diminuir para acomodar o texto longo. Confira a primeira e a última linha, o fólio, a foto inferior, as legendas e o selo em Natal. No celular, role o site verticalmente, sem precisar rolar dentro da folha.
- [ ] Execute no Console após cada virada. Compare as medidas do interior e da dupla, esperando zero em `excesso`. Redimensione com o livro aberto e volte à largura original para conferir o recálculo.

```js
console.table(['#livro-interior', '#livro-dupla', '.livro-narrativa', '.livro-fotografias'].map(sel => {
  const el = document.querySelector(sel)
  return { sel, largura: el.offsetWidth, altura: el.offsetHeight,
    excesso: el.scrollHeight - el.clientHeight,
    fonte: getComputedStyle(document.querySelector('#livro-texto')).fontSize }
}))
```

- [ ] Em um celular físico, puxe e segure além do topo e do rodapé, solte e repita após girar o aparelho. Repita no diálogo do quiz e no poema. No computador use o trackpad ou a roda. Não deve aparecer uma faixa branca. Confira `overscroll-behavior: none` em html e body, a camada fixa `body::before` e o tema `#0d0015`. A emulação não reproduz todo o comportamento elástico do sistema.
- [ ] Em cada um dos oito quizzes, anote os três textos. Clique nas duas respostas erradas. A ordem e a posição devem permanecer estáveis e o cadeado fechado. Cancele e reabra. O botão correto deve ocupar outro lugar. Ao recarregar o site há um novo sorteio independente, que pode coincidir. A entrada não deve exibir prefixos numéricos. Confira o acerto pelo texto, o destravamento e a página liberada.

## 12. Checklist de aceite

- [ ] Site servido por HTTP e arquivos novos respondendo 200/304.
- [ ] README principal sem alterações.
- [ ] Cards e modal da galeria antiga removidos.
- [ ] Estado inicial exibe somente a capa; interior e controles não são acessíveis antes do clique.
- [ ] Clique, Enter e Espaço na capa mostram a pergunta antes da abertura.
- [ ] Voltar à capa e Escape fecham o diálogo sem destrancar o livro.
- [ ] Interior fica interativo após a abertura, com foco na primeira página.
- [ ] Três páginas com os textos originais, na ordem correta.
- [ ] Nove fotografias disponíveis pelas miniaturas.
- [ ] Dupla no desktop e leitura vertical em até 760 px.
- [ ] Virada fluida; cliques repetidos não pulam páginas.
- [ ] Pergunta e três alternativas com os textos exatos.
- [ ] No começo da Feira falha e mantém o cadeado fechado.
- [ ] Na rodoviária falha e mantém o cadeado fechado.
- [ ] Na feira, na frente do correio acerta, anima o desbloqueio e depois abre a capa na página 1.
- [ ] Depois da terceira página, o quiz do pedido de namoro bloqueia o Capítulo Dois.
- [ ] No segundo quiz, somente a resposta da pokebola destranca.
- [ ] Capítulo Dois tem três páginas, com 01 / 03, 02 / 03 e 03 / 03.
- [ ] Novo encontro, Aniversário e Visita mostram três fotos simultâneas por página.
- [ ] As nove fotos do Capítulo Dois carregam sem 404 e sem corte do enquadramento.
- [ ] Em até 500 px, as três fotos se empilham sem quebrar o layout.
- [ ] É possível voltar do Capítulo Dois ao Um e avançar novamente sem repetir o quiz.
- [ ] Petit Gâteau abre Cinema e Passeio no Capítulo 3. A resposta do ônibus no quiz seguinte abre as três páginas do Capítulo 4.
- [ ] As 27 fotos dos capítulos 5 a 8 carregam sob demanda. O cadeado final aparece após Natal.
- [ ] Releitura funciona e preserva o acerto até recarregar.
- [ ] Recarregar volta à capa fechada e reinicia página e quiz.
- [ ] Teclado, foco e preferência por movimento reduzido conferidos.
- [ ] Nenhum erro novo de JavaScript e nenhum recurso novo retornando 404.

Ao registrar um problema, anote: sistema operacional, versão do navegador, largura × altura, página do livro, alternativa clicada, resultado esperado, resultado observado e primeira mensagem de erro do Console. Uma captura da tela e a URL/porta usada tornam a reprodução muito mais rápida.

## 13. Verificações de desenvolvimento

Cada um dos oito capítulos exige um acerto na primeira entrada. O cadeado permanente aparece após Natal.

O `README.md` principal e as três memórias originais devem permanecer intactos. A seleção das fotos do Capítulo Um foi mantida; o Capítulo Dois usa um arranjo com as três fotos simultâneas. Os dados ficam em `capitulos` e `quizzes` no `livro.js`; a paginação utiliza o tamanho real de cada capítulo.

O progresso existe apenas na memória da página. O livro usa um diálogo compartilhado e os botões de navegação, sem rotas por capítulo ou dados de progresso em localStorage.

Não há suíte automatizada de navegador configurada. Use este roteiro para validar seu ambiente. Aparelhos físicos, Firefox, Safari e emulação de movimento reduzido devem ser conferidos na matriz de destino.
