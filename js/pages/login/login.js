import { userSesionActive } from "./sesion.js";
import { iniciarSesion } from "../../services/usuarioService.js";

/* Buttons de formulario de Login */
const formularioLogin = document.getElementById("login-form");

// Solo se activa si el formulario de login existe en la página
if (formularioLogin) {
    // Desactiva la validación del navegador para que se vean los mensajes propios
    formularioLogin.noValidate = true;

    document.querySelector("#login-email").addEventListener("keyup", verificarEmail);
    document.querySelector("#login-password").addEventListener("keyup", verificarPassword);

    formularioLogin.addEventListener("submit", async (event) => {
        event.preventDefault();

        const emailValido = verificarEmail();
        const passwordValido = verificarPassword();

        if (!emailValido || !passwordValido) {
            mostrarAlerta("Completa correctamente los campos.");
            return;
        }

        const credenciales = {
            email: document.getElementById("login-email")
                .value.trim().toLowerCase(),

            password: document.getElementById("login-password").value
        };

        const boton = document.getElementById("btn-submit-login");

        boton.disabled = true;

        try {
            // Verificar credenciales en el backend
            const usuario = await iniciarSesion(credenciales);

            // Guardar sesión
            userSesionActive(usuario);

            // Redirigir al inicio
            window.location.href = "index.html";

        } catch (error) {
            if (error.status === 401) {
                mostrarAlerta("Correo o contraseña incorrectos.");
            } else if (error.status === 400) {
                mostrarAlerta("El correo y la contraseña son obligatorios.");
            } else {
                mostrarAlerta("No fue posible iniciar sesión.");
            }

            console.error("Error de login:", error);

        } finally {
            boton.disabled = false;
        }
    });
}
//Alerta general de logueo
function mostrarAlerta(mensaje) {
    document.querySelector(".alert-login")?.remove();

    const contenedor = document.getElementById("btn-submit-login");

    const alertaError = document.createElement("div");

    alertaError.className = "alert alert-danger text-center alert-login";
    alertaError.textContent = mensaje;

    contenedor.insertAdjacentElement("afterend", alertaError);

    setTimeout(() => {
        alertaError.remove();
    }, 3000);
}

function verificarEmail() {
    let email = document.querySelector("#login-email");
    let evalue = email.value.trim();
    let feedback = document.querySelector("#emailLabel");
    if (evalue != "") {
        // Reglas de validacion
        // expresion regular para correo valido
        const reglas = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (reglas.test(evalue)) {
            if (email.classList[1] === undefined) {
                email.classList.add("is-valid");
                const valid = document.createElement("p");
                valid.textContent = "Campo válido";
                valid.className = "d-inline valid-feedback";
                feedback.append(valid);
            } else {
                let notif = feedback.querySelectorAll("p");
                let textoAlert = notif[1];
                email.classList.replace(email.classList[1], "is-valid");
                textoAlert.textContent = "Campo válido";
                textoAlert.classList.replace(textoAlert.classList[1], "valid-feedback");
            }
            return true;
        } else {
            if (email.classList[1] === undefined) {
                email.classList.add("is-invalid");
                const valid = document.createElement("p");
                valid.textContent = "Campo inválido";
                valid.className = "d-inline invalid-feedback";
                feedback.append(valid);
            } else {
                let notif = feedback.querySelectorAll("p");
                let textoAlert = notif[1];
                email.classList.replace(email.classList[1], "is-invalid");
                textoAlert.textContent = "Formato de correo electronico invalido ";
                textoAlert.classList.replace(textoAlert.classList[1], "invalid-feedback");

            }
            return false;
        }
    } else {
        if (email.classList[1] === undefined) {
            email.classList.add("is-invalid");
            const valid = document.createElement("p");
            valid.textContent = "Campo inválido, es necesario rellenar campo";
            valid.className = "d-inline invalid-feedback";
            feedback.append(valid);
        } else {
            let notif = feedback.querySelectorAll("p");
            let textoAlert = notif[1];
            email.classList.replace(email.classList[1], "is-invalid");
            textoAlert.textContent = "Campo inválido, es necesario rellenar campo";
            textoAlert.classList.replace(textoAlert.classList[1], "invalid-feedback");
        }
        return false;
    }
}

function verificarPassword() {
    let password = document.querySelector("#login-password");
    let pvalue = password.value.trim();
    let feedback = document.querySelector("#passwordLabel");
    // comprobar que el campo no quede vacio
    if (pvalue != "" && pvalue.length >= 8) {
        if (password.classList[1] === undefined) {
            password.classList.add("is-valid");
            const valid = document.createElement("p");
            valid.textContent = "Campo válido";
            valid.className = "d-inline valid-feedback";
            feedback.append(valid);
        } else {
            let notif = feedback.querySelectorAll("p");
            let textoAlert = notif[1];
            password.classList.replace(password.classList[1], "is-valid");
            textoAlert.textContent = "Campo válido";
            textoAlert.classList.replace(textoAlert.classList[1], "valid-feedback");
        }
        return true;

    } else {
        if (password.classList[1] === undefined) {
            password.classList.add("is-invalid");
            const valid = document.createElement("p");
            valid.textContent = "Campo inválido. Es necesario rellenar campo, 8 caracteres mínimo";
            valid.className = "d-inline invalid-feedback";
            feedback.append(valid);
        } else {
            let notif = feedback.querySelectorAll("p");
            let textoAlert = notif[1];
            password.classList.replace(password.classList[1], "is-invalid");
            textoAlert.textContent = "Campo inválido. Es necesario rellenar campo, 8 caracteres mínimo";
            textoAlert.classList.replace(textoAlert.classList[1], "invalid-feedback");
        }
        return false;
    }
}