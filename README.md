# Calculadora 3D · Invisible 3D Studio

Calculadora de presupuestos para impresión 3D (Bambu A2L) y grabado láser (LaserPecker LP5).
Uso interno del taller: los datos se guardan en Firebase (Google) y solo entran los correos autorizados.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa |
| `config.js` | Datos públicos del proyecto de Firebase (no son secretos) |
| `firestore.rules` | Reglas de seguridad de referencia: la lista real de correos se edita en Firebase › Firestore › Reglas |
| `firebase.json` | Por si algún día se publica en Firebase Hosting en vez de GitHub Pages |

## Añadir o quitar a un trabajador

Firebase › Firestore Database › Reglas › añade o quita su correo de Google en la lista › Publicar.

## Copias de seguridad

En la app: Ajustes › Copia de seguridad y nube › Descargar copia. Guárdala en Drive de vez en cuando.
