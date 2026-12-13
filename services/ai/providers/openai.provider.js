const OpenAI = require('openai');

async function generate({ apiKey, model, systemPrompt, context, history, message }) {
  const client = new OpenAI({ apiKey, timeout: 20000, maxRetries: 1 });
  const instructions = [
    systemPrompt,
    '',
    'Contexto local de referencia recuperado de la base de conocimiento de DisResPel:',
    JSON.stringify(context),
    'Usa este contenido como fuente de referencia; no inventes instrucciones, legislación, puntos de recepción ni vigencia normativa.',
    'Los puntos del catálogo son ficticios y no verificados: nunca recomiendes desplazarse a ellos.',
    'Si falta el municipio para orientar sobre ubicación, pregunta si la persona está en Bogotá, Soacha o Chía.',
    'Si la respuesta no está en el contexto, indícale que consulte la guía o el mapa interactivo de la app.'
  ].join('\n');

  const input = [
    ...history.map((item) => ({
      role: item.role,
      content: item.content
    })),
    { role: 'user', content: message }
  ];

  const response = await client.responses.create({
    model,
    instructions,
    input,
    max_output_tokens: 240,
    store: false
  });

  const reply = typeof response.output_text === 'string' ? response.output_text.trim() : '';
  if (!reply) throw new Error('AI_EMPTY_RESPONSE');
  return reply;
}

module.exports = { generate };
