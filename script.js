/* ============================================================
   EDITE SEUS DADOS AQUI — todos os textos do site vivem nesse
   objeto. Cada chave tem versao pt e en. Os blocos `html`
   aceitam tags (<strong>, <a href="...">, <ul class="points">).
   ============================================================ */
const I18N = {
  pt: {
    rain: 'chuva',
    snowLabel: 'neve',
    role: 'Estudante',
    loc: 'Recife, Brasil',
    bio: `
      <p>Sempre estou buscando a melhor versão de mim mesmo e buscando me inserir no mercado com o intuito de aprender e me desafiar.</p>
      <p>Hoje sou estudante de Inteligência Artificial no <a href="https://portal.cin.ufpe.br/" data-preview="cin">CIn - UFPE</a>, onde <strong>posso inovar com soluções para o mercado e me conectar com pessoas boas todos os dias</strong>. Antes disso, passei cinco meses em
      <strong>Vancouver</strong>, onde estudei, aprendi inglês na marra e pude conhecer uma das cidades que mais acolhem empresas de tecnologia do mundo.</p>
      <p>Sou apaixonado por projetos, Inteligência Artificial e Banco de Dados. Estou em busca de um emprego onde eu possa oferecer minhas <strong>experiências em projetos, intercâmbio</strong> e muito conhecimento técnico em <strong>full-stack e banco de dados</strong> — além, é claro, de <strong>soft skills</strong> como liderança de projetos e comunicação.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="https://linkedin.com/in/pedro-ohashi-681938328" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:ohashipedro30@gmail.com">email</a>`,
    askLine: `Se você gostou da minha história venha me conhecer um pouco mais: <a href="ask.html" data-preview="askme">ask me ✦</a>`,
    tabs: [
      { key: 'work',     label: 'Trabalho', hint: 'T', href: 'work.html' },
      { key: 'projects', label: 'Projetos', hint: 'P', href: 'projects.html' },
      { key: 'studies',  label: 'Estudos',  hint: 'E', href: 'studies.html' },
    ],
    back: '← voltar',
    pages: {
      work: {
        title: 'Trabalho',
        sub: 'Ainda no começo da jornada — por enquanto, trabalho voluntário.',
        html: `
          <div class="entry">
            <span class="badge" data-icon="heart"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Lar dos Idosos — Belo Jardim, PE</span>
                <span class="years">4 meses</span>
              </div>
              <div class="desc"><strong>Trabalho voluntário</strong> — doações e cuidados com os idosos.</div>
            </div>
          </div>`,
      },
      projects: {
        title: 'Projetos',
        sub: 'Hardware, Arduino e código — clique num projeto pra ver mais.',
        html: `
          <a class="entry" href="project-agro.html">
            <span class="badge"><img src="assets/agro.jpg" alt="Agroflorestal"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Sistema Agroflorestal — FACEPE</span>
                <span class="years">6 meses</span>
              </div>
              <div class="desc">Irrigação automatizada por umidade do solo, apoiando comunidades locais.</div>
            </div>
          </a>
          <a class="entry" href="project-esteira.html">
            <span class="badge"><img src="assets/esteira.jpg" alt="Esteira seletora"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Esteira Seletora de Materiais</span>
                <span class="years">Caruaru, PE</span>
              </div>
              <div class="desc">Esteira com Arduino que separa materiais pela <strong>cor</strong> — Instituto Conceição Moura.</div>
            </div>
          </a>
          <a class="entry" href="project-otto.html">
            <span class="badge"><img src="assets/otto.jpg" alt="Otto"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Otto — o robô que dança Michael Jackson</span>
                <span class="years">Arduino + MDF</span>
              </div>
              <div class="desc">Robô dançante feito com <strong>Arduino, C++</strong> e carcaça de MDF cortada a laser.</div>
            </div>
          </a>`,
      },
      studies: {
        title: 'Estudos',
        sub: 'Onde estudei e o que venho aprendendo — clique pra ver mais.',
        html: `
          <div class="entry expandable">
            <span class="badge"><img src="assets/cin.png" alt="CIn"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">CIn - UFPE</span>
                <span class="years">cursando</span>
              </div>
              <div class="desc">Centro de Informática — uma das principais escolas de computação da América Latina.</div>
              <div class="detail">
                <p>Graduação em <strong>Inteligência Artificial</strong> na Universidade Federal de Pernambuco — algoritmos, estruturas de dados, sistemas, bancos de dados e IA.</p>
                <p>Estou sempre buscando novas oportunidades de me mostrar e de criar projetos novos, pra alcançar lugares inimagináveis e conquistar coisas que sempre sonhei.</p>
                <a class="visit" href="https://portal.cin.ufpe.br/" target="_blank">Visitar portal.cin.ufpe.br ↗</a>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge"><img src="assets/greystone.png" alt="Greystone"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Greystone College — Vancouver, Canadá</span>
                <span class="years">mar — abr 2026</span>
              </div>
              <div class="desc"><strong>Technology & Cybersecurity with AI</strong> — college do grupo ILSC durante o intercâmbio.</div>
              <div class="detail">
                <p>Pude sentir de perto a experiência de grandes empresas de tecnologia em Vancouver — fizemos uma visita à <strong>Microsoft</strong> e conversamos com profissionais de Pernambuco que trabalham hoje em Vancouver e Seattle.</p>
                <p>Ali identifiquei o que uma empresa realmente busca em <strong>soft e hard skills</strong>.</p>
                <a class="visit" href="https://www.ilsc.com/greystone-college" target="_blank">Visitar ilsc.com/greystone-college ↗</a>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge"><img src="assets/ilsc.png" alt="ILSC"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">ILSC Education Group — Vancouver, Canadá</span>
                <span class="years">dez 2025 — abr 2026</span>
              </div>
              <div class="desc">Escola de inglês — certificado <strong>B2+ (intermediário avançado)</strong>.</div>
              <div class="detail">
                <p>Pude aprender bastante com pessoas de vários lugares do mundo e me colocar em situações de aprendizado não apenas da língua inglesa, mas também de <strong>soft skills</strong> — desenvolvidas fazendo amigos de todos os cantos do planeta.</p>
                <a class="visit" href="https://www.ilsc.com" target="_blank">Visitar ilsc.com ↗</a>
              </div>
            </div>
          </div>`,
      },
      agro: {
        title: 'Sistema Agroflorestal',
        sub: 'FACEPE · ETE Edson Mororó Moura · Belo Jardim, PE',
        html: `
          <div class="prose">
            <h3>Sobre o projeto</h3>
            <p>Em 2024, com financiamento da <strong>FACEPE</strong> (edital Espaços CRIA), eu e mais quatro integrantes construímos do zero um <strong>sistema agroflorestal (SAF) em estratos</strong>, com <strong>irrigação automatizada baseada na umidade do solo</strong>. O projeto foi implantado na <strong>ETE Edson Mororó Moura</strong>, em Belo Jardim - PE, no semiárido pernambucano, onde o solo é naturalmente ácido e pobre em matéria orgânica e a água é escassa. O sistema continua em funcionamento.</p>
            <p>A área cultivada é de <strong>96 m²</strong> (12 m × 8 m), organizada em linhas e dividida em cinco grupos funcionais: matéria orgânica (agave, moringa, gliricídia e sansão-do-campo), leguminosas (fava e feijão guandu), hortaliças (coentro e cebolinha), frutíferas (abacaxi) e outros alimentos (milho). Os grupos de matéria orgânica e leguminosas ajudam a enriquecer e proteger o solo, enquanto os demais produzem alimento.</p>
            <h3>Tecnologia e irrigação</h3>
            <p>Sensores de umidade monitoram o solo continuamente, e um <strong>Arduino</strong>, programado em <strong>C++</strong>, liga a bomba por meio de um <strong>relé</strong> apenas quando a umidade cai abaixo do limite definido. Isso evita tanto o encharcamento quanto a falta de água. Antes de montar o sistema, simulamos o circuito no <strong>Tinkercad</strong>. Instalamos também uma caixa d'água ao lado do canteiro, com <strong>hidrômetro</strong> para acompanhar o consumo.</p>
            <img class="photo" src="assets/agro-field.jpg" alt="Canteiro do sistema agroflorestal na ETE Edson Mororó Moura, em Belo Jardim" loading="lazy">
            <p>Na prática, enfrentamos problemas como a falta de tomadas próximas e a baixa qualidade do sinal Bluetooth. Começamos com uma solução semiautomática, usando uma tomada inteligente controlada pelo celular, e depois evoluímos para a automação completa com relé.</p>
            <div class="video"><iframe src="https://www.youtube.com/embed/5MC1bNQq-7g" title="Sistema agroflorestal" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
            <h3>Solo e manejo</h3>
            <p>Fizemos análise química do solo em parceria com o laboratório do <strong>IFPE - Campus Belo Jardim</strong>. O resultado mostrou <strong>pH 5,0</strong>, ou seja, solo ácido. Corrigimos a acidez com <strong>300 g de calcário por m²</strong> e fizemos adubação orgânica com esterco de boi, serragem e a matéria orgânica gerada por podas e capinas no próprio local, o que reduziu a dependência de fertilizantes químicos. Também preparamos uma segunda amostra, coletada no canteiro depois de dois meses, para acompanhar a evolução do solo.</p>
            <h3>Impacto social</h3>
            <p>A primeira colheita, de cerca de <strong>20 kg de coentro</strong>, foi distribuída entre a comunidade escolar e o <strong>Lar dos Idosos de Belo Jardim</strong>. Depois vieram milho e tomate cereja, e a expectativa é colher melancia e abacaxi nos próximos meses. Toda a produção foi destinada a <strong>famílias carentes de Belo Jardim</strong>. O projeto está alinhado aos ODS 2 (Fome Zero e Agricultura Sustentável), 12 (Consumo e Produção Responsáveis) e 13 (Ação contra a Mudança Global do Clima).</p>
            <h3>Habilidades desenvolvidas</h3>
            <ul>
              <li><strong>Arduino e C++:</strong> programação de microcontroladores, leitura de sensores e controle automático de atuadores.</li>
              <li><strong>Eletrônica e prototipagem:</strong> simulação no Tinkercad, montagem de circuitos com relé, sensores e bomba.</li>
              <li><strong>Projetos reais com hardware:</strong> adaptação a imprevistos de campo, como falta de energia, falha de comunicação e exposição ao clima.</li>
              <li><strong>Química do solo:</strong> coleta e preparo de amostras, interpretação de laudos e correção de pH.</li>
              <li><strong>Questões ambientais:</strong> princípios agroflorestais, manejo sustentável e economia de água.</li>
              <li><strong>Trabalho em equipe e gestão de projeto financiado:</strong> execução de cronograma com metas e entregas, e apresentação final dos resultados à comunidade escolar.</li>
            </ul>
            <h3>Conclusão</h3>
            <p>Este projeto me mostrou, na prática, como a tecnologia pode resolver um problema real e gerar benefício direto para a comunidade. Ver o sistema funcionando, as plantas crescendo e o alimento chegando a quem precisa é uma das experiências mais marcantes da minha formação.</p>
          </div>`,
      },
      esteira: {
        title: 'Esteira Seletora de Materiais por Cor',
        sub: 'Instituto Conceição Moura · Caruaru, PE',
        html: `
          <div class="prose">
            <h3>Sobre o projeto</h3>
            <p>Neste projeto, eu e mais dois integrantes desenvolvemos uma <strong>esteira seletora de materiais</strong>, capaz de <strong>identificar e diferenciar objetos pela cor</strong>. Trabalhamos juntos em todas as etapas, tanto na <strong>construção da estrutura</strong> quanto no <strong>software</strong>.</p>
            <p>A esteira foi construída em <strong>MDF</strong>. Um <strong>sensor de cor</strong> reconhece o material que passa por ela, e um <strong>regulador de tensão</strong> permite ajustar a velocidade do transporte. Esse ajuste mostrou como a velocidade da esteira influencia a leitura do sensor e o tempo de resposta do sistema.</p>
            <h3>Aplicação real</h3>
            <p>A lógica do projeto é a mesma usada em linhas de produção: transportar o produto, identificá-lo e classificá-lo automaticamente. Esse tipo de sistema pode ser aplicado em <strong>grande escala</strong> por empresas com <strong>fabricação em massa</strong>, onde a triagem automática ganha em velocidade, padronização e redução de erros em relação ao trabalho manual.</p>
            <img class="photo" src="assets/esteira-src.jpg" alt="Equipe apresentando a esteira seletora em MDF construída no projeto" loading="lazy">
            <h3>Visão computacional</h3>
            <p>Numa segunda etapa, começamos a evoluir o sistema para <strong>identificar defeitos em produtos com visão computacional</strong>, indo além da simples diferenciação por cor. Por falta de tempo, <strong>não conseguimos levar essa parte pronta para a apresentação</strong>. Mesmo assim, estudamos como a aplicação funciona e como integrá-la à esteira, e saí do projeto com uma base sólida para implementá-la no futuro.</p>
            <h3>Habilidades desenvolvidas</h3>
            <ul>
              <li><strong>Arduino e C++:</strong> programação do microcontrolador, leitura de sensores e lógica de decisão.</li>
              <li><strong>Sensores de cor:</strong> funcionamento, calibração e interpretação das leituras para classificar materiais.</li>
              <li><strong>Eletrônica:</strong> ligação de componentes, uso do regulador de tensão e controle da velocidade do motor.</li>
              <li><strong>Construção da estrutura:</strong> projeto e montagem física da esteira em MDF.</li>
              <li><strong>Processo de fabricação:</strong> como um produto é conduzido e inspecionado em uma esteira industrial.</li>
              <li><strong>Visão computacional (fundamentos):</strong> conceitos e planejamento da detecção de defeitos.</li>
              <li><strong>Trabalho em equipe:</strong> divisão de tarefas entre estrutura e software em um projeto de três pessoas.</li>
            </ul>
            <h3>Conclusão</h3>
            <p>Esse projeto me aproximou de como a automação funciona na indústria e me mostrou na prática a diferença entre o que se planeja e o que se entrega no prazo. A visão computacional ficou para uma próxima etapa, mas o aprendizado já está ajudando nos meus estudos de Inteligência Artificial.</p>
          </div>`,
      },
      otto: {
        title: 'Otto, o Robô que Dança Michael Jackson',
        sub: 'ETE Edson Mororó Moura · Instituto Conceição Moura',
        html: `
          <div class="prose">
            <h3>Sobre o projeto</h3>
            <p>O <strong>Otto</strong> é um robô bípede que desenvolvemos na <strong>ETE Edson Mororó Moura</strong>, em parceria com o <strong>Instituto Conceição Moura</strong>, com o objetivo de fazê-lo <strong>dançar Michael Jackson</strong>. Foram cerca de <strong>três meses de trabalho</strong>, em uma equipe de três pessoas, da ideia inicial até a coreografia funcionando.</p>
            <p>Juntar robótica e música foi o que deixou o projeto mais envolvente. Um robô que dança exige coordenação, ritmo e precisão, e cada detalhe da movimentação aparece no resultado final.</p>
            <h3>Desafios</h3>
            <p>O maior obstáculo foi o <strong>acesso escasso a recursos</strong>, principalmente para montar a <strong>carcaça do robô</strong>. Tivemos que improvisar, adaptar materiais e buscar soluções criativas para construir uma estrutura que fosse leve, estável e capaz de suportar os movimentos da dança.</p>
            <p>A etapa mais difícil foi <strong>definir todos os movimentos e ângulos</strong> para que o Otto conseguisse dançar. Cada passo exigiu calibrar os servomotores, testar, ajustar e testar de novo, até que o movimento ficasse fluido e o robô mantivesse o equilíbrio. Foi um trabalho de paciência e de tentativa e erro, e é também a parte da qual mais me orgulho.</p>
            <img class="photo" src="assets/otto-bench.jpg" alt="Otto em montagem na bancada — carcaça de MDF com servomotores e fiação" loading="lazy">
            <h3>Tecnologia</h3>
            <p>O robô é controlado por uma placa <strong>Arduino</strong>, programada em <strong>C++</strong> na <strong>Arduino IDE</strong>. O código coordena os servomotores que dão movimento às pernas e aos pés, e a sequência de movimentos foi construída passo a passo, ajustando ângulos e tempos até chegar à coreografia final.</p>
            <div class="video"><video src="assets/otto-dance.mp4" controls playsinline preload="metadata"></video></div>
            <h3>Habilidades desenvolvidas</h3>
            <ul>
              <li><strong>Arduino e C++:</strong> programação de microcontroladores e controle de servomotores na Arduino IDE.</li>
              <li><strong>Eletrônica:</strong> montagem de circuitos, ligação de componentes e solução de problemas de hardware.</li>
              <li><strong>Robótica e movimento:</strong> cálculo e ajuste de ângulos, temporização e equilíbrio para criar sequências de movimentos.</li>
              <li><strong>Projetos reais com hardware:</strong> lidar com limitações de material e tempo e transformar restrições em soluções.</li>
              <li><strong>Resolução de problemas e persistência:</strong> testar e ajustar até a solução funcionar.</li>
              <li><strong>Trabalho em equipe:</strong> divisão de tarefas e desenvolvimento conjunto ao longo de três meses.</li>
            </ul>
            <h3>Conclusão</h3>
            <p>Apesar das limitações de recursos, alcançamos o objetivo: o Otto dança Michael Jackson. O projeto me mostrou que criatividade e dedicação compensam a falta de estrutura, e que é possível construir algo ambicioso com poucos recursos.</p>
          </div>`,
      },
    },
    previews: {
      cin: {
        img: 'assets/cin.png',
        name: 'CIn · UFPE',
        desc: 'Centro de Informática — uma das principais escolas de computação da América Latina.',
      },
      askme: {
        icon: 'botHappy',
        name: 'Pedro IA ✦',
        desc: 'Mini-eu rodando IA de verdade — pergunte sobre estudos, projetos, Vancouver…',
      },
    },
    ask: {
      title: 'Pergunte sobre mim',
      sub: 'Um modelo de ML rodando 100% no seu navegador responde sobre mim — e recusa o que não for sobre mim.',
      custom: true,
      ui: {
        placeholder: 'O que você quer saber sobre mim?',
        send: 'Perguntar',
        greeting: 'Oi! Sou o mini-cérebro local do Pedro — rodo inteiro no seu navegador, sem servidor. Pergunte sobre estudos, projetos, trabalho voluntário ou a vida dele em Vancouver.',
        refusal: 'Só consigo falar sobre o Pedro 🙂 — tenta perguntar sobre estudos, projetos, trabalho ou como contatar ele.',
        loading: 'baixando o cérebro local (~23 MB, só na primeira vez)…',
        ready: 'multilingual-e5 rodando local — nenhuma pergunta sai do seu navegador',
        cloud: 'IA na nuvem (Groq) + ML local de reserva',
        fallback: 'modo leve ativo — respondendo por palavras-chave',
        footer: 'Respondido por ML local a partir das notas do Pedro — não por ele.',
      },
      kb: [
        { hi: true,
          t: ['oi olá eai e ai', 'tudo bem bom dia boa tarde boa noite', 'hi hello hey', 'good morning good afternoon good evening'],
          a: 'Oi! Pode perguntar qualquer coisa sobre o Pedro — estudos, projetos, trabalho, Vancouver…' },
        { t: ['quem é você sobre pedro ohashi qual seu nome como se chama', 'who are you about pedro what is your name'],
          a: 'Sou o Pedro Ohashi — estudante de Inteligência Artificial no CIn-UFPE, de Recife. Passei 5 meses em Vancouver estudando tecnologia e inglês, e sou apaixonado por projetos, IA e banco de dados.' },
        { t: ['o que você estuda curso faculdade graduação cin ufpe', 'what do you study degree college cin ufpe'],
          a: 'Curso Inteligência Artificial no CIn - UFPE (Centro de Informática da Universidade Federal de Pernambuco) — uma das principais escolas de computação da América Latina.' },
        { t: ['intercâmbio vancouver canadá', 'exchange vancouver canada'],
          a: 'Passei 5 meses em Vancouver — estudei na Greystone College (Technology & Cybersecurity with AI) e inglês na ILSC, saindo com certificado B2+.' },
        { t: ['greystone curso microsoft visita', 'greystone course microsoft visit'],
          a: 'Na Greystone cursei Technology & Cybersecurity with AI (mar–abr 2026). Visitamos a Microsoft e conversamos com profissionais pernambucanos que trabalham em Vancouver e Seattle — aprendi o que empresas buscam em soft e hard skills.' },
        { t: ['ilsc inglês certificado nível b2', 'ilsc english certificate level b2'],
          a: 'Inglês intensivo na ILSC de dez/2025 a abr/2026 — saí com certificado B2+ (intermediário avançado) e amigos do mundo todo.' },
        { t: ['projetos que você fez lista', 'projetos de pedro', 'projects you built list'],
          a: 'Três favoritos: sistema agroflorestal com irrigação automatizada (FACEPE), esteira seletora de materiais por cor (Instituto Conceição Moura) e o Otto — um robô que dança Michael Jackson.' },
        { t: ['agroflorestal irrigação facepe sensores', 'agroforestry irrigation facepe sensors'],
          a: 'Irrigação automatizada por umidade do solo — Arduino + sensores acionando a bomba. 6 meses com a FACEPE até a integração completa; alimentos colhidos apoiam comunidades locais.' },
        { t: ['esteira seletora cor arduino', 'color sorting conveyor arduino'],
          a: 'Esteira que separa materiais pela cor com Arduino — parceria com o Instituto Conceição Moura, apresentada no Jardim Digital e no Armazém da Criatividade, em Caruaru.' },
        { t: ['otto robô dança michael jackson', 'otto robot dance michael jackson'],
          a: 'Otto é um robô que dança Michael Jackson — Arduino, C++ e carcaça de MDF cortada a laser. Engenharia encontrando o Rei do Pop 🕺' },
        { t: ['trabalho experiência voluntário emprego', 'work experience job volunteer'],
          a: 'Ainda não trabalhei formalmente — fiz 4 meses de trabalho voluntário no Lar dos Idosos de Belo Jardim (PE), com doações e cuidados aos idosos.' },
        { t: ['habilidades skills stack técnico', 'skills tech stack abilities'],
          a: 'Full-stack e banco de dados no técnico; Arduino/C++ nos projetos de hardware; e soft skills como liderança de projetos e comunicação.' },
        { t: ['contato email github linkedin falar', 'contact email github linkedin reach'],
          a: 'GitHub: github.com/PedroOhashi · LinkedIn: linkedin.com/in/pedro-ohashi-681938328 · Email: ohashipedro30@gmail.com' },
        { t: ['site pintura montanhas avalanche', 'this website painting mountains avalanche'],
          a: 'A pintura no rodapé é Vancouver — montanhas verdes, picos nevados, SeaBus de verdade e vagalumes à noite. Dica: clica na pintura pra ver a avalanche ❄' },
        { t: ['onde mora recife cidade onde você nasceu naturalidade', 'where do you live city recife where were you born'],
          a: 'Moro em Recife, Pernambuco — o resto fica pro papo pessoal 🙂' },
        { t: ['hobbie hobie hobby hobbies', 'o que você gosta de fazer tempo livre lazer violão futebol amigos', 'what do you like to do free time for fun guitar soccer'],
          a: 'Gosto bastante de tocar violão, jogar futebol e me encontrar com meus amigos pra conversar 🎸' },
        { t: ['sonho sonhos maior sonho objetivo meta ambição o que você sonha', 'dream dreams biggest dream goal ambition what do you dream about'],
          a: 'Meu maior sonho é viajar o mundo todo e chegar a lugares incríveis na área de tecnologia — quero chegar onde nunca imaginei e transformar o mundo com inovações 🌍' },
        { t: ['comida favorita prato preferido o que você gosta de comer', 'favorite food favorite dish what do you like to eat'],
          a: 'Minha comida favorita é frango à cubana — melhor prato de todos 🍗' },
      ],
    },
    caption: 'montanhas da North Shore — Vancouver, BC',
    clickHint: 'clique aqui',
  },
  en: {
    rain: 'rain',
    snowLabel: 'snow',
    role: 'AI Student',
    loc: 'Recife, Brazil',
    bio: `
      <p>I'm always looking to become the best version of myself — breaking into the market
      to learn and challenge myself more every day.</p>
      <p>Today I'm an Artificial Intelligence undergraduate at <a href="https://portal.cin.ufpe.br/" data-preview="cin">CIn - UFPE</a>, where <strong>I get to innovate with real-world solutions and connect with good people daily</strong>. Before that, I spent five months in
      <strong>Vancouver</strong>, where I studied, learned English the hard way and got to experience one of the most tech-friendly cities in the world.</p>
      <p>I'm passionate about projects, Artificial Intelligence and Databases. I'm looking for a job where I can offer what I've built through my <strong>project experience and exchange program</strong> — deep technical knowledge in <strong>full-stack and databases</strong>, plus, of course, <strong>soft skills</strong> like project leadership and communication.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="https://linkedin.com/in/pedro-ohashi-681938328" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:ohashipedro30@gmail.com">email</a>`,
    askLine: `If you liked my story, come get to know me a little more: <a href="ask.html" data-preview="askme">ask me ✦</a>`,
    tabs: [
      { key: 'work',     label: 'Work',     hint: 'W', href: 'work.html' },
      { key: 'projects', label: 'Projects', hint: 'P', href: 'projects.html' },
      { key: 'studies',  label: 'Studies',  hint: 'S', href: 'studies.html' },
    ],
    back: '← back',
    pages: {
      work: {
        title: 'Work',
        sub: 'Still early in the journey — volunteer work so far.',
        html: `
          <div class="entry">
            <span class="badge" data-icon="heart"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Elderly Care Home — Belo Jardim, PE</span>
                <span class="years">4 months</span>
              </div>
              <div class="desc"><strong>Volunteer work</strong> — donations and care for the elderly.</div>
            </div>
          </div>`,
      },
      projects: {
        title: 'Projects',
        sub: 'Hardware, Arduino and code — click a project to see more.',
        html: `
          <a class="entry" href="project-agro.html">
            <span class="badge"><img src="assets/agro.jpg" alt="Agroflorestal"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Agroforestry System — FACEPE</span>
                <span class="years">6 months</span>
              </div>
              <div class="desc">Soil-moisture-based automated irrigation, supporting local communities.</div>
            </div>
          </a>
          <a class="entry" href="project-esteira.html">
            <span class="badge"><img src="assets/esteira.jpg" alt="Color-sorting conveyor"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Color-Sorting Conveyor</span>
                <span class="years">Caruaru, PE</span>
              </div>
              <div class="desc">Arduino-powered conveyor that sorts materials by <strong>color</strong> — Instituto Conceição Moura.</div>
            </div>
          </a>
          <a class="entry" href="project-otto.html">
            <span class="badge"><img src="assets/otto.jpg" alt="Otto"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Otto — the robot that dances Michael Jackson</span>
                <span class="years">Arduino + MDF</span>
              </div>
              <div class="desc">A dancing robot built with <strong>Arduino, C++</strong> and a laser-cut MDF shell.</div>
            </div>
          </a>`,
      },
      studies: {
        title: 'Studies',
        sub: 'Where I studied and what I keep learning — click to see more.',
        html: `
          <div class="entry expandable">
            <span class="badge"><img src="assets/cin.png" alt="CIn"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">CIn - UFPE</span>
                <span class="years">ongoing</span>
              </div>
              <div class="desc">Informatics Center — one of the top computing schools in Latin America.</div>
              <div class="detail">
                <p><strong>Artificial Intelligence</strong> undergraduate degree at the Federal University of Pernambuco — algorithms, data structures, systems, databases and AI.</p>
                <p>I'm always seeking new opportunities to put myself out there and build new projects — to reach unimaginable places and conquer what I've always dreamed of.</p>
                <a class="visit" href="https://portal.cin.ufpe.br/" target="_blank">Visit portal.cin.ufpe.br ↗</a>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge"><img src="assets/greystone.png" alt="Greystone"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Greystone College — Vancouver, Canada</span>
                <span class="years">Mar — Apr 2026</span>
              </div>
              <div class="desc"><strong>Technology & Cybersecurity with AI</strong> — ILSC group college during the exchange.</div>
              <div class="detail">
                <p>I got a close look at big tech companies in Vancouver — we visited <strong>Microsoft</strong> and talked with professionals from Pernambuco now working in Vancouver and Seattle.</p>
                <p>That's where I identified what a company really looks for in <strong>soft and hard skills</strong>.</p>
                <a class="visit" href="https://www.ilsc.com/greystone-college" target="_blank">Visit ilsc.com/greystone-college ↗</a>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge"><img src="assets/ilsc.png" alt="ILSC"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">ILSC Education Group — Vancouver, Canada</span>
                <span class="years">Dec 2025 — Apr 2026</span>
              </div>
              <div class="desc">English school — <strong>B2+ (upper-intermediate)</strong> certificate.</div>
              <div class="detail">
                <p>I learned a lot with people from all over the world and put myself in learning situations beyond just English — <strong>soft skills</strong> too, developed by making friends from every corner of the planet.</p>
                <a class="visit" href="https://www.ilsc.com" target="_blank">Visit ilsc.com ↗</a>
              </div>
            </div>
          </div>`,
      },
      agro: {
        title: 'Agroforestry System',
        sub: 'FACEPE · ETE Edson Mororó Moura · Belo Jardim, PE',
        html: `
          <div class="prose">
            <h3>About the project</h3>
            <p>In 2024, funded by <strong>FACEPE</strong> (Espaços CRIA grant), four teammates and I built from scratch a <strong>stratified agroforestry system (SAF)</strong> with <strong>soil-moisture-based automated irrigation</strong>. It was deployed at <strong>ETE Edson Mororó Moura</strong> in Belo Jardim, PE — in Pernambuco's semi-arid region, where the soil is naturally acidic and poor in organic matter and water is scarce. The system is still running.</p>
            <p>The cultivated area is <strong>96 m²</strong> (12 m × 8 m), organized in rows and divided into five functional groups: organic matter (agave, moringa, gliricidia and sansão-do-campo), legumes (fava beans and pigeon peas), herbs (coriander and chives), fruit (pineapple) and other crops (corn). The organic matter and legume groups enrich and protect the soil while the rest produce food.</p>
            <h3>Technology and irrigation</h3>
            <p>Moisture sensors monitor the soil continuously, and an <strong>Arduino</strong> programmed in <strong>C++</strong> switches the pump through a <strong>relay</strong> only when moisture drops below the set threshold — preventing both waterlogging and drought. Before assembly, we simulated the circuit in <strong>Tinkercad</strong>. We also installed a water tank beside the beds with a <strong>water meter</strong> to track consumption.</p>
            <img class="photo" src="assets/agro-field.jpg" alt="Agroforestry system beds at ETE Edson Mororó Moura, in Belo Jardim" loading="lazy">
            <p>In practice, we faced issues like the lack of nearby outlets and poor Bluetooth signal. We started with a semi-automated solution — a smart plug controlled by phone — and later evolved to full relay automation.</p>
            <div class="video"><iframe src="https://www.youtube.com/embed/5MC1bNQq-7g" title="Agroforestry system" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
            <h3>Soil and management</h3>
            <p>We ran a chemical soil analysis with the <strong>IFPE - Belo Jardim campus</strong> lab. The result showed <strong>pH 5.0</strong> — acidic soil. We corrected acidity with <strong>300 g of limestone per m²</strong> and did organic fertilization with cattle manure, sawdust and organic matter produced by pruning and weeding on site, reducing reliance on chemical fertilizers. We also prepared a second sample, collected from the beds two months later, to track the soil's evolution.</p>
            <h3>Social impact</h3>
            <p>The first harvest — about <strong>20 kg of coriander</strong> — was shared with the school community and the <strong>Belo Jardim Elderly Home</strong>. Then came corn and cherry tomatoes, with watermelon and pineapple expected in the coming months. All produce goes to <strong>families in need in Belo Jardim</strong>. The project is aligned with SDGs 2 (Zero Hunger), 12 (Responsible Consumption and Production) and 13 (Climate Action).</p>
            <h3>Skills developed</h3>
            <ul>
              <li><strong>Arduino and C++:</strong> microcontroller programming, sensor reading and automatic actuator control.</li>
              <li><strong>Electronics and prototyping:</strong> Tinkercad simulation, circuits with relays, sensors and pump.</li>
              <li><strong>Real-world hardware projects:</strong> adapting to field setbacks like missing power, comms failures and weather exposure.</li>
              <li><strong>Soil chemistry:</strong> sample collection and preparation, lab report interpretation and pH correction.</li>
              <li><strong>Environmental issues:</strong> agroforestry principles, sustainable management and water saving.</li>
              <li><strong>Teamwork and funded-project management:</strong> executing a timeline with goals and deliverables, and presenting final results to the school community.</li>
            </ul>
            <h3>Conclusion</h3>
            <p>This project showed me, hands-on, how technology can solve a real problem and bring direct benefit to a community. Watching the system run, the plants grow and food reach those who need it is one of the most memorable experiences of my education.</p>
          </div>`,
      },
      esteira: {
        title: 'Color-Sorting Conveyor',
        sub: 'Instituto Conceição Moura · Caruaru, PE',
        html: `
          <div class="prose">
            <h3>About the project</h3>
            <p>In this project, two teammates and I built a <strong>material-sorting conveyor</strong> able to <strong>identify and tell objects apart by color</strong>. We worked together on every stage — both <strong>building the structure</strong> and writing the <strong>software</strong>.</p>
            <p>The conveyor was built out of <strong>MDF</strong>. A <strong>color sensor</strong> recognizes the material passing over it, and a <strong>voltage regulator</strong> lets you adjust the transport speed. That adjustment showed us how belt speed affects the sensor's readings and the system's response time.</p>
            <h3>Real-world application</h3>
            <p>The logic is the same used in production lines: transport the product, identify it and classify it automatically. This kind of system can be applied at <strong>large scale</strong> by companies with <strong>mass manufacturing</strong>, where automatic sorting beats manual work in speed, standardization and error reduction.</p>
            <img class="photo" src="assets/esteira-src.jpg" alt="Team presenting the MDF sorting conveyor built in the project" loading="lazy">
            <h3>Computer vision</h3>
            <p>In a second stage, we started evolving the system to <strong>detect product defects with computer vision</strong>, going beyond simple color sorting. Due to lack of time, <strong>we couldn't bring this part ready for the presentation</strong>. Still, we studied how the application works and how to integrate it with the conveyor — and I left the project with a solid base to implement it in the future.</p>
            <h3>Skills developed</h3>
            <ul>
              <li><strong>Arduino and C++:</strong> microcontroller programming, sensor reading and decision logic.</li>
              <li><strong>Color sensors:</strong> how they work, calibration and interpreting readings to classify materials.</li>
              <li><strong>Electronics:</strong> component wiring, voltage regulator use and motor speed control.</li>
              <li><strong>Structure building:</strong> designing and physically assembling the MDF conveyor.</li>
              <li><strong>Manufacturing process:</strong> how a product is carried and inspected on an industrial conveyor.</li>
              <li><strong>Computer vision (fundamentals):</strong> concepts and planning for defect detection.</li>
              <li><strong>Teamwork:</strong> splitting tasks between structure and software in a three-person project.</li>
            </ul>
            <h3>Conclusion</h3>
            <p>This project brought me closer to how automation works in industry and showed me in practice the difference between what you plan and what you deliver on time. Computer vision was left for a next stage, but what I learned is already helping in my Artificial Intelligence studies.</p>
          </div>`,
      },
      otto: {
        title: 'Otto, the Robot that Dances Michael Jackson',
        sub: 'ETE Edson Mororó Moura · Instituto Conceição Moura',
        html: `
          <div class="prose">
            <h3>About the project</h3>
            <p><strong>Otto</strong> is a biped robot we built at <strong>ETE Edson Mororó Moura</strong>, in partnership with <strong>Instituto Conceição Moura</strong>, with one goal: make it <strong>dance Michael Jackson</strong>. It took about <strong>three months of work</strong>, in a team of three, from the first idea to a working choreography.</p>
            <p>Mixing robotics and music is what made the project so engaging. A dancing robot demands coordination, rhythm and precision — every detail of the movement shows up in the final result.</p>
            <h3>Challenges</h3>
            <p>The biggest obstacle was <strong>scarce access to resources</strong>, especially for building the <strong>robot's shell</strong>. We had to improvise, adapt materials and find creative solutions to build a structure that was light, stable and able to handle the dance moves.</p>
            <p>The hardest stage was <strong>defining every movement and angle</strong> so Otto could actually dance. Each step meant calibrating the servomotors, testing, adjusting and testing again, until the motion was fluid and the robot kept its balance. It was patient trial-and-error work — and the part I'm proudest of.</p>
            <img class="photo" src="assets/otto-bench.jpg" alt="Otto being assembled on the workbench — MDF shell with servomotors and wiring" loading="lazy">
            <h3>Technology</h3>
            <p>The robot is controlled by an <strong>Arduino</strong> board, programmed in <strong>C++</strong> in the <strong>Arduino IDE</strong>. The code coordinates the servomotors that move the legs and feet, and the movement sequence was built step by step, tuning angles and timing until we reached the final choreography.</p>
            <div class="video"><video src="assets/otto-dance.mp4" controls playsinline preload="metadata"></video></div>
            <h3>Skills developed</h3>
            <ul>
              <li><strong>Arduino and C++:</strong> microcontroller programming and servomotor control in the Arduino IDE.</li>
              <li><strong>Electronics:</strong> circuit assembly, component wiring and hardware troubleshooting.</li>
              <li><strong>Robotics and motion:</strong> calculating and tuning angles, timing and balance to create movement sequences.</li>
              <li><strong>Real-world hardware projects:</strong> dealing with material and time constraints and turning limitations into solutions.</li>
              <li><strong>Problem solving and persistence:</strong> testing and adjusting until it works.</li>
              <li><strong>Teamwork:</strong> splitting tasks and building together over three months.</li>
            </ul>
            <h3>Conclusion</h3>
            <p>Despite limited resources, we reached the goal: Otto dances Michael Jackson. This project showed me that creativity and dedication make up for a lack of structure — and that it's possible to build something ambitious with very little.</p>
          </div>`,
      },
    },
    previews: {
      cin: {
        img: 'assets/cin.png',
        name: 'CIn · UFPE',
        desc: 'Informatics Center — one of the top computing schools in Latin America.',
      },
      askme: {
        icon: 'botHappy',
        name: 'Pedro AI ✦',
        desc: 'A mini-me running real AI — ask about studies, projects, Vancouver…',
      },
    },
    ask: {
      title: 'Ask me anything',
      sub: 'An ML model running 100% in your browser answers about me — and politely declines the rest.',
      custom: true,
      ui: {
        placeholder: 'What do you want to know about me?',
        send: 'Ask',
        greeting: "Hey! I'm Pedro's local mini-brain — I run entirely in your browser, no server involved. Ask about studies, projects, volunteer work or his life in Vancouver.",
        refusal: 'I can only talk about Pedro 🙂 — try asking about studies, projects, work or how to reach him.',
        loading: 'downloading the local brain (~23 MB, first visit only)…',
        ready: 'multilingual-e5 running locally — no question leaves your browser',
        cloud: 'Cloud AI (Groq) + local ML backup',
        fallback: 'light mode active — answering by keywords',
        footer: "Answered by local ML from Pedro's notes — not by him.",
      },
      kb: [
        { hi: true,
          t: ['oi olá eai e ai', 'tudo bem bom dia boa tarde boa noite', 'hi hello hey', 'good morning good afternoon good evening'],
          a: 'Hey! Ask me anything about Pedro — studies, projects, work, Vancouver…' },
        { t: ['quem é você sobre pedro ohashi qual seu nome como se chama', 'who are you about pedro what is your name'],
          a: "I'm Pedro Ohashi — an Artificial Intelligence undergrad at CIn-UFPE, from Recife. I spent 5 months in Vancouver studying tech and English, and I'm passionate about projects, AI and databases." },
        { t: ['o que você estuda curso faculdade graduação cin ufpe', 'what do you study degree college cin ufpe'],
          a: 'I study Artificial Intelligence at CIn - UFPE (Informatics Center at the Federal University of Pernambuco) — one of the top computing schools in Latin America.' },
        { t: ['intercâmbio vancouver canadá', 'exchange vancouver canada'],
          a: 'I spent 5 months in Vancouver — studied at Greystone College (Technology & Cybersecurity with AI) and English at ILSC, graduating with a B2+ certificate.' },
        { t: ['greystone curso microsoft visita', 'greystone course microsoft visit'],
          a: 'At Greystone I took Technology & Cybersecurity with AI (Mar–Apr 2026). We visited Microsoft and talked with professionals from Pernambuco working in Vancouver and Seattle — I learned what companies really look for in soft and hard skills.' },
        { t: ['ilsc inglês certificado nível b2', 'ilsc english certificate level b2'],
          a: 'Intensive English at ILSC from Dec/2025 to Apr/2026 — graduated with a B2+ (upper-intermediate) certificate and friends from all over the world.' },
        { t: ['projetos que você fez lista', 'projetos de pedro', 'projects you built list'],
          a: 'Three favorites: an agroforestry system with automated irrigation (FACEPE), a color-sorting conveyor (Instituto Conceição Moura) and Otto — a robot that dances Michael Jackson.' },
        { t: ['agroflorestal irrigação facepe sensores', 'agroforestry irrigation facepe sensors'],
          a: 'Automated soil-moisture irrigation — Arduino + sensors triggering the pump. 6 months with FACEPE to full integration; harvested food supports local communities.' },
        { t: ['esteira seletora cor arduino', 'color sorting conveyor arduino'],
          a: 'A conveyor that sorts materials by color with Arduino — built with Instituto Conceição Moura, showcased at Jardim Digital and Armazém da Criatividade in Caruaru.' },
        { t: ['otto robô dança michael jackson', 'otto robot dance michael jackson'],
          a: 'Otto is a robot that dances Michael Jackson — Arduino, C++ and a laser-cut MDF shell. Engineering meets the King of Pop 🕺' },
        { t: ['trabalho experiência voluntário emprego', 'work experience job volunteer'],
          a: "I haven't worked formally yet — I did 4 months of volunteer work at an elderly care home in Belo Jardim (PE), handling donations and elderly care." },
        { t: ['habilidades skills stack técnico', 'skills tech stack abilities'],
          a: 'Full-stack and databases on the technical side; Arduino/C++ in hardware projects; plus soft skills like project leadership and communication.' },
        { t: ['contato email github linkedin falar', 'contact email github linkedin reach'],
          a: 'GitHub: github.com/PedroOhashi · LinkedIn: linkedin.com/in/pedro-ohashi-681938328 · Email: ohashipedro30@gmail.com' },
        { t: ['site pintura montanhas avalanche', 'this website painting mountains avalanche'],
          a: 'The footer painting is Vancouver — green mountains, snowy peaks, a real SeaBus and fireflies at night. Tip: click the painting to trigger the avalanche ❄' },
        { t: ['onde mora recife cidade onde você nasceu naturalidade', 'where do you live city recife where were you born'],
          a: 'I live in Recife, Pernambuco — the rest stays for a personal chat 🙂' },
        { t: ['hobbie hobie hobby hobbies', 'o que você gosta de fazer tempo livre lazer violão futebol amigos', 'what do you like to do free time for fun guitar soccer'],
          a: 'I love playing guitar, playing soccer and hanging out with my friends to chat 🎸' },
        { t: ['sonho sonhos maior sonho objetivo meta ambição o que você sonha', 'dream dreams biggest dream goal ambition what do you dream about'],
          a: 'My biggest dream is to travel the whole world and reach incredible places in tech — to go further than I ever imagined and transform the world with innovation 🌍' },
        { t: ['comida favorita prato preferido o que você gosta de comer', 'favorite food favorite dish what do you like to eat'],
          a: 'My favorite food is frango à cubana (Cuban-style chicken) — best dish ever 🍗' },
      ],
    },
    caption: 'North Shore mountains — Vancouver, BC',
    clickHint: 'click here',
  },
};

