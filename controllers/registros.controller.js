const service = require('../services/registros.service');
const { wrap } = require('../middleware/errors');

module.exports = {
  crear: wrap(async (req, res) => {
    res.status(201).json(await service.crear(req.user.id, (req.body || {}).items));
  }),
  resumen: wrap(async (req, res) => {
    res.json(await service.resumen(req.user.id));
  })
};
