window.Views = window.Views || {};

window.Views.guia = (function () {
  function sourcesHtml(ids, allSources) {
    const allowed = new Set(ids || []);
    return allSources
      .filter((source) => allowed.has(source.id))
      .map((source) => '<a class="guide-source-link" href="' + UI.esc(source.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>' + UI.esc(source.title) + '</a>')
      .join('');
  }

  function examplesHtml(examples) {
    if (!Array.isArray(examples) || !examples.length) return '';
    return '<ul class="guide-examples">' + examples.map((item) => '<li>' + UI.esc(item) + '</li>').join('') + '</ul>';
  }

  function renderCards(items, type, allSources) {
    return items.map((item) => {
      const icon = UI.esc(item.icon || 'fa-circle-info');
      const heading = UI.esc(item.title || item.color || '');
      const summary = UI.esc(item.description || item.summary || item.meaning || '');
      const practical = item.practical
        ? '<p class="guide-practical"><strong>' + UI.esc(I18n.t('guide.practical')) + '</strong> ' + UI.esc(item.practical) + '</p>'
        : '';
      const colorClass = type === 'color' ? ' guide-color-' + UI.esc(item.id) : '';
      const sources = type === 'law' ? sourcesHtml(item.source_ids, allSources) : '';
      return '<article class="guide-card' + colorClass + '">' +
        '<div class="guide-card-icon"><i class="fa-solid ' + icon + '" aria-hidden="true"></i></div>' +
        '<h3>' + heading + '</h3><p>' + summary + '</p>' +
        examplesHtml(item.examples) + practical +
        (sources ? '<div class="guide-sources"><strong>' + UI.esc(I18n.t('guide.sources')) + '</strong>' + sources + '</div>' : '') +
        '</article>';
    }).join('');
  }

  async function render(container) {
    const esc = UI.esc;
    container.innerHTML = '<section class="page"><header class="page-head"><h1>' +
      esc(I18n.t('guide.title')) + '</h1><p class="muted">' +
      esc(I18n.t('guide.subtitle')) + '</p></header><div id="guide-body">' +
      UI.loading(I18n.t('guide.loading')) + '</div></section>';

    const body = container.querySelector('#guide-body');
    try {
      const response = await fetch('api/knowledge-base', { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('knowledge_base_unavailable');
      const data = await response.json();
      if (!body.isConnected) return;

      body.innerHTML =
        '<div class="notice notice-info guide-notice" role="note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><p>' +
        esc(data.notice || I18n.t('guide.notice')) + '</p></div>' +
        '<section class="card guide-section"><h2 class="section-title"><i class="fa-solid fa-recycle" aria-hidden="true"></i>' +
        esc(I18n.t('guide.colors')) + '</h2><div class="guide-grid guide-color-grid">' +
        renderCards(data.color_code || [], 'color', data.sources || []) + '</div></section>' +
        '<section class="card guide-section"><h2 class="section-title"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>' +
        esc(I18n.t('guide.types')) + '</h2><div class="guide-grid">' +
        renderCards(data.waste_types || [], 'type', data.sources || []) + '</div></section>' +
        '<section class="card guide-section"><h2 class="section-title"><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i>' +
        esc(I18n.t('guide.laws')) + '</h2><div class="guide-grid">' +
        renderCards(data.legislation || [], 'law', data.sources || []) + '</div></section>' +
        (window.EcoTips ? window.EcoTips.renderSection() : '') +
        '<section class="card guide-sources-foot"><h2 class="section-title"><i class="fa-solid fa-book-open" aria-hidden="true"></i>' +
        esc(I18n.t('guide.officialSources')) + '</h2><p>' + esc(I18n.t('guide.sourceHint')) + '</p><div class="guide-source-list">' +
        (data.sources || []).map((source) => '<a class="guide-source-link" href="' + esc(source.url) +
          '" target="_blank" rel="noopener noreferrer">' + esc(source.title) + '</a>').join('') +
        '</div></section>' +
        '<div class="guide-actions"><a class="btn btn-primary" href="#/residuos"><i class="fa-solid fa-recycle" aria-hidden="true"></i><span>' +
        esc(I18n.t('guide.goToApp')) + '</span></a></div>';
    } catch (error) {
      if (!body.isConnected) return;
      body.innerHTML = '<div class="card state"><div class="state-icon"><i class="fa-solid fa-plug-circle-xmark" aria-hidden="true"></i></div>' +
        '<p>' + esc(I18n.t('guide.error')) + '</p><button type="button" class="btn btn-primary" id="guide-retry">' +
        '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i><span>' + esc(I18n.t('results.retry')) + '</span></button></div>';
      body.querySelector('#guide-retry').addEventListener('click', () => window.Router.refresh());
    }
  }

  return { render };
})();
