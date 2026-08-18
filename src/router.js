import { enviarJSON } from "./utils/httpUtils.js";
import { manejarRegistro, manejarLogin } from "./controllers/authController.js";

/**
 * Enrutador del servicio web.
 * Mapea metodo HTTP + ruta hacia la funcion de controlador correspondiente,
 * de forma equivalente a las anotaciones @PostMapping/@GetMapping que se
 * usan en ClaseController dentro del modulo de Clases y horarios (Spring),
 * pero implementado aqui manualmente sobre el modulo nativo "http".
 *
 * @param {import('http').IncomingMessage} req
 * @param {import('http').ServerResponse} res
 */
export async function enrutar(req, res) {
  const { method, url } = req;

  if (method === "GET" && url === "/") {
    enviarJSON(res, 200, {
      servicio: "Servicio web de registro e inicio de sesion",
      evidencia: "GA7-220501096-AA5-EV01",
      endpoints: [
        { metodo: "POST", ruta: "/api/registro", cuerpo: { usuario: "string", contrasena: "string" } },
        { metodo: "POST", ruta: "/api/login", cuerpo: { usuario: "string", contrasena: "string" } },
      ],
    });
    return;
  }

  if (method === "POST" && url === "/api/registro") {
    await manejarRegistro(req, res);
    return;
  }

  if (method === "POST" && url === "/api/login") {
    await manejarLogin(req, res);
    return;
  }

  enviarJSON(res, 404, { mensaje: `Ruta no encontrada: ${method} ${url}` });
}
