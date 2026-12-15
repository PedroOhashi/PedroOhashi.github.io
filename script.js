/* ============================================================
   EDITE SEUS DADOS AQUI — todos os textos do site vivem nesse
   objeto. Cada chave tem versao pt e en. Os blocos `html`
   aceitam tags (<strong>, <a href="...">, <ul class="points">).
   ============================================================ */
const I18N = {
  pt: {
    rain: 'chuva',
    snowLabel: 'neve',
    role: 'Engenheiro de Software',
    loc: 'São Paulo, Brasil',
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
    clickHint: 'clique aqui',
  },
  en: {
    rain: 'rain',
    snowLabel: 'snow',
    role: 'Software Engineer',
    loc: 'São Paulo, Brazil',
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
    clickHint: 'click here',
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
  updateWeatherLabel();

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
    // esconde a dica ate o fim da visita — volta na proxima
    document.getElementById('click-hint')?.classList.add('gone');
    sessionStorage.setItem('seenAv', '1');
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
  if (sessionStorage.getItem('seenAv') === '1') {
    document.getElementById('click-hint')?.classList.add('gone');
  }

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
