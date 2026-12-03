import { renderSectionHeader } from "./section-header.js";

const CARD_COLORS = [
  "bg-cat-red",
  "bg-cat-purple",
  "bg-cat-green",
  "bg-cat-pink",
  "bg-cat-navy",
];

const KANJI_POOL = ["筆", "飾", "貼", "具", "印", "紙", "文", "書", "画", "彩", "記", "学"];


function renderCategoryCard({ titulo, kanji, color }) {
  return `
    <div class="col">
      <a href="./products.html?categoria=${encodeURIComponent(titulo)}" class="d-flex flex-column h-100 shadow-sm p-4 ${color} position-relative categorie-card">
        <span class="fw-bolder fs-1 position-absolute top-0 end-0 pe-4 pt-2 opacity-50" aria-hidden="true">${kanji}</span>
        <div class="text-start mt-5">
          <h3 class="fw-bold">${titulo}</h3>
        </div>
        <div class="d-flex justify-content-end mt-auto">
          <i class="bi bi-arrow-up-right fs-4" aria-hidden="true"></i>
        </div>
      </a>
    </div>`;
}

/**
 * Renderiza la sección de categorías del catálogo en la página de inicio.
 *
 * @export
 * @returns {void} No retorna ningún valor.
 */
export function renderCategories(productos) {
  const categoriesElement = document.getElementById("categories");
  if (!categoriesElement) return;

  let categories = [];

  let productsCategories = [...new Set(productos.map((p) => p.categoria?.nombre))];
  

  // Mezclar el arreglo (Fisher-Yates) para aleatoriedad 
  for (let i = productsCategories.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [productsCategories[i], productsCategories[j]] = [productsCategories[j], productsCategories[i]];
  }

  const randomCategories = productsCategories.slice(0, 5);

  randomCategories.map((_,i) => (categories.push({titulo: randomCategories[i], kanji: KANJI_POOL[i], color: CARD_COLORS[i]})))
  
  categoriesElement.innerHTML = `
    ${renderSectionHeader({
      eyebrow: "JUSTO LO QUE BUSCABAS",
      title: "Visita nuestro catálogo",
      link: { label: "Ver catálogo completo", href: "./products.html" },
    })}
    <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-4">
      ${categories.map(renderCategoryCard).join("")}
    </div>`;
}
