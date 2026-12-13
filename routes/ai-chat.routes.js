const router = require('express').Router();
const controller = require('../controllers/ai-chat.controller');
const { wrap } = require('../middleware/errors');

router.post('/', wrap(controller.chat));

module.exports = router;
