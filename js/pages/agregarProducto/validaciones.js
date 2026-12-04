// Categorías permitidas
export const CATEGORIAS_VALIDAS = [
    "Plumas y Lapiceros",
    "Accesorios",
    "Cintas Adhesivas",
    "Útiles",
    "Marcadores"
];

const MAX_IMAGEN_MB = 5;
const MAX_VIDEO_MB = 20;

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const TIPOS_VIDEO = ["video/mp4", "video/webm", "video/ogg", "video/quicktime"];

// Validar nombre
export const validarNombre = (valor) => {
    const nombre = valor.trim();

    if (!nombre) {
        return "El nombre es obligatorio.";
    }

    if (nombre.length < 3 || nombre.length > 77) {
        return "El nombre debe tener entre 3 y 77 caracteres.";
    }

    if (!/^[\p{L}]{2}/u.test(nombre)) {
        return "El nombre debe comenzar con al menos dos letras.";
    }

    return null;
};

// Validar marca
export const validarMarca = (valor) => {
    const marca = valor.trim();

    if (!marca) {
        return "La marca es obligatoria.";
    }

    if (marca.length < 2 || marca.length > 50) {
        return "La marca debe tener entre 2 y 50 caracteres.";
    }

    if (!/^[\p{L}\p{N}\s&-]+$/u.test(marca)) {
        return "La marca contiene caracteres no permitidos.";
    }

    return null;
};

// Validar categoría
export const validarCategoria = (valor) => {
    if (!CATEGORIAS_VALIDAS.includes(valor)) {
        return "Selecciona una categoría válida.";
    }

    return null;
};

// Validar características
export const validarCaracteristicas = (valores) => {
    if (!Array.isArray(valores) || valores.length === 0) {
        return "Selecciona al menos una característica.";
    }

    return null;
};

// Validar premio (opcional)
export const validarPremio = (valor) => {
    const premio = valor.trim();

    if (!premio) {
        return null;
    }

    if (premio.length < 5) {
        return "El premio debe tener al menos 5 caracteres.";
    }

    return null;
};

// Validar stock
export const validarStock = (valor) => {
  if (valor === "" || valor === null || valor === undefined) {
    return "El stock es obligatorio.";
  }

  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero < 0) {
    return "Ingresa un número entero mayor o igual a 0.";
  }

  return null;
};

// Validar precio
export const validarPrecio = (valor) => {
    if (String(valor).trim() === "") {
        return "El precio es obligatorio.";
    }

    const precio = Number(valor);

    if (!Number.isFinite(precio) || precio <= 0) {
        return "Ingresa un precio mayor que cero.";
    }

    if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
        return "El precio debe tener máximo dos decimales.";
    }

    return null;
};

// Validar imagen (obligatoria al crear, opcional al editar)
export const validarImagen = (archivo, { esEdicion = false } = {}) => {
  if (!archivo) {
    return esEdicion ? null : "La imagen es obligatoria.";
  }

  if (!TIPOS_IMAGEN.includes(archivo.type)) {
    return "Formato no válido. Usa JPG, PNG, WEBP o GIF.";
  }

  if (archivo.size > MAX_IMAGEN_MB * 1024 * 1024) {
    return `La imagen no debe superar los ${MAX_IMAGEN_MB} MB.`;
  }

  return null;
};

// Validar video (siempre opcional)
export const validarVideo = (archivo) => {
  if (!archivo) {
    return null;
  }

  if (!TIPOS_VIDEO.includes(archivo.type)) {
    return "Formato no válido. Usa MP4, WEBM, OGG o MOV.";
  }

  if (archivo.size > MAX_VIDEO_MB * 1024 * 1024) {
    return `El video no debe superar los ${MAX_VIDEO_MB} MB.`;
  }

  return null;
};

// Validar descripción
export const validarDescripcion = (valor) => {
    const descripcion = valor.trim();

    if (!descripcion) {
        return "La descripción es obligatoria.";
    }

    if (descripcion.length < 10 || descripcion.length > 500) {
        return "La descripción debe tener entre 10 y 500 caracteres.";
    }

    if (!/\p{L}/u.test(descripcion)) {
        return "La descripción debe contener letras.";
    }

    return null;
};

// Validar detalle
export const validarDetalle = (valor) => {
    const detalle = valor.trim();

    if (!detalle) {
        return "El detalle es obligatorio.";
    }

    if (detalle.length < 20 || detalle.length > 800) {
        return "El detalle debe tener entre 20 y 800 caracteres.";
    }

    return null;
};

// Centralizar todas las validaciones
export const validaciones = {
    nombre: validarNombre,
    marca: validarMarca,
    categoria: validarCategoria,
    caracteristicas: validarCaracteristicas,
    award: validarPremio,
    stock: validarStock,
    precio: validarPrecio,
    image: validarImagen,
    video: validarVideo,
    descripcion: validarDescripcion
};