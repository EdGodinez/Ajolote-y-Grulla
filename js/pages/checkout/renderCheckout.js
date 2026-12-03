import {
    formatearPrecio
} from "../../utils/formatoPrecio.js";


/* ESTADOS DEL CHECKOUT */

const ESTADOS_CHECKOUT = [
    "checkout-cargando",
    "checkout-error",
    "checkout-vacio",
    "checkout-contenido",
    "checkout-exitoso"
];


// Mostrar un estado y ocultar los demás
export function mostrarEstado(estado) {

    ESTADOS_CHECKOUT.forEach(id => {

        const elemento = document.getElementById(id);

        elemento.classList.toggle(
            "d-none",
            id !== estado
        );

    });

    // Ocultar encabezado cuando el pedido se complete
    const encabezado = document.getElementById(
        "checkout-encabezado"
    );

    encabezado.classList.toggle(
        "d-none",
        estado === "checkout-exitoso"
    );

}


// Mostrar mensaje de error
export function mostrarError(mensaje) {

    document.getElementById(
        "checkout-error-mensaje"
    ).textContent = mensaje;

    mostrarEstado("checkout-error");

}


/* INFORMACIÓN DEL COMPRADOR */

export function renderizarComprador(usuario) {

    document.getElementById(
        "comprador-nombre"
    ).textContent = usuario.nombre;

    document.getElementById(
        "comprador-email"
    ).textContent = usuario.email;

    const direccion = usuario.direccion?.trim();

    document.getElementById(
        "comprador-direccion"
    ).textContent = direccion || "Sin dirección registrada";

    document.getElementById(
        "checkout-sin-direccion"
    ).classList.toggle(
        "d-none",
        Boolean(direccion)
    );

}


/* PRODUCTOS DEL PEDIDO*/

// Crear un elemento de producto
function crearProducto(producto) {

    const elemento = document.createElement("article");

    elemento.className = "checkout-producto";

    elemento.innerHTML = `
        <h3></h3>

        <div class="checkout-producto-detalle">

            <span class="checkout-producto-cantidad"></span>

            <strong class="checkout-producto-subtotal"></strong>

        </div>
    `;

    elemento.querySelector("h3")
        .textContent = producto.nombreProducto;

    elemento.querySelector(".checkout-producto-cantidad")
        .textContent = `Cantidad: ${producto.cantidad}`;

    elemento.querySelector(".checkout-producto-subtotal")
        .textContent = formatearPrecio(producto.subtotal);

    return elemento;

}


// Renderizar lista de productos
export function renderizarProductos(productos) {

    const contenedor = document.getElementById(
        "checkout-lista-productos"
    );

    contenedor.replaceChildren();

    productos.forEach(producto => {

        contenedor.appendChild(
            crearProducto(producto)
        );

    });

}


/* RESUMEN DEL PEDIDO*/

export function renderizarResumen(resumen) {

    document.getElementById(
        "checkout-cantidad"
    ).textContent = resumen.cantidad;

    document.getElementById(
        "checkout-subtotal"
    ).textContent = formatearPrecio(resumen.subtotal);

    document.getElementById(
        "checkout-envio"
    ).textContent = formatearPrecio(resumen.envio);

    document.getElementById(
        "checkout-total"
    ).textContent = formatearPrecio(resumen.total);

}


/* RENDERIZADO PRINCIPAL*/

export function renderizarCheckout(
    usuario,
    productos,
    resumen
) {

    renderizarComprador(usuario);

    renderizarProductos(productos);

    renderizarResumen(resumen);

    mostrarEstado("checkout-contenido");

}

/* ==========================================
   PROCESAMIENTO DEL PAGO
   ========================================== */

export function mostrarProcesamiento(procesando) {

    const boton = document.getElementById("btn-pagar");

    const campos = document.querySelectorAll(
        "#form-pago input"
    );

    boton.disabled = procesando;

    campos.forEach(campo => {

        campo.disabled = procesando;

    });

    boton.innerHTML = procesando
        ? `
            <span class="spinner-border spinner-border-sm me-2"
                  aria-hidden="true">
            </span>
            Procesando pago...
        `
        : `
            <i class="bi bi-lock me-2"></i>
            Pagar
        `;

}

/* ==========================================
   CONFIRMACIÓN DEL PEDIDO
   ========================================== */

export function renderizarConfirmacion(
    numeroPedido,
    usuario,
    resumen
) {

    document.getElementById(
        "confirmacion-pedido"
    ).textContent = numeroPedido;

    document.getElementById(
        "confirmacion-comprador"
    ).textContent = usuario.nombre;

    document.getElementById(
        "confirmacion-cantidad"
    ).textContent = resumen.cantidad;

    document.getElementById(
        "confirmacion-subtotal"
    ).textContent = formatearPrecio(resumen.subtotal);

    document.getElementById(
        "confirmacion-envio"
    ).textContent = formatearPrecio(resumen.envio);

    document.getElementById(
        "confirmacion-total"
    ).textContent = formatearPrecio(resumen.total);


    mostrarEstado("checkout-exitoso");

    // Regresar a la parte superior de la página
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}