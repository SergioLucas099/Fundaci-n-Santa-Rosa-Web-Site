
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
// EDUCACIÓN Y CULTURA - TÍTULO, INTRODUCCIÓN E IMAGEN DE PORTADA
// =====================================================

const tituloEducacionCultura = document.getElementById("tituloEducacionCultura");
const introEduyCul = document.getElementById("introEduyCul");
const imgPortadaEduCul = document.getElementById("imgPortadaEduCul");
const presentacionEduCul = document.getElementById("presentacionEduCul");

const educacionCulturaRef = ref(
    database,
    "Lineas Estrategicas/Educacion Cultura"
);

onValue(educacionCulturaRef, (snapshot) => {

    if (snapshot.exists()) {

        const datos = snapshot.val();

        // Actualizar título
        if (tituloEducacionCultura && datos.tituloEducacionCultura) {

            tituloEducacionCultura.textContent =
                datos.tituloEducacionCultura;
        }

        // Actualizar introducción
        if (introEduyCul && datos.introEduyCul) {

            introEduyCul.textContent =
                datos.introEduyCul;
        }

        // Actualizar imagen de portada
        if (imgPortadaEduCul && datos.imgPortadaEduCul) {

            imgPortadaEduCul.src =
                datos.imgPortadaEduCul;
        }

        if (datos.presentacionEduCul) {

            presentacionEduCul.textContent =
                datos.presentacionEduCul;
        }

        if (datos.tituloProgramaEduCul) {

            tituloProgramaEduCul.textContent =
                datos.tituloProgramaEduCul;
        }

        if (datos.tituloHistoriasEduCul) {

            tituloHistoriasEduCul.textContent =
                datos.tituloHistoriasEduCul;
        }

    } else {

        console.warn("No se encontraron datos de Educación y Cultura.");

    }

}, (error) => {

    console.error("Error al obtener Educación y Cultura:", error);

});



// =====================================================
// DESARROLLO ECONOMICO LOCAL
// =====================================================

const tituloDesarrolloEconoLocal = document.getElementById("tituloDesarrolloEconoLocal");
const introDesarrolloEconomicoLocal = document.getElementById("introEconoLocal");
const imgPortadaEconoLocal = document.getElementById("imgPortadaEconoLocal");
const presentacionEconoLocal = document.getElementById("presentacionEconoLocal");

const desarrolloEconomicoLocalRef = ref(
    database,
    "Lineas Estrategicas/Desarrollo Economico Local"
);

onValue(desarrolloEconomicoLocalRef, (snapshot) => {

    if (snapshot.exists()) {

        const datos = snapshot.val();

        // Actualizar título
        if (tituloDesarrolloEconoLocal && datos.tituloDesarrolloEconoLocal) {
            tituloDesarrolloEconoLocal.textContent = datos.tituloDesarrolloEconoLocal;
        }

        // Actualizar introducción
        if (introDesarrolloEconomicoLocal && datos.introEconoLocal) {
            introDesarrolloEconomicoLocal.textContent = datos.introEconoLocal;
        }

        // Actualizar presentación
        if (presentacionEconoLocal && datos.presentacionEconoLocal) {
            presentacionEconoLocal.textContent = datos.presentacionEconoLocal;
        }

        // Actualizar imagen de portada
        if (imgPortadaEconoLocal && datos.imgPortadaEconoLocal) {
            imgPortadaEconoLocal.src = datos.imgPortadaEconoLocal;
        }

        if (datos.tituloProgramaEconoLocal) {
            tituloProgramaEconoLocal.textContent =
                datos.tituloProgramaEconoLocal;
        }

        if (datos.tituloHistoriasEconoLocal) {

            tituloHistoriasEconoLocal.textContent =
                datos.tituloHistoriasEconoLocal;
        }

    } else {

        console.warn("No se encontraron datos de Desarrollo Económico Local.");

    }

}, (error) => {

    console.error("Error al obtener Desarrollo Económico Local:", error);

});



// =====================================================
// GOBERNANZA Y PAZ - TÍTULO, INTRODUCCIÓN E IMAGEN
// =====================================================

const tituloGobernanzaPaz = document.getElementById("tituloGobernanzaPaz");
const introGoberPaz = document.getElementById("introGoberPaz");
const imgPortadaGoberPaz = document.getElementById("imgPortadaGoberPaz");
const presentacionGoberPaz = document.getElementById("presentacionGoberPaz");

const gobernanzaPazRef = ref(
    database,
    "Lineas Estrategicas/Gobernanza y Paz"
);

