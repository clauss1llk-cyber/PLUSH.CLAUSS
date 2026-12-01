const botones = document.querySelectorAll(".main__producto-boton");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const producto = boton.closest(".main__producto");

        const nombre = producto.querySelector(".main__producto-nombre").textContent.trim();
        const info = producto.querySelector(".main__producto-info").textContent.trim();
        const valoracion = producto.querySelector(".main__producto-valoracion").textContent.trim();
        const precio = producto.querySelector(".main__producto-precio").textContent.trim();

        alert(
            "PRODUCTO: " + nombre +
            "\nCategoría: " + info +
            "\nValoración: " + valoracion +
            "\nPrecio: " + precio
        );

    });

});




const buscador = document.querySelector(".main__buscador");
const productos = document.querySelectorAll(".main__producto");
const destacados = document.querySelector(".main__destacados");

if (buscador) {

    buscador.style.cursor = "pointer";

    buscador.addEventListener("click", () => {

        const busqueda = prompt("¿Qué peluche buscas?");

        if (busqueda === null) {
            return;
        }

        const texto = busqueda.toLowerCase().trim();

        let encontrados = 0;

        productos.forEach(producto => {

            const nombre = producto.querySelector(".main__producto-nombre").textContent.toLowerCase();

            const categoria = producto.querySelector(".main__producto-info").textContent.toLowerCase();

            if (texto === "" || nombre.includes(texto) || categoria.includes(texto)) {

                producto.style.display = "";

                encontrados++;

            } else {

                producto.style.display = "none";

            }

        });

        destacados.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (encontrados === 0) {
            alert("No se encontraron peluches.");
        }

    });

}

const botonMenu = document.querySelector(".header__hamburguesa");
const menu = document.querySelector(".header__menu");

botonMenu.addEventListener("click", () => {

    menu.classList.toggle("header__menu--abierto");

});