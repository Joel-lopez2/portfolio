// efecto al hacer scroll.
const cabecera = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        cabecera.classList.add("sombra");
    } else {
        cabecera.classList.remove("sombra");
    }
});

// Marcamos el enlace de la sección que estamos viendo.
const enlacesMenu = document.querySelectorAll(".menu a");
const secciones = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
    let seccionActual = "";

    secciones.forEach(function (seccion) {
        const posicion = seccion.offsetTop - 120;

        if (window.scrollY >= posicion) {
            seccionActual = seccion.id;
        }
    });

    enlacesMenu.forEach(function (enlace) {
        enlace.classList.remove("activo");

        if (enlace.getAttribute("href") === "#" + seccionActual) {
            enlace.classList.add("activo");
        }
    });
});