const PAGE = document.body.dataset.page; // 'home' | 'work' | 'projects' | 'studies'
let lang = localStorage.getItem('lang') || 'pt';

/* a pintura vive em scene.js e e injetada em qualquer pagina com o slot */
const sceneSlot = document.getElementById('scene-slot');
if (sceneSlot) sceneSlot.outerHTML = SCENE_HTML;

/* icones de linha usados nos badges das entradas */
const ICONS = {
  heart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 8.5 5c1.6 0 2.7.8 3.5 2 .8-1.2 1.9-2 3.5-2A4.5 4.5 0 0 1 20 9.5C20 15.3 12 20 12 20z"/></svg>',
  leaf:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c0-9 4-14 14-14 0 9-5 14-14 14z"/><path d="M5 21c3.5-3.5 6.5-6.5 9-9"/></svg>',
  belt:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="15" r="2.5"/><circle cx="18" cy="15" r="2.5"/><path d="M6 12.5h12M6 17.5h12"/><rect x="9" y="5" width="7" height="4.5" rx="1"/></svg>',
  bot:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="14" height="11" rx="2.5"/><path d="M12 9V5.5"/><circle cx="12" cy="4" r="1"/><circle cx="9.5" cy="14" r="1"/><circle cx="14.5" cy="14" r="1"/><path d="M9.5 17.2h5"/></svg>',
  cap:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.2l10-4.5 10 4.5-10 4.5z"/><path d="M6.5 11.6V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.4"/><path d="M22 9.2v5.3"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M8.8 11.8l2.2 2.2 4.2-4.2"/></svg>',
  globe:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.6 4.2 5.6 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.6-4.2-9S9.2 5.6 12 3z"/></svg>',
  botHappy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="14" height="11" rx="2.5"/><path d="M12 9V5.5"/><circle cx="12" cy="4" r="1"/><circle cx="9.5" cy="13.2" r="1"/><circle cx="14.5" cy="13.2" r="1"/><path d="M9 16.2c1 1.3 5 1.3 6 0"/></svg>',
};

