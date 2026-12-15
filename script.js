/* ============================================================
   EDITE SEUS DADOS AQUI — todos os textos do site vivem nesse
   objeto. Cada chave tem versao pt e en. Os blocos `html`
   aceitam tags (<strong>, <a href="...">, <ul class="points">).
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
      { key: 'work',     label: 'Trabalho', hint: 'T', href: 'work.html' },
      { key: 'projects', label: 'Projetos', hint: 'P', href: 'projects.html' },
      { key: 'studies',  label: 'Estudos',  hint: 'E', href: 'studies.html' },
    ],
    back: '← voltar',
    pages: {
      work: {
        title: 'Trabalho',
        html: `
          <div class="entry">
            <span class="years">2024 — hoje</span>
            <div class="title"><a href="#">Empresa X</a> · Engenheiro de Software</div>
            <div class="desc">Contexto do time e do produto em uma linha.</div>
            <ul class="points">
              <li>Resultado ou sistema importante que você construiu — <strong>métrica em negrito</strong></li>
              <li>Decisão técnica relevante que você liderou</li>
              <li>Impacto no negócio ou no time</li>
            </ul>
          </div>
          <div class="entry">
            <span class="years">2022 — 2024</span>
            <div class="title"><a href="#">Empresa Y</a> · Desenvolvedor</div>
            <div class="desc">Um projeto do <strong>0 → 1</strong>, squad que você liderou.</div>
            <ul class="points">
              <li>O que era o produto e o que você entregou</li>
              <li>Resultado — <strong>R$, usuários, tempo economizado</strong></li>
            </ul>
          </div>`,
      },
      projects: {
        title: 'Projetos',
        html: `
          <div class="entry">
            <div class="title"><a href="#">nome-do-projeto</a></div>
            <div class="desc">Uma linha sobre o que faz e por que é legal.</div>
            <ul class="points">
              <li>Stack ou decisão técnica interessante</li>
              <li>O que aprendeu ou o resultado</li>
            </ul>
          </div>
          <div class="entry">
            <div class="title"><a href="#">outro-projeto</a></div>
            <div class="desc">Ferramenta, app ou experimento — <strong>o que ele resolve</strong>.</div>
          </div>`,
      },
      studies: {
        title: 'Estudos',
        html: `
          <div class="entry">
            <span class="years">2020 — 2024</span>
            <div class="title"><a href="#">Sua Universidade</a></div>
            <div class="desc">Curso e contexto.</div>
            <ul class="points">
              <li>TCC, prêmio ou iniciação científica — <strong>destaque</strong></li>
            </ul>
          </div>
          <div class="entry">
            <span class="years">2023</span>
            <div class="title">Intercâmbio — Vancouver, Canadá</div>
            <div class="desc">Escola ou programa de intercâmbio.</div>
            <ul class="points">
              <li>O que estudou e o que viveu — <strong>o ano que mudou tudo</strong></li>
            </ul>
          </div>`,
      },
    },
    caption: 'montanhas da North Shore — Vancouver, BC',
    captionHint: 'clique na pintura',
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
      { key: 'work',     label: 'Work',     hint: 'W', href: 'work.html' },
      { key: 'projects', label: 'Projects', hint: 'P', href: 'projects.html' },
      { key: 'studies',  label: 'Studies',  hint: 'S', href: 'studies.html' },
    ],
    back: '← back',
    pages: {
      work: {
        title: 'Work',
        html: `
          <div class="entry">
            <span class="years">2024 — now</span>
            <div class="title"><a href="#">Company X</a> · Software Engineer</div>
            <div class="desc">One line of team and product context.</div>
            <ul class="points">
              <li>Key system or result you built — <strong>metric in bold</strong></li>
              <li>A relevant technical decision you led</li>
              <li>Impact on the business or the team</li>
            </ul>
          </div>
          <div class="entry">
            <span class="years">2022 — 2024</span>
            <div class="title"><a href="#">Company Y</a> · Developer</div>
            <div class="desc">A <strong>0 → 1</strong> product, a squad you led.</div>
            <ul class="points">
              <li>What the product was and what you shipped</li>
              <li>Outcome — <strong>revenue, users, time saved</strong></li>
            </ul>
          </div>`,
      },
      projects: {
        title: 'Projects',
        html: `
          <div class="entry">
            <div class="title"><a href="#">project-name</a></div>
            <div class="desc">One line on what it does and why it's cool.</div>
            <ul class="points">
              <li>Stack or interesting technical decision</li>
              <li>What you learned or the outcome</li>
            </ul>
          </div>
          <div class="entry">
            <div class="title"><a href="#">another-project</a></div>
            <div class="desc">Tool, app or experiment — <strong>what it solves</strong>.</div>
          </div>`,
      },
      studies: {
        title: 'Studies',
        html: `
          <div class="entry">
            <span class="years">2020 — 2024</span>
            <div class="title"><a href="#">Your University</a></div>
            <div class="desc">Degree and context.</div>
            <ul class="points">
              <li>Thesis, award or research — <strong>highlight</strong></li>
            </ul>
          </div>
          <div class="entry">
            <span class="years">2023</span>
            <div class="title">Exchange year — Vancouver, Canada</div>
            <div class="desc">School or exchange program.</div>
            <ul class="points">
              <li>What you studied and lived — <strong>the year that changed everything</strong></li>
            </ul>
          </div>`,
      },
    },
    caption: 'North Shore mountains — Vancouver, BC',
    captionHint: 'click the painting',
  },
};

const PAGE = document.body.dataset.page; // 'home' | 'work' | 'projects' | 'studies'
let lang = localStorage.getItem('lang') || 'pt';

function t(key) { return I18N[lang][key]; }

function setLang(l) {
  lang = l;
  localStorage.setItem('lang', l);
  document.documentElement.lang = l;
  document.getElementById('btn-pt').classList.toggle('active', l === 'pt');
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));

  if (PAGE === 'home') {
    renderTabs();
  } else {
    const page = I18N[lang].pages[PAGE];
    document.getElementById('page-title').textContent = page.title;
    document.getElementById('page-content').innerHTML = page.html;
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

function resizeRain() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resizeRain); resizeRain();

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

function setRain(on) {
  raining = on;
  document.body.classList.toggle('raining', on);
  localStorage.setItem('raining', on ? '1' : '0');
  if (on) { refreshRainColor(); spawnDrops(); drawRain(); }
  else { cancelAnimationFrame(rafId); ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

function toggleRain() { setRain(!raining); }

/* ============ cena: parallax + avalanche ============ */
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

  function sizeSnow() {
    const r = scene.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    snowCv.width = r.width * dpr;
    snowCv.height = r.height * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener('resize', sizeSnow); sizeSnow();

  // linha da crista dos picos em coordenadas normalizadas (0..1)
  const RIDGE = [[.18, .52], [.28, .38], [.33, .27], [.40, .20], [.44, .13],
                 [.50, .22], [.57, .19], [.64, .28], [.71, .21], [.80, .32], [.92, .40]];

  function ridgePoint() {
    // ponto aleatorio ao longo da polilinha da crista
    const i = Math.floor(Math.random() * (RIDGE.length - 1));
    const [x1, y1] = RIDGE[i], [x2, y2] = RIDGE[i + 1];
    const t = Math.random();
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  }

  function avalanche() {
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
    // tremorzinho da montanha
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
      f.vy += .09;          // gravidade
      f.vx *= .995;
      f.x += f.vx + Math.sin(f.y * .02) * .3;
      f.y += f.vy;
      f.life -= f.decay;
      if (f.y > r.height * .74) f.life -= .03; // derrete na agua
    }

    flakes = flakes.filter(f => f.life > 0 && f.y < r.height * .8);
    puffs = puffs.filter(p => p.life > 0);
    if (flakes.length || puffs.length) snowRaf = requestAnimationFrame(drawSnow);
    else { snowRaf = null; sctx.clearRect(0, 0, r.width, r.height); }
  }

  scene.addEventListener('click', avalanche);
}

/* ============ teclado ============ */
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) return;
  const k = e.key.toLowerCase();
  if (k === 'r') return toggleRain();
  const tab = I18N[lang].tabs.find(tab => tab.hint.toLowerCase() === k);
  if (tab) location.href = tab.href;
});

/* ============ init ============ */
setLang(lang);
if (localStorage.getItem('raining') === '1') setRain(true);
