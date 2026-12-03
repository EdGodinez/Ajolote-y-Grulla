import { apiRequest } from "../config/api.js";

const ENDPOINT = "/usuarios";

// Obtener usuario por ID
export function obtenerUsuario(usuarioId) {

    return apiRequest(`${ENDPOINT}/${usuarioId}`);

}