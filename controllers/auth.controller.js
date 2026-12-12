const service = require('../services/auth.service');
const { wrap } = require('../middleware/errors');

module.exports = {
  register: wrap(async (req, res) => {
    const { email, password } = req.body || {};
    res.status(201).json(await service.register(email, password));
  }),
  login: wrap(async (req, res) => {
    const { email, password } = req.body || {};
    res.json(await service.login(email, password));
  }),
  me: wrap(async (req, res) => {
    res.json({ user: await service.me(req.user.id) });
  })
};
