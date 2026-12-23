// 1. Crea una hoja de Google con encabezados exactos en la fila 1:
// Fecha | Hora | Lugar | Evento | Estado
// 2. En Extensiones > Apps Script, pega este código y guarda el proyecto.
// 3. En Configuración del proyecto > Propiedades de secuencias de comandos,
//    crea la propiedad ADMIN_PASSWORD con la contraseña real.
//    No escribas la contraseña en este código ni en la página.
// 4. Despliega > Nueva implementación > Aplicación web.
//    Ejecutar como: Yo. Quién tiene acceso: Cualquier persona.
// 5. Copia la URL terminada en /exec a APPS_SCRIPT_URL en components/agenda-admin.tsx.

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    const adminPassword = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
    if (!adminPassword) {
      return jsonResponse({ ok: false, error: 'Contraseña no configurada en el servidor' });
    }
    if (typeof payload.password !== 'string' || payload.password !== adminPassword) {
      return jsonResponse({ ok: false, error: 'Contraseña incorrecta' });
    }

    const date = String(payload.Fecha ?? payload.date ?? '');
    const time = String(payload.Hora ?? payload.time ?? '');
    const place = String(payload.Lugar ?? payload.place ?? '').trim();
    const event = String(payload.Evento ?? payload.event ?? '').trim();
    const status = String(payload.Estado ?? payload.status ?? '');

    if (
      !isValidDate(date) ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) ||
      !place ||
      place.length > 120 ||
      !event ||
      event.length > 120 ||
      !['Disponible', 'Ocupado'].includes(status)
    ) {
      return jsonResponse({ ok: false, error: 'Datos incompletos o inválidos' });
    }

    lock.waitLock(10000);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const headers = sheet.getRange(1, 1, 1, 5).getDisplayValues()[0].map((value) => value.trim());
    const expected = ['Fecha', 'Hora', 'Lugar', 'Evento', 'Estado'];
    if (expected.some((header, index) => headers[index] !== header)) {
      return jsonResponse({ ok: false, error: 'Revisa los encabezados de la fila 1' });
    }
    sheet.appendRow([date, time, neutralizeFormula(place), neutralizeFormula(event), status]);
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: 'No se pudo guardar el evento' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parts = value.split('-').map(Number);
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];
  const parsed = new Date(Date.UTC(year, month - 1, day));
  parsed.setUTCFullYear(year);
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
}

function neutralizeFormula(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
