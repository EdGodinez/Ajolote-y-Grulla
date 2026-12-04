
import { formatearPrecio } from "../../utils/formatoPrecio.js";
import { obtenerProductos, eliminarProducto } from "../../services/productoService.js";
import { initFormularioProducto, cargarProductoParaEditar } from "./agregarProducto.js";

let listaProductos = [];


const renderForm = () => {
  return `
   <p class="d-inline-flex gap-1">
      <button class="btn btn-agregar-carrito" type="button" data-bs-toggle="collapse" data-bs-target="#collapseForm" aria-expanded="false" aria-controls="collapseForm">
         Agregar Producto
      </button>
   </p>
   
   <div class="collapse" id="collapseForm">
      <form id="form-agregar-producto" class="card card-body mb-4" novalidate>
          <div class="row g-3">

              <!-- Nombre -->
              <div class="col-md-6">
                  <label for="nombre" class="form-label">Nombre</label>
                  <input
                      type="text"
                      class="form-control"
                      id="nombre"
                      name="nombre"
                      maxlength="77"
                      aria-describedby="error-nombre"
                      required
                  >
                  <div id="error-nombre" class="invalid-feedback"></div>
                  <div class="d-flex justify-content-end mt-1">
                      <small id="contadorName" class="text-muted">0/77</small>
                  </div>
              </div>

              <!-- Marca -->
              <div class="col-md-6">
                  <label for="marca" class="form-label">Marca</label>
                  <input
                      type="text"
                      class="form-control"
                      id="marca"
                      name="marca"
                      maxlength="50"
                      aria-describedby="error-marca"
                      required
                  >
                  <div id="error-marca" class="invalid-feedback"></div>
              </div>

              <!-- Categoría -->
              <div class="col-md-6">
                  <label for="categoria" class="form-label">Categoría</label>
                  <select
                      class="form-select"
                      id="categoria"
                      name="categoria"
                      aria-describedby="error-categoria"
                      required
                  >
                      <option value="">Selecciona una categoría</option>
                      <option value="Plumas y Lapiceros">Plumas y Lapiceros</option>
                      <option value="Accesorios">Accesorios</option>
                      <option value="Cintas Adhesivas">Cintas Adhesivas</option>
                      <option value="Útiles">Útiles</option>
                      <option value="Marcadores">Marcadores</option>
                  </select>
                  <div id="error-categoria" class="invalid-feedback"></div>
              </div>

              <!-- Características -->
              <div class="col-md-6">
                  <label class="form-label">Características</label>
                  <div id="caracteristicas">
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Aesthetic" id="aesthetic" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="aesthetic">Aesthetic</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Creativo" id="creativo" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="creativo">Creativo</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Diseño inteligente" id="diseno-inteligente" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="diseno-inteligente">Diseño inteligente</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Diseño minimalista" id="diseno-minimalista" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="diseno-minimalista">Diseño minimalista</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Divertido" id="divertido" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="divertido">Divertido</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Elegante" id="elegante" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="elegante">Elegante</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Ergonómico" id="ergonomico" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="ergonomico">Ergonómico</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Innovador" id="innovador" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="innovador">Innovador</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Multifuncional" id="multifuncional" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="multifuncional">Multifuncional</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="No sabía que lo necesitaba" id="no-sabiia" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="no-sabiia">No sabía que lo necesitaba</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Original" id="original" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="original">Original</label>
                      </div>
                      <div class="form-check">
                          <input class="form-check-input" type="checkbox" name="caracteristicas" value="Practico" id="practico" aria-describedby="error-caracteristicas">
                          <label class="form-check-label" for="practico">Practico</label>
                      </div>
                  </div>
                  <div id="error-caracteristicas" class="text-danger small mt-2" role="alert" hidden></div>
              </div>

              <!-- Premio -->
              <div class="col-md-6">
                  <label for="award" class="form-label">Premio (opcional)</label>
                  <input type="text" class="form-control" id="award" name="award" aria-describedby="error-award">
                  <div id="error-award" class="invalid-feedback"></div>
              </div>

              <!-- Precio -->
              <div class="col-md-3">
                  <label for="precio" class="form-label">Precio</label>
                  <input type="number" class="form-control" id="precio" name="precio" min="0.01" step="0.01" aria-describedby="error-precio" required>
                  <div id="error-precio" class="invalid-feedback"></div>
              </div>

              <!-- Stock -->
              <div class="col-md-3">
                  <label for="stock" class="form-label">Stock</label>
                  <input
                  type="number"
                  class="form-control"
                  id="stock"
                  name="stock"
                  min="0"
                  step="1"
                  aria-describedby="error-stock"
                  required
                >
              <div id="error-stock" class="invalid-feedback"></div>
              </div>

              <!-- Imagen -->
              <div class="col-md-6">
                  <label for="image" class="form-label">Imagen</label>
                  <input type="file" class="form-control" id="image" name="image" accept="image/*" aria-describedby="error-image">
                  <div id="error-image" class="invalid-feedback"></div>
              </div>

              <!-- Video -->
              <div class="col-md-6">
                  <label for="video" class="form-label">Video</label>
                  <input type="file" class="form-control" id="video" name="video" accept="video/*" aria-describedby="error-video">
                  <div id="error-video" class="invalid-feedback"></div>
              </div>

              <!-- Descripción -->
              <div class="col-12">
                  <label for="descripcion" class="form-label">Descripción</label>
                  <textarea class="form-control" id="descripcion" name="descripcion" rows="2" maxlength="500" aria-describedby="error-descripcion" required></textarea>
                  <div id="error-descripcion" class="invalid-feedback"></div>
              </div>

              <!-- Botones -->
              <div class="col-12">
                  <button type="button" class="btn btn-secondary mt-3" id="btn-limpiarFormulario">
                      Limpiar
                  </button>
                  <button type="submit" class="btn btn-primary contact-button mt-3" id="btn-agregar-producto">
                      Agregar producto
                  </button>
              </div>

          </div>
      </form>
   </div>
  `;
};

