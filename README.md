# DisRespel Bogotá Región

Asistente para que hogares y familias de Bogotá, Soacha y Chía dispongan correctamente sus residuos peligrosos y midan su impacto ambiental.

> Prototipo de hackatón. No es un canal oficial de la Alcaldía de Bogotá ni de ninguna entidad pública. Verifica la información en la fuente oficial.

## Equipo ecoCommit

| Integrante | Correo | GitHub |
|---|---|---|
| Cristian David Cañas Ospina | pinacris002@gmail.com | https://github.com/cd7-gis |

## Descripción breve

**Problema.** Los hogares no saben qué residuos de casa son peligrosos ni cómo prepararlos para entregarlos. Los puntos de recepción están dispersos y son poco conocidos. Por eso muchos residuos terminan en el relleno Doña Juana o en el desagüe.

**Usuario.** Hogares y familias de Bogotá, Soacha y Chía. Esto incluye a personas con baja visión y a visitantes que prefieren usar la app en inglés.

**Beneficio.** En menos de un minuto la persona sabe cómo preparar su residuo, dónde llevarlo y cuánta agua y CO₂ evita al hacerlo.

**Solución.** Una SPA donde la persona elige su ciudad y entre 6 tipos de residuo: aceite de cocina, pilas, medicamentos, bombillas, químicos y pinturas. La app muestra una guía de preparación y los puntos de recepción en un mapa Leaflet con imágenes Esri. Con el botón «Ya lo llevé» se registra la entrega, y el panel «Mi impacto» acumula el agua y el CO₂ evitados. Funciona en modo invitado, en español e inglés y con opciones de accesibilidad.

**Uso de IA.**

- **Codex:** se usó para redactar el prompt de la interfaz. Un prompt más claro y preciso redujo los errores y aprovechó mejor los tokens limitados de la hackatón.
- **Think (asistente de IA de ThinkTogether):** generó el blueprint, el esquema MySQL, el backend Express y el frontend a partir de ese prompt.
- El equipo revisó y validó todo el resultado. La app no usa IA en tiempo de ejecución.

### Cómo se construyó el prompt

El prompt de la interfaz se redactó con apoyo de Codex y luego se desplegó en Think4ever / ThinkTogether para generar la app.

![Prompt usado en Think4ever](docs/prompt-codex-think4ever.png)

**Fuentes.** Concejo de Bogotá (2025), Secretaría Distrital de Ambiente, UAESP (relleno Doña Juana), Unsplash (imágenes) y Esri World Imagery (mapa base). Las empresas de recepción son **datos de prototipo**: los 16 puntos están marcados como «Dato ficticio» y deben verificarse antes de cualquier uso real.

**Factores de impacto (litros de agua protegidos).** Fórmula: `litros_agua_protegidos = cantidad × factor`.

| Residuo | Factor | Unidad | Fuente |
|---|---|---|---|
| Aceite de cocina usado | 40.000 L | litro | Gonzales Canal y Gonzáles Ubierna (2017), citado en el diagnóstico de SINIA Perú |
| Bombillas fluorescentes | 6.000 L | unidad | Concejo de Bogotá, Proyecto de Acuerdo 49 de 2015 |
| Pilas y baterías | 3.000 L | unidad | Senado de la Nación Argentina (valor para pila común, el más conservador) |
| Medicamentos vencidos | 500 L | kg | Dato de prototipo, sin fuente verificada |
| Químicos domésticos | 1.000 L | litro | Dato de prototipo, sin fuente verificada |
| Pinturas y solventes | 800 L | litro | Dato de prototipo, sin fuente verificada |

> Advertencia: los factores de medicamentos, químicos y pinturas, y todos los valores de CO₂, son **datos de prototipo** sin fuente verificada. La pantalla de Resultados muestra la fuente o este aviso en la caja «Impacto» de cada residuo.

