(function () {
  if (typeof CONFIG === "undefined") {
    console.error("No se encontró config.js");
    return;
  }

  const root = document.documentElement;
  const setVar = (name, value) => {
    if (value) root.style.setProperty(name, value);
  };

  setVar("--color-primario", CONFIG.colores.primario);
  setVar("--color-acento", CONFIG.colores.acento);
  setVar("--color-acento-hover", CONFIG.colores.acentoHover);
  setVar("--color-fondo", CONFIG.colores.fondo);
  setVar("--color-fondo-alt", CONFIG.colores.fondoAlterno);
  setVar("--color-texto", CONFIG.colores.texto);
  setVar("--color-texto-suave", CONFIG.colores.textoSuave);

  const buildWaLink = (msg) =>
    `https://wa.me/${CONFIG.marca.whatsapp}?text=${encodeURIComponent(msg)}`;

  document.title = `${CONFIG.marca.nombre} | Parcelas y campos`;

  // Etiqueta Maqueta
  if (CONFIG.mostrarEtiquetaMaqueta) {
    document.getElementById("demo-banner-text").textContent =
      CONFIG.textoEtiquetaMaqueta;
    document.getElementById("demo-banner").hidden = false;
  }

  // Marca y header
  const logo = document.getElementById("brand-logo");
  if (CONFIG.marca.logoUrl) {
    logo.src = CONFIG.marca.logoUrl;
    logo.alt = CONFIG.marca.nombre;
    logo.hidden = false;
  }
  document.getElementById("brand-name").textContent = CONFIG.marca.nombre;
  document.getElementById("header-wa").href = buildWaLink(
    CONFIG.cierre.mensajeWhatsappGeneral
  );

  // Hero
  document.getElementById("hero-img").src = CONFIG.hero.imagenUrl;
  document.getElementById("hero-img").alt = CONFIG.hero.imagenAlt;
  document.getElementById("hero-eyebrow").textContent = CONFIG.hero.etiqueta;
  document.getElementById("hero-title").textContent = CONFIG.hero.titulo;
  document.getElementById("hero-subtitle").textContent = CONFIG.hero.subtitulo;
  document.getElementById("hero-cta-primary").textContent =
    CONFIG.hero.textoBotonPrincipal;
  const heroWa = document.getElementById("hero-cta-wa");
  heroWa.textContent = CONFIG.hero.textoBotonSecundario;
  heroWa.href = buildWaLink(CONFIG.cierre.mensajeWhatsappGeneral);

  // Historia
  document.getElementById("story-title").textContent = CONFIG.historia.titulo;
  const storyContainer = document.getElementById("story-paragraphs");
  CONFIG.historia.parrafos.forEach((txt) => {
    const p = document.createElement("p");
    p.textContent = txt;
    storyContainer.appendChild(p);
  });

  const pillarsGrid = document.getElementById("pillars-grid");
  CONFIG.historia.pilares.forEach((pilar) => {
    const card = document.createElement("article");
    card.className = "pillar-card";
    card.innerHTML = `<h3>${pilar.titulo}</h3><p>${pilar.descripcion}</p>`;
    pillarsGrid.appendChild(card);
  });

  // Terrenos
  const landList = document.getElementById("land-list");
  CONFIG.terrenos.forEach((t) => {
    const waMsg = `Hola, me interesa "${t.titulo}" (${t.superficie} - ${t.precioTexto}) vista en la página web. ¿Podrían enviarme ubicación y detalles de agua, luz y acceso?`;

    const card = document.createElement("article");
    card.className = "land-card";
    card.innerHTML = `
      <div class="land-media">
        <img src="${t.imagenUrl}" alt="${t.imagenAlt}" loading="lazy" />
        <span class="land-badge">${t.tipo}</span>
      </div>
      <div class="land-body">
        <div class="land-top">
          <p class="land-price">${t.precioTexto}</p>
          <span class="land-size">${t.superficie}</span>
        </div>
        <h3 class="land-title">${t.titulo}</h3>
        <p class="land-location">${t.sector}</p>
        <p class="land-desc">${t.descripcion}</p>
        <div class="specs-list">
          <div class="spec-row">
            <span class="spec-label">Agua</span>
            <span class="spec-value">${t.agua}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Luz</span>
            <span class="spec-value">${t.luz}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Acceso</span>
            <span class="spec-value">${t.acceso}</span>
          </div>
        </div>
        <a
          class="btn btn-accent"
          href="${buildWaLink(waMsg)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </div>
    `;
    landList.appendChild(card);
  });

  // Mapa
  document.getElementById("map-title").textContent = CONFIG.mapa.titulo;
  document.getElementById("map-subtitle").textContent = CONFIG.mapa.subtitulo;
  document.getElementById("map-iframe").src = CONFIG.mapa.embedUrl;
  document.getElementById("map-note").textContent = CONFIG.mapa.notaUbicacion;

  // Cierre
  document.getElementById("cta-title").textContent = CONFIG.cierre.titulo;
  document.getElementById("cta-subtitle").textContent = CONFIG.cierre.subtitulo;
  const ctaWa = document.getElementById("cta-wa");
  ctaWa.textContent = CONFIG.cierre.textoBotonWhatsapp;
  ctaWa.href = buildWaLink(CONFIG.cierre.mensajeWhatsappGeneral);

  // Footer
  document.getElementById("footer-brand").textContent =
    `${CONFIG.marca.nombre} — ${CONFIG.marca.eslogan}`;
  document.getElementById("footer-contact").textContent =
    `${CONFIG.marca.ciudad} · ${CONFIG.marca.correo}`;
  document.getElementById("footer-legal").textContent = CONFIG.marca.pieLegal;
})();