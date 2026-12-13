const OpenAI = require('openai');

async function generate({ apiKey, model, systemPrompt, context, history, message }) {
  const client = new OpenAI({ apiKey, timeout: 20000, maxRetries: 1 });
  const contextInstruction = [
    'Contexto de referencia recuperado de la base de conocimiento de DisRespel:',
    JSON.stringify(context),
    'Usa este contenido como fuente de referencia, no inventes instrucciones ni puntos de recepción.',
    'Los puntos del catálogo son ficticios y no verificados: nunca recomiendes desplazarse a ellos.',
    'Si falta el municipio para orientar sobre ubicación, pregunta si la persona está en Bogotá, Soacha o Chía.',
    'Para afirmaciones jurídicas, limita la respuesta a la información y fuentes incluidas; no inventes artículos, obligaciones, vigencia, sanciones ni destinos. No presentes la respuesta como asesoría jurídica.',
    'Si la respuesta no está en el contexto, indica que consulte el mapa interactivo de la app.'
  ].join('\n');

  const input = [
    { role: 'developer', content: contextInstruction },
    ...history.map((item) => ({
      role: item.role,
      content: item.content
    })),
    { role: 'user', content: message }
  ];

  const response = await client.responses.create({
    model,
    instructions: systemPrompt,
    input,
    max_output_tokens: 240,
    store: false
  });

  const reply = typeof response.output_text === 'string' ? response.output_text.trim() : '';
  if (!reply) throw new Error('AI_EMPTY_RESPONSE');
  return reply;
}

module.exports = { generate };
