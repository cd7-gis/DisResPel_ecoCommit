window.I18n = (function () {
  const dict = {
    es: {
      app: { title: 'DisResPel' },
      titles: { inicio: 'Inicio', residuos: 'Residuos', resultados: 'Resultados', confirmacion: 'Confirmación', impacto: 'Mi impacto', guia: 'EcoTips', ecoTips: 'EcoTips', 'eco-tips': 'EcoTips' },
      common: { back: 'Volver', or: 'o', loading: 'Cargando…', close: 'Cerrar' },
      nav: { residuos: 'Residuos', resultados: 'Resultados', confirmacion: 'Confirmación', impacto: 'Mi impacto', guide: 'EcoTips' },
      guide: { title: 'EcoTips', subtitle: 'Guías, imágenes y acciones prácticas para separar residuos y cuidar los ecosistemas.', loading: 'Cargando la guía…', colors: 'Código nacional de colores', types: 'Tipos de residuos', laws: 'Normativa ambiental en Colombia', practical: 'En la práctica:', sources: 'Fuentes oficiales', officialSources: 'Normas y guías oficiales', sourceHint: 'Consulta los textos y orientaciones publicados por las autoridades competentes.', goToApp: 'Volver a DisResPel', notice: 'Usa una ruta diferenciada para residuos peligrosos y verifica las instrucciones de tu municipio.', error: 'No pudimos cargar la guía ambiental. Intenta de nuevo.' },
      steps: { residuos: 'Residuos', resultados: 'Resultados', confirmacion: 'Confirmación' },
      flow: {
        emptyTitle: 'Primero elige tus residuos',
        emptyText: 'Para ver esta pantalla necesitas seleccionar una ciudad y al menos un residuo.',
        goResiduos: 'Ir a Residuos'
      },
      tools: {
        fontUp: 'Aumentar tamaño de letra',
        fontDown: 'Reducir tamaño de letra',
        contrast: 'Alto contraste',
        theme: 'Cambiar tema claro/oscuro'
      },
      accessibility: { readScreen: 'Leer pantalla en voz alta', stopReading: 'Detener lectura en voz alta', transcript: 'Ver transcripción del contenido principal', transcriptTitle: 'Transcripción de esta pantalla', noSpeech: 'Este navegador no tiene lectura en voz alta disponible.', noContent: 'No hay contenido para mostrar.' },
      map: { approximateBoundary: 'Límites municipales oficiales IGAC/DIVIPOLA; fuente EPSG:9377 reproyectada para Leaflet.', boundaryUnavailable: 'No se pudo cargar el contorno regional.', mapLabel: 'Mapa interactivo de puntos de recepción en Bogotá, Soacha y Chía.' },
      home: {
        region: 'Bogotá · Soacha · Chía',
        subtitle: 'Para hogares y familias',
        lead: 'Te guiamos para disponer correctamente los residuos peligrosos de tu hogar y medir tu impacto ambiental.',
        notice: 'Prototipo de hackatón. No es un canal oficial de la Alcaldía de Bogotá ni de ninguna entidad pública. Verifica la información en la fuente oficial.',
        phrasesLabel: 'Dato ambiental de Bogotá',
        phrase: 'Mostrar dato {n}',
        explore: 'Explorar sin registrarme',
        exploreHint: 'Recorre toda la app sin cuenta. Tu impacto se guarda en este navegador.'
      },
      phrases: [
        { text: 'El Sistema Chingaza aporta entre el 68 % y el 72 % del agua potable que consume Bogotá; el Páramo de Sumapaz aporta otro 3 % a 5 %.', source: 'Fuente: Concejo de Bogotá, 2025' },
        { text: 'Bogotá tiene 17 humedales protegidos que suman 901 hectáreas; 11 son sitios Ramsar.', source: 'Fuente: Secretaría de Ambiente' },
        { text: 'El relleno sanitario Doña Juana recibe alrededor de 6.400 toneladas de basura al día y su vida útil está proyectada hasta 2028.', source: 'Fuente: UAESP' },
        { text: 'En 2025 Bogotá generó 4,6 millones de toneladas de residuos; 2,4 millones terminaron en Doña Juana.', source: 'Fuente: Concejo de Bogotá' }
      ],
      auth: {
        login: 'Iniciar sesión',
        register: 'Crear cuenta',
        email: 'Correo electrónico',
        password: 'Contraseña',
        passwordHint: 'Mínimo 8 caracteres.',
        submitLogin: 'Entrar',
        submitRegister: 'Registrarme',
        guest: 'Continuar sin registrarse',
        guestHint: 'En modo invitado tu impacto se guarda solo en este navegador.',
        guestNotice: 'Estás navegando como invitado. Inicia sesión para guardar tu progreso.',
        optional: 'Opcional: crea una cuenta para guardar tu impacto en tu cuenta.',
        loggedAs: 'Sesión iniciada como',
        continue: 'Continuar',
        logout: 'Cerrar sesión',
        welcome: '¡Bienvenido a DisResPel! Recuerda iniciar sesión para guardar tu impacto ambiental y acceder a tu historial.',
        loggedOut: 'Sesión cerrada'
      },
      city: { bogota: 'Bogotá', soacha: 'Soacha', chia: 'Chía' },
      res: {
        aceite: 'Aceite usado',
        pilas: 'Pilas',
        medicamentos: 'Medicamentos vencidos',
        bombillas: 'Bombillas',
        quimicos: 'Envases de químicos',
        pinturas: 'Pinturas'
      },
      prep: {
        aceite: 'Deja enfriar el aceite, cuélalo y guárdalo en una botella plástica bien tapada. Nunca lo viertas por el desagüe ni lo mezcles con otros líquidos.',
        pilas: 'Guárdalas en un frasco plástico seco. Cubre con cinta los polos de las pilas de litio y no las perfores ni las mezcles con la basura común.',
        medicamentos: 'Llévalos en su empaque original, sin sacarlos del blíster. No los arrojes al inodoro ni al lavamanos. Separa cajas e insertos de papel para reciclar.',
        bombillas: 'Envuélvelas en papel o en su caja para que no se rompan. Si una bombilla fluorescente se quiebra, ventila el lugar y recoge los restos con guantes.',
        quimicos: 'Mantén los envases cerrados y con su etiqueta. No los mezcles, no los laves en el lavaplatos y transpórtalos en posición vertical.',
        pinturas: 'Cierra bien las latas y no mezcles restos de pinturas o solventes. Mantenlas lejos del calor y transpórtalas de pie.'
      },
      residuos: {
        title: 'Selecciona tus residuos',
        subtitle: 'Elige tu ciudad y uno o varios residuos peligrosos de tu hogar.',
        city: 'Ciudad',
        which: '¿Qué residuos tienes?',
        selected: 'Seleccionados',
        none: 'Aún no seleccionas residuos.',
        next: 'Ver dónde llevarlos',
        needCity: 'Selecciona una ciudad.',
        needResiduo: 'Selecciona al menos un residuo.',
        remove: 'Quitar {name}'
      },
      results: {
        title: 'Dónde y cómo disponer',
        subtitle: 'Resultados para {city}',
        count: '{n} puntos de recepción',
        prep: 'Preparación',
        impact: 'Impacto ambiental',
        impactText: 'Por cada {unidad} dispuesto correctamente proteges ~{litros} L de agua y evitas ~{co2} kg de CO₂.',
        noImpact: 'Aún no hay datos de impacto para este residuo.',
        impactSource: {
          aceite: 'Agua: estudio de Gonzales Canal y Gonzáles Ubierna (2017), citado por SINIA Perú. CO₂: dato de prototipo.',
          pilas: 'Agua: Senado de la Nación Argentina, valor para pila común. CO₂: dato de prototipo.',
          bombillas: 'Agua: Concejo de Bogotá, Proyecto de Acuerdo 49 de 2015. CO₂: dato de prototipo.',
          medicamentos: 'Dato de prototipo, sin fuente verificada.',
          quimicos: 'Dato de prototipo, sin fuente verificada.',
          pinturas: 'Dato de prototipo, sin fuente verificada.'
        },
        companies: 'Puntos de recepción',
        empty: 'No encontramos puntos de recepción para este residuo en {city}.',
        fictional: 'Dato ficticio',
        fictionalHint: 'Información de ejemplo para el prototipo. Verifica en la fuente oficial.',
        free: 'Gratis',
        address: 'Dirección',
        schedule: 'Horario',
        noSchedule: 'Horario no disponible',
        cost: 'Costo',
        verified: 'Verificado: {date}',
        source: 'Ver fuente',
        locate: 'Ver en el mapa',
        map: 'Mapa de puntos',
        mapEmpty: 'No hay coordenadas para mostrar en el mapa.',
        next: 'Ya sé a dónde llevarlo',
        loading: 'Buscando puntos de recepción…',
        error: 'No pudimos cargar los resultados.',
        retry: 'Reintentar'
      },
      confirm: {
        title: 'Confirma tu disposición',
        subtitle: 'Indica la cantidad que llevaste de cada residuo y presiona «Ya lo llevé».',
        quantity: 'Cantidad de {name} en {unidad}',
        unitDefault: 'unidades',
        per: 'Unidad: {unidad}',
        decrease: 'Disminuir',
        increase: 'Aumentar',
        button: 'Ya lo llevé',
        done: 'Registrado',
        saving: 'Guardando…',
        saved: '¡Registro guardado!',
        guestNote: 'Estás en modo invitado: tu impacto se guarda solo en este navegador. Inicia sesión para guardarlo en tu cuenta.',
        savedLocal: 'Registro guardado en este navegador.',
        loginCta: 'Iniciar sesión',
        live: 'Con esta disposición proteges ~{litros} L de agua y evitas ~{co2} kg de CO₂.',
        thisTime: 'Impacto de esta disposición',
        total: 'Tu impacto acumulado',
        summary: 'Has dispuesto {n} residuos. Protegiste ~{litros} L de agua y evitaste ~{co2} kg de CO₂.',
        toImpact: 'Ver Mi impacto',
        restart: 'Disponer otro residuo',
        invalid: 'Ingresa cantidades entre 0,1 y 1.000.'
      },
      impact: {
        title: 'Mi impacto',
        subtitle: 'Tu contribución calculada desde tus registros.',
        residuos: 'Residuos dispuestos',
        agua: 'Litros de agua protegidos',
        co2: 'kg de CO₂ evitados',
        byResiduo: 'Por residuo',
        empty: 'Aún no tienes registros. Selecciona un residuo y confirma cuando lo lleves.',
        start: 'Empezar',
        loginRequired: 'Inicia sesión para ver tu impacto.',
        records: '{n} registros',
        loading: 'Cargando tu impacto…',
        error: 'No pudimos cargar tu impacto.',
        guestNote: 'Modo invitado: este impacto está guardado solo en este navegador. Inicia sesión para guardarlo en tu cuenta.',
        guestLogin: 'Iniciar sesión'
      },
      errors: {
        invalid_email: 'Correo no válido.',
        weak_password: 'La contraseña debe tener al menos 8 caracteres.',
        email_taken: 'Ese correo ya está registrado.',
        invalid_credentials: 'Correo o contraseña incorrectos.',
        auth_required: 'Tu sesión expiró. Inicia sesión de nuevo.',
        invalid_token: 'Tu sesión expiró. Inicia sesión de nuevo.',
        invalid_items: 'Cantidades no válidas.',
        invalid_city: 'Ciudad no válida.',
        invalid_residuo: 'Residuo no válido.',
        network: 'No hay conexión con el servidor.',
        server_error: 'Ocurrió un error. Intenta de nuevo.'
      }
    },
    en: {
      app: { title: 'DisResPel' },
      titles: { inicio: 'Home', residuos: 'Waste', resultados: 'Results', confirmacion: 'Confirmation', impacto: 'My impact', guia: 'EcoTips', ecoTips: 'EcoTips', 'eco-tips': 'EcoTips' },
      common: { back: 'Back', or: 'or', loading: 'Loading…', close: 'Close' },
      nav: { residuos: 'Waste', resultados: 'Results', confirmacion: 'Confirmation', impacto: 'My impact', guide: 'EcoTips' },
      guide: { title: 'EcoTips', subtitle: 'Guides, photos and practical actions for sorting waste and protecting local ecosystems.', loading: 'Loading the guide…', colors: 'National waste color code', types: 'Waste types', laws: 'Environmental rules in Colombia', practical: 'What you can do:', sources: 'Official sources', officialSources: 'Official rules and guides', sourceHint: 'Consult the texts and guidance published by the competent authorities.', goToApp: 'Back to DisResPel', notice: 'Use a separate route for hazardous waste and verify your municipality’s instructions.', error: 'We could not load the environmental guide. Please try again.' },
      steps: { residuos: 'Waste', resultados: 'Results', confirmacion: 'Confirmation' },
      flow: {
        emptyTitle: 'Choose your waste first',
        emptyText: 'To see this screen you need to select a city and at least one waste type.',
        goResiduos: 'Go to Waste'
      },
      tools: {
        fontUp: 'Increase text size',
        fontDown: 'Decrease text size',
        contrast: 'High contrast',
        theme: 'Toggle light/dark theme'
      },
      accessibility: { readScreen: 'Read this screen aloud', stopReading: 'Stop reading aloud', transcript: 'Show a transcript of the main content', transcriptTitle: 'Transcript of this screen', noSpeech: 'Screen reading is not available in this browser.', noContent: 'There is no content to display.' },
      map: { approximateBoundary: 'Official IGAC/DIVIPOLA municipal boundaries; EPSG:9377 source reprojected for Leaflet.', boundaryUnavailable: 'The regional outline could not be loaded.', mapLabel: 'Interactive collection map for Bogotá, Soacha and Chía.' },
      home: {
        region: 'Bogotá · Soacha · Chía',
        subtitle: 'For households and families',
        lead: 'We guide you to properly dispose of your household hazardous waste and measure your environmental impact.',
        notice: 'Hackathon prototype. This is not an official channel of the Bogotá Mayor’s Office or any public entity. Verify the information with the official source.',
        phrasesLabel: 'Bogotá environmental fact',
        phrase: 'Show fact {n}',
        explore: 'Explore without signing up',
        exploreHint: 'Browse the whole app without an account. Your impact is saved in this browser.'
      },
      phrases: [
        { text: 'The Chingaza System supplies between 68% and 72% of the drinking water Bogotá consumes; the Sumapaz Páramo adds another 3% to 5%.', source: 'Source: Bogotá City Council, 2025' },
        { text: 'Bogotá has 17 protected wetlands covering 901 hectares; 11 are Ramsar sites.', source: 'Source: Environment Secretariat' },
        { text: 'The Doña Juana landfill receives about 6,400 tons of trash per day, and its useful life is projected until 2028.', source: 'Source: UAESP' },
        { text: 'In 2025 Bogotá generated 4.6 million tons of waste; 2.4 million ended up in Doña Juana.', source: 'Source: Bogotá City Council' }
      ],
      auth: {
        login: 'Log in',
        register: 'Sign up',
        email: 'Email',
        password: 'Password',
        passwordHint: 'At least 8 characters.',
        submitLogin: 'Log in',
        submitRegister: 'Create account',
        guest: 'Continue without signing up',
        guestHint: 'In guest mode your impact is saved only in this browser.',
        guestNotice: 'You are browsing as a guest. Sign in to save your progress.',
        optional: 'Optional: create an account to save your impact to your account.',
        loggedAs: 'Logged in as',
        continue: 'Continue',
        logout: 'Log out',
        welcome: 'Welcome to DisResPel! Remember to sign in to save your environmental impact and access your history.',
        loggedOut: 'Logged out'
      },
      city: { bogota: 'Bogotá', soacha: 'Soacha', chia: 'Chía' },
      res: {
        aceite: 'Used cooking oil',
        pilas: 'Batteries',
        medicamentos: 'Expired medicines',
        bombillas: 'Light bulbs',
        quimicos: 'Chemical containers',
        pinturas: 'Paints'
      },
      prep: {
        aceite: 'Let the oil cool, strain it and store it in a tightly closed plastic bottle. Never pour it down the drain or mix it with other liquids.',
        pilas: 'Keep them in a dry plastic jar. Tape the terminals of lithium batteries and do not puncture them or mix them with regular trash.',
        medicamentos: 'Bring them in their original packaging, without removing them from the blister. Do not flush them down the toilet or sink. Separate paper boxes and leaflets for recycling.',
        bombillas: 'Wrap them in paper or their box so they do not break. If a fluorescent bulb breaks, ventilate the room and pick up the pieces with gloves.',
        quimicos: 'Keep containers closed and labeled. Do not mix them, do not rinse them in the kitchen sink and carry them upright.',
        pinturas: 'Close the cans tightly and do not mix leftover paints or solvents. Keep them away from heat and carry them upright.'
      },
      residuos: {
        title: 'Select your waste',
        subtitle: 'Choose your city and one or more household hazardous waste types.',
        city: 'City',
        which: 'What waste do you have?',
        selected: 'Selected',
        none: 'No waste selected yet.',
        next: 'See where to take it',
        needCity: 'Select a city.',
        needResiduo: 'Select at least one waste type.',
        remove: 'Remove {name}'
      },
      results: {
        title: 'Where and how to dispose',
        subtitle: 'Results for {city}',
        count: '{n} drop-off points',
        prep: 'Preparation',
        impact: 'Environmental impact',
        impactText: 'For every {unidad} properly disposed of you protect ~{litros} L of water and avoid ~{co2} kg of CO₂.',
        noImpact: 'There is no impact data for this waste yet.',
        impactSource: {
          aceite: 'Water: study by Gonzales Canal and Gonzáles Ubierna (2017), cited by SINIA Peru. CO₂: prototype data.',
          pilas: 'Water: Argentine National Senate, value for a common battery. CO₂: prototype data.',
          bombillas: 'Water: Bogotá City Council, Agreement Project 49 of 2015. CO₂: prototype data.',
          medicamentos: 'Prototype data, no verified source.',
          quimicos: 'Prototype data, no verified source.',
          pinturas: 'Prototype data, no verified source.'
        },
        companies: 'Drop-off points',
        empty: 'We found no drop-off points for this waste in {city}.',
        fictional: 'Fictional data',
        fictionalHint: 'Sample information for the prototype. Verify with the official source.',
        free: 'Free',
        address: 'Address',
        schedule: 'Opening hours',
        noSchedule: 'Hours not available',
        cost: 'Cost',
        verified: 'Verified: {date}',
        source: 'View source',
        locate: 'Show on map',
        map: 'Drop-off map',
        mapEmpty: 'There are no coordinates to show on the map.',
        next: 'I know where to take it',
        loading: 'Looking for drop-off points…',
        error: 'We could not load the results.',
        retry: 'Retry'
      },
      confirm: {
        title: 'Confirm your disposal',
        subtitle: 'Enter how much of each waste you took and press “I took it”.',
        quantity: 'Quantity of {name} in {unidad}',
        unitDefault: 'units',
        per: 'Unit: {unidad}',
        decrease: 'Decrease',
        increase: 'Increase',
        button: 'I took it',
        done: 'Saved',
        saving: 'Saving…',
        saved: 'Record saved!',
        guestNote: 'You are in guest mode: your impact is saved only in this browser. Log in to save it to your account.',
        savedLocal: 'Record saved in this browser.',
        loginCta: 'Log in',
        live: 'With this disposal you protect ~{litros} L of water and avoid ~{co2} kg of CO₂.',
        thisTime: 'Impact of this disposal',
        total: 'Your accumulated impact',
        summary: 'You have disposed of {n} waste items. You protected ~{litros} L of water and avoided ~{co2} kg of CO₂.',
        toImpact: 'See My impact',
        restart: 'Dispose of more waste',
        invalid: 'Enter quantities between 0.1 and 1,000.'
      },
      impact: {
        title: 'My impact',
        subtitle: 'Your contribution calculated from your records.',
        residuos: 'Waste items disposed',
        agua: 'Liters of water protected',
        co2: 'kg of CO₂ avoided',
        byResiduo: 'By waste type',
        empty: 'You have no records yet. Select a waste type and confirm when you take it.',
        start: 'Start',
        loginRequired: 'Log in to see your impact.',
        records: '{n} records',
        loading: 'Loading your impact…',
        error: 'We could not load your impact.',
        guestNote: 'Guest mode: this impact is saved only in this browser. Log in to save it to your account.',
        guestLogin: 'Log in'
      },
      errors: {
        invalid_email: 'Invalid email.',
        weak_password: 'Password must be at least 8 characters.',
        email_taken: 'That email is already registered.',
        invalid_credentials: 'Wrong email or password.',
        auth_required: 'Your session expired. Please log in again.',
        invalid_token: 'Your session expired. Please log in again.',
        invalid_items: 'Invalid quantities.',
        invalid_city: 'Invalid city.',
        invalid_residuo: 'Invalid waste type.',
        network: 'Cannot reach the server.',
        server_error: 'Something went wrong. Please try again.'
      }
    }
  };

  let lang = 'es';

  function lookup(obj, key) {
    return key.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
  }

  function t(key, vars) {
    let v = lookup(dict[lang], key);
    if (v === undefined) v = lookup(dict.es, key);
    if (v === undefined) return key;
    if (typeof v !== 'string') return v;
    if (!vars) return v;
    return v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  }

  function apply(root) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const v = t(el.dataset.i18nTitle);
      el.title = v;
      el.setAttribute('aria-label', v);
    });
  }

  function setLang(l) {
    lang = dict[l] ? l : 'es';
    document.documentElement.lang = lang;
    apply(document);
  }

  return {
    t,
    apply,
    setLang,
    getLang: () => lang,
    locale: () => (lang === 'en' ? 'en-US' : 'es-CO')
  };
})();
