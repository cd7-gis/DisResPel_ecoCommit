window.Views = window.Views || {};

window.Views.confirmacion = (function () {

  function calcular(items, factores) {
    return items.reduce(
      (acc, it) => {
        const f = factores[it.residuo];
        if (f) {
          acc.litros += it.cantidad * f.litros_agua;
          acc.co2 += it.cantidad * f.kg_co2;
        }
        return acc;
      },
      { litros: 0, co2: 0 }
    );
  }

  function filaHtml(k, factor) {
    const t = I18n.t;
    const esc = UI.esc;
    const r = UI.residuo(k);
    const name = t('res.' + k);
    const unidad = factor ? factor.unidad : t('confirm.unitDefault');
    const valor = State.cantidades[k] || 1;
    return `
      <div class="qty-row">
        <span class="waste-emoji" aria-hidden="true">${r.emoji}</span>
        <div class="qty-info">
          <strong>${esc(name)}</strong>
          <small class="muted">${esc(t('confirm.per', { unidad }))}</small>
        </div>
        <div class="qty-field">
          <button type="button" class="qty-btn" data-step="-1" data-key="${k}" aria-label="${esc(t('confirm.decrease'))}"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>
          <input type="number" inputmode="decimal" min="0.1" max="1000" step="1" value="${valor}" data-key="${k}" aria-label="${esc(t('confirm.quantity', { name, unidad }))}">
          <button type="button" class="qty-btn" data-step="1" data-key="${k}" aria-label="${esc(t('confirm.increase'))}"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
        </div>
      </div>`;
  }

  async function render(container) {
    const t = I18n.t;
    const esc = UI.esc;
    if (!State.ciudad || !State.residuos.length) {
      container.innerHTML = `
        <section class="page">
          <header class="page-head">${UI.stepper(3)}<h1>${esc(t('confirm.title'))}</h1></header>
          <div class="card state">
            <div class="state-icon"><i class="fa-solid fa-hand-pointer" aria-hidden="true"></i></div>
            <p><strong>${esc(t('flow.emptyTitle'))}</strong></p>
            <p class="muted">${esc(t('flow.emptyText'))}</p>
            <button type="button" class="btn btn-primary btn-lg" id="btn-go-residuos"><i class="fa-solid fa-recycle" aria-hidden="true"></i><span>${esc(t('flow.goResiduos'))}</span></button>
          </div>
        </section>`;
      container.querySelector('#btn-go-residuos').addEventListener('click', () => Router.go('residuos'));
      return;
    }
    container.innerHTML = `
      <section class="page">
        <header class="page-head">
          ${UI.stepper(3)}
          <h1>${esc(t('confirm.title'))}</h1>
          <p class="muted">${esc(t('confirm.subtitle'))}</p>
        </header>
        <div id="confirm-body">${UI.loading(t('common.loading'))}</div>
      </section>`;
    const body = container.querySelector('#confirm-body');
    if (!State.impacto) {
      try {
        State.impacto = (await Api.impacto()).impacto;
      } catch (e) {
        State.impacto = null;
      }
    }
    if (!body.isConnected) return;
    const factores = UI.factores(State.impacto);
    const logged = Auth.isLogged();

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:1.25rem">
        ${logged ? '' : `<div class="notice notice-info" role="note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i><p>${esc(t('confirm.guestNote'))}</p><a class="btn btn-sm btn-ghost" href="#/inicio">${esc(t('confirm.loginCta'))}</a></div>`}
        <form class="card" id="confirm-form" novalidate>
          <div class="qty-list">${State.residuos.map((k) => filaHtml(k, factores[k])).join('')}</div>
          <div class="live-impact" id="live-impact"><i class="fa-solid fa-droplet" aria-hidden="true"></i><span></span></div>
          <button type="submit" class="btn btn-primary btn-lg btn-block" id="btn-done"><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${esc(t('confirm.button'))}</span></button>
        </form>
        <div id="confirm-result" aria-live="polite"></div>
        <div class="actions" id="confirm-actions">
          <button type="button" class="btn btn-ghost" id="btn-back"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>${esc(t('common.back'))}</span></button>
        </div>
      </div>`;

    const form = body.querySelector('#confirm-form');
    const live = body.querySelector('#live-impact span');

    function leer() {
      return State.residuos.map((k) => ({ residuo: k, cantidad: Number(form.querySelector(`input[data-key="${k}"]`).value) }));
    }

    function actualizarLive() {
      const items = leer().filter((i) => Number.isFinite(i.cantidad) && i.cantidad > 0);
      const r = calcular(items, factores);
      live.textContent = t('confirm.live', { litros: UI.num(r.litros, 1), co2: UI.num(r.co2, 2) });
    }

    form.addEventListener('input', actualizarLive);

    form.addEventListener('click', (e) => {
      const b = e.target.closest('[data-step]');
      if (!b) return;
      const input = form.querySelector(`input[data-key="${b.dataset.key}"]`);
      const actual = Number(input.value) || 0;
      input.value = Math.min(1000, Math.max(1, Math.round(actual + Number(b.dataset.step))));
      actualizarLive();
    });

    body.querySelector('#btn-back').addEventListener('click', () => Router.go('resultados'));

    function mostrarResultado(esta, resumen) {
      const result = body.querySelector('#confirm-result');
      result.innerHTML = `
        <div class="result-grid">
          <div class="info-box box-impact">
            <div class="info-box-head"><span aria-hidden="true">💧</span><h3>${esc(t('confirm.thisTime'))}</h3></div>
            <p>${esc(t('confirm.live', { litros: UI.num(esta.litros, 1), co2: UI.num(esta.co2, 2) }))}</p>
          </div>
          ${resumen ? `
          <div class="card impact-hero">
            <div class="impact-hero-icon"><i class="fa-solid fa-award" aria-hidden="true"></i></div>
            <h3>${esc(t('confirm.total'))}</h3>
            <p class="impact-hero-text">${esc(t('confirm.summary', { n: UI.num(resumen.registros), litros: UI.num(resumen.litros_agua, 1), co2: UI.num(resumen.kg_co2, 2) }))}</p>
          </div>` : ''}
        </div>`;
      const actions = body.querySelector('#confirm-actions');
      actions.innerHTML = `
        <button type="button" class="btn btn-ghost" id="btn-restart"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i><span>${esc(t('confirm.restart'))}</span></button>
        ${resumen ? `<button type="button" class="btn btn-primary" id="btn-to-impact"><i class="fa-solid fa-chart-simple" aria-hidden="true"></i><span>${esc(t('confirm.toImpact'))}</span></button>` : ''}`;
      actions.querySelector('#btn-restart').addEventListener('click', () => {
        State.reset();
        Router.go('residuos');
      });
      const toImpact = actions.querySelector('#btn-to-impact');
      if (toImpact) toImpact.addEventListener('click', () => Router.go('impacto'));
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const items = leer();
      if (items.some((i) => !Number.isFinite(i.cantidad) || i.cantidad < 0.1 || i.cantidad > 1000)) {
        UI.notify(t('confirm.invalid'), 'warning');
        return;
      }
      items.forEach((i) => {
        State.cantidades[i.residuo] = i.cantidad;
      });
      State.save();
      const esta = calcular(items, factores);
      const btn = form.querySelector('#btn-done');
      const logged = Auth.isLogged();
      UI.setBusy(btn, true, t('confirm.saving'));
      try {
        let resumen;
        if (logged) {
          resumen = await Api.registrar(items);
        } else {
          GuestLog.add(items);
          resumen = GuestLog.resumen(factores);
        }
        if (!body.isConnected) return;
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i><span>${esc(t('confirm.done'))}</span>`;
        form.querySelectorAll('input, .qty-btn').forEach((el) => {
          el.disabled = true;
        });
        UI.notify(t(logged ? 'confirm.saved' : 'confirm.savedLocal'), 'success');
        mostrarResultado(esta, resumen);
      } catch (err) {
        UI.setBusy(btn, false);
        UI.notify(UI.errorMessage(err), 'error');
      }
    });

    actualizarLive();
  }

  return { render };
})();
