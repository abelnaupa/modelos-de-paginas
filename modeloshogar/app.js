(function () {
  if (typeof CONFIG === "undefined") {
    console.error("No se encontró config.js");
    return;
  }

  const root = document.documentElement;
  const setVar = (name, value) => {
    if (value) root.style.setProperty(name, value);
  };

  // Aplicar paleta desde config.js
  setVar("--color-primario", CONFIG.colores.primario);
  setVar("--color-acento", CONFIG.colores.acento);
  setVar("--color-acento-hover", CONFIG.colores.acentoHover);
  setVar("--color-fondo", CONFIG.colores.fondo);
  setVar("--color-fondo-alt", CONFIG.colores.fondoAlterno);
  setVar("--color-texto", CONFIG.colores.texto);
  setVar("--color-texto-suave", CONFIG.colores.textoSuave);

  // Utilidad para links de WhatsApp
  const buildWaLink = (mensaje) =>
    `https://wa.me/${CONFIG.marca.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  const formatUF = (num) =>
    Number(num).toLocaleString("es-CL", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });

  const formatCLP = (num) =>
    "$" + Math.round(num).toLocaleString("es-CL");

  // Título pestaña
  document.title = `${CONFIG.marca.nombre} | Hogares para familias`;

  // Etiqueta Maqueta
  const demoBanner = document.getElementById("demo-banner");
  if (CONFIG.mostrarEtiquetaMaqueta) {
    document.getElementById("demo-banner-text").textContent =
      CONFIG.textoEtiquetaMaqueta;
    demoBanner.hidden = false;
  }

  // Marca y Header
  const brandLogo = document.getElementById("brand-logo");
  const brandName = document.getElementById("brand-name");
  if (CONFIG.marca.logoUrl) {
    brandLogo.src = CONFIG.marca.logoUrl;
    brandLogo.alt = CONFIG.marca.nombre;
    brandLogo.hidden = false;
  }
  brandName.textContent = CONFIG.marca.nombre;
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

  // Storytelling
  document.getElementById("story-title").textContent = CONFIG.historia.titulo;
  const storyContainer = document.getElementById("story-paragraphs");
  CONFIG.historia.parrafos.forEach((texto) => {
    const p = document.createElement("p");
    p.textContent = texto;
    storyContainer.appendChild(p);
  });

  const pillarsGrid = document.getElementById("pillars-grid");
  CONFIG.historia.pilares.forEach((pilar) => {
    const card = document.createElement("article");
    card.className = "pillar-card";
    card.innerHTML = `<h3>${pilar.titulo}</h3><p>${pilar.descripcion}</p>`;
    pillarsGrid.appendChild(card);
  });

  // Propiedades
  const propsGrid = document.getElementById("properties-grid");
  CONFIG.propiedades.forEach((prop) => {
    const card = document.createElement("article");
    card.className = "property-card";
    const waMsg = `Hola, me interesa "${prop.titulo}" (${formatUF(prop.precioUF)} UF) vista en la página web. ¿Podrían enviarme más información?`;

    card.innerHTML = `
      <div class="property-media">
        <img src="${prop.imagenUrl}" alt="${prop.imagenAlt}" loading="lazy" />
        <span class="property-badge">${prop.tipo}</span>
      </div>
      <div class="property-body">
        <p class="property-price">${formatUF(prop.precioUF)} UF</p>
        <h3 class="property-title">${prop.titulo}</h3>
        <p class="property-location">${prop.sector}</p>
        <p class="property-story">${prop.historiaCorta}</p>
        <div class="property-specs">
          <span>${prop.dormitorios} dorm.</span>
          <span>${prop.banos} baños</span>
          <span>${prop.superficieM2} m²</span>
        </div>
        <div class="property-actions">
          <button type="button" class="btn btn-outline btn-small" data-precio="${prop.precioUF}">
            Simular dividendo
          </button>
          <a class="btn btn-accent btn-small" href="${buildWaLink(waMsg)}" target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    `;

    card.querySelector("[data-precio]").addEventListener("click", (e) => {
      const precio = e.currentTarget.getAttribute("data-precio");
      inputPrecio.value = precio;
      calcularDividendo();
      document
        .getElementById("simulador")
        .scrollIntoView({ behavior: "smooth" });
    });

    propsGrid.appendChild(card);
  });

  // Simulador de dividendo en UF (sistema francés)
  document.getElementById("sim-title").textContent = CONFIG.simulador.titulo;
  document.getElementById("sim-subtitle").textContent =
    CONFIG.simulador.subtitulo;
  document.getElementById("sim-disclaimer").textContent =
    CONFIG.simulador.notaLegal;

  const inputPrecio = document.getElementById("sim-precio");
  const inputPie = document.getElementById("sim-pie");
  const inputPieVal = document.getElementById("sim-pie-val");
  const inputPlazo = document.getElementById("sim-plazo");
  const inputTasa = document.getElementById("sim-tasa");
  const inputUfClp = document.getElementById("sim-uf-clp");

  const resDivUf = document.getElementById("res-div-uf");
  const resDivClp = document.getElementById("res-div-clp");
  const resPieUf = document.getElementById("res-pie-uf");
  const resCreditoUf = document.getElementById("res-credito-uf");

  // Inicializar valores desde config.js
  inputPie.value = CONFIG.simulador.piePorDefecto;
  inputPlazo.value = String(CONFIG.simulador.plazoAnosPorDefecto);
  inputTasa.value = CONFIG.simulador.tasaAnualPorDefecto;
  inputUfClp.value = CONFIG.simulador.valorUfReferencialClp;

  function calcularDividendo() {
    const precio = Math.max(0, parseFloat(inputPrecio.value) || 0);
    const piePct = Math.min(90, Math.max(0, parseFloat(inputPie.value) || 0));
    const plazoAnos = Math.max(1, parseInt(inputPlazo.value, 10) || 20);
    const tasaAnual = Math.max(0, parseFloat(inputTasa.value) || 0);
    const ufClp = Math.max(0, parseFloat(inputUfClp.value) || 0);

    inputPieVal.textContent = piePct;

    const pieUF = precio * (piePct / 100);
    const creditoUF = precio - pieUF;
    const meses = plazoAnos * 12;
    const tasaMensual = tasaAnual / 100 / 12;

    let dividendoUF = 0;
    if (creditoUF > 0) {
      if (tasaMensual === 0) {
        dividendoUF = creditoUF / meses;
      } else {
        const factor = Math.pow(1 + tasaMensual, meses);
        dividendoUF = creditoUF * ((tasaMensual * factor) / (factor - 1));
      }
    }

    resPieUf.textContent = `${formatUF(pieUF)} UF`;
    resCreditoUf.textContent = `${formatUF(creditoUF)} UF`;
    resDivUf.textContent = dividendoUF.toLocaleString("es-CL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    resDivClp.textContent = formatCLP(dividendoUF * ufClp);
  }

  [inputPrecio, inputPie, inputPlazo, inputTasa, inputUfClp].forEach((el) => {
    el.addEventListener("input", calcularDividendo);
    el.addEventListener("change", calcularDividendo);
  });

  calcularDividendo();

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
