/**
 * =========================================================================
 * CONFIGURACIÓN DEL CLIENTE - MODELO INVERSIÓN
 * =========================================================================
 * Solo edita este archivo para personalizar la maqueta para cada cliente.
 */

const CONFIG = {
  // 1. ETIQUETA DE MAQUETA
  mostrarEtiquetaMaqueta: true,
  textoEtiquetaMaqueta: "Maqueta de ejemplo — Cifras y propiedades ficticias",

  // 2. IDENTIDAD DE LA INMOBILIARIA / CORREDORA
  marca: {
    nombre: "Capital Urbano Propiedades",
    eslogan: "Activos inmobiliarios enfocados en arriendo y rentabilidad",
    logoUrl: "",
    // Formato Chile sin "+", espacios ni guiones
    whatsapp: "56900000000",
    correo: "inversiones@ejemplo-inmobiliaria.cl",
    ciudad: "Santiago y Regiones (Ejemplo)",
    pieLegal: "Sitio de demostración con datos ficticios."
  },

  // 3. PSICOLOGÍA DEL COLOR (seriedad financiera, precisión y confianza)
  colores: {
    primario: "#0F223D",      // Azul marino profundo: confianza financiera y rigor.
    acento: "#108A65",        // Verde esmeralda sobrio: crecimiento y retorno.
    acentoHover: "#0C6E50",
    fondo: "#F6F8FB",         // Blanco frío limpio: lectura clara de números.
    fondoAlterno: "#EBF0F6",  // Gris azulado suave para bloques de datos.
    texto: "#182230",
    textoSuave: "#526071"
  },

  // 4. SECCIÓN PRINCIPAL (ATENCIÓN)
  hero: {
    etiqueta: "Departamentos para inversión",
    titulo: "Convierte tu capital en un activo con flujo mensual.",
    subtitulo: "Seleccionamos unidades en sectores con alta demanda de arriendo, conectividad comprobable y precios en UF claros para proyectar tu retorno.",
    textoBotonPrincipal: "Ver unidades y rentabilidad",
    textoBotonSecundario: "Hablar con asesor",
    imagenUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80",
    imagenAlt: "Edificio moderno de departamentos en zona urbana (referencial)"
  },

  // 5. STORYTELLING / TESIS DE INVERSIÓN (INTERÉS)
  tesis: {
    titulo: "Invertir bien es mirar números, no solo terminaciones",
    parrafos: [
      "Un buen departamento para arrendar se evalúa por su precio de entrada en UF, el arriendo estimado del sector y la facilidad para mantenerlo ocupado durante el año.",
      "Esta selección muestra cómo estructuramos cada oportunidad para que el inversionista tome decisiones con información referencial clara desde el primer minuto."
    ],
    pilares: [
      {
        titulo: "Alta demanda de arriendo",
        descripcion: "Priorizamos conectividad a transporte, centros de estudio, salud y comercio."
      },
      {
        titulo: "Proyección en UF y CLP",
        descripcion: "Comparación directa entre valor de compra y arriendo mensual estimado."
      },
      {
        titulo: "Acompañamiento integral",
        descripcion: "Apoyo en evaluación financiera, promesa, escritura y administración de arriendo."
      }
    ]
  },

  // 6. CALCULADORA DE RENTABILIDAD BRUTA (DESEO)
  calculadora: {
    titulo: "Calculadora de rentabilidad bruta anual",
    subtitulo: "Ajusta el valor de la propiedad, el arriendo mensual estimado y la UF para proyectar el retorno bruto.",
    valorUfReferencialClp: 38000, // Editable
    precioPorDefectoUF: 2800,
    arriendoPorDefectoClp: 450000,
    gastosVacanciaPct: 0, // Opcional: referencia en nota legal
    notaLegal: "Cálculo estrictamente referencial con fines demostrativos. Rentabilidad bruta = (Arriendo mensual × 12) ÷ Valor de la propiedad en CLP. No descuenta gastos comunes de cargo del dueño, contribuciones, vacancia, administración, mantenciones ni impuestos. Datos editables."
  },

  // 7. UNIDADES DISPONIBLES (DESEO + ACCIÓN)
  // Todos los datos aquí son ficticios para demostración.
  propiedades: [
    {
      id: "inv-01",
      tipologia: "Estudio",
      titulo: "Estudio Eje Metro (Ejemplo)",
      sector: "Eje céntrico y servicios (Ficticio)",
      precioUF: 2150,
      arriendoEstimadoClp: 360000,
      superficieM2: 31,
      gastoComunRefClp: 48000,
      resumen: "Formato compacto de baja mantención, pensado para estudiantes o profesionales jóvenes.",
      imagenUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Departamento estudio moderno (referencial)"
    },
    {
      id: "inv-02",
      tipologia: "1D + 1B",
      titulo: "Depto. Parque Ejecutivo (Ejemplo)",
      sector: "Sector corporativo y clínicas (Ficticio)",
      precioUF: 2850,
      arriendoEstimadoClp: 470000,
      superficieM2: 42,
      gastoComunRefClp: 62000,
      resumen: "Excelente equilibrio entre ticket de entrada y canon de arriendo mensual en zona consolidada.",
      imagenUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Living comedor de departamento de 1 dormitorio (referencial)"
    },
    {
      id: "inv-03",
      tipologia: "2D + 2B",
      titulo: "Depto. Mariposa Norte (Ejemplo)",
      sector: "Cercano a universidades (Ficticio)",
      precioUF: 3650,
      arriendoEstimadoClp: 580000,
      superficieM2: 58,
      gastoComunRefClp: 78000,
      resumen: "Distribución mariposa ideal para arriendo compartido por dos residentes.",
      imagenUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
      imagenAlt: "Interior de departamento moderno de 2 dormitorios (referencial)"
    }
  ],

  // 8. CIERRE / LLAMADO A LA ACCIÓN FINAL (ACCIÓN)
  cierre: {
    titulo: "¿Buscas estructurar tu próxima inversión inmobiliaria?",
    subtitulo: "Escríbenos por WhatsApp y te enviamos la ficha referencial de las unidades disponibles según tu presupuesto y pie.",
    textoBotonWhatsapp: "Solicitar fichas por WhatsApp",
    mensajeWhatsappGeneral: "Hola, vi la página de inversión y me gustaría recibir información sobre departamentos para arrendar."
  }
};