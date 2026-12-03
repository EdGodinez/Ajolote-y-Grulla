import { formatearPrecio } from "../../utils/formatoPrecio.js";
import { obtenerProductos } from "../../services/productoService.js";
import { abreDetalle } from "./productoDetalle.js";

let productos = [];

const TODOS = "Todos";

const CARACTERISTICA_PRIORITARIA = "No sabía que lo necesitaba";
const MAX_ETIQUETAS = 2;

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Pone primero la característica prioritaria y se queda solo con las primeras
function seleccionarEtiquetas(characteristics) {
  const prioritarias = characteristics.filter(
    (c) => c === CARACTERISTICA_PRIORITARIA,
  );
  const resto = characteristics.filter((c) => c !== CARACTERISTICA_PRIORITARIA);

  return [...prioritarias, ...resto].slice(0, MAX_ETIQUETAS);
}

function crearEtiquetas(characteristics) {
  return seleccionarEtiquetas(characteristics)
    .map(
      (caracteristica) =>
        `<span class="producto-etiqueta">${caracteristica}</span>`,
    )
    .join("");
}

function crearTarjeta(producto) {
  return `
    <div class="col-6 col-md-4 col-lg-3">
      <a class="btn card border-0 rounded-5 p-3 h-100"
        data-id="${producto.id}">

        <div class="producto-etiquetas">
          ${crearEtiquetas(producto.caracteristicas.flatMap((c) => ((c.nombre))))}
        </div>

        <div class="producto-imagen">
          <img src="${producto.image_url}" alt="${producto.nombre}" loading="lazy">
        </div>

        <div class="producto-info">
          <h3 class="producto-nombre">${producto.nombre}</h3>
          <p class="producto-descripcion">${producto.descripcion}</p>
          <p class="producto-precio">$ ${formatearPrecio(producto.precio)}</p>

          <div class="producto-acciones">
            <button type="button" class="btn btn-primary rounded-pill py-3 mb-1 btn-agregar-carrito" data-id="${producto.id}">
              <i class="bi bi-bag-plus"></i>
              Agregar al carrito
            </button>
          </div>
        </div>

      </a>
    </div>
  `;
}

// Genera un grupo de botones de filtro; sirve para categorías y características
function crearFiltros(contenedor, opciones, claseFiltro, alSeleccionar) {
  contenedor.innerHTML = "";
  [TODOS, ...opciones].forEach((opcion) => {
    const boton = document.createElement("button");
    const esTodos = opcion === TODOS;

    boton.type = "button";
    boton.textContent = opcion;
    boton.className = esTodos
      ? "filtro filtro-todos activo"
      : `filtro ${claseFiltro}`;
    boton.setAttribute("aria-pressed", String(esTodos));

    boton.addEventListener("click", () => {
      contenedor.querySelectorAll(".filtro").forEach((btn) => {
        const activo = btn === boton;
        btn.classList.toggle("activo", activo);
        btn.setAttribute("aria-pressed", String(activo));
      });

      alSeleccionar(opcion);
    });

    contenedor.appendChild(boton);
  });
}

// Si se llega desde otra página con ?parametro=valor, activa el filtro con ese nombre
function activarFiltroDesdeUrl(contenedor, parametro) {
  const valor = new URLSearchParams(window.location.search).get(parametro);
  const boton = [...contenedor.querySelectorAll(".filtro")].find(
    (filtro) => filtro.textContent === valor,
  );

  boton?.click();
}

export function initCatalogo() {
  const contenedor = document.getElementById("lista-productos");
  const filtrosCategorias = document.getElementById("filtros-categorias");
  const filtrosCharacteristics = document.getElementById(
    "filtros-characteristics",
  );
  const buscador = document.getElementById("buscar-producto");
  const mensaje = document.getElementById("sin-resultados");

  if (
    !contenedor ||
    !filtrosCategorias ||
    !filtrosCharacteristics ||
    !buscador ||
    !mensaje
  )
    return;

  let categoriaActiva = TODOS;
  let caracteristicaActiva = TODOS;

  function mostrarProductos(lista) {
    contenedor.innerHTML = lista.map(crearTarjeta).join("");
    mensaje.classList.toggle("d-none", lista.length > 0);
  }

  function filtrarProductos() {
    const texto = normalizarTexto(buscador.value);

    const productosFiltrados = productos.filter((producto) => {
      const caracteristicasProducto = producto.caracteristicas.flatMap((c) => ((c.nombre)));

      const coincideCategoria =
        categoriaActiva === TODOS || producto.categoria.nombre === categoriaActiva;

      const coincideCaracteristica =
        caracteristicaActiva === TODOS ||
        caracteristicasProducto.includes(caracteristicaActiva);
        
      const textoProducto = normalizarTexto(
        [
          producto.nombre,
          producto.marca,
          producto.descripcion,
          producto.detalle.nombre,
          ...caracteristicasProducto,
        ].join(" "),
      );

      return (
        coincideCategoria &&
        coincideCaracteristica &&
        textoProducto.includes(texto)
      );
    });

    mostrarProductos(productosFiltrados);
  }

  contenedor.addEventListener("click", (e) => {
    if (e.target.closest(".btn-primary")) return;

    const tarjeta = e.target.closest(".card");

    if (!tarjeta) return;

    e.preventDefault();
    const productId = Number(tarjeta.dataset.id);
    abreDetalle(productos.find((prod) => prod.id == productId));
  });

  obtenerProductos((prod) => {
    productos = prod;

    const categorias = [
      ...new Set(productos.flatMap((p) => p.categoria.nombre)),
    ];
    const characteristics = [
      ...new Set(productos.flatMap((p) => (p.caracteristicas.map((c) => (c.nombre)))
    )),
    ];

    crearFiltros(
      filtrosCategorias,
      categorias,
      "filtro-categoria",
      (categoria) => {
        categoriaActiva = categoria;
        filtrarProductos();
      },
    );

    crearFiltros(
      filtrosCharacteristics,
      characteristics,
      "filtro-caracteristica",
      (caracteristica) => {
        caracteristicaActiva = caracteristica;
        filtrarProductos();
      },
    );

    activarFiltroDesdeUrl(filtrosCategorias, "categoria");
    activarFiltroDesdeUrl(filtrosCharacteristics, "caracteristica");

    buscador.addEventListener("input", filtrarProductos);

    filtrarProductos();
  });
}
