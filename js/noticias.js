
import { database } from "./firebase.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";


// ============================================
// ELEMENTOS DEL DOM
// ============================================

const contenedorNoticias = document.getElementById("noticiasFirebase");

const menuActualidad = document.getElementById("actualidadMenu");

const btnTodasNoticias = document.getElementById("btnTodasNoticias");


// ============================================
// CONFIGURACIÓN INICIAL
// ============================================

let cancelarLectura = null;


// ============================================
// CARGAR PUBLICACIONES DESDE FIREBASE
// ============================================

function cargarPublicaciones(nombreRama, paginaLista) {

    // Cancelar la lectura anterior
    if (cancelarLectura) {

        cancelarLectura();

        cancelarLectura = null;

    }

    // Actualizar enlace de publicaciones completas
    btnTodasNoticias.href = `ventanas/${paginaLista}`;

    // Limpiar contenido anterior
    contenedorNoticias.innerHTML = "";

    const publicacionesRef = ref(database, nombreRama);

    cancelarLectura = onValue(publicacionesRef, (snapshot) => {

        const datos = snapshot.val();

        console.log(`Publicaciones obtenidas de ${nombreRama}:`, datos);

        // Verificar si existen publicaciones
        if (!datos) {

            contenedorNoticias.innerHTML = `
                <p class="sin-noticias">
                    No hay publicaciones disponibles por el momento.
                </p>
            `;

            return;

        }

        // Convertir los registros en un arreglo
        const publicaciones = Object.entries(datos).map(([clave, valor]) => ({
            ...valor,
            Id: valor.Id || clave
        }));

        // Ordenar de la más reciente a la más antigua
        publicaciones.sort((a, b) => {

            return convertirFecha(b.Fecha) - convertirFecha(a.Fecha);

        });

        // Obtener las cuatro publicaciones más recientes
        const publicacionesRecientes = publicaciones.slice(0, 4);

        // Limpiar contenedor
        contenedorNoticias.innerHTML = "";

        // Crear tarjetas
        publicacionesRecientes.forEach((publicacion) => {

            crearTarjetaNoticia(publicacion, nombreRama);

        });

    }, (error) => {

        console.error("Error al obtener publicaciones:", error);

        contenedorNoticias.innerHTML = `
            <p class="sin-noticias">
                No fue posible cargar las publicaciones.
            </p>
        `;

    });

}


// ============================================
// CREAR TARJETA DE PUBLICACIÓN
// ============================================


function crearTarjetaNoticia(publicacion, nombreRama) {

    const tarjeta = document.createElement("article");

    tarjeta.classList.add("noticia-card");

    // Imagen de portada
    const imagen = document.createElement("img");

    imagen.src = publicacion.Portada || "";

    imagen.alt = publicacion.Encabezado || "Publicación";

    imagen.classList.add("noticia-portada");


    // Contenedor del contenido
    const contenido = document.createElement("div");

    contenido.classList.add("noticia-contenido");


    // Encabezado
    const encabezado = document.createElement("h3");

    encabezado.classList.add("noticia-encabezado");

    encabezado.textContent = publicacion.Encabezado || "Sin título";


    // Fecha de publicación
    const fecha = document.createElement("div");

    fecha.classList.add("noticia-fecha");

    fecha.textContent = publicacion.Fecha || "";


    // Enunciado
    const enunciado = document.createElement("p");

    enunciado.classList.add("noticia-enunciado");

    enunciado.textContent = publicacion.Enunciado || "";


    // Enlace para leer más
    const enlace = document.createElement("a");

    enlace.href = "#";

    enlace.classList.add("noticia-leer-mas");

    enlace.dataset.id = publicacion.Id;

    enlace.dataset.seccion = nombreRama;

    enlace.textContent = "Leer más →";


    // Construir tarjeta
    contenido.appendChild(encabezado);

    contenido.appendChild(fecha);

    contenido.appendChild(enunciado);

    contenido.appendChild(enlace);

    tarjeta.appendChild(imagen);

    tarjeta.appendChild(contenido);

    contenedorNoticias.appendChild(tarjeta);

}



// ============================================
// CONVERTIR FECHA
// ============================================

function convertirFecha(fechaTexto) {

    if (!fechaTexto) return 0;

    try {

        const partes = fechaTexto.split(" ");

        const fecha = partes[0];

        const hora = partes[1];

        const periodo = partes[2].toLowerCase();

        const [dia, mes, anio] = fecha.split("/");

        let [horas, minutos] = hora.split(":");

        horas = parseInt(horas);

        minutos = parseInt(minutos);

        // Convertir PM
        if (periodo.includes("p") && horas !== 12) {

            horas += 12;

        }

        // Convertir 12 AM
        if (periodo.includes("a") && horas === 12) {

            horas = 0;

        }

        return new Date(
            parseInt(anio),
            parseInt(mes) - 1,
            parseInt(dia),
            horas,
            minutos
        ).getTime();

    } catch (error) {

        console.error("Error al convertir fecha:", fechaTexto);

        return 0;

    }

}


// ============================================
// CAMBIAR ENTRE SECCIONES
// ============================================

menuActualidad.addEventListener("click", (event) => {

    const boton = event.target.closest(".actualidad-tab");

    if (!boton) return;

    // Quitar selección anterior
    document.querySelectorAll(".actualidad-tab").forEach((tab) => {

        tab.classList.remove("activo");

    });

    // Activar opción seleccionada
    boton.classList.add("activo");

    // Obtener información de la sección
    const nombreRama = boton.dataset.seccion;

    const paginaLista = boton.dataset.lista;

    // Cambiar publicaciones
    cargarPublicaciones(nombreRama, paginaLista);

});


// ============================================
// ABRIR PUBLICACIÓN COMPLETA
// ============================================


contenedorNoticias.addEventListener("click", (event) => {

    const enlace = event.target.closest(".noticia-leer-mas");

    if (!enlace) return;

    event.preventDefault();

    const idPublicacion = enlace.dataset.id;

    const seccion = enlace.dataset.seccion;

    if (!idPublicacion) {

        console.error("No se encontró el ID de la publicación.");

        return;

    }

    // Determinar la página correspondiente
    let paginaDestino;

    switch (seccion) {

        case "Noticias":

            paginaDestino = "noticia_completa.html";

            break;

        case "AudioVisual":

            paginaDestino = "audiovisual_completa.html";

            break;

        case "Magazin":

            paginaDestino = "magazin_completa.html";

            break;

        case "Podcast":

            paginaDestino = "podcast_completa.html";

            break;

        default:

            console.error("Sección desconocida:", seccion);

            return;

    }

    // Abrir publicación completa
    window.location.href =
        `ventanas/${paginaDestino}?id=${encodeURIComponent(idPublicacion)}`;

});



// ============================================
// CARGA INICIAL: NOTICIAS
// ============================================

cargarPublicaciones("Noticias", "lista_noticias.html");