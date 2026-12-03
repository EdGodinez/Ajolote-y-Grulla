import { productos } from "./products.js";
import { formatearPrecio } from "../../utils/formatoPrecio.js";

let dlg;

// Crea el <dialog> del detalle una sola vez; así cualquier página puede abrirlo sin tenerlo en su HTML
function obtenerDialogo() {
  if (dlg) return dlg;

  dlg = document.createElement("dialog");
  dlg.id = "detalle";
  dlg.innerHTML = `
    <button type="button" class="detalle-cerrar btn-close position-absolute top-0 end-0 m-3" aria-label="Cerrar">&times;</button>
    <div id="detalle-contenido" class="p-3"></div>`;

  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest(".detalle-cerrar")) dlg.close();
  });

  document.body.appendChild(dlg);
  return dlg;
}

function abreDetalle(p) {
  if (!p) return;
  const dlg = obtenerDialogo();
  dlg.querySelector("#detalle-contenido").innerHTML = `
    <div class="row g-0 p-4">
      ${p.award?`
      <p class="detalle-premio premio-dorado d-inline-flex align-items-center gap-2 rounded-pill w-auto px-3 py-1 mb-2">
        <i class="bi bi-award-fill"></i>
        <span>${p.award}</span>
      </p>
        `:``}
      <h2>${p.nombre}</h2>
      <div class="col-12 col-md-5 d-flex align-items-center justify-content-center  position-relative">
        <!-- Carrousel  -->
        ${construirCarrousel(p)}
      </div>
      <div class="detalle-texto col-12 col-md-7 pt-3 px-5">
        <p class="detalle-marca text-muted">${p.marca.nombre} </p>
        <span class="etiqueta etiqueta-menta mb-2">${p.categoria.nombre}</span>
        <p class="producto-precio">${formatearPrecio(p.precio)}</p>
        <p class="">${p.descripcion}</p>
        <ul class="d-flex flex-wrap list-unstyled px-0 gap-2">${p.caracteristicas.map((t) => `<li class="etiqueta etiqueta-categoria">${t.nombre}</li>`).join("")}</ul>
        <button type="button" data-id="${p.id}" class="btn-agregar-carrito py-3 mb-1">
          <i class="bi bi-bag-plus" aria-hidden="true"></i>
          Agregar al carrito
        </button>
      </div>
    </div>`;
  dlg.showModal();
}

function construirCarrousel (p) {
  let slides = []

  if(p.image_url?.trim){
    slides.push(`<img src="${p.image_url}" alt="${p.nombre}" onerror="this.remove()" class="d-block w-100 h-100 object-fit-contain">`);
  }

  if(p.video_url?.trim){
    slides.push(`<video 
                src="${p.video_url}" alt="${p.nombre}"
                class="d-block w-100 h-100 object-fit-contain" 
                autoplay muted loop playsinline></video>`);
  }

  if (slides.length === 0) {
    return `
      <div class="d-flex align-items-center justify-content-center text-muted" style="height: 260px;">
        Sin imagen disponible
      </div>
    `;
  }

  return `
    <div class="carousel slide carousel-fade carousel-drop-shrink" id="detailedCarouser">
      <div class="carousel-inner" style="height: 260px;">
        ${slides.map((contenido, i) => `
          <div class="carousel-item h-100 ${i === 0 ? "active" : ""}">
            ${contenido}
          </div>
        `).join("")}
      </div>
      ${slides.length > 1 ? `
        <div class="carousel-indicators position-static mt-3">
          ${slides.map((_, i) => `
            <button type="button" data-bs-target="#detailedCarouser" data-bs-slide-to="${i}"
              class="${i === 0 ? "active" : ""}" ${i === 0 ? 'aria-current="true"' : ""}
              aria-label="Slide ${i + 1}"></button>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

export { abreDetalle };
