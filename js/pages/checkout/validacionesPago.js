
/* ==========================================
   VALIDACIONES INDIVIDUALES
   ========================================== */

// Validar nombre del titular
export function validarTitular(titular) {

    const nombre = titular.trim();

    const patron = /^[\p{L}\p{M}\s]+$/u;

    return nombre.length >= 3 && patron.test(nombre);

}


// Validar número de tarjeta de pago simulado
export function validarTarjeta(tarjeta) {

    const numero = tarjeta.replace(/\s/g, "");

    return /^\d{16}$/.test(numero);

}


// Validar fecha de vencimiento
export function validarVencimiento(vencimiento) {

    const patron = /^(0[1-9]|1[0-2])\/\d{2}$/;

    if (!patron.test(vencimiento)) {
        return false;
    }

    const [mes, anio] = vencimiento.split("/")
        .map(Number);

    const anioCompleto = 2000 + anio;

    const fechaActual = new Date();

    const mesActual = fechaActual.getMonth() + 1;

    const anioActual = fechaActual.getFullYear();

    if (anioCompleto < anioActual) {
        return false;
    }

    if (
        anioCompleto === anioActual &&
        mes < mesActual
    ) {
        return false;
    }

    return true;

}


// Validar código de seguridad ficticio
export function validarCVV(cvv) {

    return /^\d{3}$/.test(cvv);

}


/* ==========================================
   FORMATEO DE CAMPOS
   ========================================== */

// Formatear número de tarjeta
export function formatearTarjeta(valor) {

    const numeros = valor
        .replace(/\D/g, "")
        .slice(0, 16);

    return numeros.match(/.{1,4}/g)
        ?.join(" ") || "";

}


// Formatear fecha de vencimiento
export function formatearVencimiento(valor) {

    const numeros = valor
        .replace(/\D/g, "")
        .slice(0, 4);

    if (numeros.length > 2) {

        return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;

    }

    return numeros;

}


// Formatear CVV
export function formatearCVV(valor) {

    return valor
        .replace(/\D/g, "")
        .slice(0, 3);

}


/* ==========================================
   VALIDACIÓN GENERAL
   ========================================== */

export function validarFormularioPago(datos) {

    return (
        validarTitular(datos.titular) &&
        validarTarjeta(datos.tarjeta) &&
        validarVencimiento(datos.vencimiento) &&
        validarCVV(datos.cvv)
    );

}