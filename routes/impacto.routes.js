const router = require('express').Router();
const controller = require('../controllers/impacto.controller');

router.get('/', controller.listar);

module.exports = router;
