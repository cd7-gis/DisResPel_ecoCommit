const { query } = require('../db');
const { residuoKey, ciudadKey } = require('../utils/residuos');
const { httpError } = require('../middleware/errors');

function numeroONulo(v) {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

async function listar(ciudad, residuos) {
  const c = ciudadKey(ciudad);
  if (!c) throw httpError(400, 'invalid_city');
  const keys = [...new Set((residuos || []).map(residuoKey).filter(Boolean))];
  if (!keys.length) throw httpError(400, 'invalid_residuo');
  const rows = await query(
    'SELECT id, ciudad, nombre, residuo, subtipo, direccion, lat, lon, horario, costo_cop, url_fuente, fecha_verificacion FROM empresas'
  );
  const empresas = {};
  keys.forEach((k) => {
    empresas[k] = [];
  });
  rows.forEach((r) => {
    if (ciudadKey(r.ciudad) !== c) return;
    const k = residuoKey(r.residuo);
    if (!empresas[k]) return;
    empresas[k].push({
      id: r.id,
      ciudad: r.ciudad,
      nombre: r.nombre,
      residuo: r.residuo,
      subtipo: r.subtipo,
      direccion: r.direccion,
      lat: numeroONulo(r.lat),
      lon: numeroONulo(r.lon),
      horario: r.horario,
      costo_cop: Number(r.costo_cop) || 0,
      url_fuente: r.url_fuente,
      fecha_verificacion: r.fecha_verificacion
    });
  });
  Object.values(empresas).forEach((lista) =>
    lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }))
  );
  return { ciudad: c, empresas };
}

module.exports = { listar };
