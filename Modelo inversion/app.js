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

  const formatUF = (n) =>
    Number(n).toLocaleString("es-CL", { maximumFractionDigits: 1 });

  const formatCLP = (n) => "$" + Math.round(n).toLocaleString("es-CL");

  const formatPct = (n) =>
    n.toLocaleString("es-CL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  document.title = `${CONFIG.marca.nombre} | Inversión inmobiliaria`;

  // Etiqueta Maqueta
  if (CONFIG.mostrarEtiquetaMaqueta) {
    document.getElementById("demo-banner-text").textContent =
      CONFIG.textoEtiquetaMaqueta;
    document.getElementById("demo-banner").hidden = false;
  }

  // Header y marca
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

  // Tesis
  document.getElementById("tesis-title").textContent = CONFIG.tesis.titulo;
  const tesisP = document.getElementById("tesis-paragraphs");
  CONFIG.tesis.parrafos.forEach((txt) => {
    const p = document.createElement("p");
    p.textContent = txt;
    tesisP.appendChild(p);
  });

  const pillars = document.getElementById("pillars-grid");
  CONFIG.tesis.pilares.forEach((item) => {
    const card = document.createElement("article");
    card.className = "pillar-card";
    card.innerHTML = `<h3>${item.titulo}</h3><p>${item.descripcion}</p>`;
    pillars.appendChild(card);
  });

  // Calculadora
  document.getElementById("calc-title").textContent = CONFIG.calculadora.titulo;
  document.getElementById("calc-subtitle").textContent =
    CONFIG.calculadora.subtitulo;
  document.getElementById("calc-disclaimer").textContent =
    CONFIG.calculadora.notaLegal;

  const inputPrecioUf = document.getElementById("calc-precio-uf");
  const inputUfClp = document.getElementById("calc-uf-clp");
  const inputArriendo = document.getElementById("calc-arriendo");

  inputPrecioUf.value = CONFIG.calculadora.precioPorDefectoUF;
  inputUfClp.value = CONFIG.calculadora.valorUfReferencialClp;
  inputArriendo.value = CONFIG.calculadora.arriendoPorDefectoClp;

  const resYield = document.getElementById("res-yield");
  const resValorClp = document.getElementById("res-valor-clp");
  const resIngresoAnual = document.getElementById("res-ingreso-anual");

  function calcularRentabilidad() {
    const precioUf = Math.max(0, parseFloat(inputPrecioUf.value) || 0);
    const ufClp = Math.max(0, parseFloat(inputUfClp.value) || 0);
    const arriendoMensual = Math.max(0, parseFloat(inputArriendo.value) || 0);

    const valorPropiedadClp = precioUf * ufClp;
    const ingresoAnualClp = arriendoMensual * 12;
    const yieldPct =
      valorPropiedadClp > 0 ? (ingresoAnualClp / valorPropiedadClp) * 100 : 0;

    resYield.textContent = formatPct(yieldPct);
    resValorClp.textContent = formatCLP(valorPropiedadClp);
    resIngresoAnual.textContent = formatCLP(ingresoAnualClp);
  }

  [inputPrecioUf, inputUfClp, inputArriendo].forEach((el) => {
    el.addEventListener("input", calcularRentabilidad);
    el.addEventListener("change", calcularRentabilidad);
  });
  calcularRentabilidad();

  // Propiedades
  const propsGrid = document.getElementById("properties-grid");
  const ufBase = CONFIG.calculadora.valorUfReferencialClp;

  CONFIG.propiedades.forEach((prop) => {
    const valorClp = prop.precioUF * ufBase;
    const yieldRef =
      valorClp > 0 ? ((prop.arriendoEstimadoClp * 12) / valorClp) * 100 : 0;

    const waMsg = `Hola, me interesa "${prop.titulo}" (${formatUF(prop.precioUF)} UF) con arriendo estimado de ${formatCLP(prop.arriendoEstimadoClp)}. ¿Me envían la ficha?`;

    const card = document.createElement("article");
    card.className = "property-card";
    card.innerHTML = `
      <div class="property-media">
        <img src="${prop.imagenUrl}" alt="${prop.imagenAlt}" loading="lazy" />
        <span class="property-badge">${prop.tipologia} · ${prop.superficieM2} m²</span>
      </div>
      <div class="property-body">
        <h3 class="property-title">${prop.titulo}</h3>
        <p class="property-location">${prop.sector}</p>
        <div class="kpi-grid">
          <div class="kpi-item">
            <span>Precio</span>
            <strong>${formatUF(prop.precioUF)} UF</strong>
          </div>
          <div class="kpi-item kpi-highlight">
            <span>Rent. bruta ref.</span>
            <strong>${formatPct(yieldRef)}%</strong>
          </div>
          <div class="kpi-item">
            <span>Arriendo est.</span>
            <strong>${formatCLP(prop.arriendoEstimadoClp)}</strong>
          </div>
          <div class="kpi-item">
            <span>Gasto común ref.</span>
            <strong>${formatCLP(prop.gastoComunRefClp)}</strong>
          </div>
        </div>
        <p class="property-summary">${prop.resumen}</p>
        <div class="property-actions">
          <button
            type="button"
            class="btn btn-outline btn-small"
            data-uf="${prop.precioUF}"
            data-arriendo="${prop.arriendoEstimadoClp}"
          >
            Cargar en calculadora
          </button>
          <a
            class="btn btn-accent btn-small"
            href="${buildWaLink(waMsg)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    `;

    card.querySelector("button").addEventListener("click", (e) => {
      inputPrecioUf.value = e.currentTarget.getAttribute("data-uf");
      inputArriendo.value = e.currentTarget.getAttribute("data-arriendo");
      calcularRentabilidad();
      document
        .getElementById("calculadora")
        .scrollIntoView({ behavior: "smooth" });
    });

    propsGrid.appendChild(card);
  });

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