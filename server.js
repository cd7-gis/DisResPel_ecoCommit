const path = require('path');
const express = require('express');
const config = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errors');
const { seed } = require('./db/seed');

const { port } = config.server();
config.auth();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

app.use('/api', routes);
app.use('/api', notFound);

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  if (req.path.startsWith('/api/')) return next();
  if (path.extname(req.path)) return next();
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(errorHandler);

app.listen(port, () => {
  console.log('DisResPel Bogotá Región en ejecución');
  seed()
    .then((r) => {
      console.log(`Siembra completada: empresas=${r.empresas} impacto=${r.impacto} respuestas_ia=${r.respuestas}`);
      r.avisos.forEach((a) => console.log(`Aviso de siembra: ${a}`));
    })
    .catch((err) => console.error('Error al sembrar datos:', err.message));
});
