const { query } = require('../db');
const { residuoKey, ciudadKey } = require('../utils/residuos');
const fallbackKnowledge = require('../data/ai-knowledge.json');

function normalizar(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function parseKeywords(value) {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

async function knowledgeRows() {
  try {
    const rows = await query('SELECT codigo, categoria, palabras_clave, respuesta_es, respuesta_en, fuente FROM respuestas_ia WHERE activo = 1');
    if (rows.length) return rows;
  } catch (error) {
    return fallbackKnowledge.map((item) => ({
      codigo: item.codigo,
      categoria: item.categoria,
      palabras_clave: item.palabras_clave,
      respuesta_es: item.respuesta_es,
      respuesta_en: item.respuesta_en,
      fuente: item.fuente
    }));
  }
  return fallbackKnowledge.map((item) => ({
    codigo: item.codigo,
    categoria: item.categoria,
    palabras_clave: item.palabras_clave,
    respuesta_es: item.respuesta_es,
    respuesta_en: item.respuesta_en,
    fuente: item.fuente
  }));
}

async function buildContext(message) {
  const normalized = normalizar(message);
  const waste = residuoKey(message);
  const city = ciudadKey(message);
  const rows = await knowledgeRows();
  const selected = rows.map((row) => {
    const keywords = parseKeywords(row.palabras_clave);
    let score = row.codigo === waste ? 8 : 0;
    if (row.codigo === 'puntos_recepcion' && /donde|llevar|punto|recepcion|mapa|ubicacion|direccion/.test(normalized)) score += 3;
    if (row.codigo === 'impacto_estimado' && /impacto|agua|co2|carbono|litros/.test(normalized)) score += 3;
    if (row.codigo === 'alcance') score += 1;
    keywords.forEach((keyword) => {
      const term = normalizar(keyword);
      if (term.length > 2 && normalized.includes(term)) score += term.includes(' ') ? 2 : 1;
    });
    return { row, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 5);

  let puntos = [];
  if (city && waste) {
    try {
      const empresas = await query('SELECT ciudad, nombre, residuo, direccion, horario FROM empresas');
      puntos = empresas
        .filter((empresa) => ciudadKey(empresa.ciudad) === city && residuoKey(empresa.residuo) === waste)
        .sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es', { sensitivity: 'base' }))
        .slice(0, 5)
        .map((empresa) => ({
          ciudad: empresa.ciudad,
          nombre: empresa.nombre,
          residuo: empresa.residuo,
          direccion: empresa.direccion,
          horario: empresa.horario,
          estado: 'Dato ficticio, no verificado'
        }));
    } catch (error) {
      puntos = [];
    }
  }

  return {
    residuo: waste,
    ciudad: city,
    respuestas_guia: selected.map(({ row }) => ({
      categoria: row.categoria,
      codigo: row.codigo,
      respuesta_es: row.respuesta_es,
      respuesta_en: row.respuesta_en,
      fuente: row.fuente
    })),
    puntos_prototipo: puntos,
    aviso_puntos: 'Todos los puntos de recepción del catálogo son datos ficticios y no verificados. No recomendar desplazarse usando estos datos; orientar al usuario a comprobar la guía y fuentes oficiales.'
  };
}

module.exports = { buildContext };
