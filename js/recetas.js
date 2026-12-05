var listaRecetas = [];
var contenedor = document.getElementById("contenedor-recetas");

async function obtenerRecetas() {
    var respuesta = await fetch("https://dummyjson.com/recipes");
    var datosReceta = await respuesta.json();
    listaRecetas = datosReceta.recipes;
    mostrarRecetas();
}

function mostrarRecetas() {
    contenedor.innerHTML = "";

    for (let i = 0; i < listaRecetas.length; i++) {
        var receta = listaRecetas[i];
        var card = document.createElement("div");
        card.className = "col-12 col-sm-6 col-lg-4";

        card.innerHTML =
            '<div class="card receta h-100">' +
                '<img src="' + receta.image + '" class="card-img-top" alt="' + receta.name + '">' +
                '<div class="card-body">' +
                    '<span class="categoria">' + receta.cuisine + '</span>' +
                    '<h5 class="card-title">' + receta.name + '</h5>' +
                    '<p class="card-text">' + receta.instructions[0] + '</p>' +
                    '<div class="d-flex justify-content-between align-items-center">' +
                        '<small class="text-muted">' + receta.cookTimeMinutes + ' minutos</small>' +
                        '<a href="vistaReceta.html?id=' + receta.id + '" class="btn btn-success btn-sm">Ver receta</a>' +
                    '</div>' +
                '</div>' +
            '</div>';

        contenedor.appendChild(card);
    }
}

obtenerRecetas();
