
window.Views = window.Views || {};

window.Views.impacto = (function () {

  function statHtml(cls, icon, value, label) {
    return `
      <div class="stat-card ${cls}">
        <div class="stat-icon"><i class="fa-solid ${icon}" aria-hidden="true"></i></div>
        <div><span class="stat-value">${value}</span><span class="stat-label">${UI.esc(label)}</span></div>
      </div>`;
  }

  function barrasHtml(por) {
    const t = I18n.t;
    const esc = UI.esc;
    const maxL = Math.max(...por.map((p) => p.litros_agua), 0) || 1;
    const maxC = Math.max(...por.map((p) => p.kg_co2), 0) || 1;
    return `<div class="bars">${por
      .slice()
      .sort((a, b) => b.litros_agua - a.litros_agua)
      .map((p) => {
        const r = UI.residuo(p.residuo) || { emoji: '' };
        const name = t('res.' + p.residuo);
        const unidad = p.unidad || t('confirm.unitDefault');
        return `
          <div class="bar-row">
            <div class="bar-label">
              <span aria-hidden="true">${r.emoji}</span>
              <strong>${esc(name)}</strong>
              <small class="muted">${esc(t('impact.records', { n: p.registros }))} · ${UI.num(p.cantidad, 2)} ${esc(unidad)}</small>
            </div>
            <div class="bar-track" role="img" aria-label="${esc(name)}: ${UI.num(p.litros_agua, 1)} L"><div class="bar-fill bar-water" style="width:${Math.max(2, (p.litros_agua / maxL) * 100)}%"></div></div>
            <div class="bar-track" role="img" aria-label="${esc(name)}: ${UI.num(p.kg_co2, 2)} kg CO₂"><div class="bar-fill bar-co2" style="width:${Math.max(2, (p.kg_co2 / maxC) * 100)}%"></div></div>
            <div class="bar-values">
              <span><i class="fa-solid fa-droplet" aria-hidden="true"></i>${UI.num(p.litros_agua, 1)} L</span>
              <span><i class="fa-solid fa-cloud" aria-hidden="true"></i>${UI.num(p.kg_co2, 2)} kg CO₂</span>
            </div>
          </div>`;
      })
      .join('')}</div>`;
  }

  async function render(container) {
    const t = I18n.t;
    const esc = UI.esc;
    container.innerHTML = `
      <section class="page">
        <header class="page-head">
          <h1>${esc(t('impact.title'))}</h1>
          <p class="muted">${esc(t('impact.subtitle'))}</p>
        </header>
        <div id="impact-body">${UI.loading(t('impact.loading'))}</div>
      </section>`;
    const body = container.querySelector('#impact-body');
    const logged = Auth.isLogged();
    let r;
    try {
      if (logged) {
        r = await Api.resumen();
      } else {
        if (!State.impacto) {
          try {
            State.impacto = (await Api.impacto()).impacto;
          } catch (e) {
            State.impacto = null;
          }
        }
        r = GuestLog.resumen(UI.factores(State.impacto));
      }
    } catch (err) {
      if (!body.isConnected) return;
      body.innerHTML = `
        <div class="card state">
          <div class="state-icon"><i class="fa-solid fa-plug-circle-xmark" aria-hidden="true"></i></div>
          <p>${esc(t('impact.error'))} ${esc(UI.errorMessage(err))}</p>
          <button type="button" class="btn btn-primary" id="btn-retry"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i><span>${esc(t('results.retry'))}</span></button>
        </div>`;
      body.querySelector('#btn-retry').addEventListener('click', () => Router.refresh());
      return;
    }
    if (!body.isConnected) return;
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:1.25rem">
        ${logged ? '' : `<div class="notice notice-info" role="note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><p>${esc(t('impact.guestNote'))}</p><a class="btn btn-sm btn-ghost" href="#/inicio">${esc(t('impact.guestLogin'))}</a></div>`}
        <div class="stats-grid">
          ${statHtml('stat-green', 'fa-recycle', UI.num(r.registros), t('impact.residuos'))}
          ${statHtml('stat-blue', 'fa-droplet', UI.num(r.litros_agua, 1), t('impact.agua'))}
          ${statHtml('stat-teal', 'fa-cloud', UI.num(r.kg_co2, 2), t('impact.co2'))}
        </div>
        <div class="card">
          <h2 class="section-title"><i class="fa-solid fa-chart-column" aria-hidden="true"></i>${esc(t('impact.byResiduo'))}</h2>
          ${r.por_residuo.length ? barrasHtml(r.por_residuo) : `
            <div class="state">
              <div class="state-icon"><i class="fa-solid fa-seedling" aria-hidden="true"></i></div>
              <p>${esc(t('impact.empty'))}</p>
              <button type="button" class="btn btn-primary" id="btn-start"><i class="fa-solid fa-recycle" aria-hidden="true"></i><span>${esc(t('impact.start'))}</span></button>
            </div>`}
        </div>
      </div>`;
    const start = body.querySelector('#btn-start');
    if (start) start.addEventListener('click', () => Router.go('residuos'));
  }

  return { render };
})();
