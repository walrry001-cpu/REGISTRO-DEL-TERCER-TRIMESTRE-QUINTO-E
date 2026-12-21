// Pon aquí TU clave de autor (inventa una; no se la des a nadie).
var CLAVE_AUTOR = 'CAMBIA-ESTA-CLAVE';

function responder(o) {
  return ContentService.createTextOutput(typeof o === 'string' ? o : JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}
function nombre(aula) {
  if (!/^\d{4}_[1-6][A-G]$/.test(aula || '')) throw new Error('Aula no válida');
  return 'registro_' + aula + '_cifrado.json';
}
function doGet(e) {
  var f = DriveApp.getFilesByName(nombre(e.parameter.aula));
  return responder(f.hasNext() ? f.next().getBlob().getDataAsString() : { vacio: true });
}
function doPost(e) {
  var b = JSON.parse(e.postData.contents);
  if (CLAVE_AUTOR === 'CAMBIA-ESTA-CLAVE' || b.clave !== CLAVE_AUTOR)
    return responder({ ok: false, error: 'La clave de autor no coincide.' });
  var n = nombre(b.aula), texto = JSON.stringify(b.datos);
  var f = DriveApp.getFilesByName(n);
  if (f.hasNext()) f.next().setContent(texto); else DriveApp.createFile(n, texto);
  return responder({ ok: true });
}
