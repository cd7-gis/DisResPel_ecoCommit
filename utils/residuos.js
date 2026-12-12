const KEYS = ['aceite', 'pilas', 'medicamentos', 'bombillas', 'quimicos', 'pinturas'];

const REGLAS = [
  ['quimicos', ['quimic', 'plaguic', 'agroquim']],
  ['aceite', ['aceite']],
  ['pilas', ['pila', 'bateri']],
  ['medicamentos', ['medicament', 'farmac', 'medicina']],
  ['bombillas', ['bombill', 'lampar', 'luminari', 'foco', 'fluorescent']],
  ['pinturas', ['pintur', 'solvent', 'barniz']]
];

const CIUDADES = ['bogota', 'soacha', 'chia'];

function normalizar(v) {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function residuoKey(v) {
  const n = normalizar(v);
  if (!n) return null;
  if (KEYS.includes(n)) return n;
  for (const [key, patrones] of REGLAS) {
    if (patrones.some((p) => n.includes(p))) return key;
  }
  return null;
}

function ciudadKey(v) {
  const n = normalizar(v);
  return CIUDADES.find((c) => n.includes(c)) || null;
}

module.exports = { KEYS, CIUDADES, residuoKey, ciudadKey };
