// Configuración de la nube de Google (Firebase) del cotizador.
// 1. Copia este archivo y llámalo config.js
// 2. Pega aquí los datos que te da Firebase en
//    Configuración del proyecto › General › Tus apps › Configuración del SDK (opción «Config»).
// Estos datos no son secretos: lo que protege la información son las reglas de Firestore
// (firestore.rules), que solo dejan entrar a los correos del equipo.
window.C3D_FIREBASE = {
  apiKey: "PEGA_AQUI_TU_apiKey",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
