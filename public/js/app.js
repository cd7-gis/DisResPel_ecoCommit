window.State = (function () {
  const KEY = 'disrespel.flujo';
  let s = {};
  try {
    s = JSON.parse(sessionStorage.getItem(KEY)) || {};
  } catch (e) {
    s = {};
  }
  return {
    ciudad: s.ciudad || null,
    residuos: Array.isArray(s.residuos) ? s.residuos : [],
    cantidades: s.cantidades && typeof s.cantidades === 'object' ? s.cantidades : {},
    impacto: null,
    cache: {},
    save() {
      sessionStorage.setItem(KEY, JSON.stringify({ ciudad: this.ciudad, residuos: this.residuos, cantidades: this.cantidades }));
    },
    reset() {
      this.residuos = [];
      this.cantidades = {};
      this.save();
    }
  };
})();

window.GuestLog = (function () {
  const KEY = 'disrespel.invitado';

  function all() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }

  function add(items) {
    const fecha = new Date().toISOString();
    const nuevos = items.map((i) => ({ residuo: i.residuo, cantidad: Number(i.cantidad), fecha }));
    localStorage.setItem(KEY, JSON.stringify(all().concat(nuevos)));
  }

  function resumen(factores) {
    const por = {};
    all().forEach((r) => {
      const f = factores[r.residuo];
      const cantidad = Number(r.cantidad) || 0;
      if (!por[r.residuo]) por[r.residuo] = { residuo: r.residuo, unidad: f ? f.unidad : null, registros: 0, cantidad: 0, litros_agua: 0, kg_co2: 0 };
      const p = por[r.residuo];
      p.registros += 1;
      p.cantidad += cantidad;
      if (f) {
        p.litros_agua += cantidad * Number(f.litros_agua);
        p.kg_co2 += cantidad * Number(f.kg_co2);
      }
    });
    const lista = Object.values(por);
    return {
      registros: lista.reduce((s, p) => s + p.registros, 0),
      litros_agua: lista.reduce((s, p) => s + p.litros_agua, 0),
      kg_co2: lista.reduce((s, p) => s + p.kg_co2, 0),
      por_residuo: lista
    };
  }

  return { all, add, resumen };
})();

(function () {
  const PREFS_KEY = 'disrespel.prefs';
  const FONT_MIN = 90;
  const FONT_MAX = 140;
  const FONT_STEP = 10;

  function cargarPrefs() {
    let p = {};
    try {
      p = JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
    } catch (e) {
      p = {};
    }
    const prefiereOscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return {
      lang: p.lang === 'en' ? 'en' : 'es',
      theme: p.theme === 'dark' || p.theme === 'light' ? p.theme : prefiereOscuro ? 'dark' : 'light',
      font: Number.isFinite(p.font) ? Math.min(FONT_MAX, Math.max(FONT_MIN, p.font)) : 100,
      contrast: p.contrast === true
    };
  }

  const prefs = cargarPrefs();

  function guardarPrefs() {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }

  function aplicarPrefs() {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.classList.toggle('high-contrast', prefs.contrast);
    root.style.fontSize = prefs.font + '%';
    document.querySelectorAll('[data-lang]').forEach((b) => {
      const on = b.dataset.lang === prefs.lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const themeBtn = document.getElementById('btn-theme');
    themeBtn.setAttribute('aria-pressed', String(prefs.theme === 'dark'));
    themeBtn.querySelector('i').className = prefs.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    document.getElementById('btn-contrast').setAttribute('aria-pressed', String(prefs.contrast));
    document.getElementById('btn-font-down').disabled = prefs.font <= FONT_MIN;
    document.getElementById('btn-font-up').disabled = prefs.font >= FONT_MAX;
  }

  function actualizarUsuario() {
    const logged = Auth.isLogged();
    const user = Auth.user();

    document.getElementById('user-chip').hidden = !logged;
    document.getElementById('btn-login-top').hidden = logged;
    document.getElementById('user-email').textContent = user ? user.email : '';
  }

  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => {
      if (prefs.lang === b.dataset.lang) return;
      prefs.lang = b.dataset.lang;
      guardarPrefs();
      I18n.setLang(prefs.lang);
      aplicarPrefs();
      Router.refresh();
    })
  );

  document.getElementById('btn-font-up').addEventListener('click', () => {
    prefs.font = Math.min(FONT_MAX, prefs.font + FONT_STEP);
    guardarPrefs();
    aplicarPrefs();
  });

  document.getElementById('btn-font-down').addEventListener('click', () => {
    prefs.font = Math.max(FONT_MIN, prefs.font - FONT_STEP);
    guardarPrefs();
    aplicarPrefs();
  });

  document.getElementById('btn-contrast').addEventListener('click', () => {
    prefs.contrast = !prefs.contrast;
    guardarPrefs();
    aplicarPrefs();
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    guardarPrefs();
    aplicarPrefs();
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    Auth.logout();
    UI.notify(I18n.t('auth.loggedOut'), 'info');
    if (Router.current() === 'inicio') Router.refresh();
  });

  document.addEventListener('auth:change', () => {
    actualizarUsuario();
    if (Router.current() === 'impacto') Router.refresh();
  });

  Router.register('inicio', Views.inicio);
  Router.register('residuos', Views.residuos);
  Router.register('resultados', Views.resultados);
  Router.register('confirmacion', Views.confirmacion);
  Router.register('impacto', Views.impacto);
  Router.register('guia', Views.guia);
  Router.register('eco-tips', Views.ecoTips);

  I18n.setLang(prefs.lang);
  aplicarPrefs();
  actualizarUsuario();
  Router.start();

  const teniaSesion = Auth.isLogged();
  Auth.verify().then(() => {
    if (teniaSesion && !Auth.isLogged() && Router.current() === 'inicio') Router.refresh();
  });
})();
