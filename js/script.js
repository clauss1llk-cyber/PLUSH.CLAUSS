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


const buscador = document.getElementById("botonBuscar");

buscador.addEventListener("click", () => {

    const busqueda = prompt("¿Qué peluche buscas?");

    if (busqueda === null) {
        return;
    }

    const texto = busqueda.toLowerCase().trim();

    const productos = document.querySelectorAll(".main__producto");

    let encontrados = 0;

    productos.forEach(producto => {

        const nombre = producto.querySelector(".main__producto-nombre")
                               .textContent.toLowerCase();

        if (nombre.includes(texto)) {
            producto.style.display = "block";
            encontrados++;
        } else {
            producto.style.display = "none";
        }

    });

    if (encontrados === 0) {
        alert("No encontramos ese peluche.");
    }

    document.getElementById("destacados").scrollIntoView({
        behavior: "smooth"
    });

});