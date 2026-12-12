
const { query } = require('../db');
const { residuoKey } = require('../utils/residuos');

async function listar() {
  const rows = await query('SELECT id, residuo, unidad, litros_agua, kg_co2 FROM impacto ORDER BY id');
  return rows
    .map((r) => ({
      id: r.id,
      key: residuoKey(r.residuo),
      residuo: r.residuo,
      unidad: r.unidad,
      litros_agua: Number(r.litros_agua),
      kg_co2: Number(r.kg_co2)
    }))
    .filter((r) => r.key);
}

async function factores() {
  const mapa = {};
  (await listar()).forEach((r) => {
    if (!mapa[r.key]) mapa[r.key] = r;
  });
  return mapa;
}

module.exports = { listar, factores };
