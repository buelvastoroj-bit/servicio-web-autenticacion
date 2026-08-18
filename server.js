import { createServer } from "node:http";
import { enrutar } from "./src/router.js";

/**
 * Punto de entrada del servicio web de registro e inicio de sesion
 * (evidencia GA7-220501096-AA5-EV01).
 *
 * Se implementa con el modulo nativo "http" de Node.js, sin frameworks
 * externos, para que el servicio pueda ejecutarse con "node server.js"
 * sin necesidad de instalar dependencias adicionales.
 */

const PUERTO = process.env.PUERTO || 3000;

const servidor = createServer((req, res) => {
  enrutar(req, res).catch((error) => {
    console.error("Error no controlado:", error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ mensaje: "Error interno del servidor." }));
  });
});

servidor.listen(PUERTO, () => {
  console.log("=========================================================");
  console.log(" Servicio web de registro e inicio de sesion");
  console.log(` Escuchando en el puerto ${PUERTO}`);
  console.log(` URL base: http://localhost:${PUERTO}`);
  console.log("=========================================================");
});
