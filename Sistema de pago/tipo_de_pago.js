let boton_reservar = document.getElementById("btn_Reservar");
let boton_atras = document.getElementById("btn_Atras");

boton_atras.addEventListener("click", function(){
    let listausuarios=JSON.parse(localStorage.getItem("usuarios"))||[];         
    listausuarios.pop();
    localStorage.setItem("usuarios",JSON.stringify(listausuarios)); //si cambiara el nombre de la clave estaria creando una nueva en mi almacenamiento
    window.location.href = "../Sistema de registros/Registro.html";
});

boton_reservar.addEventListener("click",function() {    
    let contenedor = document.getElementById("tipo_de_pago");

    if (document.getElementById("btn_1h") || document.getElementById("btn_2h")) {
        return;
    };

    let promptUsuario = document.createElement("h3");
    promptUsuario.textContent = "Seleccione si asistirá 1 h o 2h";

    let botonConfirmar = document.createElement("button");
    botonConfirmar.id = "btn_confirmar";
    botonConfirmar.textContent = "Confirmar";
    botonConfirmar.style.display = "none"; 

    let nuevoBoton1 = document.createElement("button");
    nuevoBoton1.id = "btn_1h";
    nuevoBoton1.textContent = "1H";
    nuevoBoton1.style.backgroundColor = "#9C27B0";
    nuevoBoton1.style.color = "#FFFFFF";

    let nuevoBoton2 = document.createElement("button");
    nuevoBoton2.id = "btn_2h";
    nuevoBoton2.textContent = "2H";
    nuevoBoton2.style.backgroundColor = "#9C27B0";
    nuevoBoton2.style.color = "#FFFFFF";

    function actualizarBotonConfirmar() {
        if (nuevoBoton1.classList.contains("activo") || nuevoBoton2.classList.contains("activo")) {
            botonConfirmar.style.display = "block"; 
        } else {
            botonConfirmar.style.display = "none";  
        }
    };

    // Evento para el botón 1H
    nuevoBoton1.onclick = function() {
        // 1. Si 1H se activa, desativamos y limpiamos el 2H
        nuevoBoton2.classList.remove("activo");
        nuevoBoton2.style.backgroundColor = "#9C27B0";

        // 2. Alternamos el estado de 1H
        nuevoBoton1.classList.toggle("activo");

        // 3. Cambiamos colores según corresponda
        if (nuevoBoton1.classList.contains("activo")) {
            nuevoBoton1.style.backgroundColor = "#5B147F"; 
        } else {
            nuevoBoton1.style.backgroundColor = "#9C27B0"; 
        }
        
        actualizarBotonConfirmar();
    };

    // Evento para el botón 2H
    nuevoBoton2.onclick = function() {
        // 1. Si 2H se activa, desactivamos y limpiamos el 1H
        nuevoBoton1.classList.remove("activo");
        nuevoBoton1.style.backgroundColor = "#9C27B0";

        // 2. Alternamos el estado de 2H
        nuevoBoton2.classList.toggle("activo");

        // 3. Cambiamos colores según corresponda
        if (nuevoBoton2.classList.contains("activo")) {
            nuevoBoton2.style.backgroundColor = "#5B147F";
        } else {
            nuevoBoton2.style.backgroundColor = "#9C27B0";
        }
        
        actualizarBotonConfirmar();
    };
    
    botonConfirmar.onclick = function(){
        let duracionSeleccionada = "";
        if (nuevoBoton1.classList.contains("activo")) {
            duracionSeleccionada = "1H";
        } else if (nuevoBoton2.classList.contains("activo")) {
            duracionSeleccionada = "2H";
        }
        
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // 2. Seleccionamos el último usuario registrado (que es el que está haciendo la reserva ahora)
        let ultimoUsuario = usuarios[usuarios.length - 1];

        // 3. Le agregamos la propiedad 'duracion' al objeto existente
        if (ultimoUsuario) {
            ultimoUsuario.duracion = duracionSeleccionada;
        }
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        window.location.href = 'ConfirmacionReserva.html';
    };

    contenedor.appendChild(promptUsuario);
    contenedor.appendChild(nuevoBoton1);
    contenedor.appendChild(nuevoBoton2);
    contenedor.appendChild(botonConfirmar);

});