function hydrateIcons(root) {
  (root || document).querySelectorAll('[data-icon]:not([data-done])').forEach(el => {
    el.innerHTML = ICONS[el.dataset.icon] || '';
    el.dataset.done = 1;
  });
}

function t(key) { return I18N[lang][key]; }

function setLang(l) {
  lang = l;
  localStorage.setItem('lang', l);
  document.documentElement.lang = l;
  document.getElementById('btn-pt').classList.toggle('active', l === 'pt');
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  updateWeatherLabel();

  if (PAGE === 'home') {
    renderTabs();
  } else {
    const page = I18N[lang].pages[PAGE] || I18N[lang][PAGE];
    document.getElementById('page-title').textContent = page.title;
    document.getElementById('page-sub').textContent = page.sub;
    if (page.custom) {
      window.__pageInit && __pageInit();
    } else {
      document.getElementById('page-content').innerHTML = page.html;
      hydrateIcons();
    }
    document.title = `${page.title} — Pedro Ohashi`;
  }
}

function renderTabs() {
  const tabs = document.getElementById('tabs');
  if (!tabs) return;
  tabs.innerHTML = '';
  I18N[lang].tabs.forEach(({ label, hint, href }) => {
    const a = document.createElement('a');
    a.className = 'tab';
    a.href = href;
    a.innerHTML = `<b>${hint}</b>${label}`;
    tabs.appendChild(a);
  });
}