const pillsCaracteristicas = (producto) => 
  producto.caracteristicas?.length
  ? producto.caracteristicas
      .map(
        (c) =>
          `<span class="badge rounded-pill pill-caracteristica">${c.nombre ?? c}</span>`
      )
      .join("")
  : `<span class="text-muted small">Sin características</span>`; 


const renderProductos = (productos) => {
  const items = productos.map(
    (p) => `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseProducto${p.id}"
            aria-expanded="false"
            aria-controls="collapseProducto${p.id}"
          >
            <div class="row w-100 me-3 align-items-center g-2">
              <div class="col-12 col-md-5 fw-bold text-truncate">
                ${p.nombre}
              </div>
              <div class="col-6 col-md-3 text-muted small">
                ${p.categoria?.nombre ?? ""}
              </div>
              <div class="col-3 col-md-2 fw-semibold">$${formatearPrecio(p.precio)}</div>
              <div class="col-3 col-md-2 text-md-end">
                <span class="badge rounded-pill text-bg-light border text-dark">
                  Stock: ${p.stock}
                </span>
              </div>
            </div>
          </button>
        </h2>

        <div
          id="collapseProducto${p.id}"
          class="accordion-collapse collapse"
          data-bs-parent="#accordionCrudProducto"
        >
          <div class="accordion-body">
            <div class="row g-3">
              <div class="col-12 col-md-3 d-flex align-items-center justify-content-center">
                <img
                  src="${p.image_url}"
                  alt="${p.nombre}"
                  onerror="this.remove()"
                  class="img-fluid rounded object-fit-contain"
                  style="max-height: 150px"
                />
              </div>

              <div class="col-12 col-md-9 d-flex flex-column">
                <span class="text-uppercase small fw-semibold text-muted mb-1">
                  ${p.marca?.nombre ?? ""}
                </span>
                <p class="m-0 text-body-secondary">
                  ${p.descripcion}
                </p>

                <div class="d-flex flex-wrap gap-2 mt-2">${pillsCaracteristicas(p)}</div>

                <div class="d-flex justify-content-end gap-2 mt-auto pt-3">
                  <button
                    type="button"
                    class="btn btn-sm btn-primary px-3 btn-editar-producto"
                    data-id="${p.id}"
                  >
                    <i class="bi bi-pencil me-1" aria-hidden="true"></i>Editar
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-danger px-3 btn-borrar-producto"
                    data-id="${p.id}"
                  >
                    <i class="bi bi-trash me-1" aria-hidden="true"></i>Borrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  );

  return `
    <div class="accordion" id="accordionCrudProducto">
      ${items.join("")}
    </div>
  `;
};

const recargarLista = () => {
  const collapsedProds = document.getElementById("collapsedProductos");
  if (!collapsedProds) return;

  obtenerProductos((productos) => {
    listaProductos = productos;
    collapsedProds.innerHTML = renderProductos(productos);
  });
};

function renderAgregarProducto() {
  const root = document.getElementById("form-crud-producto");
  if (!root) return;

  root.innerHTML = `
    ${renderForm()}
    <div id="collapsedProductos"></div>
  `;

  initFormularioProducto({ onGuardado: recargarLista });

  const collapsedProds = document.getElementById("collapsedProductos");

  collapsedProds.addEventListener("click", async (e) => {
    const btnEditar = e.target.closest(".btn-editar-producto");
    const btnBorrar = e.target.closest(".btn-borrar-producto");

    if (btnEditar) {
      const id = Number(btnEditar.dataset.id);
      const producto = listaProductos.find((p) => p.id === id);
      if (producto) cargarProductoParaEditar(producto);
    }

    if (btnBorrar) {
      const id = Number(btnBorrar.dataset.id);
      if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
      await eliminarProducto(id);
      recargarLista();
    }
  });

  recargarLista();
}
renderAgregarProducto();
