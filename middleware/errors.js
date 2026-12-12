function httpError(status, code) {
  const err = new Error(code);
  err.status = status;
  err.publicCode = code;
  return err;
}

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function notFound(req, res) {
  res.status(404).json({ error: 'not_found' });
}

function errorHandler(err, req, res, next) {
  const status = Number(err.status || err.statusCode) || 500;
  if (status >= 500) console.error(err);
  if (res.headersSent) return next(err);
  res.status(status).json({ error: status >= 500 ? 'server_error' : err.publicCode || 'bad_request' });
}

module.exports = { httpError, wrap, notFound, errorHandler };