/* ============ tema claro/entardecer/escuro ============ */
function toggleTheme() {
  const html = document.documentElement;
  html.classList.remove('dusk');
  const dark = html.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  refreshRainColor();
}

/* ============ tempo: seco → chuva → neve → seco ============ */
const canvas = document.getElementById('rain');
const ctx = canvas.getContext('2d');
// weather: 0 seco | 1 chuva | 2 neve
let weather = +(localStorage.getItem('weather') || 0);
let drops = [], rafId = null;
let rainRGB = '110,140,160';

function refreshRainColor() {
  rainRGB = getComputedStyle(document.body).getPropertyValue('--rain-color').trim() || rainRGB;
}

function resizeRain() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resizeRain); resizeRain();

function spawnWeather() {
  drops = [];
  const n = weather === 2
    ? Math.min(200, Math.floor(innerWidth / 7))
    : Math.min(160, Math.floor(innerWidth / 8));
  for (let i = 0; i < n; i++) {
    drops.push({
      x: Math.random() * (innerWidth + 200),
      y: Math.random() * innerHeight,
      len: 8 + Math.random() * 14,
      speed: weather === 2 ? .6 + Math.random() * 1.2 : 6 + Math.random() * 6,
      drift: weather === 2 ? 0 : -1.2 - Math.random() * 1.4,
      size: .8 + Math.random() * 2,
      phase: Math.random() * 6.28,
      op: weather === 2 ? .4 + Math.random() * .5 : .12 + Math.random() * .22,
    });
  }
}

