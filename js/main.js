
/* ==========================================
   COMPONENTES GLOBALES
   ========================================== */

import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";

/* ==========================================
   COMPONENTE DE INICIO
   ========================================== */

import { renderIndex } from "./pages/index/index-index.js";

/* ==========================================
   COMPONENTE DE ABOUT
   ========================================== */

import { renderAbout } from "./pages/about/index-about.js";

/* ==========================================
   COMPONENTE DE CONTACT
   ========================================== */

import { renderContact } from "./pages/contact/index-contact.js";

/* ==========================================
   COMPONENTE CATALOGO
   ========================================== */

import { initCatalogo } from "./pages/products/catalogo.js";

/* ==========================================
   COMPONENTES CARRITO
   ========================================== */

import { initCarrito } from "./pages/carrito/carrito.js";
import { initAgregarAlCarrito } from "./components/agregarAlCarrito.js";
import { initContadorCarrito } from "./components/contadorCarrito.js";

/* ==========================================
   COMPONENTES CHECKOUT
   ========================================== */

import { initCheckout } from "./pages/checkout/checkout.js";

/* ==========================================
   INICIALIZACIÓN
   ========================================== */

import { renderChatbot } from "./components/chatbot.js";


// Componentes globales
renderHeader();
renderFooter();
renderChatbot();

// Funcionalidad global del carrito
initAgregarAlCarrito();
initContadorCarrito();


// Componentes exclusivos de index.html
if (document.getElementById("productSection")) {
   renderIndex();
}

// Componentes exclusivos de about.html
if (document.getElementById("about-hero")) {
   renderAbout();
}

// Componentes exclusivos de contact.html
if (document.getElementById("contact")) {
   renderContact();
}

// Componentes exclusivos de products.html
if (document.getElementById("lista-productos")) {
   initCatalogo();
}

// Componentes exclusivos de carrito.html
if (document.getElementById("carrito-page")) {
   initCarrito();
}

// Inicializar página del checkout
if (document.getElementById("checkout-page")) {
    initCheckout();
}