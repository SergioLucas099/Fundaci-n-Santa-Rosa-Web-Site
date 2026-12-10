
import { database } from "./firebase.js";

import {
    ref,
    push,
    set
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";


// Elementos del formulario
const formularioOpinion = document.getElementById("formOpinion");
const mensajeExito = document.getElementById("opinionExito");
const mensajeEstado = document.getElementById("estadoOpinion");
const botonEnviar = document.getElementById("btnEnviarOpinion");
const botonCerrarExito = document.getElementById("cerrarOpinionExito");


// Validar que los elementos existan
if (!formularioOpinion || !mensajeExito || !mensajeEstado || !botonEnviar) {
    console.error("No se encontraron todos los elementos del formulario Opinión.");
} else {

    // Enviar formulario
    formularioOpinion.addEventListener("submit", async (event) => {

        event.preventDefault();

        // Obtener valores
        const nombreCompleto = document
            .getElementById("nombreCompleto")
            .value.trim();

        const correoElectronico = document
            .getElementById("correoElectronico")
            .value.trim();

        const telefonoContacto = document
            .getElementById("telefonoContacto")
            .value.trim();

        const asunto = document
            .getElementById("asuntoOpinion")
            .value.trim();

        const mensaje = document
            .getElementById("mensajeOpinion")
            .value.trim();

        const autorizacionDatos = document
            .getElementById("autorizacionDatos")
            .checked;


        // Limpiar mensajes anteriores
        mensajeEstado.textContent = "";
        mensajeEstado.hidden = true;


        // Validar campos
        if (
            !nombreCompleto ||
            !correoElectronico ||
            !telefonoContacto ||
            !asunto ||
            !mensaje
        ) {
            mensajeEstado.textContent =
                "Por favor, completa todos los campos del formulario.";

            mensajeEstado.hidden = false;
            return;
        }


        // Validar autorización de datos
        if (!autorizacionDatos) {

            mensajeEstado.textContent =
                "Debes autorizar el tratamiento de tus datos personales para continuar.";

            mensajeEstado.hidden = false;
            return;
        }


        try {

            // Deshabilitar botón mientras se envía
            botonEnviar.disabled = true;
            botonEnviar.textContent = "Enviando...";


            // Referencia a la categoría seleccionada
            const referenciaOpinion = ref(
                database,
                `Opinión/${asunto}`
            );


            // Generar identificador único
            const nuevaOpinion = push(referenciaOpinion);

            const idOpinion = nuevaOpinion.key;


            // Información que se almacenará en Firebase
            const datosOpinion = {

                ID: idOpinion,

                nombreCompleto: nombreCompleto,

                correoElectronico: correoElectronico,

                telefonoContacto: telefonoContacto,

                Asunto: asunto,

                Mensaje: mensaje,

                autorizacionDatos: true,

                fechaRegistro: new Date().toISOString()

            };


            // Guardar información en Firebase
            await set(nuevaOpinion, datosOpinion);


            // Limpiar formulario
            formularioOpinion.reset();


            // Mostrar confirmación debajo del botón
            mensajeExito.hidden = false;

            mensajeEstado.hidden = true;


        } catch (error) {

            console.error("Error al enviar la opinión:", error);

            mensajeEstado.textContent =
                "No fue posible enviar tu mensaje. Por favor, inténtalo nuevamente.";

            mensajeEstado.hidden = false;


        } finally {

            // Restaurar botón
            botonEnviar.disabled = false;
            botonEnviar.textContent = "Enviar Mensaje";

        }

    });

    // Cerrar mensaje de confirmación
    botonCerrarExito.addEventListener("click", () => {
        mensajeExito.hidden = true;
    });

}