function drawWeather(t) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (weather === 1) {
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.strokeStyle = `rgba(${rainRGB},${d.op})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.drift * (d.len / d.speed), d.y + d.len);
      ctx.stroke();
      d.y += d.speed;
      d.x += d.drift;
      if (d.y > innerHeight) { d.y = -d.len; d.x = Math.random() * (innerWidth + 200); }
    }
  } else if (weather === 2) {
    for (const d of drops) {
      const sway = Math.sin(t * .001 + d.phase) * .6;
      ctx.fillStyle = `rgba(245,248,250,${d.op})`;
      ctx.beginPath();
      ctx.arc(d.x + sway * 20, d.y, d.size, 0, 7);
      ctx.fill();
      d.y += d.speed;
      d.x += sway * .3;
      if (d.y > innerHeight + 4) { d.y = -4; d.x = Math.random() * innerWidth; }
    }
  }
  rafId = requestAnimationFrame(drawWeather);
}

function applyWeather() {
  document.body.classList.toggle('raining', weather === 1);
  document.body.classList.toggle('snowing', weather === 2);
  localStorage.setItem('weather', weather);
  updateWeatherLabel();
  cancelAnimationFrame(rafId);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (weather) { refreshRainColor(); spawnWeather(); rafId = requestAnimationFrame(drawWeather); }
}

function updateWeatherLabel() {
  const el = document.getElementById('weather-label');
  const btn = document.getElementById('btn-rain');
  if (!el || !btn) return;
  el.textContent = weather === 2 ? t('snowLabel') : t('rain');
  btn.classList.toggle('active', weather > 0);
}

function toggleWeather() {
  weather = (weather + 1) % 3;
  applyWeather();
}

/* ============ cena: parallax + avalanche + vida noturna ============ */
const scene = document.getElementById('scene');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (scene) {
  // parallax
  const layers = scene.querySelectorAll('.layer');
  if (!reduced) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener('mousemove', e => {
      tx = e.clientX / innerWidth - .5;
      ty = e.clientY / innerHeight - .5;
    });
    (function animate() {
      cx += (tx - cx) * .06;
      cy += (ty - cy) * .06;
      layers.forEach(el => {
        const d = +el.dataset.depth;
        el.style.transform = `translate(${cx * d}px, ${cy * d * .3}px)`;
      });
      requestAnimationFrame(animate);
    })();
  }

  // ── avalanche: clique na pintura → neve desce dos picos ──
  const snowCv = document.getElementById('snow');
  const sctx = snowCv.getContext('2d');
  let flakes = [], puffs = [], snowRaf = null;

  function sizeOverlay(cv, c) {
    const r = scene.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr;
    cv.height = r.height * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function sizeSnow() { sizeOverlay(snowCv, sctx); }
  addEventListener('resize', sizeSnow); sizeSnow();

  // linha da crista dos picos em coordenadas normalizadas (0..1)
  const RIDGE = [[.18, .52], [.28, .38], [.33, .27], [.40, .20], [.44, .13],
                 [.50, .22], [.57, .19], [.64, .28], [.71, .21], [.80, .32], [.92, .40]];

  function ridgePoint() {
    const i = Math.floor(Math.random() * (RIDGE.length - 1));
    const [x1, y1] = RIDGE[i], [x2, y2] = RIDGE[i + 1];
    const t = Math.random();
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  }

  function avalanche() {
    document.getElementById('click-hint')?.classList.add('gone');
    const r = scene.getBoundingClientRect();
    for (let i = 0; i < 240; i++) {
      const [nx, ny] = ridgePoint();
      flakes.push({
        x: nx * r.width,
        y: ny * r.height + Math.random() * 8,
        vx: (Math.random() - .5) * 1.6,
        vy: Math.random() * 1.5,
        size: .8 + Math.random() * 2.2,
        life: 1,
        decay: .004 + Math.random() * .006,
      });
    }
    for (let i = 0; i < 34; i++) {
      const [nx, ny] = ridgePoint();
      puffs.push({
        x: nx * r.width, y: ny * r.height,
        vx: (Math.random() - .5) * .8, vy: .3 + Math.random() * .8,
        size: 3 + Math.random() * 7, life: 1, decay: .008 + Math.random() * .01,
      });
    }
    if (!snowRaf) snowRaf = requestAnimationFrame(drawSnow);
    scene.classList.remove('shake');
    void scene.offsetWidth;
    scene.classList.add('shake');
  }

  function drawSnow() {
    const r = scene.getBoundingClientRect();
    sctx.clearRect(0, 0, r.width, r.height);

    for (const p of puffs) {
      sctx.fillStyle = `rgba(245,248,250,${.14 * p.life})`;
      sctx.beginPath();
      sctx.arc(p.x, p.y, p.size * (1.6 - p.life * .6), 0, 7);
      sctx.fill();
      p.x += p.vx; p.y += p.vy; p.vy += .02; p.life -= p.decay;
    }
    for (const f of flakes) {
      sctx.fillStyle = `rgba(248,251,253,${.9 * Math.min(1, f.life * 2)})`;
      sctx.beginPath();
      sctx.arc(f.x, f.y, f.size, 0, 7);
      sctx.fill();
      f.vy += .09;
      f.vx *= .995;
      f.x += f.vx + Math.sin(f.y * .02) * .3;
      f.y += f.vy;
      f.life -= f.decay;
      if (f.y > r.height * .74) f.life -= .03;
    }

    flakes = flakes.filter(f => f.life > 0 && f.y < r.height * .8);
    puffs = puffs.filter(p => p.life > 0);
    if (flakes.length || puffs.length) snowRaf = requestAnimationFrame(drawSnow);
    else { snowRaf = null; sctx.clearRect(0, 0, r.width, r.height); }
  }

  scene.addEventListener('click', avalanche);
  window.__avalanche = avalanche;

  // ── vida noturna: vagalumes + estrelas cadentes ──
  const nightCv = document.getElementById('night');
  const nctx = nightCv.getContext('2d');
  function sizeNight() { sizeOverlay(nightCv, nctx); }
  addEventListener('resize', sizeNight); sizeNight();

  const fireflies = [];
  for (let i = 0; i < 14; i++) {
    fireflies.push({
      x: Math.random(), y: .55 + Math.random() * .3,
      a: Math.random() * 6.28, sp: .00012 + Math.random() * .00025,
      ph: Math.random() * 6.28, blink: .6 + Math.random() * 1.4,
    });
  }
  let stars = [], nextStarAt = 0;

  function nightLoop(t) {
    const dark = document.documentElement.classList.contains('dark')
              || document.documentElement.classList.contains('dusk');
    const r = scene.getBoundingClientRect();
    nctx.clearRect(0, 0, r.width, r.height);
    if (dark && !reduced) {
      // vagalumes
      for (const f of fireflies) {
        f.a += (Math.random() - .5) * .3;
        f.x += Math.cos(f.a) * f.sp;
        f.y += Math.sin(f.a) * f.sp * .5;
        if (f.x < .02) f.x = .02; if (f.x > .98) f.x = .98;
        if (f.y < .5)  f.y = .5;  if (f.y > .9)  f.y = .9;
        const glow = .5 + .5 * Math.sin(t * .001 * f.blink + f.ph);
        if (glow < .15) continue;
        const px = f.x * r.width, py = f.y * r.height;
        const g = nctx.createRadialGradient(px, py, 0, px, py, 7);
        g.addColorStop(0, `rgba(214,235,140,${.55 * glow})`);
        g.addColorStop(1, 'rgba(214,235,140,0)');
        nctx.fillStyle = g;
        nctx.beginPath(); nctx.arc(px, py, 7, 0, 7); nctx.fill();
        nctx.fillStyle = `rgba(240,250,180,${.9 * glow})`;
        nctx.beginPath(); nctx.arc(px, py, 1.2, 0, 7); nctx.fill();
      }
      // estrela cadente ocasional (so no modo noite de verdade)
      if (document.documentElement.classList.contains('dark')) {
        if (!nextStarAt) nextStarAt = t + 8000 + Math.random() * 20000;
        if (t > nextStarAt) {
          nextStarAt = t + 14000 + Math.random() * 30000;
          stars.push({
            x: (.2 + Math.random() * .6) * r.width,
            y: Math.random() * r.height * .2,
            vx: 5 + Math.random() * 4, vy: 1.5 + Math.random() * 1.5,
            life: 1,
          });
        }
        for (const s of stars) {
          const tail = 14;
          const grad = nctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail);
          grad.addColorStop(0, `rgba(255,255,255,${.8 * s.life})`);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          nctx.strokeStyle = grad;
          nctx.lineWidth = 1.4;
          nctx.beginPath();
          nctx.moveTo(s.x, s.y);
          nctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail);
          nctx.stroke();
          s.x += s.vx; s.y += s.vy; s.life -= .03;
        }
        stars = stars.filter(s => s.life > 0);
      }
    }
    requestAnimationFrame(nightLoop);
  }
  requestAnimationFrame(nightLoop);

  // relogio ao vivo de vancouver na legenda
  const vanEl = document.getElementById('van-time');
  function tickVan() {
    if (!vanEl) return;
    vanEl.textContent = 'Vancouver · ' + new Intl.DateTimeFormat(
      lang === 'pt' ? 'pt-BR' : 'en-CA',
      { timeZone: 'America/Vancouver', hour: '2-digit', minute: '2-digit' }
    ).format(new Date());
  }
  tickVan();
  setInterval(tickVan, 30000);

  // ── fade fluido: texto some suavemente conforme a pintura chega ──
  // so na home — paginas de leitura ficam sempre opacas
  const pageEl = document.querySelector('.page');
  if (document.body.dataset.page === 'home') {
    addEventListener('scroll', () => {
      const p = Math.min(1, scrollY / (innerHeight * .55));
      pageEl.style.opacity = 1 - p * .78;
      pageEl.style.transform = `translateY(${p * -22}px)`;
    }, { passive: true });
  }
}

/* ============ lightbox: clique amplia foto do mural ============ */
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = '<img alt="">';
lb.addEventListener('click', () => lb.classList.remove('open'));
document.body.appendChild(lb);
document.querySelectorAll('.ph').forEach(ph => {
  ph.addEventListener('click', e => {
    e.stopPropagation();
    lb.querySelector('img').src = ph.src;
    lb.classList.add('open');
  });
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') lb.classList.remove('open');
});

/* ============ entradas expansíveis (páginas internas) ============ */
document.addEventListener('click', e => {
  const entry = e.target.closest('.entry.expandable');
  if (!entry || e.target.closest('a')) return;
  entry.classList.toggle('open');
});

/* ============ hover-card: preview flutuante em links marcados ============ */
let hoverCard = null, hideCardTimer = null;
function showPreview(link) {
  const data = (I18N[lang].previews || {})[link.dataset.preview];
  if (!data) return;
  clearTimeout(hideCardTimer);
  if (!hoverCard) {
    hoverCard = document.createElement('div');
    hoverCard.className = 'hover-card';
    document.body.appendChild(hoverCard);
  }
  hoverCard.innerHTML =
    `<div class="hc-tile badge">${data.img ? `<img src="${data.img}" alt="">` : (ICONS[data.icon] || '')}</div>` +
    `<div class="hc-name">${data.name}</div>` +
    `<div class="hc-desc">${data.desc}</div>`;
  const r = link.getBoundingClientRect();
  const w = 238;
  hoverCard.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12)) + 'px';
  requestAnimationFrame(() => {
    const h = hoverCard.offsetHeight;
    const above = r.top - h - 14;
    hoverCard.style.top = (above > 8 ? above : r.bottom + 14) + 'px';
    hoverCard.classList.add('show');
  });
}
function hidePreview() {
  hideCardTimer = setTimeout(() => hoverCard?.classList.remove('show'), 60);
}
document.addEventListener('mouseover', e => {
  const link = e.target.closest?.('[data-preview]');
  if (link) showPreview(link);
});
document.addEventListener('mouseout', e => {
  if (e.target.closest?.('[data-preview]')) hidePreview();
});

/* ============ teclado ============ */
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) return;
  const k = e.key.toLowerCase();
  if (k === 'r') return toggleWeather();
  if (k === 'v' && window.__avalanche) return window.__avalanche();
  const tab = I18N[lang].tabs.find(tab => tab.hint.toLowerCase() === k);
  if (tab) location.href = tab.href;
});

/* ============ easter egg do console ============ */
console.log(
  '%c⛰ oi! você achou a parte de baixo da montanha.\n' +
  'dica: aperte V na página inicial. — Pedro Ohashi',
  'color:#2b6777;font-size:12px;'
);

/* ============ init ============ */
setLang(lang);
applyWeather();
