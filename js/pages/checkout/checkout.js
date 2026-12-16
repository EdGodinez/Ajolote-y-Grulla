import {
    validarTitular,
    validarTarjeta,
    validarVencimiento,
    validarCVV,
    formatearTarjeta,
    formatearVencimiento,
    formatearCVV,
    validarFormularioPago
} from "./validacionesPago.js";

import {
    requerirSesion
} from "../login/sesion.js";

import {
    obtenerUsuario
} from "../../services/usuarioService.js";

import {
    obtenerCarrito,
    obtenerTotal,
    vaciarCarrito
} from "../../services/carritoService.js";

import {
    mostrarEstado,
    mostrarError,
    renderizarCheckout,
    mostrarProcesamiento,
    renderizarConfirmacion
} from "./renderCheckout.js";

import {
    mostrarNotificacion
} from "../../components/notificacionesCarrito.js";

/* ==========================================
   CONFIGURACIÓN
   ========================================== */

let usuarioId = null;

const COSTO_ENVIO = 99;


/* ==========================================
   ESTADO DEL CHECKOUT
   ========================================== */

let usuarioActual = null;

let productosActuales = [];

let resumenActual = null;

let procesandoPago = false;


/* ==========================================
   CÁLCULO DEL RESUMEN
   ========================================== */

function calcularResumen(productos, subtotal) {

    const cantidad = productos.reduce(
        (acumulador, producto) =>
            acumulador + Number(producto.cantidad),
        0
    );

    const subtotalNumerico = Number(subtotal);

    const envio = productos.length > 0
        ? COSTO_ENVIO
        : 0;

    const total = subtotalNumerico + envio;

    return {
        cantidad: cantidad,
        subtotal: subtotalNumerico,
        envio: envio,
        total: total
    };

}


/* ==========================================
   CARGAR INFORMACIÓN DEL CHECKOUT
   ========================================== */

async function cargarCheckout() {

    mostrarEstado("checkout-cargando");

    // Restablecer el estado anterior
    usuarioActual = null;
    productosActuales = [];
    resumenActual = null;

    document.getElementById("btn-pagar").disabled = true;

    try {

        // Consultar información del backend
        const [usuario, productos, subtotal] =
            await Promise.all([

                obtenerUsuario(usuarioId),

                obtenerCarrito(usuarioId),

                obtenerTotal(usuarioId)

            ]);


        // Verificar si existen productos
        if (productos.length === 0) {

            mostrarEstado("checkout-vacio");

            return;

        }


        // Guardar información en el estado del módulo
        usuarioActual = usuario;

        productosActuales = productos;

        resumenActual = calcularResumen(
            productos,
            subtotal
        );


        // Mostrar información en pantalla
        renderizarCheckout(
            usuarioActual,
            productosActuales,
            resumenActual
        );

        actualizarBotonPago();


    } catch (error) {

        console.error(
            "Error al cargar el checkout:",
            error
        );

        mostrarError(
            "No fue posible recuperar la información de tu pedido. Intenta nuevamente."
        );

    }

}

/* ==========================================
   FORMULARIO DE PAGO
   ========================================== */

// Obtener valores del formulario
function obtenerDatosPago() {

    return {

        titular: document.getElementById(
            "pago-titular"
        ).value.trim(),

        tarjeta: document.getElementById(
            "pago-tarjeta"
        ).value,

        vencimiento: document.getElementById(
            "pago-vencimiento"
        ).value,

        cvv: document.getElementById(
            "pago-cvv"
        ).value

    };

}

// Mostrar el resultado de una validación
function actualizarEstadoCampo(campo, valido) {

    const tieneContenido =
        campo.value.trim().length > 0;

    campo.classList.toggle(
        "is-valid",
        tieneContenido && valido
    );

    campo.classList.toggle(
        "is-invalid",
        tieneContenido && !valido
    );

}

// Verificar si es posible realizar la compra
function puedePagar() {

    const datos = obtenerDatosPago();

    const formularioValido =
        validarFormularioPago(datos);

    const compradorValido =
        Boolean(usuarioActual?.direccion?.trim());

    const carritoValido =
        productosActuales.length > 0;

    const resumenValido =
        resumenActual !== null &&
        Number.isFinite(resumenActual.total) &&
        resumenActual.total > 0;

    return (
        !procesandoPago &&
        formularioValido &&
        compradorValido &&
        carritoValido &&
        resumenValido
    );

}


// Actualizar botón de pago
function actualizarBotonPago() {

    const boton = document.getElementById("btn-pagar");

    boton.disabled = !puedePagar();

}

/* ==========================================
   EVENTOS DEL FORMULARIO
   ========================================== */

