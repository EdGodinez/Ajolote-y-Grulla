// URL base del backend
export const API_BASE_URL = "https://ajoloteygrulla.duckdns.org/api";
 
// Usuario temporal para pruebas de desarrollo
export const USUARIO_PRUEBA_ID = 1;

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