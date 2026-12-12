window.Router = (function () {
  const routes = {};
  let current = null;
  let leave = [];

  function register(name, view) {
    routes[name] = view;
  }

  function parse() {
    const name = location.hash.replace(/^#\/?/, '').split(/[?/]/)[0];
    return routes[name] ? name : 'inicio';
  }

  function go(name) {
    const target = '#/' + name;
    if (location.hash === target) render();
    else location.hash = target;
  }

  function runLeave() {
    const fns = leave;
    leave = [];
    fns.forEach((fn) => {
      try {
        fn();
      } catch (e) {
        console.error(e);
      }
    });
  }

  function render() {
    const name = parse();
    const view = routes[name];
    if (view.guard) {
      const redirect = view.guard();
      if (redirect && redirect !== name) {
        go(redirect);
        return;
      }
    }
    runLeave();
    current = name;
    const container = document.getElementById('app');
    container.innerHTML = '';
    container.className = 'app view-' + name;
    document.querySelectorAll('[data-route]').forEach((a) => {
      const on = a.dataset.route === name;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = I18n.t('titles.' + name) + ' · DisRespel';
    window.scrollTo(0, 0);
    Promise.resolve(view.render(container)).catch((err) => {
      console.error(err);
      UI.notify(UI.errorMessage(err), 'error');
    });
    container.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', render);

  return {
    register,
    go,
    start: render,
    refresh: render,
    onLeave: (fn) => leave.push(fn),
    current: () => current
  };
})();
