import { validaciones } from "./validaciones.js";
import {
  crearProducto,
  actualizarProducto,
} from "../../services/productoService.js";

let productoEditandoId = null;
let formulario = null;
let botonLimpiar = null;
let botonSubmit = null;
let contadorNombre = null;

// Campos individuales
const campos = [
  "nombre",
  "marca",
  "categoria",
  "award",
  "stock",
  "precio",
  "image",
  "video",
  "descripcion",
];

export function cargarProductoParaEditar(producto) {
  productoEditandoId = producto.id;

  document.getElementById("nombre").value = producto.nombre ?? "";
  document.getElementById("marca").value = producto.marca?.nombre ?? "";
  document.getElementById("categoria").value = producto.categoria?.nombre ?? "";
  document.getElementById("award").value = producto.award ?? "";
  document.getElementById("stock").value = producto.stock ?? 0;
  document.getElementById("precio").value = producto.precio ?? "";
  document.getElementById("descripcion").value = producto.descripcion ?? "";

  // Marca los checkboxes que ya tiene el producto
  const nombresCar = new Set(
    (producto.caracteristicas || []).map((c) => c.nombre),
  );
  formulario.querySelectorAll('input[name="caracteristicas"]').forEach((cb) => {
    cb.checked = nombresCar.has(cb.value);
  });

  document.getElementById("image").value = "";
  document.getElementById("video").value = "";

  // Cambia el texto del botón y abre el collapse del formulario
  botonSubmit.textContent = "Guardar cambios";
  botonLimpiar.textContent = "Cancelar edición";

  const collapseEl = document.getElementById("collapseForm");
  bootstrap.Collapse.getOrCreateInstance(collapseEl).show();
  collapseEl.scrollIntoView({ behavior: "smooth" });

  limpiarValidaciones();
}

function salirModoEdicion() {
  productoEditandoId = null;
  formulario.reset();
  botonSubmit.textContent = "Agregar producto";
  botonLimpiar.textContent = "Limpiar";
  limpiarValidaciones();
}

// Obtener los datos del formulario
function obtenerDatosFormulario() {
  const datos = new FormData(formulario);

  return {
    nombre: datos.get("nombre").trim(),
    marca: { nombre: datos.get("marca").trim() },
    categoria: { nombre: datos.get("categoria") },
    caracteristicas: datos.getAll("caracteristicas").map((nombre) => ({ nombre })),
    award: datos.get("award").trim(),
    stock: Number(datos.get("stock")),
    precio: Number(datos.get("precio")),
    image: document.getElementById("image").files[0] ?? null,
    video: document.getElementById("video").files[0] ?? null,
    descripcion: datos.get("descripcion").trim(),
  };
}

// Mostrar el estado de validación de un campo
function mostrarValidacion(campo, mensaje) {
  const feedback = document.getElementById(`error-${campo.id}`);

  if (mensaje) {
    campo.classList.add("is-invalid");
    campo.classList.remove("is-valid");

    campo.setAttribute("aria-invalid", "true");

    feedback.textContent = mensaje;
  } else {
    campo.classList.remove("is-invalid");
    campo.classList.add("is-valid");

    campo.setAttribute("aria-invalid", "false");

    feedback.textContent = "";
  }
}

function validarCampo(campo) {
  
  const valor = campo.type === "file" ? campo.files[0] : campo.value;
  const esEdicion = Boolean(productoEditandoId);
  console.log(campo[campo.id])
  const mensaje = validaciones[campo.id](valor, { esEdicion });
  mostrarValidacion(campo, mensaje);

  return mensaje === null;
}

// Validar el grupo de características
function validarGrupoCaracteristicas() {
  const seleccionadas = [
    ...formulario.querySelectorAll('input[name="caracteristicas"]:checked'),
  ].map((checkbox) => checkbox.value);

  const mensaje = validaciones.caracteristicas(seleccionadas);

  const feedback = document.getElementById("error-caracteristicas");

  feedback.textContent = mensaje || "";
  feedback.hidden = mensaje === null;

  const checkboxes = formulario.querySelectorAll(
    'input[name="caracteristicas"]',
  );

  checkboxes.forEach((checkbox) => {
    checkbox.setAttribute("aria-invalid", mensaje ? "true" : "false");
  });

  return mensaje === null;
}

