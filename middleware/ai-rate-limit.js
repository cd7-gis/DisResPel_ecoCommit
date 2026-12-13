const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 10;
const MAX_CLIENTS = 10000;
const buckets = new Map();

function pruneExpired(now) {
  for (const [ip, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(ip);
  }
}

const cleanupTimer = setInterval(() => pruneExpired(Date.now()), WINDOW_MS);
if (typeof cleanupTimer.unref === 'function') cleanupTimer.unref();

function aiRateLimit(req, res, next) {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  let bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_CLIENTS) {
      pruneExpired(now);
      if (buckets.size >= MAX_CLIENTS) {
        return res.status(503).json({ error: 'El asistente no está disponible temporalmente. Inténtalo de nuevo en un momento.' });
      }
    }
    bucket = { count: 0, resetAt: now + WINDOW_MS };
    buckets.set(ip, bucket);
  }

  res.setHeader('RateLimit-Limit', String(MAX_REQUESTS));
  res.setHeader('RateLimit-Remaining', String(Math.max(0, MAX_REQUESTS - bucket.count - 1)));
  res.setHeader('RateLimit-Reset', String(Math.ceil((bucket.resetAt - now) / 1000)));

  if (bucket.count >= MAX_REQUESTS) {
    res.setHeader('Retry-After', String(Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))));
    return res.status(429).json({
      error: 'Has alcanzado el límite de 10 consultas por minuto. Inténtalo de nuevo en un momento.'
    });
  }

  bucket.count += 1;
  return next();
}

module.exports = { aiRateLimit };
