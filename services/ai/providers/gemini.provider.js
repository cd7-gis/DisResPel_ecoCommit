async function generate({ apiKey, model, systemPrompt, context, history, message }) {
  const modelName = model || 'gemini-3.8-flash';
  const contextInstruction = [
    systemPrompt,
    '',
    'Contexto de referencia recuperado de la base de conocimiento de DisRespel:',
    JSON.stringify(context),
    'Usa este contenido como referencia. No inventes instrucciones ni lugares.',
    'Los puntos del catálogo son ficticios y no verificados; nunca recomiendes desplazarse a ellos.',
    'Para afirmaciones jurídicas, limita la respuesta a la información y fuentes incluidas; no inventes artículos, obligaciones, vigencia, sanciones ni destinos. No presentes la respuesta como asesoría jurídica.',
    'Si falta la respuesta, indica que consulte el mapa interactivo de la app.'
  ].join('\n');

  const contents = history.map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.content }]
  }));
  contents.push({ role: 'user', parts: [{ text: message }] });

  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(modelName) +
      ':generateContent',
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: contextInstruction }] },
        contents,
        generationConfig: { maxOutputTokens: 240, temperature: 0.3 }
      }),
      signal: AbortSignal.timeout(20000)
    }
  );

  if (!response.ok) {
    const error = new Error('Gemini provider returned HTTP ' + response.status);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  const reply = (data.candidates || [])
    .flatMap((candidate) => (candidate.content && candidate.content.parts) || [])
    .map((part) => part.text || '')
    .join('')
    .trim();

  if (!reply) throw new Error('AI_EMPTY_RESPONSE');
  return reply;
}

module.exports = { generate };
