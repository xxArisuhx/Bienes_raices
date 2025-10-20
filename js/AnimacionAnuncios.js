// Esperar a que cargue el contenido de la página completamente
document.addEventListener("DOMContentLoaded", function() {
    // Seleccionar las IMG dentro del documento html Anuncios
    const imagenesAnuncios = document.querySelectorAll(".anuncio img");

    // Iterar sobre cada imagen seleccionada
    imagenesAnuncios.forEach(imagen => {
        // agregar evento mouseOver que se active cuando pase el cursor por la imagen
        imagen.addEventListener("mouseover", function() {
            // Cambiar opacidad y aumentar tamaño al pasar el cursor
            imagen.style.transition = "transform 0.3s, opacity 0.3s"; // aplica transición suave
            imagen.style.opacity = "0.8"; // efecto de atenuación
            imagen.style.transform = "scale(1.05)"; // aumenta el tamano 5%
        });

        //Agregar un evento de mouseout para cuando se retire el cursor de la imagen

        imagen.addEventListener("mouseout", function(){
            //Restablecer opacidad y tama;o cuando el mouse se retire
            imagen.style.opacity = "1"; //restaura la pacidad a su valor original
            imagen.style.transform = "scale(1)"; //restura al tama;o original
        });
    });
});