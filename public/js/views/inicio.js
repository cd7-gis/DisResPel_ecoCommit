
window.Views = window.Views || {};

window.Views.inicio = (function () {
  let indice = 0;

  function formHtml(mode) {
    const t = I18n.t;
    const esc = UI.esc;
    const isLogin = mode === 'login';
    return `
      <div class="card auth-panel">
        <p class="hint center">${esc(t('auth.optional'))}</p>
        <div class="tabs" role="tablist">
          <button type="button" role="tab" class="tab ${isLogin ? 'active' : ''}" aria-selected="${isLogin}" data-mode="login">${esc(t('auth.login'))}</button>
          <button type="button" role="tab" class="tab ${!isLogin ? 'active' : ''}" aria-selected="${!isLogin}" data-mode="register">${esc(t('auth.register'))}</button>
        </div>
        <form class="form" id="auth-form" novalidate>
          <label class="field">
            <span>${esc(t('auth.email'))}</span>
            <span class="input-icon"><i class="fa-solid fa-envelope" aria-hidden="true"></i><input type="email" name="email" autocomplete="email" maxlength="190" required></span>
          </label>
          <label class="field">
            <span>${esc(t('auth.password'))}</span>
            <span class="input-icon"><i class="fa-solid fa-lock" aria-hidden="true"></i><input type="password" name="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}" maxlength="200" required></span>
            ${isLogin ? '' : `<small class="hint">${esc(t('auth.passwordHint'))}</small>`}
          </label>
          <p class="form-error" id="auth-error" role="alert" hidden></p>
          <button type="submit" class="btn btn-primary btn-block btn-lg">
            <i class="fa-solid ${isLogin ? 'fa-right-to-bracket' : 'fa-user-plus'}" aria-hidden="true"></i>
            <span>${esc(isLogin ? t('auth.submitLogin') : t('auth.submitRegister'))}</span>
          </button>
        </form>
        <div class="divider"><span>${esc(t('common.or'))}</span></div>
        <button type="button" class="btn btn-ghost btn-block" id="btn-guest">
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i><span>${esc(t('auth.guest'))}</span>
        </button>
        <p class="hint center">${esc(t('auth.guestHint'))}</p>
      </div>`;
  }

  function loggedHtml() {
    const t = I18n.t;
    const esc = UI.esc;
    const user = Auth.user();
    return `
      <div class="card auth-panel logged">
        <div class="avatar"><i class="fa-solid fa-user" aria-hidden="true"></i></div>
        <div>
          <p class="muted">${esc(t('auth.loggedAs'))}</p>
          <p class="strong">${esc(user ? user.email : '')}</p>
        </div>
        <button type="button" class="btn btn-primary btn-block btn-lg" id="btn-continue">
          <span>${esc(t('auth.continue'))}</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        <button type="button" class="btn btn-ghost btn-block" id="btn-impact">
          <i class="fa-solid fa-chart-simple" aria-hidden="true"></i><span>${esc(t('nav.impacto'))}</span>
        </button>
        <button type="button" class="btn btn-link" id="btn-logout-card">
          <i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i><span>${esc(t('auth.logout'))}</span>
        </button>
      </div>`;
  }

  function pintarCard(card, mode) {
    card.dataset.mode = mode;
    card.innerHTML = Auth.isLogged() ? loggedHtml() : formHtml(mode);
  }

  function bindAuth(card) {
    card.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-mode]');
      if (tab) {
        pintarCard(card, tab.dataset.mode);
        const input = card.querySelector('input[name="email"]');
        if (input) input.focus();
        return;
      }
      if (e.target.closest('#btn-guest')) {
        UI.notify(I18n.t('auth.guestNotice'), 'info');
        Router.go('residuos');
        return;
      }
      if (e.target.closest('#btn-continue')) {
        Router.go('residuos');
        return;
      }
      if (e.target.closest('#btn-impact')) {
        Router.go('impacto');
        return;
      }
      if (e.target.closest('#btn-logout-card')) {
        Auth.logout();
        UI.notify(I18n.t('auth.loggedOut'), 'info');
        pintarCard(card, 'login');
      }
    });

    card.addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = I18n.t;
      const form = e.target;
      const mode = card.dataset.mode;
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      const errEl = form.querySelector('#auth-error');
      const show = (msg) => {
        errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><span>${UI.esc(msg)}</span>`;
        errEl.hidden = false;
      };
      errEl.hidden = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show(t('errors.invalid_email'));
      if (mode === 'register' && password.length < 8) return show(t('errors.weak_password'));
      if (!password) return show(t('errors.invalid_credentials'));
      const btn = form.querySelector('button[type="submit"]');
      UI.setBusy(btn, true, t('common.loading'));
      try {
        if (mode === 'register') await Auth.register(email, password);
        else await Auth.login(email, password);
        UI.notify(t('auth.welcome'), 'success');
        Router.go('residuos');
      } catch (err) {
        UI.setBusy(btn, false);
        show(UI.errorMessage(err));
      }
    });
  }

  function iniciarFrases(container) {
    const frases = I18n.t('phrases');
    const textEl = container.querySelector('#phrase-text');
    const srcEl = container.querySelector('#phrase-source');
    const dotsEl = container.querySelector('#phrase-dots');
    dotsEl.innerHTML = frases
      .map((_, i) => `<button type="button" class="dot" data-i="${i}" aria-label="${UI.esc(I18n.t('home.phrase', { n: i + 1 }))}"></button>`)
      .join('');

    function mostrar(i) {
      indice = (i + frases.length) % frases.length;
      const f = frases[indice];
      textEl.classList.remove('fade-in');
      void textEl.offsetWidth;
      textEl.textContent = '“' + f.text + '”';
      srcEl.textContent = f.source;
      textEl.classList.add('fade-in');
      dotsEl.querySelectorAll('.dot').forEach((d, j) => {
        d.classList.toggle('active', j === indice);
        d.setAttribute('aria-pressed', String(j === indice));
      });
    }

    mostrar(indice);
    let timer = setInterval(() => mostrar(indice + 1), 5000);
    dotsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.dot');
      if (!b) return;
      clearInterval(timer);
      mostrar(Number(b.dataset.i));
      timer = setInterval(() => mostrar(indice + 1), 5000);
    });
    Router.onLeave(() => clearInterval(timer));
  }

  function render(container) {
    const t = I18n.t;
    const esc = UI.esc;
    container.innerHTML = `
      <section class="hero">
        <div class="hero-bg" aria-hidden="true"></div>
        <div class="hero-inner">
          <div class="hero-copy">
            <span class="eyebrow"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${esc(t('home.region'))}</span>
            <h1 class="hero-title">${esc(t('app.title'))}</h1>
            <p class="hero-subtitle">${esc(t('home.subtitle'))}</p>
            <p class="hero-lead">${esc(t('home.lead'))}</p>
            <div class="hero-cta" style="display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;margin:.25rem 0 1rem">
              <button type="button" class="btn btn-primary btn-lg" id="btn-explore"><i class="fa-solid fa-compass" aria-hidden="true"></i><span>${esc(t('home.explore'))}</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
              <small class="hint">${esc(t('home.exploreHint'))}</small>
            </div>
            <div class="notice" role="note"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><p>${esc(t('home.notice'))}</p></div>
            <figure class="phrase-card">
              <div class="phrase-label"><i class="fa-solid fa-water" aria-hidden="true"></i>${esc(t('home.phrasesLabel'))}</div>
              <div class="phrase-body" aria-live="polite">
                <blockquote class="phrase-text" id="phrase-text"></blockquote>
                <figcaption class="phrase-source" id="phrase-source"></figcaption>
              </div>
              <div class="phrase-dots" id="phrase-dots"></div>
            </figure>
          </div>
          <div id="auth-card"></div>
        </div>
      </section>`;
    const card = container.querySelector('#auth-card');
    pintarCard(card, 'login');
    bindAuth(card);
    container.querySelector('#btn-explore').addEventListener('click', () => Router.go('residuos'));
    iniciarFrases(container);
  }

  return { render };
})();
