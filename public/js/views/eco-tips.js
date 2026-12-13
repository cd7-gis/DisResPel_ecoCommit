window.EcoTips = (function () {
  const cards = [
    {
      image: 'https://images.unsplash.com/photo-1681872672560-21203a3f5073?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Río de agua corriente entre rocas', altEn: 'River water flowing between rocks',
      icon: 'fa-droplet',
      es: ['El aceite usado y el agua', 'Deja enfriar el aceite, guárdalo en una botella cerrada y llévalo a un punto autorizado. La CVC estima que un litro puede afectar hasta cerca de 1.000 litros de agua.', 'Fuente: CVC', 'https://cvc.gov.co/boletin-prensa-140-2024'],
      en: ['Used oil and water', 'Let the oil cool, store it in a sealed bottle, and take it to an authorized collection point. CVC estimates one litre may affect up to about 1,000 litres of water.', 'Source: CVC', 'https://cvc.gov.co/boletin-prensa-140-2024']
    },
    {
      image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Canecas de distintos colores para separar residuos', altEn: 'Different colored waste sorting bins',
      icon: 'fa-recycle',
      es: ['Separa con el código correcto', 'Blanco: aprovechables limpios y secos. Verde: orgánicos aprovechables. Negro: no aprovechables. La foto es ilustrativa: sigue los colores nacionales y lleva los peligrosos por una ruta separada.', 'Resolución 2184 de 2019', 'https://www.minambiente.gov.co/documento-normativa/resolucion-2184-de-2019/'],
      en: ['Use the right sorting code', 'White: clean, dry recyclables. Green: recoverable organics. Black: non-recoverables. The photo is illustrative: follow Colombia’s national code and use a separate route for hazardous waste.', 'Resolution 2184 of 2019', 'https://www.minambiente.gov.co/documento-normativa/resolucion-2184-de-2019/']
    },
    {
      image: 'https://images.unsplash.com/photo-1637773339519-679b29199c18?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Pilas usadas en una instalación de reciclaje', altEn: 'Used batteries at a recycling facility',
      icon: 'fa-battery-half',
      es: ['Entrega las pilas sin riesgo', 'Guárdalas secas, evita golpes o perforaciones y cubre con cinta los polos de las baterías de litio. No las mezcles con residuos ordinarios.'],
      en: ['Take batteries in safely', 'Keep them dry, avoid impact or punctures, and cover lithium battery terminals with tape. Do not mix them with regular waste.']
    },
    {
      image: 'https://images.unsplash.com/photo-1631980838568-8859e153f037?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Frasco y pastillas de medicamentos', altEn: 'Medicine bottle and pills',
      icon: 'fa-prescription-bottle-medical',
      es: ['Medicamentos: nunca al inodoro', 'No viertas medicamentos en el lavamanos ni el sanitario. Conserva el empaque y consulta un punto posconsumo antes de desplazarte.'],
      en: ['Never flush medicines', 'Do not pour medicines down the sink or toilet. Keep the packaging and check a post-consumer collection point before travelling.']
    },
    {
      image: 'https://images.unsplash.com/photo-1579417195379-5f6916d883a4?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Bombillas de vidrio encendidas', altEn: 'Glass light bulbs glowing',
      icon: 'fa-lightbulb',
      es: ['Protege las bombillas', 'Guárdalas sin romper, en su caja o protegidas para transportarlas. Entrégalas por una ruta posconsumo adecuada.'],
      en: ['Protect light bulbs', 'Keep them unbroken in their box or protected for transport. Use an appropriate post-consumer collection route.']
    },
    {
      image: 'https://images.unsplash.com/photo-1689102816270-dc301aeaec35?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Lata de pintura y brocha', altEn: 'Paint can with a brush',
      icon: 'fa-fill-drip',
      es: ['No mezcles pinturas ni químicos', 'Mantén cada producto en su envase original, cerrado y rotulado. No los combines ni los viertas al desagüe; consulta la guía antes de moverlos.'],
      en: ['Do not mix paints or chemicals', 'Keep each product in its original, closed and labelled container. Do not mix or pour it down a drain; check the guide before moving it.']
    }
  ];


  const extraCards = [
    {
      image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Bicicleta para movilizarse por la ciudad', altEn: 'Bicycle for getting around the city',
      emoji: '🚲',
      es: ['Movilidad Sostenible', 'Usa la bicicleta o camina para trayectos cortos. Reduce tu huella de carbono y mejora tu salud.'],
      en: ['Sustainable mobility', 'Ride a bicycle or walk for short trips. Reduce your carbon footprint and support your health.']
    },
    {
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Árboles nativos en un bosque', altEn: 'Native trees in a forest',
      emoji: '🌱',
      es: ['Siembra y Reforesta', 'Planta árboles nativos en tu hogar o únete a jornadas en los Cerros Orientales.'],
      en: ['Plant and restore forests', 'Plant native trees at home or join restoration days in the Eastern Hills.']
    },
    {
      image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Ecosistema verde que representa la conservación de páramos y humedales', altEn: 'Green ecosystem representing páramo and wetland conservation',
      emoji: '🏞️',
      es: ['Apoya la Conservación', 'Únete a planes de conservación de páramos y humedales (Reserva Thomas van der Hammen).'],
      en: ['Support conservation', 'Join conservation efforts for páramos and wetlands, including the Thomas van der Hammen reserve.']
    },
    {
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
      altEs: 'Puesto de mercado con productos frescos locales', altEn: 'Market stall with fresh local produce',
      emoji: '🧑‍🌾',
      es: ['Consumo Local', 'Compra en mercados campesinos. Apoyas a productores locales y reduces el transporte.'],
      en: ['Shop local', 'Buy from farmers’ markets. Support local producers and reduce transportation.']
    }
  ];

  function renderSection() {
    const en = I18n.getLang() === 'en';
    const esc = UI.esc;
    const title = en ? 'Everyday eco tips' : 'Consejos para el día a día';
    const cardsHtml = cards.concat(extraCards).map((card) => {
      const content = en ? card.en : card.es;
      const source = content[3]
        ? '<a class="eco-tip-source" href="' + esc(content[3]) + '" target="_blank" rel="noopener noreferrer">' + esc(content[2]) + '</a>'
        : '';
      return '<article class="eco-tip-card">' +
        '<img class="eco-tip-image" src="' + esc(card.image) + '" alt="' + esc(en ? card.altEn : card.altEs) + '" loading="lazy" decoding="async">' +
        '<div class="eco-tip-copy">' + (card.emoji
          ? '<span class="eco-tip-emoji" aria-hidden="true">' + esc(card.emoji) + '</span>'
          : '<span class="eco-tip-icon"><i class="fa-solid ' + esc(card.icon) + '" aria-hidden="true"></i></span>') +
        '<h3>' + esc(content[0]) + '</h3><p>' + esc(content[1]) + '</p>' + source + '</div></article>';
    }).join('');
    return '<section class="card guide-section eco-tips-unified" aria-labelledby="eco-tips-heading">' +
      '<h2 class="section-title" id="eco-tips-heading"><i class="fa-solid fa-seedling" aria-hidden="true"></i>' + esc(title) + '</h2>' +
      '<div class="eco-tip-grid">' + cardsHtml + '</div></section>';
  }

  return { renderSection };
})();