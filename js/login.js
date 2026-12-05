async function iniciarSesion() {
    var usuario=document.getElementById("usuario").value
    var contrasena=document.getElementById("contrasena").value
    var etiquetaError=document.getElementById("errorLogin")

    var credencial={
        username:usuario,
        password:contrasena,
    }
    try{
        var respuesta=await fetch(
            'https://dummyjson.com/auth/login', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credencial),
    });
    var datos=await respuesta.json()
    if(respuesta.ok){
        localStorage.setItem("sesionUsuario",JSON.stringify(datos));
        window.location.href="IndexAdmin.html";
    }
    else{
        etiquetaError.innerText="Error:"+datos.message;
    }

    }catch(error){
        etiquetaError.innerText="Error con el conexion del servidor";
    }
}