onValue(gobernanzaPazRef, (snapshot) => {

    if (!snapshot.exists()) {
        console.warn("No se encontraron datos de Gobernanza y Paz.");
        return;
    }

    const datos = snapshot.val();

    // Actualizar título
    if (tituloGobernanzaPaz && datos.tituloGobernanzaPaz) {
        tituloGobernanzaPaz.textContent = datos.tituloGobernanzaPaz;
    }

    // Actualizar introducción
    if (introGoberPaz && datos.introGoberPaz) {
        introGoberPaz.textContent = datos.introGoberPaz;
    }

    // Actualizar imagen de portada
    if (imgPortadaGoberPaz && datos.imgPortadaGoberPaz) {
        imgPortadaGoberPaz.src = datos.imgPortadaGoberPaz;
    }

    // Actualizar presentación
    if (presentacionGoberPaz && datos.presentacionGoberPaz) {
        presentacionGoberPaz.textContent = datos.presentacionGoberPaz;
    }

    if (datos.tituloProgramaGoberPaz) {
            tituloProgramaGoberPaz.textContent =
                datos.tituloProgramaGoberPaz;
        }

}, (error) => {

    console.error("Error al obtener Gobernanza y Paz:", error);

});



// =====================================================
// EDUCACIÓN Y CULTURA - PROGRAMAS
// =====================================================

const programasEduCul = document.getElementById("programasEduCul");

const programasEduCulRef = ref(
    database,
    "Lineas Estrategicas/Educacion Cultura/ProgramasEduCul"
);

onValue(programasEduCulRef, (snapshot) => {

    if (!programasEduCul) return;

    // Limpiar contenido anterior
    programasEduCul.innerHTML = "";

    if (snapshot.exists()) {

        const programas = snapshot.val();

        // Recorrer cada programa registrado en Firebase
        Object.values(programas).forEach((programa) => {

            const contenedor = document.createElement("div");
            contenedor.classList.add("linea-programa");

            // Título
            const titulo = document.createElement("h3");
            titulo.textContent = programa.Titulo || "";

            // Introducción
            const introduccion = document.createElement("p");
            introduccion.textContent = programa.Introduccion || "";

            // Lista de objetivos
            const lista = document.createElement("ul");

            // Recorrer Obj1 hasta Obj10
            for (let i = 1; i <= 10; i++) {

                const valor = programa[`Obj${i}`];

                if (typeof valor === "string" && valor.trim() !== "") {

                    const elemento = document.createElement("li");
                    elemento.textContent = valor;

                    lista.appendChild(elemento);

                }
            }

            // Construir estructura HTML
            contenedor.appendChild(titulo);
            contenedor.appendChild(introduccion);

            if (lista.children.length > 0) {
                contenedor.appendChild(lista);
            }

            programasEduCul.appendChild(contenedor);

        });

    } else {

        console.warn("No se encontraron programas de Educación y Cultura.");

    }

}, (error) => {

    console.error("Error al obtener los programas:", error);

});

// =====================================================
// DESARROLLO ECONÓMICO LOCAL - PROGRAMAS
// =====================================================

const ProgramasEconoLocal = document.getElementById("ProgramasEconoLocal");

const ProgramasEconoLocalRef = ref(
    database,
    "Lineas Estrategicas/Desarrollo Economico Local/ProgramasEconoLocal"
);

onValue(ProgramasEconoLocalRef, (snapshot) => {

    if (!ProgramasEconoLocal) return;

    // Limpiar contenido anterior
    ProgramasEconoLocal.innerHTML = "";

    if (snapshot.exists()) {

        const programas = snapshot.val();

        // Recorrer cada programa registrado en Firebase
        Object.values(programas).forEach((programa) => {

            const contenedor = document.createElement("div");
            contenedor.classList.add("linea-programa");

            // Título
            const titulo = document.createElement("h3");
            titulo.textContent = programa.Titulo || "";

            // Introducción
            const introduccion = document.createElement("p");
            introduccion.textContent = programa.Introduccion || "";

            // Lista de objetivos
            const lista = document.createElement("ul");

            // Recorrer Obj1 hasta Obj10
            for (let i = 1; i <= 10; i++) {

                const valor = programa[`Obj${i}`];

                if (typeof valor === "string" && valor.trim() !== "") {

                    const elemento = document.createElement("li");
                    elemento.textContent = valor;

                    lista.appendChild(elemento);

                }
            }

            // Construir estructura HTML
            contenedor.appendChild(titulo);
            contenedor.appendChild(introduccion);

            if (lista.children.length > 0) {
                contenedor.appendChild(lista);
            }

            ProgramasEconoLocal.appendChild(contenedor);

        });

    } else {

        console.warn("No se encontraron programas de Educación y Cultura.");

    }

}, (error) => {

    console.error("Error al obtener los programas:", error);

});


// =====================================================
// GOBERNANZA Y PAZ - PROGRAMAS
// =====================================================

const ProgramasGoberPaz = document.getElementById("ProgramasGoberPaz");

