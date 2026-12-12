
window.Auth = (function () {
  const KEY = 'disrespel.session';
  let session = cargar();

  function cargar() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      return s && s.token ? s : null;
    } catch (e) {
      return null;
    }
  }

  function guardar(s) {
    session = s;
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
    document.dispatchEvent(new CustomEvent('auth:change'));
  }

  async function login(email, password) {
    const r = await Api.login(email, password);
    guardar({ token: r.token, user: r.user });
    return r.user;
  }

  async function register(email, password) {
    const r = await Api.register(email, password);
    guardar({ token: r.token, user: r.user });
    return r.user;
  }

  async function verify() {
    if (!session) return null;
    try {
      const r = await Api.me();
      guardar({ token: session.token, user: r.user });
      return r.user;
    } catch (e) {
      if (e.status === 401) guardar(null);
      return session ? session.user : null;
    }
  }

  function logout() {
    guardar(null);
  }

  function expire() {
    if (!session) return;
    guardar(null);
    UI.notify(I18n.t('errors.invalid_token'), 'warning');
  }

  return {
    token: () => (session ? session.token : null),
    user: () => (session ? session.user : null),
    isLogged: () => !!(session && session.token),
    login,
    register,
    verify,
    logout,
    expire
  };
})();
