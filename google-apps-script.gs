/**
 * 1. Crea una hoja nueva en Google Sheets (https://sheets.google.com).
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra lo que aparece y pega este código.
 * 4. Pulsa Implementar -> Nueva implementación -> Tipo: Aplicación web.
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 5. Copia la URL generada y pégala en config.js -> googleScriptUrl.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Fecha", "Respuesta", "Nombre", "Dispositivo"]);
  }

  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = { respuesta: "Error leyendo JSON" };
  }

  sheet.appendRow([
    data.fecha || new Date().toISOString(),
    data.respuesta || "",
    data.nombre || "",
    data.dispositivo || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
