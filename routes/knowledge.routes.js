const router = require('express').Router();
const aiService = require('../ai_service');

router.get('/', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.json(aiService.getKnowledgeBase());
});

module.exports = router;
