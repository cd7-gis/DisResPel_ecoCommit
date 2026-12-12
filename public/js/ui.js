window.UI = (function () {
  const RESIDUOS = [
    { key: 'aceite', emoji: '🛢️', color: '#d97706' },
    { key: 'pilas', emoji: '🔋', color: '#16a34a' },
    { key: 'medicamentos', emoji: '💊', color: '#db2777' },
    { key: 'bombillas', emoji: '💡', color: '#eab308' },
    { key: 'quimicos', emoji: '🧪', color: '#7c3aed' },
    { key: 'pinturas', emoji: '🎨', color: '#0ea5e9' }
  ];

  const CIUDADES = [
    { key: 'bogota', center: [4.6533, -74.0836], zoom: 11 },
    { key: 'soacha', center: [4.5794, -74.2168], zoom: 13 },
    { key: 'chia', center: [4.8619, -74.0325], zoom: 13 }
  ];

  const ICONS = {
    info: 'fa-circle-info',
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    error: 'fa-circle-xmark'
  };

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function num(n, decimals = 0) {
    return Number(n || 0).toLocaleString(I18n.locale(), { minimumFractionDigits: 0, maximumFractionDigits: decimals });
  }

  function fecha(s) {
    if (!s) return '';
    const d = new Date(String(s).slice(0, 10) + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return String(s);
    return d.toLocaleDateString(I18n.locale(), { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function residuo(key) {
    return RESIDUOS.find((r) => r.key === key);
  }

  function factores(lista) {
    const mapa = {};
    (lista || []).forEach((r) => {
      if (r.key && !mapa[r.key]) mapa[r.key] = r;
    });
    return mapa;
  }

  function notify(message, type = 'info') {
    const stack = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = `<i class="fa-solid ${ICONS[type] || ICONS.info}" aria-hidden="true"></i><span>${esc(message)}</span><button type="button" class="toast-close" aria-label="${esc(I18n.t('common.close'))}"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>`;
    let removed = false;
    const remove = () => {
      if (removed) return;
      removed = true;
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 220);
    };
    el.querySelector('button').addEventListener('click', remove);
    stack.appendChild(el);
    setTimeout(remove, 4500);
  }

  function errorMessage(err) {
    const key = 'errors.' + (err && err.code);
    const msg = I18n.t(key);
    return msg === key ? I18n.t('errors.server_error') : msg;
  }

  function loading(text) {
    return `<div class="state"><span class="spinner" aria-hidden="true"></span><p>${esc(text)}</p></div>`;
  }

  function setBusy(btn, busy, text) {
    if (busy) {
      btn.dataset.label = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner spinner-sm" aria-hidden="true"></span><span>${esc(text)}</span>`;
    } else {
      btn.disabled = false;
      if (btn.dataset.label) btn.innerHTML = btn.dataset.label;
    }
  }

  function stepper(active) {
    const steps = ['residuos', 'resultados', 'confirmacion'];
    return `<ol class="stepper">${steps
      .map((s, i) => {
        const n = i + 1;
        const cls = n < active ? 'done' : n === active ? 'current' : '';
        const mark = n < active ? '<i class="fa-solid fa-check" aria-hidden="true"></i>' : n;
        return `<li class="${cls}"${n === active ? ' aria-current="step"' : ''}><span class="step-num">${mark}</span><span>${esc(I18n.t('steps.' + s))}</span></li>`;
      })
      .join('')}</ol>`;
  }

  return { RESIDUOS, CIUDADES, esc, num, fecha, residuo, factores, notify, errorMessage, loading, setBusy, stepper };
})();
