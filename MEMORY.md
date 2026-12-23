# MEMORY.md — Estado del proyecto Los Villos

## Qué es
Página web del grupo musical Los Villos (grupo musical versátil). Para mostrar servicios, música, videos, sección de coro, y agenda de fechas. Target: clientes que quieren contratar (serenatas, misas, eventos, etc.).

## Secciones del sitio
- Inicio (hero con foto)
- Próximas Fechas (calendario de disponibilidad)
- Servicios (8 servicios)
- Videos (ejemplo)
- Música (reproductor de ejemplo)
- Coro religioso
- Contacto (WhatsApp, teléfonos, Facebook)

## Mapa de archivos importantes
- app/page.tsx: página principal, HOJA_URL (CSV publicado real, microtarea 3), parseCsvRow, getAgenda (lee CSV; sin eventos de ejemplo: hoja vacía = agenda vacía).
- app/layout.tsx: fuentes (Geist, Cormorant Garamond), metadata, viewport.
- app/globals.css: tokens de color (morado/dorado), modo oscuro por defecto; en claro, tokens morados --purple-strong/--purple-deep/--purple-soft solo en los bloques light (data-theme y prefers-color-scheme).
- app/agenda-cms/page.tsx: ruta /agenda-cms (panel admin, robots noindex).
- components/los-villos-site.tsx: sitio principal, theme toggle, secciones.
- components/availability-calendar.tsx: calendario de disponibilidad, reserva por WhatsApp.
- components/agenda-admin.tsx: panel admin, APPS_SCRIPT_URL (URL /exec real, microtarea 3). Lugar y Tipo de evento son selects sin escritura (microtarea 5): lugares del sitio + Otro, tipos de servicio de la página principal + Otro, Estado por defecto Ocupado. Sin contraseña en el código: el campo viaja en el POST y se valida solo en Apps Script (Script Property ADMIN_PASSWORD).
- agenda-google-apps-script.gs: código para Google Apps Script (doPost, contraseña desde Script Properties, validación, LockService).
- lib/cms.ts, v0-cms.config.ts: integración v0-cms.
- public/images/los-villos-live-example.png: foto del diseño.

## Decisiones tomadas
- Diseño elegido: colores y foto del diseño 1 + estructura del diseño 3 + Próximas Fechas editable.
- Sección de coro incluida.
- Calendario desde Google Sheet (CSV publicado) + Apps Script (POST).
- Modo oscuro por defecto, selector de tema en topbar.
- Teléfono primero en revisión.

## Pendientes (en este orden)
1. Verificar en teléfono: guardar con contraseña mala y buena, con un Evento que empiece con =, modo claro/oscuro, eventos en Próximas Fechas.
2. Pasos manuales en Google de la microtarea 1 (seguridad): crear la Script Property ADMIN_PASSWORD, volver a implementar el Web App ejecutando como yo, y pegar la URL /exec en APPS_SCRIPT_URL si cambió.