const ProgramasGoberPazRef = ref(
    database,
    "Lineas Estrategicas/Gobernanza y Paz/ProgramasGoberPaz"
);

onValue(ProgramasGoberPazRef, (snapshot) => {

    if (!ProgramasGoberPaz) return;

    // Limpiar contenido anterior
    ProgramasGoberPaz.innerHTML = "";

    if (snapshot.exists()) {

        const programas = snapshot.val();

        // Recorrer cada programa registrado en Firebase
        Object.values(programas).forEach((programa) => {

            const contenedor = document.createElement("div");
            contenedor.classList.add("linea-programa");

            // Título
            const titulo = document.createElement("h3");
            titulo.textContent = programa.Titulo || "";

            // Introducción
            const introduccion = document.createElement("p");
            introduccion.textContent = programa.Introduccion || "";

            // Lista de objetivos
            const lista = document.createElement("ul");

            // Recorrer Obj1 hasta Obj10
            for (let i = 1; i <= 10; i++) {

                const valor = programa[`Obj${i}`];

                if (typeof valor === "string" && valor.trim() !== "") {

                    const elemento = document.createElement("li");
                    elemento.textContent = valor;

                    lista.appendChild(elemento);
                }
            }

            // Construir estructura HTML
            contenedor.appendChild(titulo);
            contenedor.appendChild(introduccion);

            if (lista.children.length > 0) {
                contenedor.appendChild(lista);
            }

            // Agregar programa al contenedor HTML
            ProgramasGoberPaz.appendChild(contenedor);

        });

    } else {

        console.warn("No se encontraron programas de Gobernanza y Paz.");

    }

}, (error) => {

    console.error("Error al obtener los programas:", error);

});


// =====================================================
// EDUCACIÓN Y CULTURA - HISTORIAS QUE TRANSFORMAN
// =====================================================

const videosHistorias = document.getElementById("videosHistorias");

const videosHistoriasRef = ref(
    database,
    "Lineas Estrategicas/Educacion Cultura/Historias Transforman"
);

onValue(videosHistoriasRef, (snapshot) => {

    if (!videosHistorias) return;

    // Limpiar videos anteriores
    videosHistorias.innerHTML = "";

    if (snapshot.exists()) {

        const videos = snapshot.val();

        // Recorrer los videos registrados
        Object.entries(videos)
            .sort(([a], [b]) =>
                Number(a.replace("Video ", "")) -
                Number(b.replace("Video ", ""))
            )
            .forEach(([id, video]) => {

                if (!video.txtTituloVideoPrograma || !video.txtUrlVideo) {
                    return;
                }

                // Obtener ID del video de YouTube
                let urlVideo;

                try {

                    const url = new URL(video.txtUrlVideo);

                    if (url.hostname === "youtu.be") {
                        urlVideo = url.pathname.substring(1);
                    } else if (
                        url.hostname === "www.youtube.com" ||
                        url.hostname === "youtube.com" ||
                        url.hostname === "m.youtube.com"
                    ) {
                        if (url.pathname === "/watch") {
                            urlVideo = url.searchParams.get("v");
                        } else if (url.pathname.startsWith("/embed/")) {
                            urlVideo = url.pathname.split("/")[2];
                        }
                    }

                } catch (error) {

                    console.warn("URL de video inválida:", id);
                    return;

                }

                if (!urlVideo) return;

                // Crear contenedor del video
                const contenedor = document.createElement("div");
                contenedor.classList.add("video-historia");

                // Crear título
                const titulo = document.createElement("h3");
                titulo.textContent = video.txtTituloVideoPrograma;

                // Crear contenedor del iframe
                const videoContenedor = document.createElement("div");
                videoContenedor.classList.add("video-contenedor");

                const iframe = document.createElement("iframe");

                iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(urlVideo)}`;
                iframe.title = video.txtTituloVideoPrograma;
                iframe.allowFullscreen = true;

                // Construir estructura
                videoContenedor.appendChild(iframe);

                contenedor.appendChild(titulo);
                contenedor.appendChild(videoContenedor);

                videosHistorias.appendChild(contenedor);

            });

    } else {

        console.warn("No se encontraron videos en Historias Transforman.");

    }

}, (error) => {

    console.error("Error al obtener los videos:", error);

});

// =====================================================
// DESARROLLO ECONOMICO - HISTORIAS QUE TRANSFORMAN
// =====================================================


const videosHistoriasEconoLocal = document.getElementById("videosHistoriasEconoLocal");

const videosHistoriasEconoLocalRef = ref(
    database,
    "Lineas Estrategicas/Desarrollo Economico Local/Historias Transforman"
);

onValue(videosHistoriasEconoLocalRef, (snapshot) => {

    if (!videosHistoriasEconoLocal) return;

    // Limpiar videos anteriores
    videosHistoriasEconoLocal.innerHTML = "";

    if (snapshot.exists()) {

        const videos = snapshot.val();

        // Recorrer los videos registrados
        Object.entries(videos)
            .sort(([a], [b]) =>
                Number(a.replace("Video ", "")) -
                Number(b.replace("Video ", ""))
            )
            .forEach(([id, video]) => {

                if (!video.txtTituloVideoPrograma || !video.txtUrlVideo) {
                    return;
                }

                // Obtener ID del video de YouTube
                let urlVideo;

                try {

                    const url = new URL(video.txtUrlVideo);

                    if (url.hostname === "youtu.be") {
                        urlVideo = url.pathname.substring(1);
                    } else if (
                        url.hostname === "www.youtube.com" ||
                        url.hostname === "youtube.com" ||
                        url.hostname === "m.youtube.com"
                    ) {
                        if (url.pathname === "/watch") {
                            urlVideo = url.searchParams.get("v");
                        } else if (url.pathname.startsWith("/embed/")) {
                            urlVideo = url.pathname.split("/")[2];
                        }
                    }

                } catch (error) {

                    console.warn("URL de video inválida:", id);
                    return;

                }

                if (!urlVideo) return;

                // Crear contenedor del video
                const contenedor = document.createElement("div");
                contenedor.classList.add("video-historia");

                // Crear título
                const titulo = document.createElement("h3");
                titulo.textContent = video.txtTituloVideoPrograma;

                // Crear contenedor del iframe
                const videoContenedor = document.createElement("div");
                videoContenedor.classList.add("video-contenedor");

                const iframe = document.createElement("iframe");

                iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(urlVideo)}`;
                iframe.title = video.txtTituloVideoPrograma;
                iframe.allowFullscreen = true;

                // Construir estructura
                videoContenedor.appendChild(iframe);

                contenedor.appendChild(titulo);
                contenedor.appendChild(videoContenedor);

                videosHistoriasEconoLocal.appendChild(contenedor);

            });

    } else {

        console.warn("No se encontraron videos en Historias Transforman.");

    }

}, (error) => {

    console.error("Error al obtener los videos:", error);

});

