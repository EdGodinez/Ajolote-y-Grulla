import {
    iniciarValidacionesRegistro,
    validarFormularioRegistro
} from "./validacionesRegistro.js";

import {
    registrarUsuario
} from "../../services/usuarioService.js";

iniciarValidacionesRegistro();

const formulario = document.getElementById("register-form");

if (formulario) {
    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!validarFormularioRegistro()) return;

        const datos = new FormData(formulario);

        const nuevoUsuario = {
            nombre: datos.get("fullname").trim(),
            email: datos.get("email").trim().toLowerCase(),
            password: datos.get("password"),
            direccion: datos.get("direccion")?.trim() || null
        };

        const boton = document.getElementById("btn-submit-register");

        boton.disabled = true;

        formulario.querySelector(".alert-registro")?.remove();

        try {
            // Registrar usuario en el backend
            await registrarUsuario(nuevoUsuario);

            // Limpiar formulario
            formulario.reset();

            formulario.querySelectorAll(".form-control").forEach(campo => {
                campo.classList.remove("is-valid", "is-invalid");
            });

            formulario.querySelectorAll(".registro-feedback").forEach(mensaje => {
                mensaje.remove();
            });

            // Cambiar al formulario de Login
            document.getElementById("btn-toggle-register")?.click();

            // Mostrar Toast de registro exitoso
            const toastElemento = document.getElementById("toast-registro");

            const toast = bootstrap.Toast.getOrCreateInstance(toastElemento, {
                animation: true,
                autohide: true,
                delay: 4000
            });

            toast.show();

        } catch (error) {
            if (error.status === 409) {
                mostrarErrorRegistro(
                    "Este correo electrónico ya está registrado."
                );
            } else {
                mostrarErrorRegistro(
                    "No fue posible completar el registro."
                );
            }

            console.error("Error de registro:", error);

        } finally {
            boton.disabled = false;
        }
    });
}

function mostrarErrorRegistro(mensaje) {
    let alerta = formulario.querySelector(".alert-registro");

    if (!alerta) {
        alerta = document.createElement("div");
        alerta.className = "alert alert-danger text-center alert-registro";

        document.getElementById("btn-submit-register").after(alerta);
    }

    alerta.textContent = mensaje;
}