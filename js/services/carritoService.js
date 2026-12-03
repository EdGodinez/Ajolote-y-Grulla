import { apiRequest } from "../config/api.js";

const ENDPOINT = "/carrito";

// Obtener carrito de un usuario
export async function obtenerCarrito(usuarioId) {

    return apiRequest(
        `${ENDPOINT}/usuario/${usuarioId}`
    );
}

// Agregar producto al carrito
export async function agregarProducto(
    usuarioId,
    productoId,
    cantidad = 1
) {

    return apiRequest(ENDPOINT, {
        method: "POST",
        body: JSON.stringify({
            usuarioId,
            productoId,
            cantidad
        })
    });
}

// Actualizar cantidad de un producto
export async function actualizarCantidad(
    usuarioId,
    id,
    cantidad
) {

    return apiRequest(
        `${ENDPOINT}/usuario/${usuarioId}/${id}`,
        {
            method: "PATCH",
            body: JSON.stringify({
                cantidad
            })
        }
    );
}

// Eliminar producto del carrito
export async function eliminarProducto(usuarioId, id) {

    return apiRequest(
        `${ENDPOINT}/usuario/${usuarioId}/${id}`,
        {
            method: "DELETE"
        }
    );
}

// Vaciar carrito
export async function vaciarCarrito(usuarioId) {

    return apiRequest(
        `${ENDPOINT}/usuario/${usuarioId}`,
        {
            method: "DELETE"
        }
    );
}

// Obtener total del carrito
export async function obtenerTotal(usuarioId) {

    return apiRequest(
        `${ENDPOINT}/usuario/${usuarioId}/total`
    );
}