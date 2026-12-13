
# Blueprint — DisResPel Bogotá Región

> Prototipo de hackatón. No es un canal oficial de la Alcaldía de Bogotá ni de ninguna entidad pública. Verifica la información en la fuente oficial.

## 1. Visión

Que cada hogar de Bogotá, Soacha y Chía sepa en menos de un minuto cómo preparar sus residuos peligrosos domésticos, dónde llevarlos y cuánto impacto ambiental evita al hacerlo.

## 2. Problema

- Los hogares no saben qué residuos de casa son peligrosos ni cómo prepararlos.
- La información de puntos de recepción está dispersa y no se puede filtrar por ciudad y por residuo.
- Nadie ve el beneficio de disponer bien: no existe una medida personal de agua protegida ni de CO₂ evitado.
- Muchos residuos terminan en el relleno Doña Juana o en el desagüe.

## 3. Actores

| Actor | Descripción |
|---|---|
| Invitado | Consulta preparación, impacto, empresas y mapa. No guarda historial. |
| Usuario registrado | Igual que el invitado. Además guarda sus disposiciones y ve su panel «Mi impacto». |
| Operador del prototipo | Sube `data.csv` e `impacto.csv` y reinicia el servicio para sembrar los datos. |

## 4. Requisitos funcionales (RF)

| ID | Requisito |
|---|---|
| RF01 | Al iniciar, el servidor lee `data.csv` e `impacto.csv` y siembra las tablas `empresas` e `impacto` sin crear duplicados. |
| RF02 | La pantalla de inicio muestra el título, el subtítulo, el aviso de hackatón, el fondo de humedal y 4 frases ambientales que rotan cada 5 s en ES/EN. |
| RF03 | El usuario puede registrarse e iniciar sesión con correo y contraseña. |
| RF04 | El usuario puede continuar sin registrarse (modo invitado). |
| RF05 | El usuario elige una ciudad (Bogotá, Soacha o Chía) y uno o varios residuos, que se muestran como chips. |
| RF06 | Para cada residuo se muestran: caja de preparación (verde ♻️), caja de impacto (azul 💧) y empresas en orden alfabético, cada una con la etiqueta «Dato ficticio» ⚠️. |
| RF07 | La pantalla de Resultados muestra un mapa Leaflet con tiles Esri World Imagery y un marcador por empresa. |
| RF08 | El botón «Ya lo llevé» guarda los registros del usuario autenticado en la tabla `registros`. |
| RF09 | La confirmación muestra el impacto de la disposición actual y, si hay sesión, el impacto acumulado del usuario. |
| RF10 | «Mi impacto» muestra el total de residuos dispuestos, los litros de agua protegidos y los kg de CO₂ evitados, con barras por residuo. Solo está disponible con sesión iniciada. |
| RF11 | La interfaz ofrece selector ES/EN, tema claro/oscuro, botones A+/A− y alto contraste. Las preferencias persisten en localStorage. |

## 5. Requisitos no funcionales (RNF)

| ID | Requisito |
|---|---|
| RNF01 | Stack: Node.js + Express, MySQL (mysql2), HTML/CSS/JS sin framework, Leaflet. |
| RNF02 | Todos los botones tienen un área táctil de al menos 48 px. |
| RNF03 | Las contraseñas se guardan con bcrypt y nunca en texto plano. La sesión usa JWT firmado con `JWT_SECRET`, que se lee del entorno. |
| RNF04 | Ninguna credencial está en el código. La conexión a MySQL se toma de las variables `DB_*`. |
| RNF05 | El código no tiene comentarios. |
| RNF06 | Las rutas del frontend son relativas para funcionar detrás de un proxy. |
| RNF07 | El arranque no depende de que los CSV existan: si faltan, el servidor sigue y lo registra en el log. |
| RNF08 | Los datos externos se escapan antes de renderizarse en el HTML (prevención de XSS). |
| RNF09 | No hay geolocalización. Las únicas imágenes y mapas externos son de Unsplash y Esri. |

## 6. Historias de usuario

1. Como madre de familia, quiero saber cómo preparar el aceite usado para no tirarlo por el desagüe.
2. Como residente de Soacha, quiero ver solo los puntos de recepción de mi ciudad.
3. Como usuario, quiero seleccionar varios residuos a la vez para resolver todo en una sola salida.
4. Como usuario registrado, quiero registrar que ya llevé mis residuos para ver mi impacto acumulado.
5. Como persona con baja visión, quiero agrandar la letra y activar alto contraste.
6. Como visitante extranjero, quiero usar la app en inglés.
7. Como invitado, quiero consultar sin crear una cuenta.

