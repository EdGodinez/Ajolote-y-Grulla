// Guardar sesión del usuario
export function userSesionActive(usuario) {
    const user = {
        id: usuario.id,
        fullname: usuario.nombre,
        email: usuario.email,
        direccion: usuario.direccion,
        rol: usuario.rol
    };

    sessionStorage.setItem("sesionActiva", JSON.stringify(user));
}

// Consultar sesión activa
export function consultSesionActive() {
    const userGuardado = sessionStorage.getItem("sesionActiva");

    return userGuardado ? JSON.parse(userGuardado) : null;
}

// Cerrar sesión
export function logout() {
    sessionStorage.removeItem("sesionActiva");
    window.location.href = "index.html";
}

// Obtener ID del usuario con sesión activa
export function obtenerUsuarioId() {
    const usuario = consultSesionActive();
    const id = usuario?.id;

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

// Solicitar inicio de sesión
export function requerirSesion() {
    const usuarioId = obtenerUsuarioId();

    if (usuarioId === null) {
        window.location.href = "./login.html";
    }

    return usuarioId;
}