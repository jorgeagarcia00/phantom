# PHANTOM AGENCY — Contexto del Proyecto

## Qué es este proyecto
Mockup interactivo de una plataforma web para una agencia de influencers digitales 
generados con IA. Todo es simulado pero debe parecer real y profesional. 
El objetivo es grabar un video demo mostrando el flujo completo.
El idioma de toda la interfaz es español.

## Stack técnico
- React con Create React App
- React Router para navegación entre vistas
- Web Speech API para reconocimiento de voz y text-to-speech
- Sin backend real, sin APIs externas, sin base de datos
- Todos los datos son hardcodeados y simulados

## Estética y diseño
- Fondo: blanco o gris muy claro #F8F9FA
- Tipografía: Inter o similar sans-serif
- Color de acento principal: negro #111111
- Color secundario: morado sobrio #6B21A8
- Estilo: limpio, profesional, minimalista
- Los personajes aportan el color, la interfaz es neutra

## Estructura de vistas (6 en total)
1. Dashboard — vista principal del cliente con campañas activas
2. Chat — conversación con IA para crear nueva campaña
3. Transición — pantalla animada de generando campaña
4. Revisión Interna — vista de la agencia para validar antes de enviar al cliente
5. Preview Cliente — el cliente ve y aprueba el contenido
6. Confirmación — vuelta al dashboard con nueva campaña activa

## Los tres personajes (imágenes en /public/assets/)
NICO
- Tipo: hiperrealista masculino
- Nicho: fitness
- Archivos: nico-perfil.png, nico-entrenando.png, nico-producto.png

LUMI
- Tipo: semi-avatar femenino tech/gaming
- Nicho: tecnología y wearables
- Archivos: lumi-perfil.png, lumi-gaming.png, lumi-producto.png

KUMA
- Tipo: panda antropomórfico cartoon estilo Pixar
- Nicho: alimentación, snacks, bubble tea
- Archivos: kuma-perfil.png, kuma-bubbletea.png, kuma-cocina.png

## El cliente ficticio de la demo
- Marca: FitZone España
- Producto nuevo: FitZone Whey Pro, proteína de suero, 39.99€
- Código descuento: NOVA15 — 15%
- Presupuesto: 2.000€/mes
- Paquete: 20 publicaciones mensuales
- Revisiones incluidas: 1 por publicación, adicionales a 50€
- Personaje elegido: NICO

## Dashboard (Vista 1)
- Header: logo Phantom Agency + saludo "Bienvenido, Carlos" + icono notificaciones
- Barra lateral: Campañas (funcional), Historial, Facturación, Configuración (decorativas)
- Dos campañas activas de FitZone España con NICO:
  CAMPAÑA 1 — Línea de proteínas (activa, funcionando bien)
  - Engagement rate: 4.8%
  - Alcance: 12.400
  - Coste mensual: 1.800€
  - ROI estimado: 3.2x
  - Inicio: hace 6 semanas
  CAMPAÑA 2 — Ropa deportiva (activa, con alerta de bajo engagement)
  - Engagement rate: 1.9% ⚠️
  - Alcance: 8.200
  - Coste mensual: 1.200€
  - ROI estimado: 1.4x
  - Inicio: hace 2 semanas
- Botón prominente esquina superior derecha: "+ Nueva campaña"

## Chat con IA (Vista 2)
- Dos columnas: izquierda el chat, derecha panel de especificaciones
- La IA saluda automáticamente al entrar con voz sintética
- El cliente habla con Web Speech API → el sistema transcribe → avanza al 
  siguiente mensaje pre-programado
- La IA responde en voz sintética + texto con efecto typing simultáneamente
- Panel derecho muestra campos en gris desde el inicio, se activan en morado 
  al confirmarse
- En el momento del catálogo de personajes aparece selección visual de los 3
- Botón funcional de subida de imagen para el producto
- El límite de revisiones se acuerda en el chat
- Al aprobar el resumen transiciona a Vista 3

### Guion del chat (12 intercambios pre-programados)
INTERCAMBIO 1:
IA: "¡Hola Carlos! 👋 Soy ARIA, tu asistente de campaña de Phantom Agency. 
Estoy aquí para ayudarte a diseñar tu próxima campaña. ¿Tienes unos minutos?"
CLIENTE: "Sí, claro"

INTERCAMBIO 2:
IA: "Perfecto. Cuéntame sobre el producto que quieres promocionar esta vez."
CLIENTE: "Queremos lanzar una nueva proteína, FitZone Whey Pro"

INTERCAMBIO 3:
IA: "Buena elección. ¿Cuál es el objetivo principal de esta campaña? 
¿Ventas directas, visibilidad de marca o captación de nuevos seguidores?"
CLIENTE: "Principalmente ventas, pero también visibilidad"

