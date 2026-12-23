function btnRegistrar() {
    let inputCorreo = document.getElementById("correo").value;
    let inputNombres = document.getElementById("Nombres").value;
    let inputApellidos = document.getElementById("Apellidos").value;
    let inputContacto = document.getElementById("Nro_de_contacto").value;

    let usuario = { 
        correo: inputCorreo,
        nombres: inputNombres,
        apellidos: inputApellidos,
        contacto: inputContacto,
    };

    // Obtener los usuarios guardados
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // 1. Creamos una bandera (empieza en falso)
    let existe = false;

    // 2. Recorremos el arreglo con el ciclo for corregido (length)
    for (let i = 0; i < usuarios.length; i++) {
        // Comparamos por una propiedad clave, por ejemplo, el correo
        if (usuarios[i].correo === usuario.correo) {
            existe = true; // Cambiamos la bandera a verdadero
            break;         // Rompemos el ciclo porque ya lo encontramos
        }
    }

    // 3. Evaluamos la bandera con el if
    if (existe) {
        alert("Este correo ya está registrado.");
        return; // Detiene la función para que no avance
    }

    // Si no existe (la bandera sigue en falso), lo agregamos
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Redireccionamos
    window.location.href = "../Sistema de pago/tipo_de_pago.html";
}