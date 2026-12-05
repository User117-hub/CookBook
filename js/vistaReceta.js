var contenedorDetalle = document.getElementById("detalle-receta");

async function obtenerDetalleReceta() {
    var parametros = new URLSearchParams(window.location.search);
    var id = parametros.get("id");

    if (!id) {
        alert("No se indicó ninguna receta");
        return;
    }

    var respuesta = await fetch("https://dummyjson.com/recipes/" + id);
    if (!respuesta.ok) {
        alert("No se encontró la receta");
        return;
    }

    var receta = await respuesta.json();
    mostrarDetalleReceta(receta);
}

function mostrarDetalleReceta(receta) {
    var ingredientes = "";
    for (let i = 0; i < receta.ingredients.length; i++) {
        ingredientes += '<li>' + receta.ingredients[i] + '</li>';
    }

    var instrucciones = "";
    for (let i = 0; i < receta.instructions.length; i++) {
        instrucciones += '<li>' + receta.instructions[i] + '</li>';
    }

    contenedorDetalle.innerHTML =
        '<div class="row g-4">' +
            '<div class="col-12 col-md-5">' +
                '<img src="' + receta.image + '" class="img-fluid rounded" alt="' + receta.name + '">' +
            '</div>' +
            '<div class="col-12 col-md-7">' +
                '<span class="categoria">' + receta.cuisine + '</span>' +
                '<h1 class="mt-2">' + receta.name + '</h1>' +
                '<p class="text-muted">Preparación: ' + receta.prepTimeMinutes + ' min | Cocción: ' + receta.cookTimeMinutes + ' min | Porciones: ' + receta.servings + '</p>' +
                '<h5>Ingredientes</h5>' +
                '<ul>' + ingredientes + '</ul>' +
                '<h5>Instrucciones</h5>' +
                '<ol>' + instrucciones + '</ol>' +
            '</div>' +
        '</div>';
}

obtenerDetalleReceta();
