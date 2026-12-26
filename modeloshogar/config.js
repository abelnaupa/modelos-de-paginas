/**
 * =========================================================================
 * CONFIGURACIÓN DEL CLIENTE - MODELO HOGAR
 * =========================================================================
 * Solo edita este archivo para personalizar la maqueta para cada cliente.
 * No necesitas tocar index.html, styles.css ni app.js.
 */

const CONFIG = {
  // -----------------------------------------------------------------------
  // 1. ETIQUETA DE MAQUETA
  // -----------------------------------------------------------------------
  // Cambia a `false` cuando el cliente apruebe y publique el sitio final.
  mostrarEtiquetaMaqueta: true,
  textoEtiquetaMaqueta: "Maqueta de ejemplo — Datos y propiedades ficticios",

  // -----------------------------------------------------------------------
  // 2. IDENTIDAD DE LA INMOBILIARIA / CORREDORA
  // -----------------------------------------------------------------------
  marca: {
    nombre: "Raíz Austral Propiedades",
    eslogan: "Acompañamos el próximo capítulo de tu familia",
    // Si no tienes archivo de logo, déjalo vacío ("") y se mostrará el nombre en texto.
    logoUrl: "",
    // Número de WhatsApp en formato internacional sin "+", ni espacios ni guiones.
    // Ejemplo Chile: 56912345678
    whatsapp: "56900000000",
    correo: "contacto@ejemplo-inmobiliaria.cl",
    ciudad: "Temuco y Región de La Araucanía (Ejemplo)",
    pieLegal: "Sitio de demostración con datos ficticios."
  },

  // -----------------------------------------------------------------------
  // 3. PSICOLOGÍA DEL COLOR
  // -----------------------------------------------------------------------
  // Cambia estos códigos hexadecimales por la paleta del cliente.
  colores: {
    primario: "#2C4A3E",      // Verde bosque profundo: confianza, solidez y raíces.
    acento: "#C86D44",        // Terracota cálido: hogar, acogida y acción (botones).
    acentoHover: "#B05A34",   // Terracota más oscuro al pasar el dedo/mouse.
    fondo: "#FBF9F5",         // Crema suave: calidez editorial y descanso visual.
    fondoAlterno: "#F2ECE1",  // Arena claro para separar secciones.
    texto: "#262320",         // Carbón cálido (más amable que negro puro).
    textoSuave: "#5F5A54"     // Gris cálido para subtítulos y notas.
  },

  // -----------------------------------------------------------------------
  // 4. SECCIÓN PRINCIPAL (ATENCIÓN)
  // -----------------------------------------------------------------------
  hero: {
    etiqueta: "Casas y departamentos para familias",
    titulo: "Más que metros cuadrados, el lugar donde crecen los recuerdos.",
    subtitulo: "Te ayudamos a encontrar un hogar seguro, luminoso y bien conectado, acompañándote en cada paso hasta recibir las llaves.",
    textoBotonPrincipal: "Ver hogares disponibles",
    textoBotonSecundario: "Hablar por WhatsApp",
    // Foto de fondo del hero. Si aún no tienes foto en img/, puedes usar una URL temporal.
    imagenUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    imagenAlt: "Casa familiar luminosa con jardín (imagen referencial)"
  },

  // -----------------------------------------------------------------------
  // 5. HISTORIA / STORYTELLING (INTERÉS)
  // -----------------------------------------------------------------------
  historia: {
    titulo: "Elegir casa no es solo mirar planos",
    parrafos: [
      "Es imaginar dónde correrán los niños en la tarde, dónde celebrarán el primer cumpleaños y si el barrio se sentirá tranquilo al llegar del trabajo.",
      "Por eso seleccionamos propiedades pensadas para la vida real de las familias: buena luz natural, patios aprovechables, colegios cercanos y conectividad sin complicaciones."
    ],
    pilares: [
      {
        titulo: "Barrios pensados para vivir",
        descripcion: "Priorizamos sectores residenciales tranquilos, áreas verdes y servicios cerca."
      },
      {
        titulo: "Acompañamiento cercano",
        descripcion: "Te guiamos con claridad en visitas, promesas y trámites hipotecarios."
      },
      {
        titulo: "Información transparente",
        descripcion: "Valores claros en UF, gastos comunes referenciales y visitas sin presión."
      }
    ]
  },

  // -----------------------------------------------------------------------
  // 6. SIMULADOR DE DIVIDENDO EN UF (DESEO)
  // -----------------------------------------------------------------------
  simulador: {
    titulo: "Simula tu dividendo en UF",
    subtitulo: "Haz un cálculo rápido y referencial para proyectar el presupuesto mensual de tu familia.",
    // Valores por defecto que puedes editar según el mercado o la inmobiliaria:
    valorUfReferencialClp: 38000, // Valor UF referencial en pesos (editable)
    tasaAnualPorDefecto: 4.8,     // Tasa de interés anual (%) editable
    piePorDefecto: 20,            // Pie inicial (%) editable
    plazoAnosPorDefecto: 20,      // Plazo en años editable
    notaLegal: "Cálculo estrictamente referencial y ficticio. No incluye seguros (desgravamen, incendio ni sismo) ni gastos operacionales. La tasa y el valor de la UF son editables y no constituyen oferta bancaria."
  },

  // -----------------------------------------------------------------------
  // 7. PROPIEDADES DISPONIBLES (DESEO + ACCIÓN)
  // -----------------------------------------------------------------------
  // Todos los datos aquí son ficticios para demostración.
  propiedades: [
    {
      id: "hogar-01",
      tipo: "Casa",
      titulo: "Casa Jardín del Parque (Ejemplo)",
      sector: "Sector Residencial Poniente (Ficticio)",
      precioUF: 4850,
      dormitorios: 3,
      banos: 2,
      superficieM2: 112,
      historiaCorta: "Living comedor lleno de luz de tarde, patio con espacio para quincho y a pasos de plaza interior.",
      imagenUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Casa de dos pisos con jardín delantero (referencial)"
    },
    {
      id: "hogar-02",
      tipo: "Departamento",
      titulo: "Depto. Vista Serena (Ejemplo)",
      sector: "Cercano a colegios y servicios (Ficticio)",
      precioUF: 3490,
      dormitorios: 3,
      banos: 2,
      superficieM2: 84,
      historiaCorta: "Cocina integrada para compartir mientras cocinas, terraza cerrada y estacionamiento techado.",
      imagenUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Living luminoso de departamento familiar (referencial)"
    },
    {
      id: "hogar-03",
      tipo: "Casa",
      titulo: "Casa Robles del Sur (Ejemplo)",
      sector: "Condominio cerrado familiar (Ficticio)",
      precioUF: 5600,
      dormitorios: 4,
      banos: 3,
      superficieM2: 138,
      historiaCorta: "Sala de estar independiente en segundo piso para juegos o teletrabajo y dormitorio principal en suite.",
      imagenUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Casa moderna con patio amplio (referencial)"
    }
  ],

  // -----------------------------------------------------------------------
  // 8. CIERRE / LLAMADO A LA ACCIÓN FINAL (ACCIÓN)
  // -----------------------------------------------------------------------
  cierre: {
    titulo: "¿Te imaginas abriendo la puerta de tu próximo hogar?",
    subtitulo: "Escríbenos sin compromiso. Cuéntanos qué necesita tu familia y te enviamos las opciones que mejor se ajustan a tu presupuesto.",
    textoBotonWhatsapp: "Conversar con un asesor por WhatsApp",
    mensajeWhatsappGeneral: "Hola, vi la página web y me gustaría recibir orientación para buscar una casa o departamento para mi familia."
  }
};
