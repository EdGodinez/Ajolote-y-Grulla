import {
    obtenerCarrito
} from "../services/carritoService.js";

import {
    obtenerUsuarioId
} from "../pages/login/sesion.js";

// Identificador de la consulta más reciente
let versionConsulta = 0;


// Actualizar los contadores del header
function renderizarContador(cantidad) {

    const contadores = document.querySelectorAll(
        ".contador-carrito"
    );

    contadores.forEach(contador => {

        contador.textContent = cantidad;

        contador.classList.toggle(
            "d-none",
            cantidad === 0
        );

    });

}


// Consultar cantidad de artículos desde el backend
export async function actualizarContadorCarrito() {

    const version = ++versionConsulta;

    const usuarioId = obtenerUsuarioId();

    // Ocultar contador si no existe sesión
    if (usuarioId === null) {
        renderizarContador(0);
        return;
    }

    try {

        const productos = await obtenerCarrito(usuarioId);

        // Ignorar respuestas de consultas anteriores
        if (version !== versionConsulta) return;

        const cantidadTotal = productos.reduce(
            (total, producto) =>
                total + Number(producto.cantidad),
            0
        );

        renderizarContador(cantidadTotal);

    } catch (error) {

        if (version !== versionConsulta) return;

        console.error(
            "Error al actualizar contador del carrito:",
            error
        );

        renderizarContador(0);
    }
}


// Inicializar contador global
export function initContadorCarrito() {

    document.addEventListener(
        "carrito:actualizado",
        event => {

            if (obtenerUsuarioId() === null) {
                versionConsulta++;
                renderizarContador(0);
                return;
            }

            const cantidad = event.detail?.cantidad;

            // Aprovechar datos ya consultados
            if (Number.isInteger(cantidad) && cantidad >= 0) {

                versionConsulta++;
                renderizarContador(cantidad);

            } else {

                actualizarContadorCarrito();

            }

        }
    );

    // carrito.html ya realiza su propia consulta
    if (!document.getElementById("carrito-page")) {

        actualizarContadorCarrito();

    }

}