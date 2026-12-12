const router = require('express').Router();
const controller = require('../controllers/empresas.controller');

router.get('/', controller.listar);

module.exports = router;
