import {
    agregarProducto
} from "../services/carritoService.js";

import {
    mostrarNotificacion
} from "./notificacionesCarrito.js";

import {
    requerirSesion
} from "../pages/login/sesion.js";


// Inicializar botones de agregar al carrito
export function initAgregarAlCarrito() {

    document.addEventListener("click", async event => {

        const boton = event.target.closest(
            ".btn-agregar-carrito"
        );

        if (!boton || boton.disabled) return;

        event.preventDefault();

        const usuarioId = requerirSesion();

        if (usuarioId === null) return;

        const productoId = Number(boton.dataset.id);

        if (!Number.isInteger(productoId) || productoId <= 0) {
            return;
        }

        const contenidoOriginal = boton.innerHTML;

        boton.disabled = true;

        boton.innerHTML = `
            <span
                class="spinner-border spinner-border-sm me-2"
                aria-hidden="true">
            </span>
            Agregando...
        `;

        try {

            await agregarProducto(
                usuarioId,
                productoId,
                1
            );

            // Notificar que el carrito ha cambiado
            document.dispatchEvent(
                new CustomEvent("carrito:actualizado")
            );

            mostrarNotificacion(
                "Producto agregado al carrito."
            );

        } catch (error) {

            console.error("Error al agregar producto:", error);

            if (error.status === 409) {

                mostrarNotificacion(
                    "Stock insuficiente para este producto.",
                    "warning"
                );

            } else {

                mostrarNotificacion(
                    "No fue posible agregar el producto.",
                    "danger"
                );

            }

        } finally {

            boton.disabled = false;

            boton.innerHTML = contenidoOriginal;

        }

    });

}