# DisResPel

*Transforma tus residuos, protege tus ecosistemas.*
 
Asistente para que hogares y familias de Bogotá, Soacha y Chía dispongan correctamente sus residuos peligrosos y midan su impacto ambiental.

> Este es un prototipo de hackatón. No es un canal oficial de la Alcaldía de Bogotá, ni de la Gobernación de Cundinamarca, ni de ninguna entidad pública. Los datos de las empresas son ficticios para el prototipo.

## Equipo ecoCommit

| Integrante | Correo | GitHub |
|---|---|---|
| Cristian David Cañas Ospina | pinacris002@gmail.com | https://github.com/cd7-gis |

## Descripción breve

**Problema.** Los hogares no saben qué residuos de casa son peligrosos ni cómo prepararlos para entregarlos. Los puntos de recepción están dispersos y son poco conocidos. Por eso muchos residuos terminan en el relleno Doña Juana o en el desagüe.

**Usuario.** Hogares y familias de Bogotá, Soacha y Chía. Esto incluye a personas con baja visión y a visitantes que prefieren usar la app en inglés.

**Beneficio.** En menos de un minuto la persona sabe cómo preparar su residuo, dónde llevarlo y cuánta agua y CO₂ evita al hacerlo.

**Solución.** Una SPA donde la persona elige su ciudad y entre 6 tipos de residuo: aceite de cocina, pilas, medicamentos, bombillas, químicos y pinturas. La app muestra una guía de preparación y los puntos de recepción en un mapa Leaflet con imágenes Esri. Con el botón «Ya lo llevé» se registra la entrega, y el panel «Mi impacto» acumula el agua y el CO₂ evitados. Funciona en modo invitado, en español e inglés y con opciones de accesibilidad. Además, la app cuenta con un Asistente de IA flotante (RAG/LLM) que permite a los usuarios hacer consultas abiertas en tiempo real sobre casos atípicos, mejorando la accesibilidad de la información. Además, integra la sección «EcoTips» en una sola vista con el código de colores, tipos de residuos, normativa y seis EcoTips ilustrados con fotografías de agua, canecas, pilas, medicamentos, bombillas y pinturas. El mapa incorpora un contorno GeoJSON esquemático de cobertura regional y códigos únicos por punto.

### Contexto ampliado: el problema y la oportunidad

**El problema real: la cara oculta de la basura doméstica.** En Bogotá y los municipios de la sabana (Soacha, Chía), la gestión de residuos se enfoca en lo visible: bolsas de basura y reciclaje tradicional. Sin embargo, existe una categoría invisible pero altamente tóxica: **los residuos peligrosos de origen doméstico** (aceites usados, pilas, medicamentos vencidos, bombillas, químicos y pinturas).

La mayoría de las familias no sabe cómo preparar estos residuos y, ante la falta de información clara, terminan arrojándolos a la basura común o al desagüe. Esto genera un impacto devastador: la contaminación de los páramos que nos surten de agua, el envenenamiento de nuestros humedales y una presión innecesaria sobre el relleno sanitario Doña Juana. El problema no es la falta de voluntad de la gente, sino la **falta de un puente de información inmediato**.

**La oportunidad: un ecosistema para empresas y empleos verdes.** DisResPel no es solo una guía ciudadana: su visión es ser un **directorio vivo y conector entre la ciudadanía y el sector empresarial**. En este prototipo los puntos de recepción son datos ficticios; en una versión real los publicarían gestores verificados.

1. **Visibilidad para gestores de residuos.** Muchas empresas, fundaciones y emprendimientos locales dedicados al acopio y tratamiento de residuos peligrosos operan en el anonimato. La app les ofrece una vitrina digital para mostrar sus servicios, horarios y puntos de recolección a miles de ciudadanos que buscan exactamente lo que ellos ofrecen.
2. **Impulso al empleo verde.** Al facilitar que los hogares lleven correctamente estos materiales, aumenta el volumen de residuos recuperables. Esto dinamiza la cadena de valor de la economía circular y fomenta la creación de empleos técnicos en plantas de tratamiento y logística.
3. **Trazabilidad y confianza.** Las personas dejan de regalar sus residuos a terceros no autorizados y conectan con empresas formales, mientras estas obtienen un flujo constante de materiales limpios y correctamente preparados.

