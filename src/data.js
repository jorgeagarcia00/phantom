// ─────────────────────────────────────────────
// 1. CAMPAÑAS ACTIVAS
// ─────────────────────────────────────────────
export const CAMPANAS_ACTIVAS = [
  {
    id: 1,
    nombre: 'Línea de proteínas',
    cliente: 'FitZone España',
    personaje: 'NICO',
    estado: 'activa',
    alerta: null,
    engagementRate: 4.8,
    engagementRateAnterior: 4.2,
    alcance: 12400,
    alcanceAnterior: 11800,
    costeMensual: 1800,
    roiEstimado: 3.2,
    inicioHace: 'hace 6 semanas',
    postsPublicados: 14,
    postsTotal: 20,
    proximaPublicacion: 'Mañana · 10:00',
  },
  {
    id: 2,
    nombre: 'Ropa deportiva',
    cliente: 'FitZone España',
    personaje: 'NICO',
    estado: 'activa',
    alerta: 'bajo engagement',
    engagementRate: 1.9,
    engagementRateAnterior: 3.1,
    alcance: 8200,
    alcanceAnterior: 9400,
    costeMensual: 1200,
    roiEstimado: 1.4,
    inicioHace: 'hace 2 semanas',
    postsPublicados: 6,
    postsTotal: 20,
    proximaPublicacion: 'Hoy · 18:00',
  },
];

// ─────────────────────────────────────────────
// 2. GUION DEL CHAT
// ─────────────────────────────────────────────
export const GUION_CHAT = [
  {
    id: 1,
    ia: '¡Hola Carlos! 👋 Soy ARIA, tu asistente de campaña de Phantom Agency. Estoy aquí para ayudarte a diseñar tu próxima campaña. ¿Tienes unos minutos?',
    cliente: 'Sí, claro',
  },
  {
    id: 2,
    ia: 'Perfecto. Cuéntame sobre el producto que quieres promocionar esta vez.',
    cliente: 'Queremos lanzar una nueva proteína, FitZone Whey Pro',
  },
  {
    id: 3,
    ia: '¿Cuál es el objetivo principal de esta campaña? ¿Ventas directas, visibilidad de marca o captación de nuevos seguidores?',
    cliente: 'Principalmente ventas, pero también visibilidad',
  },
  {
    id: 4,
    ia: 'Entendido. ¿Tienes alguna fecha clave en mente para el lanzamiento?',
    cliente: 'Queremos arrancar en 3 semanas',
  },
  {
    id: 5,
    ia: 'Perfecto, tenemos margen suficiente. Para este producto te recomiendo seguir trabajando con NICO, que ya conoce tu audiencia. ¿Confirmas?',
    cliente: 'Sí, con NICO',
    mostrarPersonajes: true,
  },
  {
    id: 6,
    ia: 'Genial. Sube una imagen del producto para que podamos integrarlo en el contenido.',
    cliente: null,
    mostrarSubidaImagen: true,
  },
  {
    id: 7,
    ia: '¿Tenéis algún código de descuento o enlace especial para la campaña?',
    cliente: 'Sí, el código NOVA15 con un 15% de descuento',
  },
  {
    id: 8,
    ia: 'Anotado. ¿Hay algo que NICO no deba decir o hacer en esta campaña? Valores de marca, temas sensibles...',
    cliente: 'Nada de comparaciones con otras marcas',
  },
  {
    id: 9,
    ia: 'Perfecto, lo tenemos en cuenta. ¿Con qué presupuesto mensual estáis trabajando?',
    cliente: 'Unos 2.000€ al mes',
  },
  {
    id: 10,
    ia: 'Con 2.000€ mensuales os ofrezco un paquete completo: 20 publicaciones mensuales, integración del código NOVA15 en todos los posts, gestión completa del calendario editorial y reporte semanal. Incluye 1 revisión por publicación. Revisiones adicionales a 50€. ¿Os encaja?',
    cliente: 'Perfecto, adelante',
  },
  {
    id: 11,
    ia: 'Aquí tienes el resumen completo de tu campaña. Revísalo antes de que arranquemos.',
    cliente: 'Todo correcto, aprobado',
    mostrarResumen: true,
  },
  {
    id: 12,
    ia: '¡Perfecto! 🚀 Campaña aprobada. Vamos a generar tu contenido ahora. ¡Gracias por confiar en Phantom Agency!',
    cliente: null,
    transicion: true,
  },
];