// =====================================================
// GOBERNANZA Y PAZ - HISTORIAS QUE TRANSFORMAN
// =====================================================


const videosHistoriasGoberPaz = document.getElementById("videosHistoriasGoberPaz");

const videosHistoriasGoberPazRef = ref(
    database,
    "Lineas Estrategicas/Gobernanza y Paz/Historias Transforman"
);

onValue(videosHistoriasGoberPazRef, (snapshot) => {

    if (!videosHistoriasGoberPaz) return;

    // Limpiar videos anteriores
    videosHistoriasGoberPaz.innerHTML = "";

    if (snapshot.exists()) {

        const videos = snapshot.val();

        // Recorrer los videos registrados
        Object.entries(videos)
            .sort(([a], [b]) =>
                Number(a.replace("Video ", "")) -
                Number(b.replace("Video ", ""))
            )
            .forEach(([id, video]) => {

                if (!video.txtTituloVideoPrograma || !video.txtUrlVideo) {
                    return;
                }

                // Obtener ID del video de YouTube
                let urlVideo;

                try {

                    const url = new URL(video.txtUrlVideo);

                    if (url.hostname === "youtu.be") {
                        urlVideo = url.pathname.substring(1);
                    } else if (
                        url.hostname === "www.youtube.com" ||
                        url.hostname === "youtube.com" ||
                        url.hostname === "m.youtube.com"
                    ) {
                        if (url.pathname === "/watch") {
                            urlVideo = url.searchParams.get("v");
                        } else if (url.pathname.startsWith("/embed/")) {
                            urlVideo = url.pathname.split("/")[2];
                        }
                    }

                } catch (error) {

                    console.warn("URL de video inválida:", id);
                    return;

                }

                if (!urlVideo) return;

                // Crear contenedor del video
                const contenedor = document.createElement("div");
                contenedor.classList.add("video-historia");

                // Crear título
                const titulo = document.createElement("h3");
                titulo.textContent = video.txtTituloVideoPrograma;

                // Crear contenedor del iframe
                const videoContenedor = document.createElement("div");
                videoContenedor.classList.add("video-contenedor");

                const iframe = document.createElement("iframe");

                iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(urlVideo)}`;
                iframe.title = video.txtTituloVideoPrograma;
                iframe.allowFullscreen = true;

                // Construir estructura
                videoContenedor.appendChild(iframe);

                contenedor.appendChild(titulo);
                contenedor.appendChild(videoContenedor);

                videosHistoriasGoberPaz.appendChild(contenedor);

            });

    } else {

        console.warn("No se encontraron videos en Historias Transforman.");

    }

}, (error) => {

    console.error("Error al obtener los videos:", error);

});