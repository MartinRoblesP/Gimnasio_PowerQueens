const imagenes = ["interdiario.png", "Diario.png"];

imagenes.forEach(function(nombreImagen, index) {
    
    const imgElement = document.createElement("img");
    
    imgElement.src = "/images/" + nombreImagen;
    imgElement.alt = "Paquete " + (index + 1);
    
   
    imgElement.classList.add("imagen-paquete");
    
  
    const tarjetaDestino = document.getElementById("card_" + (index + 1));
    
    imgElement.addEventListener("click",function(){
    window.location.href = "ConfirmacionReserva.html";
    }) 

    if (tarjetaDestino) {
        tarjetaDestino.appendChild(imgElement);
    }
});

