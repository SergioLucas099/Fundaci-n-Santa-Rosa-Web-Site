import { database } from "./firebase.js";

import {
    ref,
    get
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";


// =========================================
// OBTENER EL ID DESDE LA URL
// =========================================

const parametros = new URLSearchParams(window.location.search);

const idNoticia = parametros.get("id");


console.log("Id de la noticia:", idNoticia);


// =========================================
// VERIFICAR SI EXISTE EL ID
// =========================================

if (!idNoticia) {

    console.error("No se recibió el Id de la noticia.");

    mostrarError("No se pudo identificar la noticia.");

} else {

    cargarNoticia(idNoticia);

}


// =========================================
// CARGAR NOTICIA DESDE FIREBASE
// =========================================

async function cargarNoticia(id) {

    try {

        console.log("Buscando noticia en Firebase...");


        // Referencia directa a la noticia
        const noticiaRef = ref(
            database,
            `Noticias/${id}`
        );


        // Obtener información
        const snapshot = await get(noticiaRef);


        // Verificar si existe
        if (!snapshot.exists()) {

            console.error("La noticia no existe.");

            mostrarError("La noticia que buscas no existe.");

            return;

        }


        // Obtener datos
        const noticia = snapshot.val();


        console.log("Noticia obtenida:", noticia);


        // Mostrar información
        mostrarNoticia(noticia);


    } catch (error) {

        console.error(
            "Error al obtener la noticia:",
            error
        );


        mostrarError(
            "Ocurrió un error al cargar la noticia."
        );

    }

}


// =========================================
// MOSTRAR NOTICIA
// =========================================

function mostrarNoticia(noticia) {

    // -------------------------------------
    // TÍTULO
    // -------------------------------------

    const titulo = document.getElementById(
        "tituloNoticia"
    );


    if (titulo) {

        titulo.textContent =
            noticia.Encabezado || "Sin título";

    }


    // -------------------------------------
    // PORTADA
    // -------------------------------------

    const portada = document.getElementById(
        "portadaNoticia"
    );


    if (portada && noticia.Portada) {

        portada.innerHTML = `

            <img
                src="${noticia.Portada}"
                alt="${noticia.Encabezado || "Noticia"}"
                class="noticia-portada-imagen"
                style="width: 50%; height: auto; object-fit: cover; justify-content: center; margin: 0 auto; display: block;">
        `;

    }


    // -------------------------------------
    // FECHA
    // -------------------------------------

    const fecha = document.getElementById(
        "fechaNoticia"
    );


    if (fecha) {

        fecha.textContent =
            noticia.Fecha || "";

    }


    // -------------------------------------
    // AUTOR
    // -------------------------------------

    const autor = document.getElementById(
        "autorNoticia"
    );


    if (autor) {

        autor.textContent =
            noticia.Autor || "";

    }


    // -------------------------------------
    // CONTENIDO
    // -------------------------------------

    const contenido = document.getElementById(
        "contenidoNoticia"
    );


    if (contenido) {

        contenido.textContent =
            noticia.Contenido || "";

    }


    // -------------------------------------
    // FOTOGRAFÍAS
    // -------------------------------------

    mostrarImagenes(noticia.Fotos);


    // -------------------------------------
    // VIDEO
    // -------------------------------------

    mostrarVideo(noticia.Video);

}


// =========================================
// MOSTRAR LAS FOTOGRAFÍAS
// =========================================

function mostrarImagenes(fotos) {

    const seccionGaleria = document.getElementById("seccionGaleria");

    if (!fotos || fotos.length === 0) {
        seccionGaleria.style.display = "none";
        return;
    }

    seccionGaleria.style.display = "block";

    const contenedor = document.getElementById(
        "imagenesNoticia"
    );


    if (!contenedor) {

        return;

    }


    // Limpiar contenedor
    contenedor.innerHTML = "";


    // Si no existen fotografías
    if (!fotos) {

        return;

    }


    // Recorrer las imágenes
    Object.entries(fotos).forEach(
        ([nombre, url]) => {

            // Verificar que exista una URL válida
            if (!url) {

                return;

            }


            const imagen = document.createElement(
                "img"
            );


            imagen.src = url;

            imagen.alt = nombre;

            imagen.classList.add(
                "imagen-noticia"
            );


            contenedor.appendChild(imagen);

        }
    );

}



// =========================================
// MOSTRAR VIDEO (FIREBASE O YOUTUBE)
// =========================================

function mostrarVideo(video) {

    const contenedor = document.getElementById("videoNoticia");

    const seccion = document.getElementById("seccionVideo");

    if (!contenedor) return;

    // Limpiar contenido anterior
    contenedor.innerHTML = "";


    // -------------------------------------
    // VERIFICAR SI EXISTE VIDEO
    // -------------------------------------

    if (!video || !video.trim()) {

        if (seccion) seccion.style.display = "none";

        return;

    }

    if (seccion) seccion.style.display = "";


    // -------------------------------------
    // IDENTIFICAR SI ES UN VIDEO DE YOUTUBE
    // -------------------------------------

    function obtenerUrlYoutube(url) {

        try {

            const direccion = new URL(url);

            const dominio = direccion.hostname.replace(/^www\./, "");

            let idVideo = null;

            // YouTube tradicional
            if (
                dominio === "youtube.com" ||
                dominio === "m.youtube.com"
            ) {

                if (direccion.pathname === "/watch") {

                    idVideo = direccion.searchParams.get("v");

                } else {

                    const coincidencia = direccion.pathname.match(
                        /^\/(embed|shorts|live)\/([^/?]+)/
                    );

                    if (coincidencia) {

                        idVideo = coincidencia[2];

                    }

                }

            }

            // Enlaces cortos de YouTube
            else if (dominio === "youtu.be") {

                idVideo = direccion.pathname.split("/")[1];

            }

            // YouTube sin cookies
            else if (dominio === "youtube-nocookie.com") {

                const coincidencia = direccion.pathname.match(
                    /^\/embed\/([^/?]+)/
                );

                if (coincidencia) {

                    idVideo = coincidencia[1];

                }

            }

            // Validar identificador
            if (idVideo && /^[a-zA-Z0-9_-]{11}$/.test(idVideo)) {

                return `https://www.youtube-nocookie.com/embed/${idVideo}`;

            }

            return null;

        } catch (error) {

            return null;

        }

    }


    const urlYoutube = obtenerUrlYoutube(video.trim());


    // -------------------------------------
    // SI ES YOUTUBE
    // -------------------------------------

    if (urlYoutube) {

        const contenedorYoutube = document.createElement("div");

        contenedorYoutube.classList.add("video-youtube-contenedor");


        const iframe = document.createElement("iframe");

        iframe.src = urlYoutube;

        iframe.title = "Video de Fundación Santa Rosa";

        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        iframe.allowFullscreen = true;

        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        contenedorYoutube.appendChild(iframe);

        contenedor.appendChild(contenedorYoutube);

        return;

    }


    // -------------------------------------
    // SI ES FIREBASE STORAGE U OTRO VIDEO
    // -------------------------------------

    const videoElement = document.createElement("video");

    videoElement.src = video.trim();

    videoElement.controls = true;

    videoElement.preload = "metadata";

    videoElement.playsInline = true;

    videoElement.classList.add("video-noticia");


    // Detectar orientación y proporciones reales
    videoElement.addEventListener("loadedmetadata", () => {

        const ancho = videoElement.videoWidth;

        const alto = videoElement.videoHeight;

        if (ancho && alto) {

            videoElement.style.aspectRatio = `${ancho} / ${alto}`;

            console.log(
                "Dimensiones del video:",
                ancho,
                "x",
                alto
            );

        }

    });


    videoElement.addEventListener("error", () => {

        console.error("No fue posible reproducir el video:", video.trim());

    });


    contenedor.appendChild(videoElement);

}


// =========================================
// MOSTRAR ERROR
// =========================================

function mostrarError(mensaje) {

    const contenedor =
        document.querySelector(
            ".noticia-completa-contenedor"
        );


    if (!contenedor) {

        return;

    }


    contenedor.innerHTML = `

        <div class="noticia-error">

            <h2>
                ${mensaje}
            </h2>

        </div>

    `;

}