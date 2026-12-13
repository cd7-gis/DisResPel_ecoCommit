const knowledgeBase = require('./knowledge_base.json');

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(query, entry) {
  let score = 0;
  const cleanQuery = normalize(query);
  const queryWords = new Set(cleanQuery.split(' ').filter((word) => word.length > 2));

  (entry.keywords || []).forEach((keyword) => {
    const term = normalize(keyword);
    if (!term) return;
    if (cleanQuery.includes(term)) {
      score += term.includes(' ') ? 4 : 2;
      return;
    }
    const overlap = term.split(' ').filter((word) => word.length > 2 && queryWords.has(word)).length;
    score += overlap;
  });

  return score;
}

function rankedKnowledge(message, limit) {
  return knowledgeBase.faqs
    .map((entry) => ({ entry, score: scoreEntry(message, entry) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit || 5);
}

function findAnswer(message) {
  const best = rankedKnowledge(message, 1)[0];
  if (!best || best.score < 3) return null;
  return {
    answer: best.entry.answer,
    title: best.entry.title,
    category: best.entry.category,
    source_ids: best.entry.source_ids || [],
    score: best.score
  };
}

function getContext(message) {
  return {
    knowledge_base: knowledgeBase,
    relevant_entries: rankedKnowledge(message, 5).map((item) => ({
      title: item.entry.title,
      category: item.entry.category,
      answer: item.entry.answer,
      source_ids: item.entry.source_ids || []
    }))
  };
}

function getKnowledgeBase() {
  return knowledgeBase;
}

module.exports = { findAnswer, getContext, getKnowledgeBase };