**El beneficio para el ciudadano.** Para las familias, la app reduce la fricción a cero. Saben exactamente qué hacer con su residuo, dónde llevarlo en su localidad o municipio y en qué horario. Además, al acumular su «Impacto ambiental» en la app, el ciudadano empodera su acción individual y comprueba, con estimaciones con fuente citada (litros de agua protegidos, kg de CO₂ evitados), que su esfuerzo en casa ayuda directamente a los ecosistemas de la región.

**Uso de IA y MCP:** Utilizamos Think4Ever como plataforma central y conectamos OpenAI Codex vía MCP. Para garantizar la seguridad del usuario, implementamos un enfoque híbrido (RAG + API de Google Gemini): las reglas deterministas y la recuperación léxica desde `knowledge_base.json` ofrecen respuestas locales; cuando no hay una coincidencia suficiente, el asistente puede usar la API de Google Gemini con esa base de conocimiento como contexto y un System Prompt que limita el tema y evita inventar información. El uso generativo requiere configurar `GEMINI_API_KEY` en el entorno del servidor; la clave nunca se expone en el frontend.

### Cómo se construyó el prompt

El prompt de la interfaz se redactó con apoyo de Codex y luego se desplegó en Think4ever / ThinkTogether para generar la app.

![Prompt usado en Think4ever](docs/prompt-codex-think4ever.png)

## Fuentes y Trazabilidad

