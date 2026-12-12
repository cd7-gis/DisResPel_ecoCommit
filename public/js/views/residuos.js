window.Views = window.Views || {};

window.Views.residuos = (function () {
  function render(container) {
    const t = I18n.t;
    const esc = UI.esc;
    container.innerHTML = `
      <section class="page">
        <header class="page-head">
          ${UI.stepper(1)}
          <h1>${esc(t('residuos.title'))}</h1>
          <p class="muted">${esc(t('residuos.subtitle'))}</p>
        </header>
        <div class="card">
          <h2 class="section-title"><i class="fa-solid fa-city" aria-hidden="true"></i>${esc(t('residuos.city'))}</h2>
          <div class="city-grid" id="city-grid">
            ${UI.CIUDADES.map((c) => `<button type="button" class="city-btn" data-city="${c.key}" aria-pressed="false"><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>${esc(t('city.' + c.key))}</span></button>`).join('')}
          </div>
        </div>
        <div class="card">
          <h2 class="section-title"><i class="fa-solid fa-dumpster" aria-hidden="true"></i>${esc(t('residuos.which'))}</h2>
          <div class="waste-grid" id="waste-grid">
            ${UI.RESIDUOS.map((r) => `<button type="button" class="waste-btn" data-key="${r.key}" aria-pressed="false"><span class="waste-emoji" aria-hidden="true">${r.emoji}</span><span class="waste-name">${esc(t('res.' + r.key))}</span><span class="waste-check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>`).join('')}
          </div>
          <div class="chips-wrap">
            <span class="chips-label">${esc(t('residuos.selected'))}</span>
            <div class="chips" id="chips" aria-live="polite"></div>
          </div>
        </div>
        <div class="actions sticky-actions">
          <button type="button" class="btn btn-ghost" id="btn-back"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>${esc(t('common.back'))}</span></button>
          <button type="button" class="btn btn-primary btn-lg" id="btn-next"><span>${esc(t('residuos.next'))}</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
        </div>
      </section>`;

    const chips = container.querySelector('#chips');

    function actualizar() {
      container.querySelectorAll('[data-city]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.city === State.ciudad)));
      container.querySelectorAll('.waste-btn').forEach((b) => b.setAttribute('aria-pressed', String(State.residuos.includes(b.dataset.key))));
      chips.innerHTML = State.residuos.length
        ? State.residuos
            .map((k) => {
              const r = UI.residuo(k);
              const name = t('res.' + k);
              return `<span class="chip"><span aria-hidden="true">${r.emoji}</span><span>${esc(name)}</span><button type="button" class="chip-x" data-remove="${k}" aria-label="${esc(t('residuos.remove', { name }))}"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>`;
            })
            .join('')
        : `<span class="empty-inline">${esc(t('residuos.none'))}</span>`;
      State.save();
    }

    container.querySelector('#city-grid').addEventListener('click', (e) => {
      const b = e.target.closest('[data-city]');
      if (!b) return;
      State.ciudad = b.dataset.city;
      actualizar();
    });

    container.querySelector('#waste-grid').addEventListener('click', (e) => {
      const b = e.target.closest('.waste-btn');
      if (!b) return;
      const k = b.dataset.key;
      State.residuos = State.residuos.includes(k) ? State.residuos.filter((x) => x !== k) : State.residuos.concat(k);
      actualizar();
    });

    chips.addEventListener('click', (e) => {
      const b = e.target.closest('[data-remove]');
      if (!b) return;
      State.residuos = State.residuos.filter((x) => x !== b.dataset.remove);
      actualizar();
    });

    container.querySelector('#btn-back').addEventListener('click', () => Router.go('inicio'));

    container.querySelector('#btn-next').addEventListener('click', () => {
      if (!State.ciudad) return UI.notify(t('residuos.needCity'), 'warning');
      if (!State.residuos.length) return UI.notify(t('residuos.needResiduo'), 'warning');
      Router.go('resultados');
    });

    actualizar();
  }

  return { render };
})();
