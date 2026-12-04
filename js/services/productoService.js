import { apiRequest } from "../config/api.js";


const CACHE_KEY = "ajolote_productos_cache";
const ENDPOINT = "/productos";

/**
 * Renderiza rapido con localStorage y luego sincroniza con la API.
 * onUpdate(productos) se ejecuta cuando llegan datos nuevos o distintos (componente que renderiza productos).
 */
const obtenerProductos = async (onUpdate) => {
  const cacheRaw = localStorage.getItem(CACHE_KEY);
  const cacheData = cacheRaw ? JSON.parse(cacheRaw) : null;

  // 1. Si hay caché, dispara el callback de inmediato
  if (cacheData && typeof onUpdate === "function") {
    try {
      onUpdate(cacheData);
    } catch (err) {
      console.warn("Caché incompatible, actualizando desde la API:", err);
    }
  }

  // 2. Consulta la API para traer lo más reciente
  const res = await apiRequest(ENDPOINT);

  const freshData = await res;
  const freshRaw = JSON.stringify(freshData);

  // 3. Solo actualiza caché y vuelve a disparar el callback si cambió algo
  if (freshRaw !== cacheRaw) {
    localStorage.setItem(CACHE_KEY, freshRaw);
    if (typeof onUpdate === "function") {
      onUpdate(freshData);
    }
  }

  return freshData;
};

/**
 * Agrega el producto a la base de datos
 * productoObj objeto con los campos/columnas que debe llevar el producto
 * imageFile imagen que se subira
 * videoFile video que se subira
 */
const crearProducto = async (productoObj, imageFile, videoFile) => {
  const formData = construirFormData(productoObj, imageFile, videoFile);

  console.log(formData)

  const res = await apiRequest(ENDPOINT, {
    method: "POST",
    body: formData,
  });


  localStorage.removeItem(CACHE_KEY); // Invalida el cache

  return res;
};

/**
 * Edita el producto en la base de datos
 */

const actualizarProducto = async (id, productoObj, imageFile, videoFile) => {
  const formData = construirFormData(productoObj, imageFile, videoFile);

  console.log(productoObj)

  const res = await apiRequest(`${ENDPOINT}/${id}`, {
    method: "PUT",
    body: formData,
  });

  localStorage.removeItem(CACHE_KEY); // Invalida el cache

  return res;
};

/**
 * Elimina el producto en la base de datos
 */
const eliminarProducto = async (id) => {
  const res = await apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
  
  localStorage.removeItem(CACHE_KEY); // Invalida el cache

  return res;
};

/**
 * Crea un formData el cual se pasara a la API
 */
function construirFormData(productoObj, imageFile, videoFile) {
  const formData = new FormData();
  if (productoObj) {
    formData.append(
      "producto",
      new Blob([JSON.stringify(productoObj)], { type: "application/json" }),
    );
  }
  if (imageFile) formData.append("image", imageFile);
  if (videoFile) formData.append("video", videoFile);
  return formData;
}

export { obtenerProductos, crearProducto, actualizarProducto, eliminarProducto }
