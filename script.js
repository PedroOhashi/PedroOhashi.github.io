/* ============================================================
   EDITE SEUS DADOS AQUI — todos os textos do site vivem nesse
   objeto. Cada chave tem versao pt e en. Os paineis das abas
   aceitam HTML (<strong>, <a href="...">).
   ============================================================ */
const I18N = {
  pt: {
    rain: 'chuva',
    role: 'Engenheiro de Software',
    loc: 'São Paulo, Brasil',
    chapter: 'um capítulo da minha vida → Vancouver, Canadá',
    bio: `
      <p>Todos os dias eu tento virar uma versão melhor de mim — mais ambicioso e mais humilde,
      cercado de gente boa que sabe mais do que eu.</p>
      <p>Hoje sou engenheiro de software na <a href="#">Empresa X</a>, onde <strong>construí
      sistemas que processam milhões de eventos por dia</strong>. Antes disso, passei um ano em
      <strong>Vancouver</strong>, onde estudei, aprendi inglês na marra e descobri que até a
      chuva pode ser bonita.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="#" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:seu@email.com">email</a>`,
    tabs: [
      { key: 'work',     label: 'Trabalho', hint: 'T' },
      { key: 'projects', label: 'Projetos', hint: 'P' },
      { key: 'studies',  label: 'Estudos',  hint: 'E' },
    ],
    panels: {
      work: `
        <div class="entry">
          <span class="years">2024 — hoje</span>
          <div class="title"><a href="#">Empresa X</a> · Engenheiro de Software</div>
          <div class="desc">Descrição curta do que você faz. <strong>Métrica impactante em negrito.</strong></div>
        </div>
        <div class="entry">
          <span class="years">2022 — 2024</span>
          <div class="title"><a href="#">Empresa Y</a> · Desenvolvedor</div>
          <div class="desc">Um projeto do <strong>0 → 1</strong>, ou resultado que você entregou.</div>
        </div>`,
      projects: `
        <div class="entry">
          <div class="title"><a href="#">nome-do-projeto</a></div>
          <div class="desc">Uma linha sobre o que faz e por que é legal.</div>
        </div>
        <div class="entry">
          <div class="title"><a href="#">outro-projeto</a></div>
          <div class="desc">Ferramenta, app ou experimento — <strong>o que ele resolve</strong>.</div>
        </div>`,
      studies: `
        <div class="entry">
          <span class="years">2020 — 2024</span>
          <div class="title"><a href="#">Sua Universidade</a></div>
          <div class="desc">Curso e qualquer destaque — <strong>TCC, prêmio, pesquisa</strong>.</div>
        </div>
        <div class="entry">
          <span class="years">2023</span>
          <div class="title">Intercâmbio — Vancouver, Canadá</div>
          <div class="desc">Escola/programa de intercâmbio. <strong>O ano que mudou tudo.</strong></div>
        </div>`,
    },
    caption: 'skyline visto do Stanley Park',
    footer: 'feito entre São Paulo e Vancouver',
  },
  en: {
    rain: 'rain',
    role: 'Software Engineer',
    loc: 'São Paulo, Brazil',
    chapter: 'a chapter of my life → Vancouver, Canada',
    bio: `
      <p>Every day I try to become a better version of myself — more ambitious and more humble,
      surrounded by good people who know more than me.</p>
      <p>Today I'm a software engineer at <a href="#">Company X</a>, where <strong>I built
      systems processing millions of events a day</strong>. Before that, I spent a year in
      <strong>Vancouver</strong> — where I studied, learned English the hard way and found out
      even the rain can be beautiful.</p>`,
    social: `
      <a href="https://github.com/PedroOhashi" target="_blank">GitHub</a><span>·</span>
      <a href="#" target="_blank">LinkedIn</a><span>·</span>
      <a href="mailto:your@email.com">email</a>`,
    tabs: [
      { key: 'work',     label: 'Work',     hint: 'W' },
      { key: 'projects', label: 'Projects', hint: 'P' },
      { key: 'studies',  label: 'Studies',  hint: 'S' },
    ],
    panels: {
      work: `
        <div class="entry">
          <span class="years">2024 — now</span>
          <div class="title"><a href="#">Company X</a> · Software Engineer</div>
          <div class="desc">Short description of what you do. <strong>Impactful metric in bold.</strong></div>
        </div>
        <div class="entry">
          <span class="years">2022 — 2024</span>
          <div class="title"><a href="#">Company Y</a> · Developer</div>
          <div class="desc">A <strong>0 → 1</strong> product, or an outcome you drove.</div>
        </div>`,
      projects: `
        <div class="entry">
          <div class="title"><a href="#">project-name</a></div>
          <div class="desc">One line on what it does and why it's cool.</div>
        </div>
        <div class="entry">
          <div class="title"><a href="#">another-project</a></div>
          <div class="desc">Tool, app or experiment — <strong>what it solves</strong>.</div>
        </div>`,
      studies: `
        <div class="entry">
          <span class="years">2020 — 2024</span>
          <div class="title"><a href="#">Your University</a></div>
          <div class="desc">Degree and any highlight — <strong>thesis, award, research</strong>.</div>
        </div>
        <div class="entry">
          <span class="years">2023</span>
          <div class="title">Exchange year — Vancouver, Canada</div>
          <div class="desc">School/exchange program. <strong>The year that changed everything.</strong></div>
        </div>`,
    },
    caption: 'skyline seen from Stanley Park',
    footer: 'made between São Paulo and Vancouver',
  },
};

