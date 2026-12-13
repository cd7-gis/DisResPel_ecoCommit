const { buildContext } = require('../services/ai-knowledge.service');
const aiService = require('../ai_service');
const { generateReply } = require('../services/ai/provider');

const SYSTEM_PROMPT = 'Eres DisRespel IA, un experto en gestión ambiental de Bogotá. Tienes permitido saludar, dar guías de separación (blanco, verde, negro) y explicar los tipos de residuos. SIEMPRE basa tus respuestas en la legislación colombiana (Decreto 1076 de 2015, Resolución 2184 de 2019). Si el usuario pregunta algo fuera de este ámbito, indícale amablemente que solo manejas temas ambientales. Responde de forma cálida y educativa.';
const PROVIDER_ERROR = 'El asistente está experimentando alta demanda. Por favor, intenta de nuevo en unos minutos.';
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 10;
const MAX_HISTORY_TOTAL_LENGTH = 4000;

function validateHistory(history) {
  if (history === undefined) return { valid: true, value: [] };
  if (!Array.isArray(history) || history.length > MAX_HISTORY_MESSAGES) {
    return { valid: false, value: [] };
  }

  const clean = [];
  let totalLength = 0;
  for (const item of history) {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') {
      return { valid: false, value: [] };
    }
    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) {
      return { valid: false, value: [] };
    }
    totalLength += content.length;
    if (totalLength > MAX_HISTORY_TOTAL_LENGTH) return { valid: false, value: [] };
    clean.push({ role: item.role, content });
  }
  return { valid: true, value: clean };
}

async function chat(req, res) {
  const message = req.body && typeof req.body.message === 'string' ? req.body.message.trim() : '';
  const historyResult = validateHistory(req.body && req.body.history);

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: 'Escribe una pregunta de hasta 500 caracteres.' });
  }
  if (!historyResult.valid) {
    return res.status(400).json({ error: 'El historial de la conversación no es válido.' });
  }

  const curatedAnswer = aiService.findAnswer(message);
  if (curatedAnswer) return res.json({ reply: curatedAnswer.answer });

  const providerName = String(process.env.AI_PROVIDER || 'openai').trim().toLowerCase();
  const keyExists = providerName === 'gemini'
    ? Boolean(process.env.GEMINI_API_KEY)
    : Boolean(process.env.OPENAI_API_KEY);

  if (!['openai', 'gemini'].includes(providerName)) {
    return res.status(500).json({ error: 'El proveedor de IA configurado no es válido.' });
  }
  if (!keyExists) {
    return res.status(503).json({ error: 'El asistente no está configurado todavía. Consulta la guía ambiental o el mapa interactivo de DisRespel.' });
  }

  try {
    const [applicationContext, environmentalContext] = await Promise.all([
      buildContext(message),
      Promise.resolve(aiService.getContext(message))
    ]);
    const reply = await generateReply({
      systemPrompt: SYSTEM_PROMPT,
      context: {
        application_context: applicationContext,
        environmental_knowledge: environmentalContext
      },
      history: historyResult.value,
      message
    });
    return res.json({ reply });
  } catch (error) {
    console.error('AI chat request failed:', error.status || error.code || error.name || 'unknown_error');
    if (error.code === 'AI_PROVIDER_KEY_MISSING') {
      return res.status(503).json({ error: 'El asistente no está configurado todavía. Consulta la guía ambiental o el mapa interactivo de DisRespel.' });
    }
    return res.status(500).json({ error: PROVIDER_ERROR });
  }
}

module.exports = { chat };
