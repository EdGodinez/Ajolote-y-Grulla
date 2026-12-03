import { formatearPrecio } from "../../utils/formatoPrecio.js";

// Estados disponibles de la interfaz
const estados = [
    "carrito-cargando",
    "carrito-error",
    "carrito-vacio",
    "carrito-contenido"
];

// Mostrar únicamente el estado correspondiente
export function mostrarEstado(estado) {

    estados.forEach(id => {

        const elemento = document.getElementById(id);

        elemento.classList.toggle("d-none", id !== estado);

    });
}

// Mostrar una imagen alternativa
function mostrarImagenAlternativa(imagen) {

    const alternativa = document.createElement("div");

    alternativa.className =
        "carrito-item-img d-flex align-items-center justify-content-center";

    alternativa.innerHTML = `
        <i class="bi bi-image fs-2 text-muted"
           aria-label="Imagen no disponible"></i>
    `;

    imagen.replaceWith(alternativa);
}

// Crear la tarjeta de un producto
function crearTarjetaProducto(producto) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "carrito-item";
    tarjeta.dataset.id = producto.id;

    tarjeta.innerHTML = `
        <img class="carrito-item-img" loading="lazy">

        <div>
            <h3 class="carrito-item-titulo"></h3>

            <p class="carrito-item-precio mb-0">
                ${formatearPrecio(producto.precioUnitario)}
            </p>
        </div>

        <div class="carrito-item-acciones">

            <div class="carrito-cantidad">

                <button
                    type="button"
                    class="btn-qty"
                    data-accion="disminuir"
                    aria-label="Disminuir cantidad"
                    ${producto.cantidad <= 1 ? "disabled" : ""}>

                    <i class="bi bi-dash"></i>

                </button>

                <span class="qty-valor">
                    ${Number(producto.cantidad)}
                </span>

                <button
                    type="button"
                    class="btn-qty"
                    data-accion="aumentar"
                    aria-label="Aumentar cantidad">
                    <i class="bi bi-plus"></i>
                </button>

            </div>

            <span class="carrito-item-subtotal">
                ${formatearPrecio(producto.subtotal)}
            </span>

            <button
                type="button"
                class="btn-eliminar-item"
                data-accion="eliminar">
                <i class="bi bi-trash3 me-1"></i>
                Eliminar
            </button>

        </div>
    `;

    tarjeta.querySelector(".carrito-item-titulo")
        .textContent = producto.nombreProducto;

    const imagen = tarjeta.querySelector("img");

    imagen.alt = producto.nombreProducto;

    // Manejar imágenes inexistentes o incorrectas
    imagen.addEventListener("error", () => {

        mostrarImagenAlternativa(imagen);

    }, { once: true });

    if (producto.imagen?.trim()) {

        imagen.src = producto.imagen;

    } else {

        mostrarImagenAlternativa(imagen);

    }

    return tarjeta;
}

// Renderizar todos los productos del carrito
export function renderizarCarrito(productos, total) {

    const lista = document.getElementById("lista-carrito");

    lista.replaceChildren();

    // Calcular cantidad total de unidades
    const totalArticulos = productos.reduce(
        (acumulador, producto) =>
            acumulador + producto.cantidad,
        0
    );

    // Actualizar resumen
    document.getElementById("total-articulos")
        .textContent = totalArticulos;

    document.getElementById("resumen-subtotal")
        .textContent = formatearPrecio(total);

    document.getElementById("resumen-total")
        .textContent = formatearPrecio(total);

    // Habilitar o deshabilitar botón de vaciar
    document.getElementById("btn-vaciar-carrito")
        .disabled = productos.length === 0;

    // Verificar si el carrito está vacío
    if (productos.length === 0) {

        mostrarEstado("carrito-vacio");
        return;

    }

    // Crear las tarjetas de productos
    productos.forEach(producto => {

        lista.appendChild(
            crearTarjetaProducto(producto)
        );

    });

    mostrarEstado("carrito-contenido");


    const btnContinuar = document.getElementById(
        "btn-continuar-checkout"
    );

    btnContinuar.disabled = productos.length === 0;
}

// Mostrar errores de conexión
export function mostrarError(mensaje) {

    document.getElementById("carrito-error-mensaje")
        .textContent = mensaje;

    mostrarEstado("carrito-error");
}