- [Concejo de Bogotá](https://concejodebogota.gov.co/) — contexto e iniciativas ambientales distritales; los factores de impacto de la app son estimaciones de prototipo y deben leerse con las advertencias de cada pantalla.
- [SINIA Perú: material educativo sobre aceite de cocina usado](https://sinia.minam.gob.pe/sites/default/files/archivos/public/docs/62-%20RA%202024%20MD%20PICHANAQUI%20%20%28JUN%C3%8DN%29.pdf) — referencia educativa para ilustrar que el aceite usado puede afectar el agua; no representa una medición local de Bogotá.
- [Decreto 1076 de 2015 — Sector Ambiente](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=78153).
- [Resolución 2184 de 2019 — Código de Colores](https://www.minambiente.gov.co/documento-normativa/resolucion-2184-de-2019/).
- [Ley 1259 de 2008 — Comparendo Ambiental](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34388).
- [Secretaría Distrital de Ambiente — recolección de aceite vegetal usado](https://www2.ambientebogota.gov.co/nosotros/gestion-ambiental/bogota-sostenible/consumo-sostenible/ciclo-de-vida/recoleccion-de-aceite-vegetal-usado).
- [CVC — manejo del aceite de cocina usado](https://cvc.gov.co/boletin-prensa-140-2024).
- [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9) — mapa base.

Este es un prototipo de hackatón. No es un canal oficial de la Alcaldía de Bogotá, ni de la Gobernación de Cundinamarca, ni de ninguna entidad pública. Los datos de las empresas son ficticios para el prototipo. El contorno del mapa es esquemático, no oficial; los puntos de recepción y factores ambientales deben verificarse antes de cualquier uso real.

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



### 2. Resultados para envases de químicos



### 3. Resultados para aceite usado y mapa



### 4. Confirmación de cantidades



### 5. Entrega registrada



### 6. Mi impacto: resumen



### 7. Mi impacto: desglose por residuo



## Proceso de desarrollo

La app se desarrolló con Codex, que ayudó a redactar el prompt, y se ejecutó en T4E (Think4ever / ThinkTogether).

![Prompt redactado con Codex y la app ejecutándose en T4E](docs/capturas/08-desarrollo-codex-t4e.png)

## Stack

- Node.js 18+ y Express
- MySQL 8 con mysql2
- HTML, CSS y JS sin framework, más Leaflet con tiles Esri World Imagery
- bcryptjs, jsonwebtoken, csv-parse y dotenv

## Estructura

    server.js              punto de entrada
    db.js                  pool MySQL
    config/env.js          lectura de variables de entorno
    db/schema.sql          tablas
    db/seed.js             siembra desde data.csv e impacto.csv
    routes/ controllers/ services/ middleware/ utils/
    public/index.html      SPA
    public/css/styles.css
    public/js/             app.js, api.js, auth.js, ui.js, router.js, i18n.js, views/guia.js
    BLUEPRINT.md           blueprint de 16 puntos

## Variables de entorno

| Variable | Uso |
|---|---|
| DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME | Conexión MySQL |
| PORT | Puerto HTTP |
| JWT_SECRET | Clave para firmar las sesiones |
| AI_PROVIDER | `openai` (predeterminado) o `gemini` |
| AI_MODEL | Identificador del modelo; predeterminado `gpt-4o-mini` para Google Gemini |
| OPENAI_API_KEY | Clave privada para Google Gemini; secreto del servicio T4E |
| GEMINI_API_KEY | Clave privada para Gemini si se selecciona ese proveedor |

Las credenciales son opcionales para que el servidor arranque; sin la clave correspondiente, el endpoint responde con un mensaje de configuración pendiente. En T4E guarda las claves como secretos del servicio. Nunca incluyas claves reales en `.env.example`, el frontend ni GitHub.

## Descarga del proyecto

El código es público en https://github.com/cd7-gis/DisResPel_ecoCommit. Hay tres formas de obtenerlo:

1. **Con Git:**

       git clone https://github.com/cd7-gis/DisResPel_ecoCommit.git
       cd DisResPel_ecoCommit

2. **Como ZIP:** en GitHub, botón **Code → Download ZIP**, o con el enlace directo https://github.com/cd7-gis/DisResPel_ecoCommit/archive/refs/heads/main.zip. Después descomprime el archivo y entra en la carpeta.

3. **Desde T4E (Think4ever / ThinkTogether):** el código vive en la rama `main` del repositorio y se publica con **Version Control → Commit**.

> Nota: `.env` y `node_modules` no vienen en la descarga. Crea `.env` a partir de `.env.example` y ejecuta `npm install` antes de arrancar.

## Uso de las herramientas

### T4E (Think4ever) y GitHub

El proyecto se diseñó y desarrolló en T4E (Think4ever / ThinkTogether). En el modo Design se definieron el concepto, los requisitos y los documentos, y en el modo DEV se escribió el código. Los cambios se publican desde **Version Control → Commit Changes** a la rama `main` del repositorio público https://github.com/cd7-gis/DisResPel_ecoCommit.

![Commit desde T4E a GitHub](docs/capturas/herramientas-t4e-github.png)

### Codex

Se usó Codex como asistente para redactar este README y para generar el guion de presentación del pitch, con una duración aproximada de 1:45 a 1:55.

![README y guion de presentación con Codex](docs/capturas/herramientas-codex-guion.png)

## Funcionalidades recientes

- Login y registro muestran un aviso de bienvenida; el modo invitado informa que el progreso solo se guarda localmente.
- **EcoTips** reúne diez tarjetas ilustradas, incluida movilidad sostenible, siembra, conservación y consumo local.
- La leyenda Leaflet aparece debajo del mapa y muestra el contorno esquemático irregular de Bogotá, Soacha, Chía y municipios vecinos, junto con los residuos seleccionados. Un botón permite ampliar el mapa a pantalla completa. La atribución visible es **Creado por ecoCommit**. Los trazos son ilustrativos, no representan límites oficiales y no cubren los marcadores.

## Requisitos y ejecución rápida

Requisitos: Node.js 18 o superior, npm y una instancia MySQL disponible. En la raíz del proyecto:

1. Ejecuta `npm install`.
2. Copia `.env.example` como `.env` y configura `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `JWT_SECRET`.
3. Para respuestas generativas, configura `AI_PROVIDER=gemini`, `AI_MODEL=gemini-3.5-flash-lite` y `GEMINI_API_KEY` en el entorno del servidor. Nunca publiques la clave ni la incluyas en el frontend.
4. Ejecuta `npm run seed` si necesitas sembrar los datos de demostración y luego `npm start`.

En Think4Ever, agrega `GEMINI_API_KEY` como secreto del servicio y reinícialo. El contorno GeoJSON es esquemático, no oficial. **Creado por ecoCommit.**

## Ejecución local

1. Crear la base de datos y aplicar el esquema:

       mysql -u USUARIO -p NOMBRE_BD < db/schema.sql

2. Copiar `data.csv` e `impacto.csv` en la raíz del proyecto.
3. Instalar las dependencias y arrancar:

       npm install
       npm start

El servidor siembra `empresas` e `impacto` al arrancar. Si un CSV no existe, el servidor arranca igual y lo indica en el log.

## Correr en local (Windows)

Requisitos: Node.js 18 o superior y MySQL 8 con el cliente `mysql` en el PATH.

1. Coloca el código en la carpeta del proyecto:

       git clone https://github.com/cd7-gis/DisResPel_ecoCommit.git C:\programacion\ecoCommit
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

## Asistente IA

El chat flotante usa POST api/ai-chat; valida preguntas de hasta 500 caracteres e historial de hasta 10 mensajes, y aplica un límite de 10 solicitudes por minuto por IP. El proveedor se selecciona con AI_PROVIDER (openai o gemini) y el modelo con AI_MODEL. Las claves OPENAI_API_KEY y GEMINI_API_KEY se guardan como secretos del servicio en T4E; localmente se configuran en .env, que está excluido de Git. Nunca se envían claves al navegador.

knowledge_base.json contiene respuestas curadas, separación por colores, categorías de residuos y referencias normativas oficiales. ai_service.js aplica recuperación léxica por palabras clave: si encuentra una respuesta de alta relevancia, devuelve la guía revisada directamente; si no, el backend envía el contexto de la base local junto con la recuperación adicional de MySQL al proveedor LLM. Es un RAG léxico, no un sistema de embeddings ni entrenamiento del modelo.

La sección Guía Ambiental presenta el mismo contenido y enlaza a las fuentes oficiales. Los puntos de recepción del catálogo son datos ficticios del prototipo: el asistente no debe recomendar desplazarse a ellos. El servicio responde de manera amable cuando falta una clave de proveedor. El rate limiter usa memoria y protege una instancia Node; para varias réplicas debe reemplazarse por un almacén compartido.

## API

| Método | Ruta | Auth |
|---|---|---|
| POST | api/auth/register | No |
| POST | api/auth/login | No |
| GET | api/auth/me | Bearer |
| GET | api/empresas?ciudad=bogota&residuos=aceite,pilas | No |
| GET | api/impacto | No |
| GET | api/knowledge-base | No |
| POST | api/registros  `{ "items": [{ "residuo": "pilas", "cantidad": 2 }] }` | Bearer |
| GET | api/registros/resumen | Bearer |
| POST | api/ai-chat { "message": "texto (máx. 500 caracteres)", "history": [{ "role": "user", "content": "..." }] } | No |

## Oportunidades de mejora

**Datos y confianza**

- Reemplazar los 16 puntos ficticios por gestores de residuos verificados.
- Buscar fuentes para los factores de medicamentos, químicos y pinturas, y para todos los valores de CO₂.
- Conectar con datos abiertos oficiales en lugar de cargar los CSV a mano.

**Producto**

- Un portal para que los gestores registren y actualicen sus puntos y horarios.
- Ordenar los puntos por cercanía usando la geolocalización del usuario.
- Validar la entrega con un código QR en el punto de recepción (hoy el propio usuario la registra).
- Añadir más municipios de la sabana y más residuos, como RAEE y llantas.
- Recordatorios de jornadas de recolección.
- Compartir el impacto acumulado en redes sociales.

**Técnicas**

- Tests automatizados y CI con GitHub Actions.
- Límite de intentos en el login y el registro.
- Un script de migración (hoy el esquema se aplica a mano).
- PWA con uso sin conexión.
- Auditoría de accesibilidad WCAG.
- Docker Compose para levantar la app y MySQL con un solo comando.
