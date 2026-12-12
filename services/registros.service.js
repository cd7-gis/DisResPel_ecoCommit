const { query } = require('../db');
const { residuoKey } = require('../utils/residuos');
const { httpError } = require('../middleware/errors');
const { factores } = require('./impacto.service');

function redondear(n, d = 2) {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

async function crear(usuarioId, items) {
  if (!Array.isArray(items) || !items.length || items.length > 20) throw httpError(400, 'invalid_items');
  const valores = items.map((it) => {
    const key = residuoKey(it && it.residuo);
    const cantidad = Number(it && it.cantidad);
    if (!key || !Number.isFinite(cantidad) || cantidad <= 0 || cantidad > 1000) throw httpError(400, 'invalid_items');
    return [usuarioId, key, redondear(cantidad)];
  });
  try {
    await query('INSERT INTO registros (usuario_id, residuo, cantidad) VALUES ?', [valores]);
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') throw httpError(401, 'invalid_token');
    throw err;
  }
  return resumen(usuarioId);
}

async function resumen(usuarioId) {
  const rows = await query(
    'SELECT residuo, COUNT(*) AS registros, SUM(cantidad) AS cantidad FROM registros WHERE usuario_id = ? GROUP BY residuo',
    [usuarioId]
  );
  const f = await factores();
  let totalRegistros = 0;
  let totalCantidad = 0;
  let litros = 0;
  let co2 = 0;
  const porResiduo = rows.map((r) => {
    const fac = f[r.residuo];
    const cantidad = Number(r.cantidad) || 0;
    const l = fac ? cantidad * fac.litros_agua : 0;
    const c = fac ? cantidad * fac.kg_co2 : 0;
    totalRegistros += Number(r.registros) || 0;
    totalCantidad += cantidad;
    litros += l;
    co2 += c;
    return {
      residuo: r.residuo,
      registros: Number(r.registros) || 0,
      cantidad: redondear(cantidad),
      unidad: fac ? fac.unidad : null,
      litros_agua: redondear(l),
      kg_co2: redondear(c, 3)
    };
  });
  return {
    registros: totalRegistros,
    cantidad: redondear(totalCantidad),
    litros_agua: redondear(litros),
    kg_co2: redondear(co2, 3),
    por_residuo: porResiduo
  };
}

module.exports = { crear, resumen };
