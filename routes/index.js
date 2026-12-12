const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/empresas', require('./empresas.routes'));
router.use('/impacto', require('./impacto.routes'));
router.use('/registros', require('./registros.routes'));

module.exports = router;
