import {
    actualizarCantidad,
    eliminarProducto,
    vaciarCarrito
} from "../../services/carritoService.js";

import {
    mostrarNotificacion
} from "../../components/notificacionesCarrito.js";


// Manejar errores de las operaciones
function manejarError(error) {

    console.error("Error en el carrito:", error);

    if (error.status === 409) {

        mostrarNotificacion(
            "Stock insuficiente para este producto.",
            "warning"
        );

        return;
    }

    mostrarNotificacion(
        "No fue posible completar la operación.",
        "danger"
    );
}


// Inicializar eventos del carrito
export function initEventosCarrito(usuarioId, cargarCarrito) {

    const lista = document.getElementById("lista-carrito");

    const btnVaciar = document.getElementById(
        "btn-vaciar-carrito"
    );

    // Evitar operaciones simultáneas
    let procesando = false;


    // Bloquear los controles durante una petición
    function bloquearControles() {

        lista.querySelectorAll("button").forEach(boton => {
            boton.disabled = true;
        });

        btnVaciar.disabled = true;
    }


    // Habilitar controles respetando la cantidad mínima
    function desbloquearControles() {

        lista.querySelectorAll(".carrito-item").forEach(tarjeta => {

            const cantidad = Number(
                tarjeta.querySelector(".qty-valor").textContent
            );

            tarjeta.querySelectorAll("button").forEach(boton => {

                boton.disabled =
                    boton.dataset.accion === "disminuir" &&
                    cantidad <= 1;

            });

        });

        btnVaciar.disabled = lista.children.length === 0;
    }


    // Eventos de los productos del carrito
    lista.addEventListener("click", async event => {

        const boton = event.target.closest("[data-accion]");

        if (!boton || procesando) return;

        const tarjeta = boton.closest(".carrito-item");

        if (!tarjeta) return;

        const id = Number(tarjeta.dataset.id);

        const cantidad = Number(
            tarjeta.querySelector(".qty-valor").textContent
        );

        const accion = boton.dataset.accion;

        if (accion === "disminuir" && cantidad <= 1) return;

        procesando = true;

        bloquearControles();

        try {

            switch (accion) {

                case "aumentar":

                    await actualizarCantidad(
                        usuarioId,
                        id,
                        cantidad + 1
                    );

                    break;


                case "disminuir":

                    await actualizarCantidad(
                        usuarioId,
                        id,
                        cantidad - 1
                    );

                    break;


                case "eliminar":

                    await eliminarProducto(usuarioId, id);

                    mostrarNotificacion(
                        "Producto eliminado del carrito."
                    );

                    break;

            }

            // Consultar los datos actualizados del backend
            await cargarCarrito(false);

        } catch (error) {

            manejarError(error);

        } finally {

            procesando = false;

            desbloquearControles();

        }

    });


    // Vaciar completamente el carrito
    btnVaciar.addEventListener("click", async () => {

        if (procesando) return;

        procesando = true;

        bloquearControles();

        try {

            await vaciarCarrito(usuarioId);

            mostrarNotificacion(
                "Carrito vaciado correctamente."
            );

            await cargarCarrito(false);

        } catch (error) {

            manejarError(error);

        } finally {

            procesando = false;

            desbloquearControles();

        }

    });

}