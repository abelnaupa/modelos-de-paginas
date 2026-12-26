/**
 * =========================================================================
 * CONFIGURACIÓN DEL CLIENTE - MODELO TERRENO
 * =========================================================================
 * Solo edita este archivo para personalizar la maqueta para cada cliente.
 * Pensado para parcelas, lotes y campos en Chile.
 */

const CONFIG = {
  // -----------------------------------------------------------------------
  // 1. ETIQUETA DE MAQUETA
  // -----------------------------------------------------------------------
  mostrarEtiquetaMaqueta: true,
  textoEtiquetaMaqueta: "Maqueta de ejemplo — Ubicaciones y propiedades ficticias",

  // -----------------------------------------------------------------------
  // 2. IDENTIDAD DE LA INMOBILIARIA / CORREDORA
  // -----------------------------------------------------------------------
  marca: {
    nombre: "Tierra Firme Parcelas",
    eslogan: "Parcelas y campos con entorno natural y acceso real",
    logoUrl: "",
    // Número de WhatsApp en formato internacional sin "+", ni espacios ni guiones.
    whatsapp: "56900000000",
    correo: "terrenos@ejemplo-inmobiliaria.cl",
    ciudad: "Sur de Chile (Ejemplo)",
    pieLegal: "Sitio de demostración con datos ficticios."
  },

  // -----------------------------------------------------------------------
  // 3. PSICOLOGÍA DEL COLOR (naturaleza, tierra y amplitud)
  // -----------------------------------------------------------------------
  colores: {
    primario: "#3B4A38",      // Verde oliva profundo: campo, bosque y tranquilidad.
    acento: "#7A4F2B",        // Tierra cálida: solidez, terreno y acción.
    acentoHover: "#5E3B1E",
    fondo: "#FAF8F3",         // Arena muy clara: resalta fotografías grandes.
    fondoAlterno: "#EFECE4",  // Piedra suave para separar bloques.
    texto: "#23211E",
    textoSuave: "#5A554D"
  },

  // -----------------------------------------------------------------------
  // 4. SECCIÓN PRINCIPAL (ATENCIÓN)
  // -----------------------------------------------------------------------
  hero: {
    etiqueta: "Parcelas y campos",
    titulo: "Tu propio espacio en la naturaleza, con información clara desde el primer día.",
    subtitulo: "Superficie real, factibilidad de agua y luz, tipo de acceso y ubicación aproximada para que visites cada terreno sabiendo exactamente qué esperar.",
    textoBotonPrincipal: "Explorar terrenos",
    textoBotonSecundario: "Consultar por WhatsApp",
    imagenUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=80",
    imagenAlt: "Vista panorámica de campo verde y praderas (imagen referencial)"
  },

  // -----------------------------------------------------------------------
  // 5. STORYTELLING / TRANQUILIDAD AL COMPRAR (INTERÉS)
  // -----------------------------------------------------------------------
  historia: {
    titulo: "Comprar un terreno es proyectar años de tranquilidad",
    parrafos: [
      "Ya sea para construir una casa de descanso, mudarte fuera de la ciudad o resguardar patrimonio, un buen terreno no solo se mide por su vista.",
      "Lo que realmente da paz mental es saber cómo llegas en invierno, de dónde viene el agua y qué tan cerca está la factibilidad eléctrica."
    ],
    pilares: [
      {
        titulo: "Agua verificable",
        descripcion: "Indicamos si el terreno cuenta con APR, pozo, vertiente o factibilidad referencial."
      },
      {
        titulo: "Energía y acceso",
        descripcion: "Detalle claro de empalme eléctrico, postación cercana y estado del camino."
      },
      {
        titulo: "Entorno y ubicación",
        descripcion: "Referencia en mapa para evaluar distancias a pueblos, rutas principales y servicios."
      }
    ]
  },

  // -----------------------------------------------------------------------
  // 6. MAPA DE UBICACIÓN REFERENCIAL
  // -----------------------------------------------------------------------
  mapa: {
    titulo: "Ubicación referencial del sector",
    subtitulo: "Mapa ilustrativo de demostración. Reemplaza el enlace embedUrl en config.js por el mapa de Google Maps real de tu cliente.",
    // En Google Maps: Compartir -> Insertar un mapa -> copia solo lo que va dentro de src="..."
    embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-73.15%2C-36.90%2C-72.95%2C-36.75&layer=mapnik",
    notaUbicacion: "Coordenadas referenciales de demostración. No corresponden a propiedades en venta."
  },

  // -----------------------------------------------------------------------
  // 7. TERRENOS Y PARCELAS DISPONIBLES (DESEO + ACCIÓN)
  // -----------------------------------------------------------------------
  // Todos los datos aquí son ficticios para demostración.
  terrenos: [
    {
      id: "ter-01",
      tipo: "Parcela",
      titulo: "Parcela Bosque Nativo (Ejemplo)",
      sector: "Camino rural km 12 (Ficticio)",
      superficie: "5.000 m²",
      precioTexto: "1.450 UF",
      agua: "Factibilidad APR / Pozo",
      luz: "Postación a 80 m",
      acceso: "Ripio compactado todo el año",
      descripcion: "Topografía suave con árboles nativos en los deslindes y despeje central ideal para emplazar vivienda.",
      imagenUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      imagenAlt: "Paisaje de pradera y bosque con montañas al fondo (referencial)"
    },
    {
      id: "ter-02",
      tipo: "Campo",
      titulo: "Campo Lomas del Valle (Ejemplo)",
      sector: "Sector cordillerano (Ficticio)",
      superficie: "2,5 hectáreas",
      precioTexto: "3.200 UF",
      agua: "Estero natural en deslinde (ref.)",
      luz: "Factibilidad eléctrica por evaluar",
      acceso: "Camino de servidumbre transitado",
      descripcion: "Terreno amplio con vistas abiertas al valle, ideal para proyecto familiar, refugio o uso agrícola de baja escala.",
      imagenUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
      imagenAlt: "Valle verde amplio con cerros y camino (referencial)"
    },
    {
      id: "ter-03",
      tipo: "Parcela",
      titulo: "Lote Mirador del Río (Ejemplo)",
      sector: "Acceso por ruta principal (Ficticio)",
      superficie: "5.200 m²",
      precioTexto: "1.890 UF",
      agua: "Pozo profundo (referencial)",
      luz: "Empalme disponible en el lote",
      acceso: "Pavimento hasta 400 m + ripio",
      descripcion: "Sector tranquilo con excelente orientación solar y rápido acceso a servicios básicos del pueblo cercano.",
      imagenUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      imagenAlt: "Bosque luminoso con luz de tarde (referencial)"
    }
  ],

  // -----------------------------------------------------------------------
  // 8. CIERRE / LLAMADO A LA ACCIÓN FINAL (ACCIÓN)
  // -----------------------------------------------------------------------
  cierre: {
    titulo: "¿Quieres coordinar una visita en terreno?",
    subtitulo: "Escríbenos por WhatsApp para enviarte el plano referencial, detalles de agua, luz y acceso de cada lote disponible.",
    textoBotonWhatsapp: "Coordinar visita por WhatsApp",
    mensajeWhatsappGeneral: "Hola, vi la página de parcelas y campos y me gustaría recibir más información y coordinar una visita."
  }
};