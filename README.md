# Registro Pedagógico Primaria

Aplicativo web (PWA) para docentes de primaria: registro de notas, informe técnico-pedagógico, ficha de trayectoria, asistencia SIAGIE y comité de aula.

**Autor:** Prof. Walter Rodrigo Arribasplata Chavarry · I.E. N.° 82019 «La Florida del Inca» · UGEL Cajamarca
**Versión:** 3.6 (`v3.6-20261220`) · **Licencia:** todos los derechos reservados (ver `LICENSE`)

## Archivos de este repositorio

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El aplicativo completo (sin datos de estudiantes ni de familias). Incluye el botón celeste «Subir registro oficial (Excel)». |
| `sw.js` | Service worker: uso sin internet y limpieza de cachés viejas. |
| `manifest.json` | Datos para instalar la app en el celular. |
| `.nojekyll` | Evita que GitHub Pages procese los archivos. |
| `LICENSE` | Autoría y condiciones de uso. |
| `icons/` y `favicon.ico` | **Ya los tienes en tu repositorio; no se reemplazan.** |

## Cómo subirlo a GitHub

1. Descomprime el zip.
2. En tu repositorio, sube y reemplaza `index.html`, `sw.js`, `manifest.json`, `LICENSE`, `README.md` y `.nojekyll`. No toques `icons/` ni `favicon.ico`.
3. Espera 1–2 minutos a que GitHub Pages publique.
4. En el celular, abre la app. Borra la caché vieja sola, una vez, sin perder tus notas. Si ves la versión anterior, ciérrala por completo y ábrela otra vez.

## Número de WhatsApp para recibir solicitudes

En `index.html` busca (`Ctrl+F`) `whatsapp:''` y escribe tu número con código de país, por ejemplo `whatsapp:'51999999999'`. Si lo dejas vacío, el botón «Solicitar permiso» abre el menú de compartir del celular.

## Cómo funcionan las claves

- Cada colega abre la app y ve la pantalla de autorización. Escribe su nombre y toca **Solicitar permiso**. Eso te envía su nombre, año, grado y sección.
- Tú generas la clave con `generador-claves.html` (archivo **privado**, no está en este repositorio) y se la envías.
- La clave sirve para **un solo año, grado y sección**. Para otra sección o para el año siguiente debe pedirte otra.
- Tu **clave maestra** (opción «todos») sirve para cualquier año, grado y sección. Úsala tú en tus propios aparatos.

**Límite honesto:** el aplicativo es un archivo HTML que corre en el equipo de cada colega. Las claves no se pueden inventar, pero alguien con conocimientos técnicos podría editar su copia para quitar el candado. Frena el uso no autorizado normal; no es una protección absoluta.

## Datos de cada sección

El botón **📋 Datos de esta sección** guarda, por año, grado y sección:

- Docente, firma escaneada y logotipo de la sección (opcionales).
- Comité de aula: presidente(a), vicepresidente(a), secretario(a), tesorero(a) y hasta dos vocales.
- Director(a) de la institución (un solo dato para todas las secciones).

Lo que no se haya llenado sale como `[COMPLETAR]` en los informes.

## Privacidad

Los nombres, DNI, notas y datos de las familias **solo se guardan en el celular de cada docente**. No subas a GitHub ningún archivo con datos de estudiantes.

## Barreras, apoyos y recomendaciones (secciones VII y VIII de la ficha)

En **🎓 Trayectoria educativa → ⚙ Datos** está el botón **«🧩 Barreras, apoyos y recomendaciones»**. Sube un PDF, Word o Excel de **toda el aula** y llena VII y VIII de todos los estudiantes a la vez.

- PDF o Word: debajo del nombre de cada estudiante (por ejemplo «1. Arias Quiroz, Abner») deben aparecer los títulos «Barrera», «Apoyo» y «Recomendaciones», con o sin «VII.» y «VIII.» delante. Las cabeceras de página («… Página 2») se ignoran.
- Excel: una fila por estudiante con columnas llamadas Barrera, Apoyo y Recomendaciones.
- Los PDF escaneados (imágenes) no se pueden leer.
- Dentro de la ficha, el botón **⚡ Sugerir VII y VIII (todo el aula)** completa con reglas simples (competencias en B o C y asistencia) los campos que sigan vacíos.
- Todo queda como borrador editable en cada ficha.
