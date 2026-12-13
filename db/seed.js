const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { query } = require('../db');
const respuestasIa = require('../data/ai-knowledge.json');

const ROOT = path.join(__dirname, '..');

function normalizarCabecera(c) {
  return String(c)
    .replace(/^\uFEFF/, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_');
}

function leerCsv(nombre) {
  const archivo = path.join(ROOT, nombre);
  if (!fs.existsSync(archivo)) return null;
  const texto = fs.readFileSync(archivo, 'utf8').replace(/^\uFEFF/, '');
  const cabecera = texto.split(/\r?\n/, 1)[0] || '';
  const puntoYComa = (cabecera.match(/;/g) || []).length;
  const comas = (cabecera.match(/,/g) || []).length;
  return parse(texto, {
    columns: (h) => h.map(normalizarCabecera),
    delimiter: puntoYComa > comas ? ';' : ',',
    skip_empty_lines: true,
    trim: true,
    relax_column_count: true,
    relax_quotes: true
  });
}

function campo(fila, ...nombres) {
  for (const n of nombres) {
    const v = fila[n];
    if (v !== undefined && v !== null && String(v).trim() !== '') return String(v).trim();
  }
  return null;
}

function corto(v, max) {
  return v === null ? null : String(v).slice(0, max);
}

function decimal(v) {
  if (v === null) return null;
  let s = String(v).replace(/\s/g, '');
  if (s.includes(',') && !s.includes('.')) s = s.replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function costo(v) {
  if (v === null) return 0;
  const s = String(v).trim();
  if (/gratis|free|sin\s*costo/i.test(s)) return 0;
  const limpio = s.replace(/[^\d.,]/g, '');
  if (/^\d+([.,]\d{1,2})?$/.test(limpio)) return Math.round(Number(limpio.replace(',', '.')));
  const digitos = limpio.replace(/[^\d]/g, '');
  return digitos ? Number(digitos) : 0;
}

function iso(y, mo, d) {
  const mm = String(mo).padStart(2, '0');
  const dd = String(d).padStart(2, '0');
  const t = new Date(`${y}-${mm}-${dd}T00:00:00Z`);
  return Number.isNaN(t.getTime()) ? null : `${y}-${mm}-${dd}`;
}

function fecha(v) {
  if (v === null) return null;
  const s = String(v).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return iso(m[1], m[2], m[3]);
  m = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
  if (m) return iso(m[3], m[2], m[1]);
  return null;
}

async function sembrarEmpresas(avisos) {
  const filas = leerCsv('data.csv');
  if (!filas) {
    avisos.push('data.csv no encontrado: tabla empresas sin cambios');
    return 0;
  }
  let total = 0;
  let omitidas = 0;
  for (const f of filas) {
    const ciudad = campo(f, 'ciudad', 'municipio');
    const nombre = campo(f, 'nombre', 'empresa');
    const residuo = campo(f, 'residuo', 'tipo_residuo');
    const direccion = campo(f, 'direccion');
    if (!ciudad || !nombre || !residuo || !direccion) {
      omitidas++;
      continue;
    }
    await query(
      `INSERT INTO empresas (ciudad, nombre, residuo, subtipo, direccion, lat, lon, horario, costo_cop, url_fuente, fecha_verificacion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE subtipo = VALUES(subtipo), lat = VALUES(lat), lon = VALUES(lon), horario = VALUES(horario),
       costo_cop = VALUES(costo_cop), url_fuente = VALUES(url_fuente), fecha_verificacion = VALUES(fecha_verificacion)`,
      [
        corto(ciudad, 60),
        corto(nombre, 150),
        corto(residuo, 80),
        corto(campo(f, 'subtipo'), 120),
        corto(direccion, 200),
        decimal(campo(f, 'lat', 'latitud')),
        decimal(campo(f, 'lon', 'lng', 'longitud')),
        corto(campo(f, 'horario'), 150),
        costo(campo(f, 'costo_cop', 'costo')),
        corto(campo(f, 'url_fuente', 'url', 'fuente'), 500),
        fecha(campo(f, 'fecha_verificacion', 'fecha'))
      ]
    );
    total++;
  }
  if (omitidas) avisos.push(`data.csv: ${omitidas} filas omitidas por campos obligatorios vacíos`);
  return total;
}

async function sembrarImpacto(avisos) {
  const filas = leerCsv('impacto.csv');
  if (!filas) {
    avisos.push('impacto.csv no encontrado: tabla impacto sin cambios');
    return 0;
  }
  let total = 0;
  for (const f of filas) {
    const residuo = campo(f, 'residuo');
    if (!residuo) continue;
    await query(
      `INSERT INTO impacto (residuo, unidad, litros_agua, kg_co2) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE unidad = VALUES(unidad), litros_agua = VALUES(litros_agua), kg_co2 = VALUES(kg_co2)`,
      [
        corto(residuo, 80),
        corto(campo(f, 'unidad') || 'unidad', 40),
        decimal(campo(f, 'litros_agua', 'litros')) || 0,
        decimal(campo(f, 'kg_co2', 'co2')) || 0
      ]
    );
    total++;
  }
  return total;
}

async function sembrarRespuestasIa() {
  await query(`CREATE TABLE IF NOT EXISTS respuestas_ia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(80) NOT NULL,
    categoria VARCHAR(60) NOT NULL,
    palabras_clave JSON NOT NULL,
    respuesta_es TEXT NOT NULL,
    respuesta_en TEXT NOT NULL,
    fuente VARCHAR(255) NULL,
    activo TINYINT(1) NOT NULL DEFAULT 1,
    actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_respuestas_ia_codigo (codigo),
    KEY idx_respuestas_ia_categoria (categoria),
    KEY idx_respuestas_ia_activo (activo)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);

  for (const item of respuestasIa) {
    await query(
      `INSERT INTO respuestas_ia (codigo, categoria, palabras_clave, respuesta_es, respuesta_en, fuente, activo)
       VALUES (?, ?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE categoria = VALUES(categoria), palabras_clave = VALUES(palabras_clave),
       respuesta_es = VALUES(respuesta_es), respuesta_en = VALUES(respuesta_en), fuente = VALUES(fuente), activo = 1`,
      [item.codigo, item.categoria, JSON.stringify(item.palabras_clave), item.respuesta_es, item.respuesta_en, item.fuente || null]
    );
  }

  return respuestasIa.length;
}

async function seed() {
  const avisos = [];
  const empresas = await sembrarEmpresas(avisos);
  const impacto = await sembrarImpacto(avisos);
  const respuestas = await sembrarRespuestasIa();
  return { empresas, impacto, respuestas, avisos };
}

module.exports = { seed };
