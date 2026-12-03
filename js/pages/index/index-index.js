import { renderIndexHero } from "./hero.js";
import { renderProducts } from "./products.js";
import { renderPickOfTheMonth } from "./pick.js";
import { renderCategories } from "./categories.js";
import { renderIndexAboutUs } from "./about-us.js";

import { obtenerProductos } from "../../services/productoService.js";

export function renderIndex() {
  obtenerProductos((productos) => {
    // Renderizar seccion del hero de index
    renderIndexHero();

    // Seccion "No sabía que lo necesitaba"
    renderProducts(productos);

    // Seccion del pick del mes
    renderPickOfTheMonth(productos);

    // Seccion de categorias del catalogo
    renderCategories(productos);

    // Renderizamos seccion de About Us
    renderIndexAboutUs();
  });
}
