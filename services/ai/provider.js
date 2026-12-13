const openaiProvider = require('./providers/openai.provider');
const geminiProvider = require('./providers/gemini.provider');

function selectedProvider() {
  const provider = String(process.env.AI_PROVIDER || 'openai').trim().toLowerCase();
  if (provider === 'openai') return openaiProvider;
  if (provider === 'gemini') return geminiProvider;
  throw new Error('AI_PROVIDER debe ser openai o gemini.');
}

function getModel() {
  if (process.env.AI_MODEL) return process.env.AI_MODEL;
  const provider = String(process.env.AI_PROVIDER || 'gemini').trim().toLowerCase();
  return provider === 'gemini' ? 'gemini-3.5-flash-lite' : (process.env.OPENAI_MODEL || 'gpt-4o-mini');
}

function isConfigured(providerName) {
  if (providerName === 'gemini') return Boolean(process.env.GEMINI_API_KEY);
  return Boolean(process.env.OPENAI_API_KEY);
}

async function generateReply({ systemPrompt, context, history, message }) {
  const provider = selectedProvider();
  const providerName = String(process.env.AI_PROVIDER || 'openai').trim().toLowerCase();
  if (!isConfigured(providerName)) {
    const err = new Error('AI_PROVIDER_KEY_MISSING');
    err.code = 'AI_PROVIDER_KEY_MISSING';
    throw err;
  }
  return provider.generate({
    apiKey: providerName === 'gemini' ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY,
    model: getModel(),
    systemPrompt,
    context,
    history,
    message
  });
}

module.exports = { generateReply };
