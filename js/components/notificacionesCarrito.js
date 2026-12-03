/* ==========================================
   NOTIFICACIONES DEL MÓDULO DE CARRITO
   ========================================== */

const TIPOS_NOTIFICACION = {
    success: {
        icono: "bi-check-circle-fill",
        color: "success"
    },
    warning: {
        icono: "bi-exclamation-triangle-fill",
        color: "warning"
    },
    danger: {
        icono: "bi-exclamation-circle-fill",
        color: "danger"
    }
};


// Obtener o crear el contenedor de notificaciones
function obtenerContenedor() {

    let contenedor = document.getElementById(
        "toast-carrito-global"
    );

    if (!contenedor) {

        contenedor = document.createElement("div");

        contenedor.id = "toast-carrito-global";

        contenedor.className =
            "toast-container position-fixed bottom-0 start-0 p-3";

        contenedor.style.zIndex = "1080";

        document.body.appendChild(contenedor);

    }

    return contenedor;
}


// Crear y mostrar una notificación
export function mostrarNotificacion(
    mensaje,
    tipo = "success"
) {

    const contenedor = obtenerContenedor();

    const configuracion =
        TIPOS_NOTIFICACION[tipo] ||
        TIPOS_NOTIFICACION.success;

    const toastElemento = document.createElement("div");

    toastElemento.className =
        `toast align-items-center text-bg-${configuracion.color} border-0 shadow`;

    toastElemento.setAttribute(
        "role",
        tipo === "danger" ? "alert" : "status"
    );

    toastElemento.setAttribute(
        "aria-live",
        tipo === "danger" ? "assertive" : "polite"
    );

    toastElemento.setAttribute("aria-atomic", "true");

    toastElemento.innerHTML = `
        <div class="d-flex align-items-center">

            <div class="ps-3">
                <i class="bi ${configuracion.icono} fs-5"
                   aria-hidden="true">
                </i>
            </div>

            <div class="toast-body"></div>

            <button
                type="button"
                class="btn-close ${configuracion.color === "warning"
                    ? ""
                    : "btn-close-white"} me-3 m-auto"
                data-bs-dismiss="toast"
                aria-label="Cerrar">
            </button>

        </div>
    `;

    toastElemento.querySelector(".toast-body")
        .textContent = mensaje;

    contenedor.appendChild(toastElemento);

    const toast = new bootstrap.Toast(toastElemento, {
        delay: 3000,
        autohide: true
    });

    // Liberar recursos cuando termine la notificación
    toastElemento.addEventListener(
        "hidden.bs.toast",
        () => {

            toast.dispose();

            toastElemento.remove();

        },
        { once: true }
    );

    toast.show();

}