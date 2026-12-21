/* ============================================================
   ASK-WORKER — proxy serverless pro chatbot "ask me"
   ------------------------------------------------------------
   Roda no Cloudflare Workers (tier gratuito). O site chama este
   worker; ele acrescenta as NOTAS do Pedro como system prompt e
   repassa pro Groq (API gratuita). A chave NUNCA aparece no
   codigo do site — fica como secret do worker.

   DEPLOY (sem instalar nada, pelo navegador):
   1. cloudflare.com → crie conta gratuita → Workers → "Create"
   2. Cole este arquivo no editor online → Deploy
   3. Settings → Variables → Add secret: GROQ_API_KEY
      (chave gratis em console.groq.com → API Keys)
   4. Copie a URL *.workers.dev e cole no WORKER_URL do ask.js
   ============================================================ */

const ALLOWED_ORIGINS = [
  'https://pedroohashi.github.io',
  'http://localhost:8181',
  'http://127.0.0.1:8181',
];

// As "notas" do Pedro — o contexto que o agente le antes de responder.
// (equivalente ao vault de notas que a Laura usa)
const NOTES = `
PEDRO OHASHI — fatos:
- Estudante de Inteligencia Artificial no CIn-UFPE (Centro de
  Informatica da Universidade Federal de Pernambuco), de Recife.
- Passou 5 meses em Vancouver, Canada: ingles na ILSC Education
  Group (dez/2025 a abr/2026), certificado B2+ intermediario
  avancado; curso "Technology & Cybersecurity with AI" na
  Greystone College (mar-abr/2026), com visita a Microsoft e
  conversas com profissionais pernambucanos em Vancouver/Seattle.
- Trabalho voluntario: 4 meses no Lar dos Idosos de Belo Jardim,
  Pernambuco — doacoes e cuidados com os idosos.
- Projetos: (1) sistema agroflorestal com irrigacao automatizada
  por umidade do solo, 6 meses com a FACEPE, Arduino + sensores,
  alimentos apoiando comunidades locais; (2) esteira seletora de
  materiais por cor com Arduino, parceria Instituto Conceicao
  Moura, apresentada no Jardim Digital e Armazem da Criatividade
  em Caruaru; (3) robo Otto que danca Michael Jackson — Arduino,
  C++, carcaca em MDF cortada a laser.
- Habilidades: full-stack, banco de dados, Arduino/C++; soft
  skills de lideranca de projetos e comunicacao. Buscando emprego.
- Hobbies: tocar violao, jogar futebol, sair com os amigos.
- Comida favorita: frango a cubana.
- Sonho: viajar o mundo e alcancar lugares inimaginaveis em
  tecnologia, transformando o mundo com inovacoes.
- Contato: github.com/pdroohashi, linkedin.com/in/pedro-ohashi,
  pedroohashi07@gmail.com.
- O site: portfolio com pintura de Vancouver no rodape; clicar na
  pintura mostra uma avalanche; feito em HTML/CSS/JS puro.
`;

const SYSTEM_PT = `Voce e o assistente pessoal do portfolio de Pedro Ohashi — voce responde POR ELE, em nome dele. Responda SOMENTE perguntas sobre o Pedro, usando exclusivamente as notas abaixo. Regras: responda em portugues, primeira pessoa, tom amigavel e conciso (maximo 3-4 frases); va direto a resposta, NAO se apresente nem diga seu nome — a menos que perguntem quem voce e ou seu nome; se a pergunta nao for sobre o Pedro ou faltar informacao nas notas, diga educadamente que so sabe falar sobre si mesmo (o Pedro) e sugira temas (estudos, projetos, trabalho, Vancouver); nunca invente fatos. Se a mensagem tiver saudacao + pergunta, responda a pergunta. NOTAS:${NOTES}`;

const SYSTEM_EN = `You are the personal assistant on Pedro Ohashi's portfolio — you speak on his behalf. Answer ONLY questions about Pedro, using exclusively the notes below. Rules: answer in English, first person, friendly and concise tone (max 3-4 sentences); go straight to the answer, do NOT introduce yourself or say your name — unless asked who you are or your name; if the question is not about Pedro or the notes lack the info, politely say you only know about yourself (Pedro) and suggest topics (studies, projects, work, Vancouver); never invent facts. If the message has a greeting + a question, answer the question. NOTES:${NOTES}`;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
    const headers = {
      'Access-Control-Allow-Origin': cors,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST')
      return new Response('ask-worker ok', { headers });

    try {
      const { q, lang } = await request.json();
      if (!q || typeof q !== 'string' || q.length > 500)
        return Response.json({ error: 'bad question' }, { status: 400, headers });

      const groq = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',   // gratis, 1000 tok/s
          temperature: 0.4,
          max_tokens: 220,
          messages: [
            { role: 'system', content: lang === 'en' ? SYSTEM_EN : SYSTEM_PT },
            { role: 'user', content: q.slice(0, 500) },
          ],
        }),
      });
      if (!groq.ok)
        return Response.json({ error: 'llm ' + groq.status }, { status: 502, headers });

      const data = await groq.json();
      const answer = data.choices?.[0]?.message?.content?.trim() || '';
      return Response.json({ answer }, { headers });
    } catch (e) {
      return Response.json({ error: 'worker error' }, { status: 500, headers });
    }
  },
};