// Actualizar contador del nombre
function actualizarContadorNombre() {
  const campoNombre = document.getElementById("nombre");

  const longitud = campoNombre.value.length;
  const maximo = Number(campoNombre.maxLength);
  contadorNombre.textContent = `${longitud}/${maximo}`;

  contadorNombre.classList.toggle("text-danger", longitud >= maximo);

  contadorNombre.classList.toggle("text-muted", longitud < maximo);
}

// Validar todo el formulario
function validarFormulario() {
  let formularioValido = true;
  let primerCampoInvalido = null;

  campos.forEach((id) => {
    const campo = document.getElementById(id);

    if (!validarCampo(campo)) {
      formularioValido = false;

      if (!primerCampoInvalido) {
        primerCampoInvalido = campo;
      }
    }
  });

  if (!validarGrupoCaracteristicas()) {
    formularioValido = false;

    if (!primerCampoInvalido) {
      primerCampoInvalido = formulario.querySelector(
        'input[name="caracteristicas"]',
      );
    }
  }

  if (primerCampoInvalido) {
    primerCampoInvalido.focus();
  }

  return formularioValido;
}

// Limpiar las validaciones visuales
function limpiarValidaciones() {
  campos.forEach((id) => {
    const campo = document.getElementById(id);

    campo.classList.remove("is-valid", "is-invalid");
    campo.removeAttribute("aria-invalid");

    document.getElementById(`error-${id}`).textContent = "";
  });

  const feedbackCaracteristicas = document.getElementById(
    "error-caracteristicas",
  );

  feedbackCaracteristicas.textContent = "";
  feedbackCaracteristicas.hidden = true;

  formulario
    .querySelectorAll('input[name="caracteristicas"]')
    .forEach((checkbox) => {
      checkbox.removeAttribute("aria-invalid");
    });

  actualizarContadorNombre();
}

// Inicializa referencias y eventos DESPUÉS de que renderForm() inserta el HTML
export function initFormularioProducto({ onGuardado } = {}) {
  formulario = document.getElementById("form-agregar-producto");
  botonLimpiar = document.getElementById("btn-limpiarFormulario");
  botonSubmit = document.getElementById("btn-agregar-producto");
  contadorNombre = document.getElementById("contadorName");

  if (!formulario) return;

  // Eventos de validación en tiempo real
  campos.forEach((id) => {
    const campo = document.getElementById(id);
    const evento =
      campo.tagName === "SELECT" || campo.type === "file" ? "change" : "input";

    campo.addEventListener(evento, () => {
      validarCampo(campo);
      if (id === "nombre") actualizarContadorNombre();
    });
  });

  // Evento de los checkboxes
  formulario.querySelectorAll('input[name="caracteristicas"]').forEach((checkbox) => {
    checkbox.addEventListener("change", validarGrupoCaracteristicas);
  });

  // Evento para limpiar / cancelar edición
  botonLimpiar.addEventListener("click", () => {
    salirModoEdicion();
  });

  // Evento para enviar el formulario (POST o PUT)
  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!validarFormulario()) return;

    const { image, video, ...datosProducto } = obtenerDatosFormulario();
    botonSubmit.disabled = true;

    try {
      if (productoEditandoId) {
        await actualizarProducto(productoEditandoId, datosProducto, datosProducto, image, video);
      } else {
        await crearProducto(datosProducto, image, video);
      }

      salirModoEdicion();
      if (typeof onGuardado === "function") onGuardado();
    } catch (error) {
      console.error("Error al guardar producto:", error);
      const campoNombre = document.getElementById("nombre");
      mostrarValidacion(campoNombre, error.message);
      campoNombre.focus();
    } finally {
      botonSubmit.disabled = false;
    }
  });

  actualizarContadorNombre();
}