INTERCAMBIO 4:
IA: "Entendido. ¿Tienes alguna fecha clave en mente para el lanzamiento?"
CLIENTE: "Queremos arrancar en 3 semanas"

INTERCAMBIO 5:
IA: "Perfecto, tenemos margen suficiente. Para este producto te recomiendo 
seguir trabajando con NICO, que ya conoce tu audiencia. ¿Confirmas?"
CLIENTE: "Sí, con NICO"

INTERCAMBIO 6:
IA: "Genial. Sube una imagen del producto para que podamos integrarlo 
en el contenido."
CLIENTE: [sube imagen]

INTERCAMBIO 7:
IA: "Recibido. ¿Tenéis algún código de descuento o enlace especial 
para la campaña?"
CLIENTE: "Sí, el código NOVA15 con un 15% de descuento"

INTERCAMBIO 8:
IA: "Anotado. ¿Hay algo que NICO no deba decir o hacer en esta campaña? 
Valores de marca, temas sensibles..."
CLIENTE: "Nada de comparaciones con otras marcas"

INTERCAMBIO 9:
IA: "Perfecto, lo tenemos en cuenta. ¿Con qué presupuesto mensual 
estáis trabajando?"
CLIENTE: "Unos 2.000€ al mes"

INTERCAMBIO 10:
IA: "Con 2.000€ mensuales os ofrezco un paquete completo: 20 publicaciones 
mensuales, integración del código NOVA15 en todos los posts, gestión completa 
del calendario editorial y reporte semanal. Incluye 1 revisión por publicación. 
Revisiones adicionales a 50€. ¿Os encaja?"
CLIENTE: "Perfecto, adelante"

INTERCAMBIO 11:
IA: "Aquí tienes el resumen completo de tu campaña. Revísalo antes de 
que arranquemos."
[Panel lateral se muestra completo y destacado]
CLIENTE: "Todo correcto, aprobado"

INTERCAMBIO 12:
IA: "¡Perfecto! 🚀 Campaña aprobada. Vamos a generar tu contenido ahora. 
¡Gracias por confiar en Phantom Agency!"
[Transición automática a Vista 3]

### Panel de especificaciones (se completa en este orden)
- Cliente: FitZone España
- Producto: FitZone Whey Pro
- Objetivo: Conversión + Visibilidad
- Fecha lanzamiento: 3 semanas
- Personaje: NICO
- Imagen producto: Recibida ✓
- Código descuento: NOVA15 — 15%
- Restricciones: Sin comparaciones con otras marcas
- Presupuesto: 2.000€/mes
- Publicaciones: 20/mes
- Revisiones incluidas: 1 por publicación
- Revisiones adicionales: 50€

## Transición (Vista 3)
- Fondo oscuro #111111
- Logo Phantom Agency centrado
- Barra de progreso animada
- Mensajes secuenciales cada 1.5 segundos:
  1. "Analizando briefing..."
  2. "Seleccionando personaje..."
  3. "Integrando producto..."
  4. "Creando calendario editorial..."
  5. "Preparando revisión interna..."
- Al terminar transiciona automáticamente a Vista 4

## Revisión Interna (Vista 4)
- Header diferenciado: "Vista Interna — Phantom Agency" en morado
- El post generado con NICO y el producto, sin marca de agua
- Caption y hashtags propuestos
- Calendario editorial del primer mes en formato grid
- Coste de generación simulado: tokens utilizados y tiempo
- Dos botones: "Aprobar y enviar al cliente" y "Rechazar y regenerar"

## Preview Cliente (Vista 5)
- Post con marca de agua diagonal "PHANTOM AGENCY"
- Calendario editorial del primer mes
- Métricas proyectadas:
  - Engagement rate esperado: 4.5%
  - Alcance estimado: 15.000
  - Coste por post: 100€
  - ROI estimado: 3.8x
- Badge: "Revisión 1 de 1 incluida"
- Campo de texto para feedback
- Botón principal: "Aprobar campaña"

## Confirmación (Vista 6)
- Vuelve al Dashboard
- Ahora hay 3 campañas activas
- La nueva campaña FitZone Whey Pro aparece con:
  - Estado: "Recién activada ✓"
  - Métricas en cero actualizándose
  - Badge verde de nueva campaña

## Notas importantes
- Todo el texto en español
- Todos los datos son simulados y hardcodeados
- La voz sintética debe estar en español
- El reconocimiento de voz debe estar configurado en español (es-ES)
- Las imágenes de los personajes están en /public/assets/
- El proyecto debe ejecutarse con npm start sin errores