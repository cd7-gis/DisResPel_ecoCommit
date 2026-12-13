const router = require('express').Router();
const controller = require('../controllers/ai-chat.controller');
const { wrap } = require('../middleware/errors');
const { aiRateLimit } = require('../middleware/ai-rate-limit');

router.post('/', aiRateLimit, wrap(controller.chat));

module.exports = router;
