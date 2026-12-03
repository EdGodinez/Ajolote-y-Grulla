import {
    obtenerCarrito
} from "../services/carritoService.js";

import {
    USUARIO_PRUEBA_ID
} from "../config/api.js";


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

    try {

        const productos = await obtenerCarrito(
            USUARIO_PRUEBA_ID
        );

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

        // Ocultar el contador si no conocemos su valor real
        document.querySelectorAll(".contador-carrito")
            .forEach(contador => {
                contador.classList.add("d-none");
            });

    }

}


// Inicializar contador global
export function initContadorCarrito() {

    document.addEventListener(
        "carrito:actualizado",
        event => {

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