function initFormularioPago() {

    const titular = document.getElementById(
        "pago-titular"
    );

    const tarjeta = document.getElementById(
        "pago-tarjeta"
    );

    const vencimiento = document.getElementById(
        "pago-vencimiento"
    );

    const cvv = document.getElementById(
        "pago-cvv"
    );


    // Validar nombre del titular
    titular.addEventListener("input", () => {

        actualizarEstadoCampo(
            titular,
            validarTitular(titular.value)
        );

        actualizarBotonPago();

    });


    // Formatear y validar tarjeta
    tarjeta.addEventListener("input", () => {

        tarjeta.value = formatearTarjeta(
            tarjeta.value
        );

        actualizarEstadoCampo(
            tarjeta,
            validarTarjeta(tarjeta.value)
        );

        actualizarBotonPago();

    });


    // Formatear y validar vencimiento
    vencimiento.addEventListener("input", () => {

        vencimiento.value = formatearVencimiento(
            vencimiento.value
        );

        actualizarEstadoCampo(
            vencimiento,
            validarVencimiento(vencimiento.value)
        );

        actualizarBotonPago();

    });


    // Formatear y validar CVV
    cvv.addEventListener("input", () => {

        cvv.value = formatearCVV(cvv.value);

        actualizarEstadoCampo(
            cvv,
            validarCVV(cvv.value)
        );

        actualizarBotonPago();

    });

}

/* ==========================================
   PAGO SIMULADO
   ========================================== */

function simularProcesamiento() {

    return new Promise(resolve => {

        setTimeout(resolve, 1500);

    });

}

function generarNumeroPedido() {

    const identificador = crypto.randomUUID()
        .slice(0, 8)
        .toUpperCase();

    return `AG-DEMO-${identificador}`;

}

function obtenerFirmaCarrito(productos) {

    return JSON.stringify(

        productos.map(producto => ({

            id: Number(producto.id),

            productoId: Number(producto.productoId),

            cantidad: Number(producto.cantidad),

            precioUnitario: Number(producto.precioUnitario),

            subtotal: Number(producto.subtotal)

        })).sort((a, b) => a.id - b.id)

    );

}

async function procesarPago(event) {

    event.preventDefault();

    // Evitar operaciones duplicadas
    if (!puedePagar()) return;


    procesandoPago = true;

    mostrarProcesamiento(true);


    try {

        // Simular procesamiento del pago
        await simularProcesamiento();


        // Consultar nuevamente el carrito
        const [productos, subtotal] = await Promise.all([

            obtenerCarrito(usuarioId),

            obtenerTotal(usuarioId)

        ]);


        // Comprobar si el carrito cambió
        const carritoCambio =
            obtenerFirmaCarrito(productos) !==
            obtenerFirmaCarrito(productosActuales);

        const subtotalCambio =
            Number(subtotal) !== resumenActual.subtotal;


        if (carritoCambio || subtotalCambio) {

            await cargarCheckout();

            mostrarNotificacion(
                "Tu carrito ha cambiado. Revisa nuevamente tu pedido.",
                "warning"
            );

            return;

        }


        // Conservar información para la confirmación
        const numeroPedido = generarNumeroPedido();

        const comprador = usuarioActual;

        const resumenCompra = { ...resumenActual };


        // Vaciar el carrito desde Spring Boot
        await vaciarCarrito(usuarioId);


        // Limpiar formulario de pago
        const formulario = document.getElementById("form-pago");

        formulario.reset();

        formulario.querySelectorAll("input")
            .forEach(campo => {

                campo.classList.remove(
                    "is-valid",
                    "is-invalid"
                );

            });


        // Limpiar estado del carrito
        productosActuales = [];

        resumenActual = null;


        // Actualizar contador del header
        document.dispatchEvent(

            new CustomEvent("carrito:actualizado", {

                detail: {
                    cantidad: 0
                }

            })

        );


        // Mostrar confirmación
        renderizarConfirmacion(
            numeroPedido,
            comprador,
            resumenCompra
        );


    } catch (error) {

        console.error(
            "Error al finalizar la compra:",
            error
        );

        mostrarNotificacion(
            "No fue posible finalizar tu compra. Intenta nuevamente.",
            "danger"
        );


    } finally {

        procesandoPago = false;

        mostrarProcesamiento(false);

        actualizarBotonPago();

    }

}

/* ==========================================
   INICIALIZAR CHECKOUT
   ========================================== */

export function initCheckout() {

    const pagina = document.getElementById(
        "checkout-page"
    );

    if (!pagina) return;

    // Verificar sesión del comprador
    usuarioId = requerirSesion();

    if (usuarioId === null) return;


    // Reintentar carga
    const btnReintentar = document.getElementById(
        "btn-reintentar-checkout"
    );

    btnReintentar.addEventListener("click", () => {

        cargarCheckout();

    });


    // Inicializar validaciones
    initFormularioPago();


    // Procesar formulario
    document.getElementById("form-pago")
        .addEventListener("submit", procesarPago);


    // Carga inicial
    cargarCheckout();

}