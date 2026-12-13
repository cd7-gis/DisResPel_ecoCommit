window.Views = window.Views || {};

window.Views.ecoTips = (function () {
  const photos = {
    oil: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    water: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1200&q=80',
    nature: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80'
  };
  const tips = {
    es: [
      { icon: 'fa-oil-can', title: 'El aceite no va por el sifón', text: 'Déjalo enfriar, guárdalo en un envase cerrado y entrégalo en un punto autorizado. Una estimación institucional indica que un litro puede afectar hasta cerca de 1.000 litros de agua.', photo: photos.oil, source: 'https://cvc.gov.co/boletin-prensa-140-2024', sourceLabel: 'Fuente: CVC' },
      { icon: 'fa-recycle', title: 'Separar es el primer paso', text: 'Blanco para aprovechables limpios y secos; verde para orgánicos aprovechables; negro para no aprovechables. Los residuos peligrosos necesitan una ruta diferenciada.', photo: photos.water, source: 'https://www.minambiente.gov.co/preguntas-frecuentes/', sourceLabel: 'Código nacional de colores' },
      { icon: 'fa-battery-half', title: 'Cuida las pilas antes de entregarlas', text: 'Guárdalas secas, evita golpes o perforaciones y cubre los polos de baterías de litio con cinta. No las mezcles con los residuos ordinarios.' },
      { icon: 'fa-prescription-bottle-medical', title: 'Medicamentos: nunca al inodoro', text: 'No viertas medicamentos en el lavamanos ni el sanitario. Conserva el empaque y consulta un punto de recolección posconsumo.' },
      { icon: 'fa-lightbulb', title: 'Protege las bombillas', text: 'Guárdalas sin romper, en su empaque o protegidas para transportarlas. Entrégalas por una ruta posconsumo adecuada.', photo: photos.nature },
      { icon: 'fa-fill-drip', title: 'No mezcles pinturas ni químicos', text: 'Mantén los productos en su envase original, cerrado y rotulado. No los combines ni los viertas al desagüe; revisa la guía antes de moverlos.' }
    ],
    en: [
      { icon: 'fa-oil-can', title: 'Keep oil out of the drain', text: 'Let it cool, store it in a sealed container, and take it to an authorized collection point. An institutional estimate says one litre may affect up to about 1,000 litres of water.', photo: photos.oil, source: 'https://cvc.gov.co/boletin-prensa-140-2024', sourceLabel: 'Source: CVC' },
      { icon: 'fa-recycle', title: 'Sorting is the first step', text: 'White is for clean, dry recyclables; green for recoverable organics; black for non-recoverable waste. Hazardous waste needs a separate route.', photo: photos.water, source: 'https://www.minambiente.gov.co/preguntas-frecuentes/', sourceLabel: 'National color code' },
      { icon: 'fa-battery-half', title: 'Handle batteries carefully', text: 'Keep them dry, avoid impacts or punctures, and cover lithium battery terminals with tape. Never mix them with regular waste.' },
      { icon: 'fa-prescription-bottle-medical', title: 'Never flush medicines', text: 'Do not pour medicines down a sink or toilet. Keep the packaging and find a post-consumer collection point.' },
      { icon: 'fa-lightbulb', title: 'Protect light bulbs', text: 'Keep them unbroken in their packaging or protect them during transport. Use an appropriate post-consumer route.', photo: photos.nature },
      { icon: 'fa-fill-drip', title: 'Do not mix paints or chemicals', text: 'Keep products in their original, closed, labelled containers. Do not mix or pour them into a drain; check the guide before moving them.' }
    ]
  };

  function render(container) {
    const en = I18n.getLang() === 'en';
    const t = en ? {
      title: 'Eco Tips', subtitle: 'Small actions make a difference. Prepare each material safely and check the collection route before travelling.',
      colors: 'The three-color sorting code', white: 'Clean, dry recyclables', green: 'Recoverable organic waste', black: 'Non-recoverable waste',
      note: 'Hazardous waste should not be placed in these ordinary collection bags. Follow its separate collection route.',
      back: 'Back to DisResPel', imageAlt: 'Environmental action'
    } : {
      title: 'Eco Tips', subtitle: 'Pequeñas acciones hacen la diferencia. Prepara cada material de forma segura y confirma la ruta antes de desplazarte.',
      colors: 'Código de separación en tres colores', white: 'Aprovechables limpios y secos', green: 'Orgánicos aprovechables', black: 'No aprovechables',
      note: 'Los residuos peligrosos no van en estas bolsas ordinarias. Consulta su ruta de recolección diferenciada.',
      back: 'Volver a DisResPel', imageAlt: 'Acción ambiental'
    };
    const esc = UI.esc;
    const cards = tips[en ? 'en' : 'es'].map((tip) =>
      '<article class="eco-tip-card">' +
        (tip.photo ? '<img class="eco-tip-image" src="' + esc(tip.photo) + '" alt="' + esc(t.imageAlt) + '" loading="lazy" decoding="async">' : '') +
        '<div class="eco-tip-copy"><span class="eco-tip-icon"><i class="fa-solid ' + esc(tip.icon) + '" aria-hidden="true"></i></span>' +
        '<h2>' + esc(tip.title) + '</h2><p>' + esc(tip.text) + '</p>' +
        (tip.source ? '<a class="eco-tip-source" href="' + esc(tip.source) + '" target="_blank" rel="noopener noreferrer">' + esc(tip.sourceLabel) + '</a>' : '') +
        '</div></article>'
    ).join('');
    container.innerHTML = '<section class="page page-wide view-eco-tips"><header class="page-head"><p class="eco-tip-eyebrow"><i class="fa-solid fa-seedling" aria-hidden="true"></i> DISRESPEL</p>' +
      '<h1>' + esc(t.title) + '</h1><p class="muted">' + esc(t.subtitle) + '</p></header>' +
      '<section class="eco-colors card" aria-labelledby="eco-colors-title"><h2 id="eco-colors-title"><i class="fa-solid fa-palette" aria-hidden="true"></i> ' + esc(t.colors) + '</h2>' +
      '<div class="eco-color-row"><div class="eco-color eco-white"><span aria-hidden="true"></span><strong>Blanco</strong><p>' + esc(t.white) + '</p></div>' +
      '<div class="eco-color eco-green"><span aria-hidden="true"></span><strong>Verde</strong><p>' + esc(t.green) + '</p></div>' +
      '<div class="eco-color eco-black"><span aria-hidden="true"></span><strong>Negro</strong><p>' + esc(t.black) + '</p></div></div>' +
      '<p class="eco-colors-note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ' + esc(t.note) + '</p></section>' +
      '<div class="eco-tip-grid">' + cards + '</div><div class="eco-tip-actions"><a href="#/residuos" class="btn btn-primary"><i class="fa-solid fa-recycle" aria-hidden="true"></i>' + esc(t.back) + '</a></div></section>';
  }
  return { render };
})();