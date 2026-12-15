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
      <p>Sempre estou buscando me tornar a melhor versão de mim mesmo e buscando me inserir no mercado com o intuito de aprender e me desafiar cada vez mais.</p>
      <p>Hoje sou estudante de Inteligência Artificial no <a href="https://portal.cin.ufpe.br/" data-preview="cin">CIn - UFPE</a>, onde <strong>posso inovar com soluções para o mercado e me conectar com pessoas boas todos os dias</strong>. Antes disso, passei cinco meses em
      <strong>Vancouver</strong>, onde estudei, aprendi inglês na marra e pude conhecer uma das cidades que mais acolhem empresas de tecnologia do mundo.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="https://linkedin.com/in/pedro-ohashi-681938328" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:ohashipedro30@gmail.com">email</a>`,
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
          <div class="entry expandable">
            <span class="badge" data-icon="leaf"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Sistema Agroflorestal — FACEPE</span>
                <span class="years">6 meses</span>
              </div>
              <div class="desc">Irrigação automatizada por umidade do solo, apoiando comunidades locais.</div>
              <div class="detail">
                <p>Projeto realizado em parceria com a <strong>FACEPE</strong>, que financiou e auxiliou todo o desenvolvimento. Sensores de umidade do solo acionam a bomba d'água e desligam automaticamente ao atingir o nível ideal — <strong>6 meses</strong> até a integração completa numa grande área, com os primeiros alimentos colhidos já apoiando comunidades locais.</p>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge" data-icon="belt"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Esteira Seletora de Materiais</span>
                <span class="years">Caruaru, PE</span>
              </div>
              <div class="desc">Esteira com Arduino que separa materiais pela <strong>cor</strong> — Instituto Conceição Moura.</div>
              <div class="detail">
                <p>Desenvolvida em parceria com o <strong>Instituto Conceição Moura</strong> e apresentada no <strong>Jardim Digital</strong> e no <strong>Armazém da Criatividade</strong>, em Caruaru–PE.</p>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge" data-icon="bot"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Otto — o robô que dança Michael Jackson</span>
                <span class="years">Arduino + MDF</span>
              </div>
              <div class="desc">Robô dançante feito com <strong>Arduino, C++</strong> e carcaça de MDF cortada a laser.</div>
              <div class="detail">
                <p>Quando a engenharia encontra o Rei do Pop: um robô Otto que dança Michael Jackson. Programação em C++, carcaça modelada e cortada a laser em MDF — robótica aplicada na prática, com bastante diversão no caminho.</p>
              </div>
            </div>
          </div>`,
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
    },
    previews: {
      cin: {
        img: 'assets/cin.png',
        name: 'CIn · UFPE',
        desc: 'Centro de Informática — uma das principais escolas de computação da América Latina.',
      },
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
      <strong>Vancouver</strong>, where I studied, learned English the hard way and got to experience one of the most tech-friendly cities in the world.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="https://linkedin.com/in/pedro-ohashi-681938328" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:ohashipedro30@gmail.com">email</a>`,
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
          <div class="entry expandable">
            <span class="badge" data-icon="leaf"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Agroforestry System — FACEPE</span>
                <span class="years">6 months</span>
              </div>
              <div class="desc">Soil-moisture-based automated irrigation, supporting local communities.</div>
              <div class="detail">
                <p>A project carried out in partnership with <strong>FACEPE</strong>, which funded and supported the whole build. Soil-moisture sensors trigger the water pump and shut it off automatically once the ideal level is reached — <strong>6 months</strong> to full integration across a large area, with the first harvests already supporting local communities.</p>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge" data-icon="belt"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Color-Sorting Conveyor</span>
                <span class="years">Caruaru, PE</span>
              </div>
              <div class="desc">Arduino-powered conveyor that sorts materials by <strong>color</strong> — Instituto Conceição Moura.</div>
              <div class="detail">
                <p>Built in partnership with <strong>Instituto Conceição Moura</strong> and showcased at <strong>Jardim Digital</strong> and <strong>Armazém da Criatividade</strong> in Caruaru, PE.</p>
              </div>
            </div>
          </div>
          <div class="entry expandable">
            <span class="badge" data-icon="bot"></span>
            <div class="entry-main">
              <div class="entry-head">
                <span class="title">Otto — the robot that dances Michael Jackson</span>
                <span class="years">Arduino + MDF</span>
              </div>
              <div class="desc">A dancing robot built with <strong>Arduino, C++</strong> and a laser-cut MDF shell.</div>
              <div class="detail">
                <p>When engineering meets the King of Pop: an Otto robot dancing Michael Jackson. C++ programming, MDF shell designed and laser-cut — hands-on robotics with plenty of fun along the way.</p>
              </div>
            </div>
          </div>`,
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
    },
    previews: {
      cin: {
        img: 'assets/cin.png',
        name: 'CIn · UFPE',
        desc: 'Informatics Center — one of the top computing schools in Latin America.',
      },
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
    const page = I18N[lang].pages[PAGE];
    document.getElementById('page-title').textContent = page.title;
    document.getElementById('page-sub').textContent = page.sub;
    document.getElementById('page-content').innerHTML = page.html;
    hydrateIcons();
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

/* ── som de chuva gerado por codigo (WebAudio, sem arquivo) ── */
let actx = null, rainGain = null, rainSrc = null;
function rainSound(on) {
  try {
    if (on) {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const len = actx.sampleRate * 2;
      const buf = actx.createBuffer(1, len, actx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {           // brown noise
        const w = Math.random() * 2 - 1;
        last = (last + .02 * w) / 1.02;
        data[i] = last * 3.5;
      }
      rainSrc = actx.createBufferSource();
      rainSrc.buffer = buf; rainSrc.loop = true;
      const filt = actx.createBiquadFilter();
      filt.type = 'lowpass'; filt.frequency.value = 900;
      rainGain = actx.createGain();
      rainGain.gain.value = 0;
      rainSrc.connect(filt).connect(rainGain).connect(actx.destination);
      rainSrc.start();
      rainGain.gain.linearRampToValueAtTime(.05, actx.currentTime + 1.5);
    } else if (rainGain) {
      rainGain.gain.linearRampToValueAtTime(0, actx.currentTime + 1);
      const src = rainSrc; rainSrc = null;
      setTimeout(() => { try { src.stop(); } catch (e) {} }, 1200);
    }
  } catch (e) { /* audio indisponivel — segue a vida */ }
}

function applyWeather() {
  document.body.classList.toggle('raining', weather === 1);
  document.body.classList.toggle('snowing', weather === 2);
  localStorage.setItem('weather', weather);
  updateWeatherLabel();
  cancelAnimationFrame(rafId);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (weather) { refreshRainColor(); spawnWeather(); rafId = requestAnimationFrame(drawWeather); }
  rainSound(weather === 1);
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
  const pageEl = document.querySelector('.page');
  addEventListener('scroll', () => {
    const p = Math.min(1, scrollY / (innerHeight * .55));
    pageEl.style.opacity = 1 - p * .78;
    pageEl.style.transform = `translateY(${p * -22}px)`;
  }, { passive: true });
}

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
