var listaRecetas = [];
var sesion = null;
var contenedor = document.getElementById("contenedor-recetas");

window.onload =function(){
    var datosUsuario=localStorage.getItem("sesionUsuario")
    if(!datosUsuario){
        window.location.href='index.html';
        return;
    }
    else{
    sesion=JSON.parse(datosUsuario);
    document.getElementById
    ("bienvenidaUsuario").innerText="Bienvenida (o): "+ sesion.firstName + " " + sesion.lastName;
    obtenerRecetas();
    }
}

async function obtenerRecetas() {
    var respuesta = await fetch("https://dummyjson.com/recipes");
    var datosReceta = await respuesta.json();
    listaRecetas = datosReceta.recipes;
    mostrarRecetas();
}

function mostrarRecetas(){
    var tbody=document.getElementById("tablaRecetas");
    tbody.innerHTML="";
    for(let i=0; i<listaRecetas.length;i++){
        var rec=listaRecetas[i]
        var color="";
        if(rec.difficulty==="Easy"){
            color="bg-success";
        }
        else if(rec.difficulty==="Medium"){
            color="bg-warning text-dark";
        }
        else if(rec.difficulty==="Hard"){
            color="bg-danger";
        }
        var fila=document.createElement("tr");
        fila.innerHTML='<td>'+rec.id+'</td>'+
        '<td><img src="' + rec.image + '" alt="' + rec.name + '"></td>'+
        '<td>'+rec.name+'</td>'+
        '<td><span class="badge '+color+'">'+rec.difficulty+'</span></td>'+
        '<td><button type="button" class=" btn btn-success m-1" onclick="actualizar('+rec.id+')">Actualizar</button><button type="button" class="btn  btn-danger m-1" onclick="eliminar('+rec.id+')">Eliminar</button></td>';
        tbody.appendChild(fila);
    }
}

async function guardarReceta() { //INSERCCION
    var nombre=document.getElementById("nombre").value;
    var dificultad=document.getElementById("dificultad").value;
    var id=document.getElementById("recetaId").value;

    if (nombre.trim()==="") {
        alert("Capture valores validos");
        return;
    }

    var datosReceta={
        name:nombre,
        difficulty:dificultad
    };

    if(id==""){
        var respuesta= await fetch('https://dummyjson.com/recipes/add',{
            method:"POST",
            headers:{'Content-Type':'application/json',
            'Authorization':'Bearer '+ sesion.accessToken},
            body:JSON.stringify(datosReceta)
        });
        var datosNuevosp=await respuesta.json()
        listaRecetas.unshift(datosNuevosp);
        alert("Receta registrado correctamente con el id: "+datosNuevosp.id)
    }
    else{
        console.log(id);
        var respuesta = await fetch("https://dummyjson.com/recipes/"+ id,{
            method:"PUT",
            headers:{'Content-Type':'application/json','Authorization':'Bearer '+ sesion.accessToken},
            body:JSON.stringify(datosReceta)
        });
        var recetaActualizado = await respuesta.json();
         for(let i = 0; i<listaRecetas.length; i++){
                if(listaRecetas[i].id == id){
                   listaRecetas[i].name = recetaActualizado.name;
                   listaRecetas[i].difficulty = recetaActualizado.difficulty;
                }
            }
            alert("Se actualizo con exito");
            
    }
    mostrarRecetas();
    document.getElementById("nombre").value = "";
    document.getElementById("recetaId").value = "";
    document.getElementById("dificultad").value = "Easy";
    document.getElementById("btnGuardar").innerText = "Guardar";
    document.getElementById("tituloP").innerText = "Catalogo de recetas";
}

async function eliminar(id){
        var confirmar = confirm("¿Estas seguro que deseas eliminar esta receta con id: " + id +"?");
         if(!confirmar) return;
    var respuesta = await fetch("https://dummyjson.com/recipes/"+ id,{
            method:"DELETE",
            headers:{'Authorization':'Bearer '+ sesion.accessToken}
        });
      if(respuesta.ok){
            var nuevoArreglo = [];
            for(let i = 0; i<listaRecetas.length; i++){
                if(listaRecetas[i].id !== id){
                    nuevoArreglo.push(listaRecetas[i]);
                }
            }
            listaRecetas = nuevoArreglo;
            mostrarRecetas();
            alert("Se elimino con exito la receta");
        } 
}

function actualizar(id){
    for(let i=0; i<listaRecetas.length; i++){
        if(listaRecetas[i].id ===id){
            document.getElementById("nombre").value = listaRecetas[i].name;
             document.getElementById("dificultad").value = listaRecetas[i].difficulty;
              document.getElementById("recetaId").value = listaRecetas[i].id;
              document.getElementById("btnGuardar").innerText = "Actualizar";
               document.getElementById("tituloP").innerText = "Registro para actualizar";
               break;
        }
    }

}

function cerrarSesion(){
    localStorage.removeItem("sesionUsuario");
    window.location.href="index.html";
}
