# AGENTS.md — Reglas permanentes del proyecto Los Villos

## Proyecto
Página web de Los Villos, grupo musical versátil. Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Generada en v0, continuada en Kilo Code.

## Reglas permanentes
- Teléfono primero: todo se revisa a ancho de teléfono.
- Alta responsividad: el principal medio son smartphones, pero también computadoras; nada debe verse mal en ninguna de las dos. Revisar en ambos anchos antes de dar por terminado.
- No cambiar diseño, colores ni secciones sin que Eduardo lo pida.
- Microtareas: un cambio chico por vez, verificar, reportar qué archivos se tocaron.
- La contraseña del admin NUNCA va en el código de la página. Vive solo en Script Properties de Apps Script y se revisa ahí antes de guardar.
- En la hoja de Google solo van eventos públicos, nada privado.
- No agregar backend, base de datos ni librerías nuevas sin preguntar.
- Antes de cada microtarea, leer AGENTS.md y MEMORY.md. Al terminar, actualizar MEMORY.md.
- Trabajar en español.

## Flujo de datos del calendario
- HOJA_URL en app/page.tsx: lee CSV publicado de Google Sheets.
- APPS_SCRIPT_URL en components/agenda-admin.tsx: panel /agenda-cms que guarda con POST a Apps Script. La contraseña viaja en el cuerpo del POST y se valida solo en Apps Script contra la Script Property ADMIN_PASSWORD; nunca va en la página.
