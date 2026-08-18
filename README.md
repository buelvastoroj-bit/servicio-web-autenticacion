# Servicio web de registro e inicio de sesión

**Evidencia:** GA7-220501096-AA5-EV01 — Diseño y desarrollo de servicios web (caso)
**Aprendiz:** Jean Carlos Buelvas
**Programa:** Análisis y Desarrollo de Software — SENA

## Descripción del caso

Servicio web que expone dos operaciones: **registro** e **inicio de sesión**.
El servicio recibe un usuario y una contraseña; si la autenticación es
correcta responde con un mensaje de autenticación satisfactoria, y en caso
contrario responde con un mensaje de error en la autenticación.

## Tecnología

Node.js, usando **únicamente módulos nativos** (`http`, `crypto`, `fs`) —
sin frameworks externos como Express. Esto significa que el proyecto se
ejecuta directamente con `node server.js`, sin necesidad de `npm install`
ni conexión a internet.

## Estructura del proyecto

```
server.js                          # Punto de entrada del servidor HTTP
src/
├── router.js                      # Mapea rutas HTTP a controladores
├── controllers/
│   └── authController.js          # Capa HTTP: registro e inicio de sesión
├── services/
│   └── usuarioService.js          # Reglas de negocio (validaciones, autenticación)
├── repositories/
│   └── usuarioRepository.js       # Persistencia de usuarios (archivo JSON)
└── utils/
    ├── hash.js                    # Hash seguro de contraseñas (scrypt)
    └── httpUtils.js                # Utilidades para leer/enviar JSON por HTTP
data/
└── usuarios.json                  # Se crea automáticamente al primer registro
```

## Cómo ejecutar el servicio

Requiere [Node.js](https://nodejs.org/) 18 o superior.

```bash
node server.js
```

El servidor queda escuchando en `http://localhost:3000`.

## Endpoints

### `GET /`
Muestra información básica del servicio y sus endpoints disponibles.

### `POST /api/registro`
Registra un nuevo usuario.

**Cuerpo de la petición (JSON):**
```json
{
  "usuario": "jbuelvas",
  "contrasena": "clave123"
}
```

**Respuesta exitosa (201):**
```json
{
  "mensaje": "Usuario registrado correctamente.",
  "usuario": "jbuelvas"
}
```

**Posibles errores:** usuario/contraseña vacíos (400), contraseña de menos
de 6 caracteres (400), usuario ya existente (409).

### `POST /api/login`
Autentica a un usuario.

**Cuerpo de la petición (JSON):**
```json
{
  "usuario": "jbuelvas",
  "contrasena": "clave123"
}
```

**Respuesta si la autenticación es correcta (200):**
```json
{
  "mensaje": "Autenticacion satisfactoria.",
  "usuario": "jbuelvas"
}
```

**Respuesta si la autenticación falla (401)** — usuario inexistente o
contraseña incorrecta (se usa el mismo mensaje genérico en ambos casos,
para no revelar si un usuario existe):
```json
{
  "mensaje": "Error en la autenticacion."
}
```

## Probar el servicio con curl

```bash
curl -X POST http://localhost:3000/api/registro \
  -H "Content-Type: application/json" \
  -d '{"usuario":"jbuelvas","contrasena":"clave123"}'

curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"jbuelvas","contrasena":"clave123"}'
```

También se puede probar con Postman o Thunder Client, apuntando a las
mismas rutas con el método POST y el cuerpo en formato JSON.

## Seguridad

Las contraseñas nunca se almacenan en texto plano: se guarda únicamente su
hash (generado con `scrypt`, del módulo nativo `crypto`) junto con una sal
aleatoria distinta por usuario. La verificación de contraseñas usa
`timingSafeEqual` para prevenir ataques de temporización.

## Control de versiones

El proyecto se versionó con Git, con un historial de commits organizado por
capa (utilidades, repositorio, servicio, controlador, enrutador, punto de
entrada), siguiendo la misma convención usada en el resto del proyecto
Gravedad100.
