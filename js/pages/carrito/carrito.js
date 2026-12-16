import {
    obtenerCarrito,
    obtenerTotal
} from "../../services/carritoService.js";

import {
    requerirSesion
} from "../login/sesion.js";

import {
    renderizarCarrito,
    mostrarEstado,
    mostrarError
} from "./renderCarrito.js";

import {
    initEventosCarrito
} from "./eventosCarrito.js";

// Identificador del usuario con sesión activa
let usuarioId = null;

// Cargar los datos del carrito
async function cargarCarrito(mostrarCarga = true) {

    if (mostrarCarga) {
        mostrarEstado("carrito-cargando");
    }

    try {

        // Consultar datos del backend
        const [productos, total] = await Promise.all([
            obtenerCarrito(usuarioId),
            obtenerTotal(usuarioId)
        ]);

        // Renderizar productos y resumen
        renderizarCarrito(productos, total);

        // Calcular cantidad total de artículos
        const cantidadTotal = productos.reduce(
            (acumulador, producto) =>
                acumulador + Number(producto.cantidad),
            0
        );

        // Notificar al contador del header
        document.dispatchEvent(
            new CustomEvent("carrito:actualizado", {
                detail: {
                    cantidad: cantidadTotal
                }
            })
        );

    } catch (error) {

        console.error("Error al cargar el carrito:", error);

        mostrarError(
            "No fue posible consultar tu carrito. Intenta nuevamente."
        );

        if (!mostrarCarga) {
            throw error;
        }

    }

}


// Inicializar el módulo
export function initCarrito() {

    const pagina = document.getElementById("carrito-page");

    if (!pagina) return;

    // Verificar sesión del usuario
    usuarioId = requerirSesion();

    if (usuarioId === null) return;

    const btnReintentar = document.getElementById(
        "btn-reintentar-carrito"
    );

    btnReintentar.addEventListener("click", () => {
        cargarCarrito();
    });

    // Inicializar eventos del carrito
    initEventosCarrito(usuarioId, cargarCarrito);

    const btnContinuar = document.getElementById(
        "btn-continuar-checkout"
    );

    btnContinuar.addEventListener("click", () => {

        window.location.href = "./checkout.html";

    });

    // Cargar datos iniciales
    cargarCarrito();

}