## Hecho
- Proyecto movido a /Users/ideloperlc/Ideloper/Los villos/pagina-web-los-villos.
- AGENTS.md y MEMORY.md creados.
- Microtarea 1 (seguridad, 2026-12-13): eliminada la contraseña escrita en el código y su comparación en components/agenda-admin.tsx. Formulario único que envía Fecha, Hora, Lugar, Evento, Estado y password en el cuerpo del POST (text/plain); sin persistir la contraseña en el navegador ni en la URL; se limpia tras guardar con éxito. Si Apps Script responde "Contraseña incorrecta", se muestra ese mensaje y no se da por guardado el evento.
- agenda-google-apps-script.gs: la contraseña real vive solo en la Script Property ADMIN_PASSWORD (nada escrito en el código). doPost la compara antes de escribir y, si falta o no coincide, responde error JSON sin escribir. Valida Fecha AAAA-MM-DD y fecha real, Hora HH:MM en 24 horas, Estado solo Disponible/Ocupado, Lugar y Evento no vacíos con máximo 120 caracteres, y neutraliza valores que empiezan con =, +, - o @ anteponiendo '. Escritura bajo LockService. Respuestas siempre JSON simple de éxito/error, sin filtrar la contraseña.
- Microtarea 2 (interfaz, 2026-12-13): el botón de tema salió de la barra superior y ahora es la última fila del menú (tras Contacto, con su línea separadora): «Modo claro» con sol en oscuro y «Modo oscuro» con luna en claro, con el mismo handler de cambio de tema; el menú queda abierto al tocarla. En teléfono la barra queda en una línea (CTA sin partirse, logo sin apretar). Contraste en modo claro corregido solo en claro: tokens --gold #75551d y --gold-bright #5f470f (>= 5.4:1 sobre los fondos claros), textos con color fijo ilegibles en claro (teléfonos de contacto, error del panel admin, estado Ocupado, días pasados, fondo del menú móvil), dorados sobre foto se mantienen pálidos, y espejo de esas reglas para prefers-color-scheme: light (incl. el panel /agenda-cms). Modo oscuro intacto. Verificado en Chrome a 360/390/430px en ambos temas; build y tipos OK.
- Microtarea 3 (URLs reales de Google, 2026-12-13): HOJA_URL en app/page.tsx con la URL del CSV publicado y APPS_SCRIPT_URL en components/agenda-admin.tsx con la URL /exec del Apps Script, tal cual las entregó Eduardo. Sin tocar diseño, seguridad ni textos. Eliminados el arreglo de 4 eventos de ejemplo, su retorno condicionado por el placeholder y las guardas con PEGAR_AQUI en ambos archivos: ya no queda texto de ejemplo ni placeholder en esas constantes, y con la hoja vacía (hoy solo trae el encabezado Fecha,Hora,Lugar,Evento,Estado) la página muestra el estado vacío existente del calendario (sin puntos de eventos, nota «La agenda se actualiza desde la hoja publicada.» y «Este día está libre…» al abrir un día), sin inventar fechas. Verificado en producción local: / sin eventos de ejemplo y /agenda-cms con el formulario y la URL /exec en el bundle; build y tsc OK.
- Microtarea 4 (morado en modo claro, 2026-12-14): solo en app/globals.css y solo en los bloques de modo claro (:root[data-theme='light'] y su espejo @media prefers-color-scheme: light); modo oscuro intacto, sin tocar estructura, fotos ni textos. Nuevos tokens en claro: --purple-strong #553d64 (7.5-9.2:1 sobre los fondos claros #fffdf8/#f5f2eb/#eee9df/#eae5db) para palabras acento de los títulos, kickers, mes del calendario, título del diálogo de reserva, etiquetas y estados activos; --purple-deep #3f2a4a (10.2-12.6:1) para los títulos de sección (h2/h3 de Servicios, Música, videos, Coro y Contacto), títulos de tarjetas de servicio y el h1 del panel /agenda-cms; --purple #694d78 (el morado original del diseño) para íconos suaves; --purple-soft rgba(105,77,120,.12) para hover del calendario y el hover de servicios usa rgba(105,77,120,.16); --line en claro pasa a rgba(105,77,120,.3) (líneas y bordes de tarjetas en morado suave). Calendario en claro: día con eventos morado fuerte sobre rgba(105,77,120,.1), día ocupado rgba(105,77,120,.18) con texto #514257 (6.4:1), día seleccionado con contorno 2px #553d64, flechas e íconos i en morado fuerte. El dorado queda como acento secundario donde ya estaba, con el contraste de la microtarea 2 (--gold #75551d y --gold-bright #5f470f: botones, regla dorada, marca, CTA, teléfonos y botón de reproducir) y los dorados sobre foto se mantienen pálidos (#f0d7a0/#d8b775). Verificado en Chrome headless vía CDP a 360/390/430px: estilos computados en claro por ambas vías (media query y data-theme='light'), oscuro sin cambios, sin desborde horizontal; build y tsc OK.
- Microtarea 5 (morado en oscuro + selects de agenda, 2026-12-14): en app/globals.css, nuevo token oscuro --purple-bright #b79ec7 (7.7-8.3:1 sobre los fondos oscuros) aplicado solo a detalles de texto del modo oscuro: palabras acento de los títulos de sección, nombre del mes e ícono del calendario, título del diálogo de reserva y, en /agenda-cms, el kicker, el overline y el h1. Kickers de sección, marca, hero y foto siguen dorados; el modo claro no cambió (sus reglas moradas de la microtarea 4 ganan por especificidad). En components/agenda-admin.tsx, Lugar y Tipo de evento dejaron de ser texto libre obligatorio: ahora son selects que solo se eligen, sin escribir. Opciones de Lugar: Teatro del Centro, Salón La Arboleda, Parroquia San José y Otro. Opciones de Tipo de evento (los 8 servicios de la página principal): Solista, Dueto, Coro religioso, Misas, Rosarios, Levantadas de Cruz, Serenatas, Música versátil y Otro. Valores por defecto al abrir el panel y tras guardar: Lugar Otro, Tipo de evento Otro y Estado Ocupado. Verificado en local a 390px vía CDP (oscuro y claro: acentos #b79ec7 en oscuro e intactos en claro; selects con Otro/Otro/Ocupado, sin required, y cambio de selección en vivo); build y tsc OK; servidor dev corriendo en http://localhost:3000.

## Falta
- Pasos manuales en Google: crear la Script Property ADMIN_PASSWORD, volver a implementar el Web App ejecutando como yo, y pegar la URL /exec en APPS_SCRIPT_URL si cambió.
- Todo lo demás listado en Pendientes.
