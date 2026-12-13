
window.Views = window.Views || {};

window.Views.resultados = (function () {
  const TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  const ATTRIBUTION = 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community';


  async function cargar() {
    const cacheKey = State.ciudad + '|' + State.residuos.slice().sort().join(',');
    const [emp, imp] = await Promise.all([
      State.cache[cacheKey] ? Promise.resolve(State.cache[cacheKey]) : Api.empresas(State.ciudad, State.residuos),
      State.impacto ? Promise.resolve(State.impacto) : Api.impacto().then((r) => r.impacto)
    ]);
    State.cache[cacheKey] = emp;
    State.impacto = imp;
    return { empresas: emp.empresas || {}, factores: UI.factores(imp) };
  }

  function tieneCoords(e) {
    return Number.isFinite(e.lat) && Number.isFinite(e.lon) && !(e.lat === 0 && e.lon === 0);
  }

  function costoTexto(c) {
    return c > 0 ? '$' + UI.num(c) + ' COP' : I18n.t('results.free');
  }

  function empresaHtml(e) {
    const t = I18n.t;
    const esc = UI.esc;
    const url = e.url_fuente && /^https?:\/\//i.test(e.url_fuente) ? e.url_fuente : null;
    return `
      <div class="company-card">
        <div class="company-top">
          <h4>${esc(e.nombre)}</h4>
          <span class="badge badge-warn" title="${esc(t('results.fictionalHint'))}"><span aria-hidden="true">⚠️</span>${esc(t('results.fictional'))}</span>
        </div>
        ${e.subtipo ? `<span class="tag">${esc(e.subtipo)}</span>` : ''}
        <ul class="company-meta">
          <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span><span class="sr-only">${esc(t('results.address'))}: </span>${esc(e.direccion)}</span></li>
          <li><i class="fa-regular fa-clock" aria-hidden="true"></i><span><span class="sr-only">${esc(t('results.schedule'))}: </span>${esc(e.horario || t('results.noSchedule'))}</span></li>
          <li><i class="fa-solid fa-coins" aria-hidden="true"></i><span class="${e.costo_cop > 0 ? '' : 'cost-free'}"><span class="sr-only">${esc(t('results.cost'))}: </span>${esc(costoTexto(e.costo_cop))}</span></li>
          ${e.fecha_verificacion ? `<li><i class="fa-regular fa-calendar-check" aria-hidden="true"></i><span>${esc(t('results.verified', { date: UI.fecha(e.fecha_verificacion) }))}</span></li>` : ''}
        </ul>
        <div class="company-actions">
          ${url ? `<a class="btn btn-sm btn-ghost" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${esc(t('results.source'))}</span></a>` : ''}
          ${tieneCoords(e) ? `<button type="button" class="btn btn-sm btn-ghost" data-locate="${e.id}"><i class="fa-solid fa-map-pin" aria-hidden="true"></i><span>${esc(t('results.locate'))}</span></button>` : ''}
        </div>
      </div>`;
  }

  function seccionHtml(k, lista, factor) {
    const t = I18n.t;
    const esc = UI.esc;
    const r = UI.residuo(k);
    const impacto = factor
      ? t('results.impactText', { unidad: esc(factor.unidad), litros: UI.num(factor.litros_agua, 2), co2: UI.num(factor.kg_co2, 3) })
      : esc(t('results.noImpact'));
    return `
      <article class="card waste-section" id="sec-${k}">
        <header class="waste-section-head">
          <span class="waste-emoji lg" aria-hidden="true">${r.emoji}</span>
          <div>
            <h2>${esc(t('res.' + k))}</h2>
            <p class="muted">${esc(t('results.count', { n: lista.length }))}</p>
          </div>
        </header>
        <div class="info-grid">
          <div class="info-box box-prep">
            <div class="info-box-head"><span aria-hidden="true">♻️</span><h3>${esc(t('results.prep'))}</h3></div>
            <p>${esc(t('prep.' + k))}</p>
          </div>
          <div class="info-box box-impact">
            <div class="info-box-head"><span aria-hidden="true">💧</span><h3>${esc(t('results.impact'))}</h3></div>
            <p>${impacto}</p>
            <p class="impact-source"><i class="fa-solid fa-book-open" aria-hidden="true"></i><span>${esc(t('results.impactSource.' + k))}</span></p>
          </div>
        </div>
        <h3 class="subsection-title"><i class="fa-solid fa-building" aria-hidden="true"></i>${esc(t('results.companies'))}</h3>
        <div class="company-list">
          ${lista.length ? lista.map(empresaHtml).join('') : `<div class="state state-empty-sm"><p>${esc(t('results.empty', { city: t('city.' + State.ciudad) }))}</p></div>`}
        </div>
      </article>`;
  }

  function markerCode(point, wasteKey) {
    const type = String(wasteKey || point.residuo || 'punto').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const uniqueId = String(point.id || '0').padStart(2, '0');
    return (type || 'PUNTO') + '-' + uniqueId;
  }

  function origenNacionalToLonLat(coordinate) {
    const [easting, northing] = coordinate;
    const a = 6378137;
    const flattening = 1 / 298.257222101;
    const eccentricitySquared = flattening * (2 - flattening);
    const secondEccentricitySquared = eccentricitySquared / (1 - eccentricitySquared);
    const scale = 0.9992;
    const latitudeOrigin = 4 * Math.PI / 180;
    const longitudeOrigin = -73 * Math.PI / 180;
    const falseEasting = 5000000;
    const falseNorthing = 2000000;
    const x = (easting - falseEasting) / scale;
    const y = (northing - falseNorthing) / scale;
    const e2 = eccentricitySquared;
    const meridionalArc = (latitude) => a * (
      (1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * latitude
      - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * latitude)
      + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * latitude)
      - (35 * e2 ** 3 / 3072) * Math.sin(6 * latitude)
    );
    const m0 = meridionalArc(latitudeOrigin);
    const mu = (m0 + y) / (a * (1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256));
    const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
    const phi1 = mu
      + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu)
      + (21 * e1 ** 2 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu)
      + (151 * e1 ** 3 / 96) * Math.sin(6 * mu)
      + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
    const sinPhi = Math.sin(phi1);
    const cosPhi = Math.cos(phi1);
    const tanPhi = Math.tan(phi1);
    const n1 = a / Math.sqrt(1 - e2 * sinPhi ** 2);
    const t1 = tanPhi ** 2;
    const c1 = secondEccentricitySquared * cosPhi ** 2;
    const r1 = a * (1 - e2) / Math.pow(1 - e2 * sinPhi ** 2, 1.5);
    const d = x / n1;
    const latitude = phi1 - (n1 * tanPhi / r1) * (
      d ** 2 / 2
      - (5 + 3 * t1 + 10 * c1 - 4 * c1 ** 2 - 9 * secondEccentricitySquared) * d ** 4 / 24
      + (61 + 90 * t1 + 298 * c1 + 45 * t1 ** 2 - 252 * secondEccentricitySquared - 3 * c1 ** 2) * d ** 6 / 720
      - (1385 + 3633 * t1 + 4092 * c1 + 1575 * t1 ** 2) * d ** 8 / 40320
    );
    const longitude = longitudeOrigin + (
      d
      - (1 + 2 * t1 + c1) * d ** 3 / 6
      + (5 - 2 * c1 + 28 * t1 - 3 * c1 ** 2 + 8 * secondEccentricitySquared + 24 * t1 ** 2) * d ** 5 / 120
      - (61 + 662 * t1 + 1320 * t1 ** 2 + 720 * t1 ** 3) * d ** 7 / 5040
    ) / cosPhi;
    return [longitude * 180 / Math.PI, latitude * 180 / Math.PI];
  }

  function reprojectMunicipalGeoJSON(data) {
    const sourceCrs = data.crs && data.crs.properties && data.crs.properties.name;
    if (sourceCrs !== 'EPSG:9377') throw new Error('Expected municipal boundaries in EPSG:9377.');
    const transform = (node) => {
      if (Array.isArray(node) && typeof node[0] === 'number') return origenNacionalToLonLat(node);
      return node.map(transform);
    };
    const { crs, ...rest } = data;
    return {
      ...rest,
      features: data.features.map((feature) => ({
        ...feature,
        geometry: { ...feature.geometry, coordinates: transform(feature.geometry.coordinates) }
      }))
    };
  }

  function montarMapa(container, empresas) {
    const t = I18n.t;
    const esc = UI.esc;
    const ciudad = UI.CIUDADES.find((c) => c.key === State.ciudad) || UI.CIUDADES[0];
    const mapEl = container.querySelector('#map');
    const map = L.map(mapEl, { scrollWheelZoom: false, keyboard: true }).setView(ciudad.center, ciudad.zoom);
    mapEl.setAttribute('role', 'region');
    mapEl.setAttribute('aria-label', I18n.t('map.mapLabel'));
    L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(map);
    const markers = {};
    const markerLayers = [];
    const bounds = [];
    let active = true;
    let controlsAdded = false;
    let fullscreenChangeHandler = null;
    let escapeHandler = null;
    const mapCard = mapEl.closest('.map-card');
    Router.onLeave(() => {
      active = false;
      if (fullscreenChangeHandler) document.removeEventListener('fullscreenchange', fullscreenChangeHandler);
      if (escapeHandler) document.removeEventListener('keydown', escapeHandler);
      if (document.fullscreenElement === mapCard) document.exitFullscreen().catch(() => {});
      mapCard.classList.remove('map-card-expanded');
      map.remove();
    });

    function addMapControls(boundaryLoaded) {
      if (!active || controlsAdded) return;
      controlsAdded = true;
      let expandButton = null;
      let fallbackExpanded = false;

      function updateExpandButton() {
        if (!expandButton) return;
        const expanded = document.fullscreenElement === mapCard || mapCard.classList.contains('map-card-expanded');
        const label = expanded ? 'Salir de pantalla ampliada' : 'Ampliar mapa a pantalla completa';
        expandButton.setAttribute('aria-label', label);
        expandButton.setAttribute('title', label);
        expandButton.setAttribute('aria-pressed', String(expanded));
        expandButton.innerHTML = '<i class="fa-solid ' + (expanded ? 'fa-compress' : 'fa-expand') + '" aria-hidden="true"></i><span class="sr-only">' + label + '</span>';
      }

      async function toggleMapSize() {
        if (document.fullscreenElement === mapCard) {
          await document.exitFullscreen().catch(() => {});
        } else if (mapCard.classList.contains('map-card-expanded')) {
          mapCard.classList.remove('map-card-expanded');
          fallbackExpanded = false;
        } else if (mapCard.requestFullscreen && !document.fullscreenElement) {
          try {
            await mapCard.requestFullscreen({ navigationUI: 'hide' });
          } catch (error) {
            fallbackExpanded = true;
            mapCard.classList.add('map-card-expanded');
          }
        } else {
          fallbackExpanded = true;
          mapCard.classList.add('map-card-expanded');
        }
        updateExpandButton();
        setTimeout(() => { if (active) map.invalidateSize(); }, 150);
      }

      const expand = L.control({ position: 'topright' });
      expand.onAdd = () => {
        const wrap = L.DomUtil.create('div', 'leaflet-bar map-expand-control');
        expandButton = L.DomUtil.create('button', '', wrap);
        expandButton.type = 'button';
        expandButton.setAttribute('aria-label', 'Ampliar mapa a pantalla completa');
        expandButton.setAttribute('title', 'Ampliar mapa a pantalla completa');
        expandButton.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i>';
        L.DomEvent.disableClickPropagation(wrap);
        L.DomEvent.on(expandButton, 'click', L.DomEvent.stop);
        L.DomEvent.on(expandButton, 'click', toggleMapSize);
        return wrap;
      };
      expand.addTo(map);
      fullscreenChangeHandler = () => {
        updateExpandButton();
        setTimeout(() => { if (active) map.invalidateSize(); }, 100);
      };
      document.addEventListener('fullscreenchange', fullscreenChangeHandler);
      escapeHandler = (event) => {
        if (event.key === 'Escape' && fallbackExpanded) {
          mapCard.classList.remove('map-card-expanded');
          fallbackExpanded = false;
          updateExpandButton();
          setTimeout(() => { if (active) map.invalidateSize(); }, 100);
        }
      };
      document.addEventListener('keydown', escapeHandler);

      const credit = L.control({ position: 'bottomright' });
      credit.onAdd = () => {
        const el = L.DomUtil.create('div', 'map-creator-credit');
        el.textContent = 'Creado por ecoCommit';
        el.setAttribute('role', 'note');
        return el;
      };
      credit.addTo(map);

      const note = L.control({ position: 'bottomleft' });
      note.onAdd = () => {
        const el = L.DomUtil.create('div', 'map-region-note');
        el.textContent = boundaryLoaded ? t('map.approximateBoundary') : t('map.boundaryUnavailable');
        el.setAttribute('role', 'note');
        return el;
      };
      note.addTo(map);
    }

    State.residuos.forEach((k) => {
      const r = UI.residuo(k);
      (empresas[k] || []).forEach((e) => {
        if (!tieneCoords(e)) return;
        const code = markerCode(e, k);
        const m = L.circleMarker([e.lat, e.lon], {
          pane: 'markerPane',
          radius: 9, color: '#ffffff', weight: 2, fillColor: r.color, fillOpacity: 0.95,
          alt: code, keyboard: true, zIndexOffset: 1000
        }).addTo(map);
        const markerElement = m.getElement();
        if (markerElement) markerElement.setAttribute('aria-label', `${code} - ${e.nombre}`);
        m.bindPopup(`<strong>${esc(code)} - ${esc(e.nombre)}</strong><br>${r.emoji} ${esc(t('res.' + k))}<br>${esc(e.direccion)}<br><em>⚠️ ${esc(t('results.fictional'))}</em>`);
        m.bindTooltip(`${esc(code)} - ${esc(e.nombre)}`, { direction: 'top' });
        markers[e.id] = m;
        markerLayers.push(m);
        bounds.push([e.lat, e.lon]);
      });
    });
    if (bounds.length) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
    else container.querySelector('#map-empty').hidden = false;

    fetch('data/region-outline.geojson', { headers: { Accept: 'application/geo+json, application/json' } })
      .then((response) => { if (!response.ok) throw new Error('region_outline_unavailable'); return response.json(); })
      .then((geojson) => {
        if (!active) return;
        const region = L.geoJSON(reprojectMunicipalGeoJSON(geojson), {
          style: () => ({ color: '#10b981', weight: 2, opacity: 0.95, fill: false, fillOpacity: 0 }),
          interactive: false
        }).addTo(map);
        markerLayers.forEach((marker) => marker.bringToFront());
        const regionBounds = region.getBounds();
        if (regionBounds.isValid()) {
          if (bounds.length) regionBounds.extend(L.latLngBounds(bounds));
          map.fitBounds(regionBounds, { padding: [30, 30], maxZoom: 12 });
        }
        addMapControls(true);
      })
      .catch(() => {
        if (!active) return;
        addMapControls(false);
      });

    setTimeout(() => { if (active) map.invalidateSize(); }, 200);
    container.querySelector('.results-list').addEventListener('click', (e) => {
      const b = e.target.closest('[data-locate]');
      if (!b) return;
      const m = markers[b.dataset.locate];
      if (!m) return;
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      map.flyTo(m.getLatLng(), 16, { duration: 0.8 });
      setTimeout(() => { if (active) m.openPopup(); }, 850);
    });
  }

  async function render(container) {
    const t = I18n.t;
    const esc = UI.esc;
    if (!State.ciudad || !State.residuos.length) {
      container.innerHTML = `
        <section class="page">
          <header class="page-head">${UI.stepper(2)}<h1>${esc(t('results.title'))}</h1></header>
          <div class="card state">
            <div class="state-icon"><i class="fa-solid fa-hand-pointer" aria-hidden="true"></i></div>
            <p><strong>${esc(t('flow.emptyTitle'))}</strong></p>
            <p class="muted">${esc(t('flow.emptyText'))}</p>
            <button type="button" class="btn btn-primary btn-lg" id="btn-go-residuos"><i class="fa-solid fa-recycle" aria-hidden="true"></i><span>${esc(t('flow.goResiduos'))}</span></button>
          </div>
        </section>`;
      container.querySelector('#btn-go-residuos').addEventListener('click', () => Router.go('residuos'));
      return;
    }
    container.innerHTML = `
      <section class="page page-wide">
        <header class="page-head">
          ${UI.stepper(2)}
          <h1>${esc(t('results.title'))}</h1>
          <p class="muted">${esc(t('results.subtitle', { city: t('city.' + State.ciudad) }))}</p>
        </header>
        <div id="results-body">${UI.loading(t('results.loading'))}</div>
      </section>`;
    const body = container.querySelector('#results-body');
    let data;
    try {
      data = await cargar();
    } catch (err) {
      if (!body.isConnected) return;
      body.innerHTML = `
        <div class="card state">
          <div class="state-icon"><i class="fa-solid fa-plug-circle-xmark" aria-hidden="true"></i></div>
          <p>${esc(t('results.error'))} ${esc(UI.errorMessage(err))}</p>
          <button type="button" class="btn btn-primary" id="btn-retry"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i><span>${esc(t('results.retry'))}</span></button>
        </div>`;
      body.querySelector('#btn-retry').addEventListener('click', () => Router.refresh());
      return;
    }
    if (!body.isConnected) return;

    body.innerHTML = `
      <div class="results-layout">
        <div class="results-list">
          ${State.residuos.map((k) => seccionHtml(k, data.empresas[k] || [], data.factores[k])).join('')}
        </div>
        <aside class="results-map">
          <div class="card map-card">
            <div class="map-head">
              <h2 class="section-title"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i>${esc(t('results.map'))}</h2>
              <span class="badge badge-warn"><span aria-hidden="true">⚠️</span>${esc(t('results.fictional'))}</span>
            </div>
            <div id="map" class="map" role="region" aria-label="${esc(t('results.map'))}"></div>
            <p class="map-empty" id="map-empty" hidden>${esc(t('results.mapEmpty'))}</p>
            <div class="map-legend map-legend-panel" role="group" aria-label="Leyenda del mapa">
              <div class="map-legend-section">
                <strong>Límites municipales oficiales · DIVIPOLA</strong>
                <span class="map-legend-boundary"><i class="map-legend-line" aria-hidden="true"></i>Bogotá, D.C. (11001)</span>
                <span class="map-municipality-list">Soacha (25754) · Chía (25175) · Cota (25214) · Funza (25286) · Mosquera (25473) · Madrid (25430) · Cajicá (25126) · La Calera (25377) · Tenjo (25799) · Tabio (25785) · Zipaquirá (25899)</span>
                <small>Fuente IGAC · EPSG:9377, reproyectado para Leaflet.</small>
              </div>
              <div class="map-legend-section">
                <strong>Puntos de residuos</strong>
                <div class="map-legend-residues">
                  ${State.residuos.map((k) => {
                    const residue = UI.residuo(k);
                    return `<span class="map-legend-waste"><i style="background:${esc(residue.color)}" aria-hidden="true"></i>${esc(residue.emoji)} ${esc(t('res.' + k))}</span>`;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <div class="actions sticky-actions">
        <button type="button" class="btn btn-ghost" id="btn-back"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>${esc(t('common.back'))}</span></button>
        <button type="button" class="btn btn-primary btn-lg" id="btn-next"><span>${esc(t('results.next'))}</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
      </div>`;

    body.querySelector('#btn-back').addEventListener('click', () => Router.go('residuos'));
    body.querySelector('#btn-next').addEventListener('click', () => Router.go('confirmacion'));
    montarMapa(body, data.empresas);
  }

  return { render };
})();