## 7. Casos de uso

| CU | Nombre | Flujo principal |
|---|---|---|
| CU01 | Registrarse | Ingresar correo y contraseña de al menos 8 caracteres → la API crea el usuario → se guarda el token → ir a Residuos. |
| CU02 | Iniciar sesión | Ingresar credenciales → validación con bcrypt → JWT → ir a Residuos. |
| CU03 | Continuar como invitado | Clic en «Continuar sin registrarse» → ir a Residuos. |
| CU04 | Seleccionar residuos | Elegir ciudad → elegir residuos (chips) → «Ver dónde llevarlos». |
| CU05 | Consultar resultados | La API devuelve las empresas filtradas y ordenadas, más los factores de impacto → se muestran las cajas, las tarjetas y el mapa. |
| CU06 | Confirmar disposición | Ajustar cantidades → «Ya lo llevé» → si hay sesión, POST `/api/registros` → se muestra el acumulado. |
| CU07 | Ver Mi impacto | GET `/api/registros/resumen` → tarjetas de totales y barras por residuo. |
| CU08 | Ajustar accesibilidad | Idioma, tema, tamaño de letra y contraste → se guardan en localStorage. |

## 8. Reglas de negocio

- RN01: Solo existen 6 residuos: aceite, pilas, medicamentos, bombillas, químicos y pinturas.
- RN02: Solo existen 3 ciudades: Bogotá, Soacha y Chía.
- RN03: Las empresas se ordenan alfabéticamente por nombre (es, sin distinguir mayúsculas).
- RN04: Toda empresa se muestra con la etiqueta «Dato ficticio» ⚠️.
- RN05: Un `costo_cop` de 0 se muestra como «Gratis»; si no, como «$X COP».
- RN06: Impacto de un registro = `cantidad × factor` del residuo en la tabla `impacto` (litros_agua y kg_co2).
- RN07: El número de residuos dispuestos es la cantidad de filas en `registros` del usuario.
- RN08: La cantidad por residuo debe estar entre 0,1 y 1.000 unidades.
- RN09: El modo invitado nunca escribe en la base de datos.
- RN10: Los nombres de residuo y ciudad de los CSV se normalizan (sin tildes y en minúsculas) para emparejarlos con las claves internas.

## 9. Modelo Entidad-Relación

    usuarios (1) ───────< (N) registros
    empresas      (independiente, alimentada por data.csv)
    impacto       (independiente, alimentada por impacto.csv)
    registros.residuo  ⇢ impacto.residuo  (relación lógica por clave normalizada)
    empresas.residuo   ⇢ impacto.residuo  (relación lógica por clave normalizada)

## 10. Diccionario de datos

**empresas**

| Campo | Tipo | Nulo | Descripción |
|---|---|---|---|
| id | INT AI PK | No | Identificador |
| ciudad | VARCHAR(60) | No | Bogotá / Soacha / Chía |
| nombre | VARCHAR(150) | No | Nombre del punto o empresa |
| residuo | VARCHAR(80) | No | Residuo que recibe |
| subtipo | VARCHAR(120) | Sí | Detalle del residuo |
| direccion | VARCHAR(200) | No | Dirección |
| lat / lon | DECIMAL(10,7) | Sí | Coordenadas |
| horario | VARCHAR(150) | Sí | Horario de atención |
| costo_cop | INT | No | 0 = gratis |
| url_fuente | VARCHAR(500) | Sí | Enlace a la fuente |
| fecha_verificacion | DATE | Sí | Fecha de verificación del dato |

Índice único: (ciudad, nombre, residuo, direccion).

**impacto**

| Campo | Tipo | Descripción |
|---|---|---|
| id | INT AI PK | Identificador |
| residuo | VARCHAR(80) UNIQUE | Residuo |
| unidad | VARCHAR(40) | Unidad de medida (litro, unidad, kg…) |
| litros_agua | DECIMAL(12,2) | Litros de agua protegidos por unidad |
| kg_co2 | DECIMAL(12,3) | kg de CO₂ evitados por unidad |

**usuarios**

| Campo | Tipo | Descripción |
|---|---|---|
| id | INT AI PK | Identificador |
| email | VARCHAR(190) UNIQUE | Correo en minúsculas |
| password_hash | VARCHAR(255) | Hash bcrypt |

**registros**