let lang = 'pt';
let activeTab = 'work';

function t(key) { return I18N[lang][key]; }

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.getElementById('btn-pt').classList.toggle('active', l === 'pt');
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  renderTabs();
  showTab(activeTab);
}

function renderTabs() {
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = '';
  I18N[lang].tabs.forEach(({ key, label, hint }) => {
    const b = document.createElement('button');
    b.className = 'tab' + (key === activeTab ? ' active' : '');
    b.dataset.tab = key;
    b.innerHTML = `<b>${hint}</b>${label}`;
    b.onclick = () => showTab(key);
    tabs.appendChild(b);
  });
}

function showTab(key) {
  activeTab = key;
  document.querySelectorAll('.tab').forEach(el =>
    el.classList.toggle('active', el.dataset.tab === key));
  const panel = document.getElementById('panel');
  panel.classList.remove('active');
  requestAnimationFrame(() => {
    panel.innerHTML = I18N[lang].panels[key];
    panel.classList.add('active');
  });
}

/* ============ tema claro/escuro ============ */
function toggleTheme() {
  const html = document.documentElement;
  const dark = html.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  refreshRainColor();
}

/* ============ chuva ============ */
const canvas = document.getElementById('rain');
const ctx = canvas.getContext('2d');
let drops = [], raining = false, rafId = null;
let rainRGB = '110,140,160';

function refreshRainColor() {
  rainRGB = getComputedStyle(document.body).getPropertyValue('--rain-color').trim() || rainRGB;
}

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize); resize();

function spawnDrops() {
  drops = [];
  const n = Math.min(160, Math.floor(innerWidth / 8));
  for (let i = 0; i < n; i++) {
    drops.push({
      x: Math.random() * (innerWidth + 200),
      y: Math.random() * innerHeight,
      len: 8 + Math.random() * 14,
      speed: 6 + Math.random() * 6,
      drift: -1.2 - Math.random() * 1.4,
      op: .12 + Math.random() * .22,
    });
  }
}

function drawRain() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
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
  rafId = requestAnimationFrame(drawRain);
}

function toggleRain() {
  raining = !raining;
  document.body.classList.toggle('raining', raining);
  if (raining) { refreshRainColor(); spawnDrops(); drawRain(); }
  else { cancelAnimationFrame(rafId); ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ============ parallax ============ */
const layers = document.querySelectorAll('.layer');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

/* ============ teclado ============ */
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) return;
  const k = e.key.toLowerCase();
  if (k === 'r') return toggleRain();
  const tab = I18N[lang].tabs.find(tab => tab.hint.toLowerCase() === k);
  if (tab) showTab(tab.key);
});

/* ============ init ============ */
setLang('pt');
