// URL base del backend
const esDesarrolloLocal = ["localhost", "127.0.0.1"]
    .includes(window.location.hostname);

export const API_BASE_URL = esDesarrolloLocal
    ? "http://localhost:8080/api"
    : "https://ajoloteygrulla.duckdns.org/api";


/**
 * Realiza peticiones HTTP al backend.
 */
export async function apiRequest(endpoint, options = {}) {
    const esFormData = options.body instanceof FormData;

    const respuesta = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Accept": "application/json",
            ...(options.body && !esFormData
                ? { "Content-Type": "application/json" }
                : {}),
            ...options.headers
        }
    });

    // Manejar errores HTTP
    if (!respuesta.ok) {

        const datos = await respuesta.json().catch(() => null);

        const error = new Error(
            datos?.message ||
            datos?.detail ||
            `Error HTTP: ${respuesta.status}`
        );

        error.status = respuesta.status;

        throw error;
    }

    // Respuestas sin contenido
    if (respuesta.status === 204) {
        return null;
    }

    return respuesta.json();
}