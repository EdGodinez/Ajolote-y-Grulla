import { apiRequest } from "../config/api.js";

const ENDPOINT = "/usuarios";

// Obtener usuario por ID
export function obtenerUsuario(usuarioId) {
    return apiRequest(`${ENDPOINT}/${usuarioId}`);
}

// Registrar un nuevo usuario
export function registrarUsuario(datosUsuario) {
    return apiRequest(ENDPOINT, {
        method: "POST",
        body: JSON.stringify(datosUsuario)
    });
}

// Iniciar sesión
export function iniciarSesion(credenciales) {
    return apiRequest(`${ENDPOINT}/login`, {
        method: "POST",
        body: JSON.stringify(credenciales)
    });
}