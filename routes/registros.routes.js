const router = require('express').Router();
const controller = require('../controllers/registros.controller');
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);
router.post('/', controller.crear);
router.get('/resumen', controller.resumen);

module.exports = router;