**MCP adicional utilizado.** think4ever / ThinkTogether (este espacio de trabajo) para el concepto, la base de datos MySQL, el servicio de la app y el despliegue; GitHub para el control de versiones y la publicación del código (https://github.com/cd7-gis); y Codex como apoyo para redactar el prompt de la interfaz.

## Capturas de pantalla

Recorrido completo de la app: Residuos → Resultados → Confirmación → Mi impacto.

### 1. Selección de ciudad y residuos

![Paso 1: selección de la ciudad y de los residuos peligrosos mediante chips](docs/capturas/01-seleccion-residuos.png)

### 2. Resultados para envases de químicos

![Paso 2: resultados para envases de químicos con las cajas de preparación e impacto, la tarjeta «Dato ficticio» y el mapa Leaflet con imágenes Esri](docs/capturas/02-resultados-quimicos.png)

### 3. Resultados para aceite usado y mapa

![Paso 2: resultados para aceite de cocina usado con los puntos de recepción y la leyenda del mapa](docs/capturas/03-resultados-aceite-mapa.png)

### 4. Confirmación de cantidades

![Paso 3: formulario de cantidades por residuo con el botón «Ya lo llevé»](docs/capturas/04-confirmacion-cantidades.png)

### 5. Entrega registrada

![Paso 3: mensaje de entrega registrada con el impacto ambiental acumulado](docs/capturas/05-confirmacion-registrado.png)

### 6. Mi impacto: resumen

![Panel Mi impacto con el total de residuos entregados, los litros de agua protegidos y los kg de CO₂ evitados](docs/capturas/06-mi-impacto-resumen.png)

### 7. Mi impacto: desglose por residuo

![Panel Mi impacto con el desglose y las barras de impacto por tipo de residuo](docs/capturas/07-mi-impacto-por-residuo.png)

## Proceso de desarrollo

La app se desarrolló con Codex, que ayudó a redactar el prompt, y se ejecutó en T4E (Think4ever / ThinkTogether).

![Prompt redactado con Codex y la app ejecutándose en T4E](docs/capturas/08-desarrollo-codex-t4e.png)

## Stack

- Node.js 18+ y Express
- MySQL 8 con mysql2
- HTML, CSS y JS sin framework, más Leaflet con tiles Esri World Imagery
- bcryptjs, jsonwebtoken y csv-parse

## Estructura

    server.js              punto de entrada
    db.js                  pool MySQL
    config/env.js          lectura de variables de entorno
    db/schema.sql          tablas
    db/seed.js             siembra desde data.csv e impacto.csv
    routes/ controllers/ services/ middleware/ utils/
    public/index.html      SPA
    public/css/styles.css
    public/js/             app.js, api.js, auth.js, ui.js, router.js, i18n.js, views/
    BLUEPRINT.md           blueprint de 16 puntos

## Variables de entorno

| Variable | Uso |
|---|---|
| DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME | Conexión MySQL |
| PORT | Puerto HTTP |
| JWT_SECRET | Clave para firmar las sesiones |

Si falta alguna, el servidor no arranca y muestra el nombre de la variable que falta.

## Ejecución local

1. Crear la base de datos y aplicar el esquema:

       mysql -u USUARIO -p NOMBRE_BD < db/schema.sql

2. Copiar `data.csv` e `impacto.csv` en la raíz del proyecto.
3. Instalar las dependencias y arrancar:

       npm install
       npm start

El servidor siembra `empresas` e `impacto` al arrancar. Si un CSV no existe, el servidor arranca igual y lo indica en el log.

## Correr en local (Windows)

Requisitos: Node.js 20.6 o superior (para `--env-file`) y MySQL 8 con el cliente `mysql` en el PATH.

1. Coloca el código en la carpeta del proyecto:

       git clone URL_DEL_REPOSITORIO C:\programacion\ecoCommit
       cd C:\programacion\ecoCommit

2. Crea la base de datos:

       mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS ecocommit CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

3. Aplica el esquema y los datos de ejemplo (16 puntos en Bogotá, Soacha y Chía, y 6 factores de impacto).

   En **cmd**:

       mysql -u root -p --default-character-set=utf8mb4 ecocommit < db\schema.sql
       mysql -u root -p --default-character-set=utf8mb4 ecocommit < db\demo.sql

   En **PowerShell** (`<` no funciona ahí):

       mysql -u root -p --default-character-set=utf8mb4 ecocommit -e "source db/schema.sql"
       mysql -u root -p --default-character-set=utf8mb4 ecocommit -e "source db/demo.sql"

4. Crea tu archivo `.env` a partir de la plantilla y edita la contraseña de MySQL y `JWT_SECRET`:

       copy .env.example .env            (cmd)
       Copy-Item .env.example .env       (PowerShell)

5. Instala las dependencias y arranca:

       npm install
       npm run local

6. Abre http://localhost:3000 en el navegador.

Si no tienes `data.csv` ni `impacto.csv`, el log mostrará un aviso de siembra. Es normal: los datos ya vienen de `db/demo.sql`.

`.env` y `node_modules` están en `.gitignore` y no se suben al repositorio.

## Formato de los CSV

Se acepta `,` o `;` como separador y la primera fila debe ser la cabecera.

`data.csv`:

    ciudad,nombre,residuo,subtipo,direccion,lat,lon,horario,costo_cop,url_fuente,fecha_verificacion

`impacto.csv`:

    residuo,unidad,litros_agua,kg_co2

Detalles de interpretación:

- `residuo` se reconoce por palabra clave: aceite, pila/batería, medicamento, bombilla/lámpara, químico, pintura/solvente.
- `costo_cop` acepta `0`, `Gratis` o un valor como `15000` o `$15.000`.
- `fecha_verificacion` acepta `AAAA-MM-DD` o `DD/MM/AAAA`.

## Volver a sembrar

La siembra es idempotente: actualiza los registros existentes y no los duplica.

- Reiniciar el servicio, o
- ejecutar `npm run seed`.

## API

| Método | Ruta | Auth |
|---|---|---|
| POST | api/auth/register | No |
| POST | api/auth/login | No |
| GET | api/auth/me | Bearer |
| GET | api/empresas?ciudad=bogota&residuos=aceite,pilas | No |
| GET | api/impacto | No |
| POST | api/registros  `{ "items": [{ "residuo": "pilas", "cantidad": 2 }] }` | Bearer |
| GET | api/registros/resumen | Bearer |
