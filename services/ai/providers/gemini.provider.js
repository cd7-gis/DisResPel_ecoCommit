const { GoogleGenAI } = require('@google/genai');

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_OUTPUT_TOKENS = 320;

async function generate({ apiKey, model, systemPrompt, context, history, message }) {
  if (!apiKey) {
    const error = new Error('GEMINI_API_KEY is not configured.');
    error.code = 'AI_PROVIDER_KEY_MISSING';
    throw error;
  }

  const client = new GoogleGenAI({ apiKey });
  const systemInstruction = [
    systemPrompt,
    '',
    'Contexto adicional de la aplicación para esta consulta (los puntos que aparecen aquí son ficticios y no verificados):',
    JSON.stringify(context),
    '',
    'Usa únicamente el contexto proporcionado. No inventes instrucciones, direcciones, horarios ni datos legales. Si la información no está en el contexto, dilo y sugiere revisar EcoTips.'
  ].join('\n');

  const contents = history.map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.content }]
  }));
  contents.push({ role: 'user', parts: [{ text: message }] });

  const response = await client.models.generateContent({
    model: model || process.env.AI_MODEL || DEFAULT_MODEL,
    contents,
    config: {
      systemInstruction,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      temperature: 0.25
    }
  });

  const reply = String(response.text || '').trim();
  if (!reply) throw new Error('AI_EMPTY_RESPONSE');
  return reply;
}

module.exports = { generate };