// ─────────────────────────────────────────────
// 3. PANEL DE ESPECIFICACIONES
// ─────────────────────────────────────────────
export const PANEL_SPECS = [
  { id: 'cliente',               label: 'Cliente',                  valor: null, activoEn: 1 },
  { id: 'producto',              label: 'Producto',                  valor: null, activoEn: 2 },
  { id: 'objetivo',              label: 'Objetivo',                  valor: null, activoEn: 3 },
  { id: 'fechaLanzamiento',      label: 'Fecha lanzamiento',         valor: null, activoEn: 4 },
  { id: 'personaje',             label: 'Personaje',                 valor: null, activoEn: 5 },
  { id: 'imagenProducto',        label: 'Imagen producto',           valor: null, activoEn: 6 },
  { id: 'codigoDescuento',       label: 'Código descuento',          valor: null, activoEn: 7 },
  { id: 'restricciones',         label: 'Restricciones',             valor: null, activoEn: 8 },
  { id: 'presupuesto',           label: 'Presupuesto',               valor: null, activoEn: 9 },
  { id: 'publicaciones',         label: 'Publicaciones',             valor: null, activoEn: 10 },
  { id: 'revisionesIncluidas',   label: 'Revisiones incluidas',      valor: null, activoEn: 10 },
  { id: 'revisionesAdicionales', label: 'Revisiones adicionales',    valor: null, activoEn: 10 },
];

export const PANEL_SPECS_VALORES = {
  cliente:               'FitZone España',
  producto:              'FitZone Whey Pro',
  objetivo:              'Conversión + Visibilidad',
  fechaLanzamiento:      '3 semanas',
  personaje:             'NICO',
  imagenProducto:        'Recibida ✓',
  codigoDescuento:       'NOVA15 — 15%',
  restricciones:         'Sin comparaciones con otras marcas',
  presupuesto:           '2.000€/mes',
  publicaciones:         '20/mes',
  revisionesIncluidas:   '1 por publicación',
  revisionesAdicionales: '50€',
};

// ─────────────────────────────────────────────
// 4. MÉTRICAS PROYECTADAS (Preview Cliente)
// ─────────────────────────────────────────────
export const METRICAS_PROYECTADAS = {
  engagementRateEsperado: 4.5,
  alcanceEstimado:        15000,
  costePorPost:           100,
  roiEstimado:            3.8,
  revisionesIncluidas:    1,
  totalRevisionesIncluidas: 1,
};

export const CAPTION_PROPUESTO =
  '💪 ¿Listo para llevar tu rendimiento al siguiente nivel? Descubre FitZone Whey Pro, la proteína de suero premium diseñada para resultados reales. Yo la llevo usando 3 semanas y la diferencia en recuperación es brutal. Usa mi código NOVA15 y consíguelo con un 15% de descuento. 🔗 Link en bio. #FitZoneWheyPro #Proteína #FitnessEspaña #NICO #NutriciónDeportiva #GainsEspaña';

export const HASHTAGS_PROPUESTOS = [
  '#FitZoneWheyPro',
  '#Proteína',
  '#FitnessEspaña',
  '#NICO',
  '#NutriciónDeportiva',
  '#GainsEspaña',
];

export const CAPTION_PROPUESTO_V2 =
  '🔥 Tu siguiente PR empieza aquí. FitZone Whey Pro no es solo proteína — es recuperación, es rendimiento, es consistencia. Yo la tomo después de cada sesión y los resultados hablan solos. Pruébala con mi código NOVA15 y llévate un 15% de descuento. Sin excusas. 💪 Link en bio.';

export const HASHTAGS_PROPUESTOS_V2 = [
  '#FitZoneWheyPro',
  '#WheyProtein',
  '#NutriciónDeportiva',
  '#FitnessEspaña',
  '#NICO',
  '#EntrenamientoReal',
];

export const COSTE_GENERACION = {
  tokensUtilizados: '4.280',
  tiempoGeneracion: '3.2s',
  costeEstimado:    '0.043€',
};

// ─────────────────────────────────────────────
// 5. PERSONAJES
// ─────────────────────────────────────────────
export const PERSONAJES = [
  {
    id: 'nico',
    nombre: 'NICO',
    tipo: 'Hiperrealista masculino',
    nicho: 'Fitness',
    descripcion: 'Experto en entrenamiento y nutrición deportiva',
    imagenes: {
      perfil:    '/assets/nico-perfil.png',
      accion:    '/assets/nico-entrenando.png',
      producto:  '/assets/nico-producto.png',
    },
  },
  {
    id: 'lumi',
    nombre: 'LUMI',
    tipo: 'Semi-avatar femenino',
    nicho: 'Tecnología y wearables',
    descripcion: 'Referente tech y gaming femenino',
    imagenes: {
      perfil:    '/assets/lumi-perfil.png',
      accion:    '/assets/lumi-gaming.png',
      producto:  '/assets/lumi-producto.png',
    },
  },
  {
    id: 'kuma',
    nombre: 'KUMA',
    tipo: 'Panda antropomórfico cartoon',
    nicho: 'Alimentación, snacks y bubble tea',
    descripcion: 'Foodie adorable estilo Pixar',
    imagenes: {
      perfil:    '/assets/kuma-perfil.png',
      accion:    '/assets/kuma-bubbletea.png',
      producto:  '/assets/kuma-cocina.png',
    },
  },
];
