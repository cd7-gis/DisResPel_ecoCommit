const OpenAI = require('openai');

const SYSTEM_PROMPT = 'Eres el asistente virtual de DisRespel Bogotá. Tu única función es responder dudas sobre cómo preparar y dónde disponer de residuos peligrosos (aceite, pilas, medicamentos, bombillas, químicos, pinturas) en Bogotá, Soacha y Chía. Responde de forma breve, clara y segura. Si no sabes algo, indica que el usuario consulte la guía principal.';
const MAX_MESSAGE_LENGTH = 1000;
const fallbackReply = 'No pude responder en este momento. Consulta la guía principal de DisRespel e inténtalo de nuevo más tarde.';

async function chat(req, res) {
  const message = req.body && typeof req.body.message === 'string' ? req.body.message.trim() : '';

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ reply: 'Escribe una pregunta de hasta 1.000 caracteres.' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ reply: 'El asistente IA no está configurado todavía. Consulta la guía principal de DisRespel.' });
  }

  try {
    const client = new OpenAI({ apiKey, timeout: 20000, maxRetries: 1 });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      instructions: SYSTEM_PROMPT,
      input: message,
      max_output_tokens: 220,
      store: false
    });
    const reply = typeof response.output_text === 'string' ? response.output_text.trim() : '';
    return res.json({ reply: reply || fallbackReply });
  } catch (error) {
    console.error('OpenAI chat request failed:', error.status || error.name || 'unknown_error');
    return res.status(502).json({ reply: fallbackReply });
  }
}

module.exports = { chat };
