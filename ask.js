/* ============================================================
   ASK — ML local respondendo perguntas sobre o Pedro
   ------------------------------------------------------------
   COMO FUNCIONA (resumo):
   1. transformers.js carrega um modelo de embeddings (multilingual-
      e5-small, ~118 MB) DIRETO no navegador — nenhum servidor.
   2. O modelo transforma texto em um vetor de 384 numeros:
      frases com sentido parecido viram vetores "vizinhos".
   3. Cada topico da base de conhecimento (kb, no I18N) vira um
      vetor uma unica vez e fica em cache.
   4. A pergunta vira vetor; a resposta escolhida e a do topico
      com MAIOR similaridade de cosseno (dot product, porque os
      vetores ja sao normalizados).
   5. Se a melhor similaridade ficar abaixo do LIMIAR, a pergunta
      provavelmente nao e sobre o Pedro -> resposta recusada.
   6. Se o modelo nao carregar (offline/edge), um modo leve de
      "saco de palavras" assume — NLP classica, sem rede neural.
   ============================================================ */
(function () {
  // URL do Cloudflare Worker (deploy do worker/ask-worker.js).
  // Enquanto vazio, roda 100% local. Depois do deploy, cole aqui.
  const WORKER_URL = 'https://ask-pedro.ohashipedro30.workers.dev';

  const MODEL_ID = 'Xenova/multilingual-e5-small';   // ~118 MB, multilingue
  // modelos e5 foram treinados com prefixos: "query: " na pergunta,
  // "passage: " nos documentos — melhora bastante a similaridade
  const IS_E5 = MODEL_ID.includes('e5');
  // arquitetura: LEXICO primeiro (deterministico, treinavel via
  // topicos), NEURAL so como resgate pra parafrases sem overlap
  // literal — com corte alto porque o e5 infla os scores
  const THRESHOLD = 0.87;
  const BOW_MIN = 0.34;     // limiar do modo leve (saco de palavras)

  const log = document.getElementById('chat-log');
  const input = document.getElementById('ask-input');
  const sendBtn = document.getElementById('ask-send');
  const statusEl = document.getElementById('chat-status');
  const hintEl = document.getElementById('chat-hint');
  if (!log) return;

  const ui = k => I18N[lang].ask.ui[k];
  const kb = () => I18N[lang].ask.kb;

  function addMsg(who, text, cls) {
    const d = document.createElement('div');
    d.className = 'msg ' + who + (cls ? ' ' + cls : '');
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  /* ---------- embeddings (rede neural local) ---------- */
  let extractor = null;
  const kbVecs = {};               // lang -> [{ e, vs: Float32Array[] }]

  async function vec(text, role) {
    const t = IS_E5 ? `${role}: ${text}` : text;
    const out = await extractor(t, { pooling: 'mean', normalize: true });
    return out.data;               // Float32Array ja normalizada
  }
  // vetores normalizados -> similaridade de cosseno = produto escalar
  const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

  async function embedKB() {
    if (kbVecs[lang]) return;
    kbVecs[lang] = [];
    for (const e of kb()) {
      const vs = [];
      for (const t of e.t) vs.push(await vec(t, 'passage'));
      kbVecs[lang].push({ e, vs });
    }
  }

  async function ensureModel() {
    if (extractor) return;
    try {
      statusEl.textContent = ui('loading');
      const { pipeline } = await import(
        'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
      extractor = await pipeline('feature-extraction', MODEL_ID, { quantized: true });
      await embedKB();
      statusEl.textContent = ui('ready');
    } catch (err) {
      console.warn('ask: modelo indisponivel, usando modo leve', err);
      extractor = null;
      statusEl.textContent = ui('fallback');
    }
  }

  /* ---------- modo leve: bag-of-words (NLP classica) ---------- */
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // palavras de ligacao nao contam como match — senao "me fale sobre X"
  // casa com qualquer topico que tenha "me fale sobre"
  const STOP = new Set(('a o as os um uma uns umas de do da dos das em no na nos nas ' +
    'e ou me te se nos vos que com sem sob sobre ao aos seu sua seus suas voce vc ' +
    'isso esse essa este esta isto fale fala conta conte diga diz ' +
    'pedro ohashi ' +   // o bot e sobre ele — o nome nao discrimina
    'the an and or to of in on for with my your his her its our their ' +
    'do does did are is am was were be been i we he she it they them us you ' +
    'about tell say talk what').split(/\s+/));
  function bowScore(q, t) {
    const qw = new Set(norm(q).split(/\W+/).filter(w => w.length > 1 && !STOP.has(w)));
    const tw = new Set(norm(t).split(/\W+/).filter(w => w.length > 1 && !STOP.has(w)));
    let hit = 0;
    for (const w of qw) if (tw.has(w)) hit++;
    // cosseno entre vetores de frequencia — mesmo conceito, sem rede
    return hit / Math.sqrt((qw.size || 1) * (tw.size || 1));
  }
  /* ---------- resposta ---------- */
  // saudacao e "filler": se ela vence mas a mensagem traz um segundo
  // assunto quase tao forte ("ola, qual seu nome?"), responde o assunto
  const substance = (scored, min) =>
    (scored[0].e.hi && scored[1] && scored[1].s >= min * 0.85) ? scored[1] : scored[0];

  /* ---------- remoto: worker -> Groq (LLM de verdade) ---------- */
  async function remote(q) {
    if (!WORKER_URL) return null;
    try {
      const r = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q, lang }),
      });
      const d = await r.json();
      return d.answer || null;
    } catch { return null; }   // offline/worker fora -> cai pro local
  }

  async function answer(q) {
    const r = await remote(q);
    if (r) return r;
    // 1. lexico primeiro — deterministico e 100% treinavel via `t`
    const scoredB = kb()
      .map(e => ({ e, s: Math.max(...e.t.map(t => bowScore(q, t))) }))
      .sort((a, b) => b.s - a.s);
    const pickB = substance(scoredB, BOW_MIN);
    if (pickB.s >= BOW_MIN) return pickB.e.a;
    // 2. sem overlap literal? neural resgata parafrases distantes
    //    (modelo baixa sob demanda — so quando essa rota e usada)
    await ensureModel();
    if (extractor && kbVecs[lang]) {
      const qv = await vec(q, 'query');
      const scoredN = kbVecs[lang]
        .map(({ e, vs }) => ({ e, s: Math.max(...vs.map(tv => dot(qv, tv))) }))
        .sort((a, b) => b.s - a.s);
      const pickN = substance(scoredN, THRESHOLD);
      if (pickN.s >= THRESHOLD) return pickN.e.a;
    }
    return ui('refusal');
  }

  async function onSend() {
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    addMsg('user', q);
    const typing = addMsg('bot', '…', 'typing');
    try {
      addMsg('bot', await answer(q));
    } catch (e) {
      addMsg('bot', ui('refusal'));
    }
    typing.remove();
  }

  sendBtn.addEventListener('click', onSend);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') onSend(); });

  /* chamada pelo script.js quando a lingua muda (e na 1a vez) */
  window.__pageInit = () => {
    input.placeholder = ui('placeholder');
    sendBtn.textContent = ui('send');
    hintEl.textContent = ui('footer');
    log.innerHTML = '';
    addMsg('bot', ui('greeting'));
    statusEl.textContent = WORKER_URL ? ui('cloud') : ui('ready');
  };
  __pageInit();
})();
