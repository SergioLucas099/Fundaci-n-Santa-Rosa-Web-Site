
// Menú de navegación para ventanas internas

const headerVentanas = document.querySelector(".header-ventanas");

if (headerVentanas) {

    function actualizarMenu() {

        if (window.scrollY > 30) {

            headerVentanas.classList.add("header-scroll");

        } else {

            headerVentanas.classList.remove("header-scroll");

        }

    }

    // Detectar desplazamiento
    window.addEventListener("scroll", actualizarMenu);

    // Comprobar posición inicial
    actualizarMenu();

}
