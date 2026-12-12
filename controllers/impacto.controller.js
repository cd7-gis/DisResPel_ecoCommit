const service = require('../services/impacto.service');
const { wrap } = require('../middleware/errors');

module.exports = {
  listar: wrap(async (req, res) => {
    res.json({ impacto: await service.listar() });
  })
};
