const service = require('../services/empresas.service');
const { wrap } = require('../middleware/errors');

module.exports = {
  listar: wrap(async (req, res) => {
    const residuos = String(req.query.residuos || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    res.json(await service.listar(req.query.ciudad, residuos));
  })
};
