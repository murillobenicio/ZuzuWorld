/* Cada capítulo declara suas páginas; cada página ocupa uma dupla no desktop. */
(() => {
    'use strict';

    const capitulos = [
        { numero: 1, titulo: 'O começo de nós', paginas: memorias },
        {
            numero: 2,
            titulo: 'Eu escolho você',
            paginas: [
                {
                    titulo: 'Novo encontro',
                    texto: `Eu estava tão ansioso para nosso segundo encontro que mal dormi durante a noite, dessa vez você vinha me ver na rodoviária onde desembarquei.

Só não esperava o desespero de não ter noticia, e quando você chegou molhada e cansada quase foi assaltada, te sequei e abracei bem forte, para te animar fomos na Holanda tomar café bem gostoso e do seu jeitinho.

Depois fomos para o evento você estava tão linda de Rin, foi a primeira vez que te vi de cosplay era tão linda e bela, estava tão gamado que só consegui ficar te olhando o evento inteiro.

Tiramos cartas raras, compramos varias coisas, foi um dia em que me perdi nos seus braços e não parava de me esquentar com o seu olhar`,
                    fotos: ['imagens/novoEncontro/1.jpeg', 'imagens/novoEncontro/2.jpeg', 'imagens/novoEncontro/3.jpeg'],
                    colagem: 'retratos'
                },
                {
                    titulo: 'Aniversário',
                    texto: `Fomos para sua casa, conheci seus pais e suas irmãs, jogamos uno e me despedi...

Mas no dia seguinte logo pela manhã já estava na sua casa novamente, para comemorar seu aniversario!

Ajudei a arrumar a sua decoração, conheci seus amigos, nos rimos, jogamos, dançamos te dei seus presentes, comemos.

Foi maravilhoso, não queria que acabasse...

Na hora de ir embora choramos como bebês, a dor de ter que esperar mais um mês para te ver....`,
                    fotos: ['imagens/niver/1.jpeg', 'imagens/niver/2.jpeg', 'imagens/niver/3.jpeg'],
                    colagem: 'paisagens'
                },
                {
                    titulo: 'Visita',
                    texto: `Não muito tempo depois fui conhecer toda a sua família. Cheguei bem tarde depois de uma longa viajem, andamos por Venceslau e chegamos na sua casa, me senti muito nervoso e nem sabia onde ia dormir, ainda bem que você me ajudou para não ficar na rodoviária kkkk

Fiquei muito feliz, até acordamos cedo e ficamos conversando desde cedo como se tivéssemos dormidos juntos.

e no dia seguinte fomos andar bastante conheci muito dos seus parentes, fomos no parque, comemos gostoso e até fizemos uma trend maravilhosa.

Fiquei até mais tempo que devia porque estava difícil se despedir... Mal aguentei entrei no carro e desabei... Mas foi excelente o final de semana.`,
                    fotos: ['imagens/visita/1.jpeg', 'imagens/visita/2.jpeg', 'imagens/visita/3.jpeg'],
                    colagem: 'paisagens'
                }
            ]
        },
        {
            numero: 3,
            titulo: 'Cinema',
            paginas: [
                {
                    titulo: 'Cinema',
                    texto: `Tivemos vários encontros mas o próximo tinha marcado. HOMEM ARANHA UM NOVO DIA esse filme nós dois estávamos ansiosos para assistir e contávamos nós dedos o dia da sessão, e valeu a pena. Melhor filme de 2026 e assisti junto da pessoa que mais amo, choramos, gritamos e ainda discutimos porque até agora eu sou time JEAN e que se ferre a MJ. E para finalizar o dia consegui participar de uma das suas maquiagens artísticas e ainda teve direto a JOJO POSES!`,
                    fotos: ['imagens/Cinema/1.jpeg', 'imagens/Cinema/2.jpeg', 'imagens/Cinema/3.jpeg'],
                    colagem: 'cinema'
                },
                {
                    titulo: 'Passeio',
                    texto: `E obvio que não podia faltar a gente saindo no outro dia, fomos na feira(Jurando que íamos pegar só um pastel), demos pela primeira vez uma volta no seu bairro que vc me mostrou tudo. Voltamos ainda pra comer mas já estava dando meu horário... Você dormia tão fofinha no meu colo...`,
                    fotos: ['imagens/Pastel/2.jpeg', 'imagens/Pastel/1.jpeg', 'imagens/Pastel/3.jpeg'],
                    colagem: 'cinema'
                }
            ]
        },
        {
            numero: 4,
            titulo: '',
            paginas: [
                {
                    titulo: 'Niver da Agatha',
                    texto: `Nós vimos novamente no aniversario da sua irmã. Você estava tão linda, e tão preocupada, ajudando a sua mãe, tirando fotos e tentando me apresentar para todos. Eu amei a noite, nós jogamos, comemos, brincamos. E sua irmãzinha estava tão feliz. Chegando na casa da sua avó foi uma maravilha, vimos filme e dormimos bem fofinhos, mas depois você inventou de querer ir pro quarto affs!`,
                    fotos: ['imagens/Agatha/2.jpeg', 'imagens/Agatha/1.jpeg', 'imagens/Agatha/3.jpeg'],
                    colagem: 'panorama'
                },
                {
                    titulo: 'Epitácio',
                    texto: `Bom você me viu dirigindo pela primeira vez no outro dia, fomos para Epitácio e você conheceu seus sogros kkkk estava tão nervosa quando entramos no ônibus, e depois fomos comprar coisas pro churrasco, e eu tinha acabado de tirar a carta kkkk depois em  casa você viu inúmeras fotos e ainda me achou bonito em um quadro que nem mesmo eu me acho bonito akkakak ficou obcecada nas minhas fotos akakak E ainda fomos no parque de diversão a noite, fomos em vários brinquedos. E teve direito a eu ir correndo com o carro te ver no dia seguinte aakakakka para me despedir`,
                    fotos: ['imagens/Carro/1.jpeg', 'imagens/Carro/2.jpeg', 'imagens/Carro/3.jpeg'],
                    colagem: 'lateral'
                },
                {
                    titulo: 'Japão',
                    texto: `Pouco tempo depois fui te ver em Maringá e você me mostrou melhor o parque do Japão, comemos e conversamos enquanto andávamos, falamos do passados, fizemos trends, choramos e nos abraçamos. Foi bem curto mas amo cada segundo que estou contigo. E no dia você estava quase desabando que não queria que eu fosse embora kaakakak`,
                    fotos: ['imagens/JAPAN/3.jpeg', 'imagens/JAPAN/1.jpeg', 'imagens/JAPAN/2.jpeg'],
                    colagem: 'panorama'
                }
            ]
        },
        {
            numero: 5,
            titulo: 'Halloween',
            paginas: [
                paginaComFotos('Em Venceslau', 'Cotidiano', [1, 2, 3], 'panorama',
                    `Nos vivemos outros momentos em Venceslau, indo passear, tirando fotos fofas, e vendo filmes até altas horas da noite. Vimos Chansaw Man, mesmo que você tenha feito a gente parar o filme logo no começo porque tava com sono kkkk Também vimos My Little Poney, e concordamos que o filme chega a ser meio estranho kkk mas que a verdadeira força vem de um excelente roteiro. A única parte triste é não poder dormir juntinhos, affs tão ruim ter que dar boa noite e ver você indo pro quarto.`),
                paginaComFotos('No Halloween', 'Sua', [1, 2, 3], 'lateral',
                    `Tivemos também o Halloween ehhehehe Seu cosplay de "Sua" ficou tão maravilhoso, você fica perfeita de cosplay, minha vontade de voltar no tempo e te colocar em um potinho não passou ainda. Aproveitamos bem o passeio hehehe tiramos bastantes fotos, mas até agora acho roubado o resultado vc deveria ter ficado em primeiro lugar, não um cara de Sakura Magica ou o Rudo, TUDO ERRADO. Mas tivemos um momento icônico de você com a mamadeira, e a best foto do Ano com você e o TUM-TUM-SAUR, não tem como né? Os GOATS todos reunidos.`),
                paginaComFotos('Pela cidade', 'Vestibular', [1, 2, 3], 'verticais',
                    `Falando em nessas lembranças maravilhosas, tivemos outros momentos Icônicos. Como o meu irmão indo fazer o PAS e nós passeando pela cidade com meus pais, provando um Yakisoba maravilhoso, e conhecendo a Unicesumar gigante dai kkk com direito a eu passar a noite por aí de ultima hora e nós despedindo quando eu peguei um ônibus pela parte... Além dos inúmeros açaisque sempre saímos para comer heheheheh`)
            ]
        },
        {
            numero: 6,
            titulo: 'Nosso Dia',
            paginas: [
                paginaComFotos('Nosso mês juntos', 'MesVersario', [3, 1, 2], 'panorama',
                    `Não poderia não falar de um dos nossos melhores dates. Nossa primeira comemoração de mês juntos aí em Maringá, foi um pouco complicada a execução kkkk mas foi maravilhoso. Tomamos café no The Kingdom, aquele sanduiche de rosbife era maravilhoso e o bolo que você pediu foi um dos melhores que eu já comi ,fico triste só do café(oh café amargo do cão). Depois passeamos no shopping, andamos bastante kkk Compramos um presente para a Agatha, e acho que consegui realizar seu sonho com aquela casa kkk Depois fomos para um rodizio de churrasco maravilhoso, quero comer mais até agora kkk saimos até triste de lá. Andamos mais um pouco, fomos em outros Shoppings, não conseguimos ir ao restaurante dos piratas pela falta de energia, mas comemos uma Pizza de Batata Frita muito gostosa, e esse sabor nunca tinha ouvido falar. Isso que tivemos também a varias fotos trends ehhehehehe. E vimos um filme traumatico que estou viciado até agora que é o de Jogos Vorazes, pqp nunca mais vi o mundo da mesma forma.`),
                paginaComFotos('Na EGS', 'Etec', [3, 1, 2], 'panorama',
                    `Outro date muito bom foi na EGS, não estava muito animado para ir kkkk Mas vc fez ser um dia maravilhoso! Bebemos um suco de laranja muito bom, entrevistamos varias pessoas e ainda jogamos JoJo, não tinha como ser melhor akakak Além de tomarmos um belo açaí durante a noite na praça enquanto conversávamos de baixo do céu noturno muito lindo. E obvio que demos aquela enrolada dando voltas na cidade kkkk`)
            ]
        },
        {
            numero: 7,
            titulo: 'O Grande Dia',
            paginas: [
                paginaComFotos('A festa', 'Formatura', [1, 2, 3], 'panorama',
                    `"O GRANDE DIA", acho que a semana que eu fiquei mais agitado e que não via a hora do tempo passar. Fui para Epitácio na sexta a noite, peguei o carro e sai logo de manhã na segunda, busquei a sua vó e fomos para Maringá o mais rápido que deu. Já chegamos meio atrasado kkk mas deu tempo de comer e conhecer alguns parentes seus, além de conseguir levar para fazer a maquiagem e o cabelo, dormi um pouco e me arrumei já que a noite seria longa. Você estava tão linda... Fiquei babando em você desde o momento em que te busquei no salão até o final da festa. Acho que me esqueci de tudo nesse dia, só tinha olhos para você, você estava radiante e brilhando como nunca, tão esbelta e com a beleza mais divina que já vi em 19 anos nessa mundo. A noite foi maravilhosa, dançamos uma valsa juntos, brincamos, rimos, zuamos, cantamos, comemos um monte, e te gravei a noite inteira para nunca me esquecer desse dia. O final foi meio triste... Mas fiquei feliz que você conseguiu se aconchegar no meu colo e se sentir um pouco melhor.`),
                paginaComFotos('Depois da festa', 'PosFesta', [1, 2, 3], 'verticais',
                    `No dia seguinte ainda comemos um churrasco maravilhoso com todos reunidos, com direito a uma ultima saída. Você vestiu seu cosplay e saímos correndo para o Animeingá, e ainda buscamos o Ben 10 no meio do caminho. Esse role doido atravessamos o pavilhão e achei você com medo de altura extremamente fofa. Vimos um pouco do evento, tomamos sorvete e ainda perdemos o carro na hora de ir embora akkakaka Foi triste ter que sair mas felizmente eu iria te ver logo logo.`),
                paginaComFotos('Fim de uma fase', 'Colacao', [1, 2, 3], 'verticais',
                    `Na mesma semana, tivemos a sua colação de Gral, que no inicio foi um caos para mim kkkkk Porque acordei atrasado e corri muito na estrada para chegar o mais rápido o possível, tínhamos um amigo secreto para ir logo pela manhã, cheguei um pouco atrasado e todo bagunçado e descabelado kkk Mas deu tempo de trocar os presentes e comer feliz depois kkkk Durante a tarde saímos para ver o grande filme de DoonsDay, estava com medo de ser ruim mas foi maravilhoso, nós divertimos horrores e voltamos correndo para dar tempo de se arrumar para a colação de grau. Que foi muito gostosa, tirei varias fotinhas suas, quase chorei de emoção e foi uma despedida bem triste... Mas novas portas se abriram e você nunca vai esquecer o que viveu nos 3 anos que ficou com sua turma, sempre vai ser uma fase importante da sua vida que você irá guardar com carinho.`)
            ]
        },
        {
            numero: 8,
            titulo: 'Natal',
            paginas: [
                paginaComFotos('Nosso primeiro Natal', 'Natal', [3, 1, 2], 'panorama',
                    `Nosso primeiro Natal juntos, foi maravilhoso de todos os jeitos. Tivemos um churrasco bem gostoso com picanha e pão de alho bem gostoso. Além do amigo secreto akakak que vc começou e terminou. Te dei chocolates que você não esperava akakkaka Fomos para Epitácio, você provou nhoque, conheceu vários amigos meus e ainda fomos no Rio, te vi de biquini a primeira vez, aí tão linda Jesus akakka além de você conhecer outros lugares do Rio. No outro dia passamos na preguiça só nos juntinhos e felizes no calor kkk até a hora de você ter que ir... Chorei um pouco, mas realizei um sonho, dormimos os 3 dias juntos bem felizes sem ninguém falar nada, com um dia sendo no ar-condicionado que foi muito bom, espero que se repita mais vezes kkkk`)
            ]
        }
    ];
    const quizzes = {
        entrada: {
            capitulo: 1,
            pergunta: 'Onde nos encontramos?',
            alternativas: [
                { texto: 'Na feira, na frente do correio', correta: true },
                { texto: 'Na rodoviária' },
                { texto: 'No começo da Feira' }
            ],
            fechar: 'Voltar à capa',
            descricao: 'Antes da primeira página, uma lembrança que só nós sabemos. Encontre a chave para abrir o nosso livro.',
            erro: 'Ainda não é esse lugar. Pensa no nosso primeiro encontro e tenta outra vez. ♡',
            acerto: 'Isso! Na feira, na frente do correio. Você guardou a nossa chave. ♡'
        },
        capitulo2: {
            capitulo: 2,
            pergunta: 'Como foi nosso pedido de namoro?',
            alternativas: [
                { texto: 'Durante o GeekDay no meio do shopping' },
                { texto: 'Antes que eu fosse embora da sua casa na luz da noite' },
                { texto: "Joguei uma pokebola e disse 'EU ESCOLHO VOCÊ'", correta: true }
            ],
            fechar: 'Voltar à leitura',
            descricao: 'O próximo capítulo guarda novas memórias. Para continuar, lembre como escolhemos ficar juntos.',
            erro: 'Ainda não foi assim. Lembra de como eu escolhi você e tenta outra vez. ♡',
            acerto: 'EU ESCOLHO VOCÊ! A chave do nosso segundo capítulo está nas suas mãos. ♡'
        },
        capitulo3: {
            capitulo: 3,
            pergunta: 'Comemos algo muito gostoso na feira quando antes de sair juramos pegar só um PASTEL. O que é?',
            alternativas: [
                { texto: 'Shawarma' },
                { texto: 'Bolo da Matilda' },
                { texto: 'Petit Gâteau', correta: true }
            ],
            fechar: 'Voltar à leitura',
            descricao: 'Mais uma lembrança nossa para abrir o próximo capítulo.',
            erro: 'Ainda não foi dessa vez. Lembra da feira e tenta outra vez. ♡',
            acerto: 'Petit Gâteau! Você encontrou a chave do terceiro capítulo. ♡'
        },
        capitulo4: {
            capitulo: 4,
            pergunta: 'Fomos do que a primeira vez que você foi conhecer meus pais?',
            alternativas: [
                { texto: 'Carro' },
                { texto: 'Andando' },
                { texto: 'Onibus Xique que Ficamos bem na Janela', correta: true }
            ],
            fechar: 'Voltar à leitura',
            descricao: 'Escolha uma resposta para abrir o próximo capítulo.',
            erro: 'Ainda não foi dessa vez. Tenta outra vez. ♡',
            acerto: 'Você encontrou a chave do quarto capítulo. ♡'
        },
        capitulo5: quizDeTransicao(5,
            'O que é melhor que 67?',
            [
                { texto: 'Relâmpago Mcqueen' },
                { texto: 'Super Mario' },
                { texto: 'Tun-Tun Saur com a Sua', correta: true }
            ]),
        capitulo6: quizDeTransicao(6,
            'Quem é o ser que deveria ser atropelado?',
            [
                { texto: 'Popurin' },
                { texto: 'Chikorita', correta: true },
                { texto: 'Cloe' }
            ]),
        capitulo7: quizDeTransicao(7,
            'Quem derrubou a velha?',
            [
                { texto: 'Ben 10', correta: true },
                { texto: 'Guilherme' },
                { texto: 'Zuzu' }
            ]),
        capitulo8: quizDeTransicao(8,
            'O que a Agatha ganhou da sua Vó?',
            [
                { texto: 'Maquina de Lavar' },
                { texto: 'Maquina de Arroz', correta: true },
                { texto: 'Dinheiro' }
            ])
    };

    function quizDeTransicao(capitulo, pergunta, alternativas) {
        return {
            capitulo, pergunta, alternativas,
            fechar: 'Voltar à leitura',
            descricao: 'Escolha uma resposta para abrir o próximo capítulo.',
            erro: 'Ainda não foi dessa vez. Tenta outra vez. ♡',
            acerto: 'Você encontrou a chave do próximo capítulo. ♡'
        };
    }

    // O último argumento de cada página recebe a narrativa.
    function paginaComFotos(titulo, pasta, ordem, colagem, texto) {
        const fotos = ordem.map(id => `imagens/${pasta}/${id}.jpeg`);
        return { titulo, texto, fotos, colagem };
    }

    const capituloAtual = () => capitulos[estado.capitulo];
    const paginaAtual = () => capituloAtual().paginas[estado.pagina];
    const elemento = id => document.getElementById(id);
    const secao = elemento('momentos');
    const shell = elemento('livro-shell');
    const entrada = elemento('livro-entrada');
    const abrir = elemento('livro-abrir');
    const interior = elemento('livro-interior');
    const capa = elemento('livro-capa');
    const dupla = elemento('livro-dupla');
    const portao = elemento('livro-portao');
    const fecharQuiz = elemento('livro-quiz-fechar');
    const futuro = elemento('livro-futuro');
    const voltar = elemento('livro-voltar');
    const avancar = elemento('livro-avancar');
    const progresso = elemento('livro-progresso');
    const feedback = elemento('quiz-feedback');
    const selo = elemento('livro-selo');
    const respostas = [...secao.querySelectorAll('[data-resposta]')];
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    const estado = { capitulo: 0, pagina: 0, foto: 0, tela: 'capa', quiz: null, acessos: capitulos.map(() => false), ocupado: false };
    const numero = valor => String(valor).padStart(2, '0');

    function anunciar(texto) {
        elemento('livro-anuncio').textContent = texto;
    }

    function atualizarNavegacao() {
        const leitura = estado.tela === 'leitura';
        const total = capituloAtual().paginas.length;
        const ultimoCapitulo = estado.capitulo === capitulos.length - 1;
        const ultimaPagina = estado.pagina === total - 1;
        fecharQuiz.disabled = estado.ocupado;
        const cabecalho = elemento('livro-capitulo-numero');
        const numeroVisivel = estado.tela === 'futuro' ? null : capituloAtual().numero;
        cabecalho.parentElement.hidden = !numeroVisivel;
        cabecalho.textContent = numeroVisivel ? numero(numeroVisivel) : '';
        elemento('livro-capitulo-nome').textContent = estado.tela === 'futuro' ? 'O que ainda vamos viver' : capituloAtual().titulo;
        voltar.disabled = estado.ocupado || estado.tela === 'capa' || (leitura && estado.capitulo === 0 && estado.pagina === 0);
        avancar.disabled = estado.ocupado || !leitura;
        avancar.hidden = !leitura;
        voltar.innerHTML = leitura
            ? '<span aria-hidden="true">←</span> Anterior'
            : '<span aria-hidden="true">←</span> Voltar às memórias';
        const proximo = ultimaPagina ? (ultimoCapitulo ? 'Em Breve' : 'Próximo capítulo') : 'Próxima página';
        avancar.innerHTML = `${proximo} <span aria-hidden="true">→</span>`;
        progresso.hidden = !leitura;
        elemento('livro-progresso-texto').textContent = `${numero(estado.pagina + 1)} / ${numero(total)}`;
        const lista = progresso.querySelector('ol');
        lista.setAttribute('aria-label', `Páginas do capítulo ${capituloAtual().numero}`);
        lista.replaceChildren(...capituloAtual().paginas.map((_, indice) => {
            const item = document.createElement('li');
            const rotulo = document.createElement('span');
            rotulo.className = 'livro-sr';
            rotulo.textContent = `Página ${indice + 1}`;
            item.append(rotulo);
            if (indice === estado.pagina) item.setAttribute('aria-current', 'page');
            return item;
        }));
    }

    function selecionarFoto(indice) {
        const pagina = paginaAtual();
        estado.foto = indice;
        elemento('livro-foto').src = pagina.fotos[indice];
        elemento('livro-foto').alt = `${pagina.titulo} — fotografia ${indice + 1} de ${pagina.fotos.length}`;
        elemento('livro-foto-contador').textContent = `Fotografia ${indice + 1} de ${pagina.fotos.length}`;
        elemento('livro-miniaturas').querySelectorAll('button').forEach((botao, foto) => {
            botao.setAttribute('aria-pressed', String(foto === indice));
        });
    }

    function renderizarPagina() {
        const pagina = paginaAtual();
        const rotulo = pagina.titulo || `Página ${numero(estado.pagina + 1)}`;
        elemento('pagina-titulo').textContent = rotulo;
        elemento('pagina-titulo').classList.toggle('livro-sr', !pagina.titulo);
        elemento('livro-legenda').textContent = pagina.titulo || '';
        elemento('livro-pagina-label').textContent = `CAPÍTULO ${numero(capituloAtual().numero)} · PÁGINA ${numero(estado.pagina + 1)}`;
        elemento('livro-numero').textContent = `— ${numero(estado.pagina + 1)} —`;

        // Os textos originais são preservados em parágrafos, sem inserir HTML nos dados.
        elemento('livro-texto').replaceChildren(...pagina.texto.split(/\n\s*\n/).filter(Boolean).map(texto => {
            const paragrafo = document.createElement('p');
            paragrafo.textContent = texto.trim();
            return paragrafo;
        }));
        const colagem = Boolean(pagina.colagem);
        dupla.dataset.capitulo = String(capituloAtual().numero);
        dupla.classList.toggle('livro-com-colagem', colagem);
        secao.querySelector('.livro-polaroid').hidden = colagem;
        elemento('livro-miniaturas').hidden = colagem;
        elemento('livro-foto-contador').hidden = colagem;
        const mosaico = elemento('livro-mosaico');
        mosaico.hidden = !colagem;
        mosaico.replaceChildren();
        elemento('livro-fim-capitulo').hidden = !(estado.capitulo === capitulos.length - 1 && estado.pagina === capituloAtual().paginas.length - 1);
        if (colagem) {
            mosaico.dataset.layout = pagina.colagem;
            mosaico.setAttribute('aria-label', `Três fotografias: ${rotulo}`);
            mosaico.replaceChildren(...pagina.fotos.map((caminho, indice) => {
                const moldura = document.createElement('figure');
                const imagem = document.createElement('img');
                imagem.loading = 'lazy';
                imagem.src = caminho;
                imagem.alt = `${rotulo} — fotografia ${indice + 1} de ${pagina.fotos.length}`;
                imagem.width = 600;
                imagem.height = 750;
                const legenda = document.createElement('figcaption');
                legenda.textContent = `${numero(indice + 1)} · ${pagina.titulo}`;
                moldura.append(imagem, legenda);
                return moldura;
            }));
            elemento('livro-miniaturas').replaceChildren();
        } else {
            elemento('livro-miniaturas').replaceChildren(...pagina.fotos.map((caminho, indice) => {
                const botao = document.createElement('button');
                botao.type = 'button';
                botao.setAttribute('aria-label', `Ver fotografia ${indice + 1} de ${pagina.fotos.length}: ${pagina.titulo}`);
                const imagem = document.createElement('img');
                imagem.loading = 'lazy';
                imagem.src = caminho;
                imagem.alt = '';
                imagem.width = 58;
                imagem.height = 68;
                botao.append(imagem);
                botao.addEventListener('click', () => selecionarFoto(indice));
                return botao;
            }));
            selecionarFoto(0);
        }
        ajustarTexto();
    }

    const narrativa = dupla.querySelector('.livro-narrativa');
    const textoLivro = elemento('livro-texto');
    function ajustarTexto() {
        if (interior.hidden || dupla.hidden) return;
        // Mede a folha já composta, incluindo título, margens, selo e fólio.
        let minimo = 140;
        let maximo = window.matchMedia('(max-width: 760px)').matches ? 195 : 215;
        function aplicar(valor) {
            textoLivro.style.fontSize = valor / 10 + 'px';
            textoLivro.style.lineHeight = String(1.45 + (valor - 140) / 200);
        }
        narrativa.classList.add('medindo');
        while (minimo < maximo) {
            const meio = Math.ceil((minimo + maximo) / 2);
            aplicar(meio);
            if (narrativa.scrollHeight <= narrativa.clientHeight) minimo = meio;
            else maximo = meio - 1;
        }
        aplicar(minimo);
        narrativa.classList.remove('medindo');
    }

    document.fonts.ready.then(ajustarTexto);
    document.fonts.addEventListener('loadingdone', ajustarTexto);
    let redimensionamento;
    window.addEventListener('resize', () => {
        clearTimeout(redimensionamento);
        redimensionamento = setTimeout(ajustarTexto, 100);
    });

    function focarLeitura() {
        dupla.focus({ preventScroll: true });
        if (window.matchMedia('(max-width: 760px)').matches) {
            // Posicionamento imediato evita deslocar os botões durante o próximo toque.
            capa.scrollIntoView({ block: 'start', behavior: 'auto' });
        }
    }

    // animationend é a fonte principal; o timeout evita travar a navegação em abas ocultas.
    function animar(alvo, classe, duracao, hospedeiro = capa) {
        if (movimentoReduzido.matches) return Promise.resolve();
        return new Promise(resolve => {
            let timer;
            function terminar(evento) {
                if (evento && evento.target !== alvo) return;
                alvo.removeEventListener('animationend', terminar);
                clearTimeout(timer);
                hospedeiro.classList.remove(classe);
                resolve();
            }
            alvo.addEventListener('animationend', terminar);
            hospedeiro.classList.add(classe);
            timer = setTimeout(terminar, duracao + 120);
        });
    }

    async function abrirLivro() {
        if (estado.tela !== 'quiz' || estado.quiz !== 'entrada' || !estado.acessos[0] || estado.ocupado) return;
        portao.close();
        portao.hidden = true;
        estado.tela = 'abrindo';
        estado.ocupado = true;
        shell.style.setProperty('--capa-fechada-largura', `${entrada.getBoundingClientRect().width}px`);
        abrir.disabled = true;
        interior.hidden = false;
        shell.setAttribute('aria-busy', 'true');
        renderizarPagina();
        atualizarNavegacao();
        anunciar('Abrindo o nosso livro de memórias.');
        try {
            await animar(abrir, 'livro-abrindo', 1350, shell);
        } finally {
            entrada.hidden = true;
            shell.classList.remove('livro-fechado');
            shell.removeAttribute('aria-busy');
            interior.inert = false;
            estado.tela = 'leitura';
            estado.quiz = null;
            estado.ocupado = false;
            atualizarNavegacao();
        }
        anunciar('Livro aberto. Capítulo 1, página 1 de 3: Primeira Impressão.');
        focarLeitura();
    }

    const alternativaDoBotao = new WeakMap();
    const ultimaPosicao = new WeakMap();

    function sortearAlternativas(quiz) {
        const opcoes = [...quiz.alternativas];
        for (let i = opcoes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [opcoes[i], opcoes[j]] = [opcoes[j], opcoes[i]];
        }
        // Na reabertura, evite repetir o lugar da resposta certa.
        let posicao = opcoes.findIndex(opcao => opcao.correta);
        if (ultimaPosicao.get(quiz) === posicao) {
            const outra = (posicao + 1 + Math.floor(Math.random() * (opcoes.length - 1))) % opcoes.length;
            [opcoes[posicao], opcoes[outra]] = [opcoes[outra], opcoes[posicao]];
            posicao = outra;
        }
        ultimaPosicao.set(quiz, posicao);
        return opcoes;
    }

    function pedirChave(chave) {
        const quiz = quizzes[chave];
        if (!quiz || estado.ocupado) return;
        if (chave === 'entrada') {
            if (estado.tela !== 'capa') return;
        } else if (estado.tela !== 'leitura' || estado.pagina !== capituloAtual().paginas.length - 1 ||
            capitulos[estado.capitulo + 1]?.numero !== quiz.capitulo) return;
        estado.quiz = chave;
        estado.tela = 'quiz';
        elemento('quiz-titulo').textContent = quiz.pergunta;
        elemento('quiz-descricao').textContent = quiz.descricao;
        fecharQuiz.textContent = quiz.fechar;
        feedback.textContent = '';
        feedback.classList.remove('acerto');
        selo.classList.remove('tentativa', 'destrancando');
        const opcoes = sortearAlternativas(quiz);
        respostas.forEach((botao, indice) => {
            alternativaDoBotao.set(botao, opcoes[indice]);
            botao.textContent = opcoes[indice].texto;
            botao.disabled = false;
            botao.classList.remove('resposta-errada', 'resposta-certa');
        });
        atualizarNavegacao();
        portao.hidden = false;
        portao.showModal();
        elemento('quiz-titulo').focus({ preventScroll: true });
        anunciar(quiz.pergunta);
    }

    function voltarDoQuiz() {
        if (estado.tela !== 'quiz' || estado.ocupado) return;
        const entradaDoLivro = estado.quiz === 'entrada';
        portao.close();
        portao.hidden = true;
        estado.tela = entradaDoLivro ? 'capa' : 'leitura';
        estado.quiz = null;
        atualizarNavegacao();
        (entradaDoLivro ? abrir : avancar).focus({ preventScroll: true });
        anunciar(entradaDoLivro ? 'Livro fechado. Toque na capa quando quiser tentar novamente.' : `De volta ao capítulo ${capituloAtual().numero}. O capítulo ${capitulos[estado.capitulo + 1].numero} continua trancado.`);
    }

    async function virarPagina(capitulo, destino) {
        if (estado.ocupado || estado.tela !== 'leitura' || !estado.acessos[capitulo] ||
            !capitulos[capitulo] || destino < 0 || destino >= capitulos[capitulo].paginas.length) return;
        estado.ocupado = true;
        capa.dataset.direcao = capitulo < estado.capitulo || (capitulo === estado.capitulo && destino < estado.pagina) ? 'anterior' : 'proxima';
        capa.setAttribute('aria-busy', 'true');
        dupla.inert = true;
        atualizarNavegacao();
        try {
            await animar(dupla, 'folheando-saida', 230);
            estado.capitulo = capitulo;
            estado.pagina = destino;
            renderizarPagina();
            await animar(dupla, 'folheando-entrada', 370);
        } finally {
            estado.ocupado = false;
            dupla.inert = false;
            capa.removeAttribute('aria-busy');
            atualizarNavegacao();
        }
        anunciar(`Capítulo ${capituloAtual().numero}, página ${destino + 1} de ${capituloAtual().paginas.length}${paginaAtual().titulo ? ': ' + paginaAtual().titulo : ''}.`);
        focarLeitura();
    }

    function mostrarTela(tela) {
        estado.tela = tela;
        dupla.hidden = tela !== 'leitura';
        futuro.hidden = tela !== 'futuro';
        atualizarNavegacao();
        if (tela === 'leitura') {
            ajustarTexto();
            focarLeitura();
        }
        else {
            elemento('futuro-titulo').focus({ preventScroll: true });
            capa.scrollIntoView({ block: 'start', behavior: 'auto' });
        }
    }

    voltar.addEventListener('click', () => {
        if (estado.ocupado || !estado.acessos[0]) return;
        if (estado.tela === 'futuro') mostrarTela('leitura');
        else if (estado.tela === 'leitura' && estado.pagina > 0) virarPagina(estado.capitulo, estado.pagina - 1);
        else if (estado.tela === 'leitura' && estado.capitulo > 0) virarPagina(estado.capitulo - 1, capitulos[estado.capitulo - 1].paginas.length - 1);
    });

    avancar.addEventListener('click', () => {
        if (estado.ocupado || estado.tela !== 'leitura') return;
        if (estado.pagina < capituloAtual().paginas.length - 1) virarPagina(estado.capitulo, estado.pagina + 1);
        else if (estado.capitulo < capitulos.length - 1) {
            const destino = estado.capitulo + 1;
            const chave = `capitulo${capitulos[destino].numero}`;
            if (estado.acessos[destino]) virarPagina(destino, 0);
            else pedirChave(chave);
        } else {
            mostrarTela('futuro');
            anunciar(`Capítulo ${capituloAtual().numero} concluído. O próximo capítulo permanece trancado. Em Breve.`);
        }
    });

    respostas.forEach(botao => botao.addEventListener('click', () => {
        if (estado.tela !== 'quiz' || !estado.quiz || estado.ocupado) return;
        const quiz = quizzes[estado.quiz];
        respostas.forEach(resposta => resposta.classList.remove('resposta-errada'));
        if (!alternativaDoBotao.get(botao)?.correta) {
            botao.classList.add('resposta-errada');
            feedback.textContent = quiz.erro;
            selo.classList.remove('tentativa');
            void selo.offsetWidth;
            selo.classList.add('tentativa');
            return;
        }

        estado.ocupado = true;
        atualizarNavegacao();
        respostas.forEach(resposta => { resposta.disabled = true; });
        botao.classList.add('resposta-certa');
        feedback.classList.add('acerto');
        feedback.textContent = quiz.acerto;
        selo.classList.remove('tentativa');
        selo.classList.add('destrancando');

        setTimeout(() => {
            const destino = capitulos.findIndex(item => item.numero === quiz.capitulo);
            estado.acessos[destino] = true;
            estado.ocupado = false;
            if (estado.quiz === 'entrada') abrirLivro();
            else {
                portao.close();
                portao.hidden = true;
                estado.quiz = null;
                estado.tela = 'leitura';
                virarPagina(destino, 0);
            }
        }, movimentoReduzido.matches ? 0 : 1100);
    }));

    abrir.addEventListener('click', () => pedirChave('entrada'));
    fecharQuiz.addEventListener('click', voltarDoQuiz);
    portao.addEventListener('cancel', evento => {
        evento.preventDefault();
        voltarDoQuiz();
    });
    atualizarNavegacao();
})();