| Campo | Tipo | Descripción |
|---|---|---|
| id | INT AI PK | Identificador |
| usuario_id | INT FK → usuarios.id | Dueño del registro (ON DELETE CASCADE) |
| residuo | VARCHAR(80) | Clave normalizada del residuo |
| cantidad | DECIMAL(10,2) | Cantidad dispuesta |
| fecha | DATETIME | Fecha del registro |

## 11. Arquitectura

    Navegador (SPA: index.html + css/styles.css + js/*.js + Leaflet/Esri)
          │  fetch relativo  api/...
          ▼
    Express (server.js)
      routes/ → controllers/ → services/ → db.js (pool mysql2)
      middleware/auth.js (JWT) · middleware/errors.js
      db/seed.js (CSV → MySQL al arrancar)
          ▼
    MySQL: empresas · impacto · usuarios · registros

Endpoints:

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | /api/auth/register | No | Crea usuario y devuelve token |
| POST | /api/auth/login | No | Devuelve token |
| GET | /api/auth/me | Sí | Usuario actual |
| GET | /api/empresas?ciudad=&residuos= | No | Empresas por residuo, en orden alfabético |
| GET | /api/impacto | No | Factores de impacto |
| POST | /api/registros | Sí | Guarda «Ya lo llevé» y devuelve el resumen |
| GET | /api/registros/resumen | Sí | Totales de «Mi impacto» |

## 12. Fuentes

- Concejo de Bogotá (2025): Sistema Chingaza y Páramo de Sumapaz; generación de residuos 2025.
- Secretaría Distrital de Ambiente: humedales protegidos y sitios Ramsar.
- UAESP: relleno sanitario Doña Juana.
- `data.csv` y `impacto.csv`: datos del prototipo; las empresas se marcan como ficticias.
- Imagen de fondo: Unsplash. Mapa: Esri World Imagery.

## 13. Flujos

1. Inicio → (Login | Registro | Invitado) → Residuos.
2. Residuos → elegir ciudad y residuos → Resultados.
3. Resultados → cajas, tarjetas y mapa → Confirmación.
4. Confirmación → «Ya lo llevé»:
   - Con sesión: se guarda y se muestra el acumulado → Mi impacto.
   - Invitado: se muestra el impacto de la disposición y la invitación a iniciar sesión.
5. Mi impacto → «Empezar» o «Disponer otro residuo» → Residuos.

## 14. Criterios de aceptación

- CA01: Con los CSV presentes, al arrancar el log muestra los conteos sembrados, y al reiniciar no aparecen filas duplicadas.
- CA02: Las frases cambian cada 5 s y se muestran en el idioma seleccionado.
- CA03: Un correo duplicado devuelve el mensaje «Ese correo ya está registrado».
- CA04: Las empresas de cada residuo aparecen en orden alfabético y todas muestran «Dato ficticio» ⚠️.
- CA05: El mapa solo aparece en Resultados y tiene un marcador por empresa con coordenadas.
- CA06: «Ya lo llevé» con sesión crea filas en `registros`; en modo invitado no crea ninguna.
- CA07: Los totales de «Mi impacto» coinciden con `SUM(cantidad × factor)`.
- CA08: El idioma, el tema, la letra y el contraste se mantienen al recargar.
- CA09: Todos los botones miden al menos 48 px.

## 15. Pruebas

| Prueba | Pasos | Resultado esperado |
|---|---|---|
| P01 Siembra | Copiar los CSV → reiniciar dos veces | Mismo conteo en `empresas` e `impacto` |
| P02 Registro | Registrar correo nuevo / repetido | 201 / 409 email_taken |
| P03 Login incorrecto | Contraseña errónea | 401 invalid_credentials |
| P04 Empresas | GET /api/empresas?ciudad=bogota&residuos=pilas | Lista ordenada solo de Bogotá |
| P05 Registro protegido | POST /api/registros sin token | 401 auth_required |
| P06 Confirmación | Usuario confirma 2 residuos | 2 filas nuevas y resumen actualizado |
| P07 Invitado | Confirmar sin sesión | 0 filas nuevas |
| P08 Accesibilidad | A+, A−, contraste, tema, EN; recargar | Preferencias conservadas |
| P09 Seguridad | Nombre de empresa con `<script>` en el CSV | Se muestra como texto |

## 16. Despliegue

1. Node 18+ y una base de datos MySQL 8 accesible.
2. Definir `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT` y `JWT_SECRET`.
3. Aplicar `db/schema.sql`.
4. Copiar `data.csv` e `impacto.csv` en la raíz del proyecto.
5. `npm install` y `npm start`: el servidor siembra los datos al arrancar.
6. Para volver a sembrar sin reiniciar: `npm run seed`.
