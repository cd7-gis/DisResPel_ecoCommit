window.Api = (function () {
  function apiError(code, status) {
    const err = new Error(code);
    err.code = code;
    err.status = status;
    return err;
  }

  async function request(method, url, body) {
    const headers = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const token = Auth.token();
    if (token) headers.Authorization = 'Bearer ' + token;
    let res;
    try {
      res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    } catch (e) {
      throw apiError('network', 0);
    }
    let data = null;
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }
    if (!res.ok) {
      const code = (data && data.error) || 'server_error';
      if (res.status === 401 && token && (code === 'invalid_token' || code === 'auth_required')) Auth.expire();
      throw apiError(code, res.status);
    }
    return data;
  }

  return {
    register: (email, password) => request('POST', 'api/auth/register', { email, password }),
    login: (email, password) => request('POST', 'api/auth/login', { email, password }),
    me: () => request('GET', 'api/auth/me'),
    empresas: (ciudad, residuos) =>
      request('GET', 'api/empresas?ciudad=' + encodeURIComponent(ciudad) + '&residuos=' + encodeURIComponent(residuos.join(','))),
    impacto: () => request('GET', 'api/impacto'),
    registrar: (items) => request('POST', 'api/registros', { items }),
    resumen: () => request('GET', 'api/registros/resumen')
  };
})();
