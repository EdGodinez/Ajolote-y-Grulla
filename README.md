# Ajolote y Grulla

E-commerce de papelería japonesa en México.

> **Este es el repositorio del frontend** (HTML, CSS, JavaScript y Bootstrap).
> El backend (API REST con Java, Spring Boot y MySQL) está en su propio repositorio: **[Ajolote-y-Grulla-Backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend)**.

![Estado](https://img.shields.io/badge/estado-en%20desarrollo-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white)

---

## Descripción

**Ajolote y Grulla** es una tienda en línea especializada en papelería japonesa: artículos en tendencia, piezas de diseñadores independientes y productos ganadores de los **Japanese Stationery Awards**.

La papelería japonesa es difícil de conseguir en México: muchas marcas son pequeñas empresas que no exportan, en los grandes marketplaces se pierde entre miles de resultados y comprar en sitios japoneses implica la barrera del idioma. Ajolote y Grulla acerca estos productos con un catálogo curado, fichas que explican qué hace especial a cada artículo y filtros por tipo, funcionalidad y personalidad de diseño.

**Público objetivo:** estudiantes, diseñadores, arquitectos, creadores de contenido, coleccionistas y aficionados al bullet journaling y scrapbooking (principalmente de 15 a 35 años).

Proyecto integrador del curso **Desarrollador Java Full Stack** de Generation México.

### Repositorios del proyecto

| Parte | Repositorio |
|---|---|
| Frontend (este repositorio) | [EdGodinez/Ajolote-y-Grulla](https://github.com/EdGodinez/Ajolote-y-Grulla) |
| Backend | [aalecarvajal/Ajolote-y-Grulla-Backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend) |

---

## Developers

| Integrante | GitHub |
|---|---|
| Aída Alejandra Carvajal Aguado | [@aalecarvajal](https://github.com/aalecarvajal) |
| Alan Jair Cruz Arenas | [@Alan-JC](https://github.com/Alan-JC) |
| Argelia Gómez Melquiades | [@ArgeliaGM](https://github.com/ArgeliaGM) |
| Cristian Ruiz Ortega | [@ruisc021-droid](https://github.com/ruisc021-droid) |
| Eduardo Godinez Santana | [@EdGodinez](https://github.com/EdGodinez) |
| Erick Sebastian Cortes Tovar | [@cbas-o7](https://github.com/cbas-o7) |
| Kevin Adair Martinez Yañez | [@KevinMartinezY](https://github.com/KevinMartinezY) |
| Luis Enrique Jimenez Bernal | [@Don-kikin](https://github.com/Don-kikin) |
| Mariana Arleth Aquino Alarcón | [@marianaaquinoalarcon](https://github.com/marianaaquinoalarcon) |

---

## Tecnologías

| Frontend | Backend | Base de datos | Control de versiones | Herramientas |
|---|---|---|---|---|
| HTML5 | Java 21 | MySQL | Git | Visual Studio Code |
| CSS3 | Spring Boot | MySQL Workbench | GitHub | IntelliJ IDEA |
| JavaScript (ES Modules) | Spring Data JPA | | GitHub Projects | Postman |
| Bootstrap 5.3 | Spring Security Crypto | | | Figma / Canva |
| Bootstrap Icons · Boxicons | Cloudinary (imágenes) | | | Trello / Jira |
| Formspree (contacto) | Gradle | | | |

---

## Componentes

El sitio está construido con **componentes reutilizables en JavaScript**: cada uno es una función `render...()` o `init...()` que inserta su HTML en un contenedor de la página o le agrega su comportamiento. Así, el encabezado, el pie de página y el chatbot se escriben una sola vez y se usan en todas las páginas.

### Componentes globales

| Componente | Archivo | Contenido |
|---|---|---|
| Encabezado (navbar) | `js/components/header.js` | Logo, buscador, enlaces de navegación con la página activa resaltada, acceso a inicio de sesión y carrito, y menú *offcanvas* en móvil |
| Pie de página | `js/components/footer.js` | Logo, redes sociales y enlaces de navegación |
| Chatbot | `js/components/chatbot.js` | Ventana de chat flotante conectada al backend; conserva la conversación mientras la pestaña está abierta |
| Agregar al carrito | `js/components/agregarAlCarrito.js` | Comportamiento de los botones "Agregar al carrito" de las tarjetas de producto |
| Contador del carrito | `js/components/contadorCarrito.js` | Número de artículos que se muestra en el ícono del carrito |
| Notificaciones del carrito | `js/components/notificacionesCarrito.js` | Avisos breves al agregar productos o cuando ocurre un error |
| Detalle de producto | `js/pages/products/productoDetalle.js` | Ventana (`<dialog>`) con la ficha del producto; se usa en Inicio y en el Catálogo |

### Componentes por página

| Página | Componentes |
|---|---|
| Inicio | Hero, categorías, productos destacados, producto del mes y sección "Sobre nosotros" |
| Catálogo | Buscador, filtros por categoría y características, tarjeta de producto y detalle de producto |
| Nosotros | Hero, carrusel, sección de equipo y tarjetas de presentación de integrantes |
| Contacto | Información de contacto y formulario |
| Carrito | Lista de productos, controles de cantidad y resumen del pedido |
| Checkout | Datos del comprador, resumen de la compra, formulario de pago y confirmación |
| Iniciar sesión | Formulario de inicio de sesión y formulario de registro, con cambio entre ambos en móvil |
| Recuperar contraseña | Formulario para solicitar el correo de recuperación y formulario de nueva contraseña |
| Agregar producto | Formulario de alta de productos con validaciones |
| Quiz | Preguntas para descubrir si eres Ajolote o Grulla, con resultado y animación de confeti |

---

## Características

### Disponibles

- Diseño **responsivo** con Bootstrap 5 (escritorio, tablet y móvil).
- Encabezado, pie de página y chatbot reutilizables en todo el sitio.
- Página de inicio con hero, categorías, productos destacados y producto del mes.
- **Catálogo** con los productos obtenidos desde la API del backend. Se guarda una copia en `localStorage` para mostrar los productos de inmediato mientras se actualizan.
- **Búsqueda** por nombre y **filtros** por categoría y por características dentro del catálogo. También se puede llegar al catálogo ya filtrado desde las categorías de la página de inicio.
- **Detalle de producto** en una ventana emergente, con precio, descripción y distintivo de premio cuando aplica.
- **Carrito de compras** conectado al backend: agregar productos, cambiar cantidades, eliminar artículos y ver el total, con contador en el encabezado y notificaciones.
- **Checkout** con datos del comprador, resumen del pedido y formulario de pago con validaciones y formato automático de tarjeta, vencimiento y CVV. El pago es **simulado**; al confirmarlo se muestra el resumen de la compra y se vacía el carrito.
- **Inicio de sesión y registro** con validaciones en tiempo real. La sesión se guarda en `sessionStorage` y se puede cerrar.
- **Recuperación de contraseña** por correo y formulario para definir una contraseña nueva.
- **Chatbot** que responde preguntas sobre la tienda a través del backend.
- **Quiz** "¿Eres Ajolote o Grulla?".
- Página **Nosotros** con historia, carrusel y tarjetas del equipo (enlaces a GitHub y LinkedIn).
- **Formulario de contacto** mediante Formspree, con mensajes de éxito o error.
- Formulario para **agregar productos** con validaciones (por ahora se guardan en `localStorage`).
- Enlaces a redes sociales: Facebook, Instagram, TikTok y X.

### Próximamente

- Buscador del encabezado funcionando en todas las páginas.
- Inicio de sesión validado contra el backend y carrito ligado al usuario que inició sesión (por ahora se usa un usuario de prueba).
- Registro de pedidos en el backend al finalizar la compra.
- Sección "Mi cuenta" con historial de pedidos.
- Calificaciones con estrellas y reseñas.
- Panel de administración (productos, pedidos, usuarios y reseñas).

---

## Estructura del proyecto

```
Ajolote-y-Grulla/
├── index.html                  # Inicio
├── products.html               # Catálogo y detalle de producto
├── about.html                  # Nosotros
├── contact.html                # Contacto
├── carrito.html                # Carrito de compras
├── checkout.html               # Finalizar compra
├── login.html                  # Inicio de sesión y registro
├── registro.html               # Registro de usuario
├── recoveryPassword.html       # Recuperar contraseña
├── cambiarPassword.html        # Nueva contraseña
├── agregarProducto.html        # Formulario para agregar productos
├── quiz.html                   # Quiz "¿Eres Ajolote o Grulla?"
│
├── assets/                     # Imágenes y videos del sitio
│   ├── logos/
│   ├── productos/
│   ├── team-photos/
│   ├── about-hero/
│   ├── about-carrusel/
│   ├── footer/
│   ├── images/
│   └── videos_axo/             # Videos de la mascota
│
├── css/
│   ├── style.css               # Estilos globales: paleta, tipografía y clases base
│   ├── quiz.css                # Estilos del quiz
│   ├── components/             # Estilos de componentes reutilizables
│   │   ├── header/
│   │   ├── footer/
│   │   ├── chatbot/
│   │   └── detalle-producto/
│   └── pages/                  # Estilos específicos de cada página
│       ├── home/
│       ├── products/
│       ├── about/
│       ├── contact/
│       ├── carrito/
│       ├── checkout/
│       ├── login/
│       └── agregarProducto/
│
├── js/
│   ├── main.js                 # Punto de entrada: renderiza componentes según la página
│   ├── quiz.js                 # Lógica del quiz
│   ├── config/
│   │   └── api.js              # URL base del backend y función apiRequest()
│   ├── services/               # Comunicación con la API REST
│   │   ├── apiConfig.js
│   │   ├── productoService.js
│   │   ├── carritoService.js
│   │   └── usuarioService.js
│   ├── utils/
│   │   └── formatoPrecio.js    # Formato de precios en pesos mexicanos
│   ├── components/             # Componentes globales
│   │   ├── header.js
│   │   ├── footer.js
│   │   ├── chatbot.js
│   │   ├── agregarAlCarrito.js
│   │   ├── contadorCarrito.js
│   │   └── notificacionesCarrito.js
│   └── pages/                  # Lógica y componentes de cada página
│       ├── index/
│       ├── products/           # catalogo.js (render y filtros) y productoDetalle.js
│       ├── about/
│       ├── contact/
│       ├── carrito/
│       ├── checkout/           # Render del resumen y validaciones de pago
│       ├── login/              # Inicio de sesión, registro y manejo de sesión
│       ├── recovery-password/
│       └── agregarProducto/
│
├── DB/                         # Scripts SQL (create.sql, insert.sql) y diagrama de MySQL Workbench
├── postman/ · .postman/        # Configuración del workspace de Postman
├── .gitignore
└── README.md
```

**¿Cómo se conectan las piezas?** Cada página HTML carga Bootstrap, `css/style.css`, su hoja de estilos propia y `js/main.js`. `main.js` siempre dibuja el encabezado, el pie de página y el chatbot, activa el contador del carrito y después revisa qué contenedor existe en la página (por ejemplo `#lista-productos` o `#carrito-page`) para decidir qué componentes de página renderizar. Las páginas de inicio de sesión, registro, recuperación de contraseña y el quiz cargan además su propio script.

Los datos (productos, carrito y usuarios) se obtienen del backend a través de los archivos de `js/services/`, que usan la URL base definida en `js/config/api.js` (`http://localhost:8080/api`).

### Backend

La estructura del proyecto Spring Boot (entidades, repositorios, servicios y controladores) y el modelo de la base de datos MySQL viven en el [repositorio del backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend). En este repositorio, la carpeta `DB/` guarda los scripts `create.sql` e `insert.sql` y el diagrama de la base de datos.

---

## Instalación

### Requisitos

- [Git](https://git-scm.com/)
- Un navegador actualizado (Chrome, Firefox, Safari o Edge)
- [Visual Studio Code](https://code.visualstudio.com/) con la extensión **Live Server** (recomendado)
- El [backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend) corriendo en `http://localhost:8080` para que funcionen el catálogo, el carrito, el checkout y el chatbot

### Pasos (frontend)

1. Clona el repositorio:
   ```bash
   git clone https://github.com/EdGodinez/Ajolote-y-Grulla.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd Ajolote-y-Grulla
   ```
3. Ábrela en Visual Studio Code:
   ```bash
   code .
   ```
4. Da clic derecho sobre `index.html` → **Open with Live Server**.

> **Importante:** el proyecto usa módulos de JavaScript (`type="module"`), que el navegador bloquea si abres el HTML con doble clic (`file://`). Por eso hay que abrirlo con un servidor local como Live Server.

Bootstrap, Bootstrap Icons y Boxicons se cargan desde CDN, así que no hay que instalar dependencias.

### Backend y base de datos

Para levantar la API (JDK 21, Gradle y MySQL) consulta el [repositorio del backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend). La URL base que usa el frontend está en `js/config/api.js`; si el backend corre en otra dirección, solo hay que cambiarla ahí.

---

## Uso

1. Navega desde el encabezado entre **Inicio**, **Catálogo**, **Nosotros** y **Contacto**.
2. En el **Catálogo**, escribe en el buscador o usa los botones de filtro para ver productos por categoría o característica; el botón **Todos** reinicia el filtro. Da clic en un producto para ver su detalle.
3. Agrega productos al **carrito** desde sus tarjetas, ajusta las cantidades en `carrito.html` y continúa al **checkout** para simular el pago.
4. Con el botón **Iniciar sesión** del encabezado entra a la página de acceso, donde también puedes registrarte o recuperar tu contraseña.
5. Abre el **chatbot** desde el botón flotante para hacer preguntas sobre la tienda.
6. En **Contacto**, llena el formulario y envíalo; verás un mensaje de confirmación.
7. Para registrar un producto nuevo, entra a `agregarProducto.html` desde el botón del catálogo y completa el formulario.
8. Para hacer el quiz, abre `quiz.html`.

### Endpoints que usa el frontend

| Archivo | Endpoint | Uso |
|---|---|---|
| `js/services/productoService.js` | `/api/productos` | Consultar, crear, actualizar y eliminar productos |
| `js/services/carritoService.js` | `/api/carrito` | Consultar el carrito, agregar, actualizar cantidades, eliminar, vaciar y obtener el total |
| `js/services/usuarioService.js` | `/api/usuarios` | Consultar los datos del comprador |
| `js/components/chatbot.js` | `/api/chat` | Enviar mensajes al chatbot |

La documentación completa de la API está en el [repositorio del backend](https://github.com/aalecarvajal/Ajolote-y-Grulla-Backend).

---

## Flujo de trabajo con Git

- `main`: versión estable del proyecto.
- `develop`: rama de integración donde se juntan las funcionalidades.
- `feature/nombre`: nuevas funcionalidades.
- `fix/nombre`: correcciones.
- `style/nombre`: cambios de diseño.

Cada integrante trabaja en su rama y abre un *pull request* hacia `develop`.
