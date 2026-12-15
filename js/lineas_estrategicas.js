
import { database } from "./firebase.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";


// =====================================================
// LÍNEAS ESTRATÉGICAS - PRESENTACIÓN GENERAL
// =====================================================

const presentacionLineas = document.getElementById("presentacionLineas");

const presentacionRef = ref(
    database,
    "Lineas Estrategicas/Presentacion"
);

onValue(presentacionRef, (snapshot) => {

    if (snapshot.exists()) {

        presentacionLineas.textContent = snapshot.val();

    } else {

        console.warn("No se encontró la presentación de Líneas Estratégicas.");

    }

}, (error) => {

    console.error("Error al obtener la presentación:", error);

});


// =====================================================
// EDUCACIÓN Y CULTURA - TÍTULO E INTRODUCCIÓN
// =====================================================

const tituloEducacionCultura = document.getElementById("tituloEducacionCultura");
const introEduyCul = document.getElementById("introEduyCul");

const educacionCulturaRef = ref(
    database,
    "Lineas Estrategicas/Educacion Cultura"
);

onValue(educacionCulturaRef, (snapshot) => {

    if (snapshot.exists()) {

        const datos = snapshot.val();

        // Actualizar título de la tarjeta
        if (datos.tituloEducacionCultura) {

            tituloEducacionCultura.textContent =
                datos.tituloEducacionCultura;

        }

        // Actualizar introducción de la tarjeta
        if (datos.introEduyCul) {

            introEduyCul.textContent =
                datos.introEduyCul;

        }

    } else {

        console.warn("No se encontraron datos de Educación y Cultura.");

    }

}, (error) => {

    console.error("Error al obtener Educación y Cultura:", error);

});
