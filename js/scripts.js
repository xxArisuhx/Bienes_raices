//Aplicar validación al formulario de Contacto
//Esperar a que el contenido de la página este cargado
 
document.addEventListener("DOMContentLoaded", function(){
 
    //seleccionar el formulario
    const formulario = document.querySelector(".contacto");
 
    //Escuchar el evento de envio del formulario
    formulario.addEventListener("submit", function(event){
 
    //prevenir el envio por defecto del formulario si tiene errores
    event.preventDefault();
 
    //Validar los campos necesarios del formulario
 
    let validacionExitosa = true;
 
    //Obtener referencias de los campos del formulario
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const telefono = document.getElementById("telefono");
    const mensaje = document.getElementById("mensaje");
    const opciones = document.getElementById("opciones");
    const fecha = document.getElementById("fecha");
    const hora = document.getElementById("hora");
 
    //validar nombre
 
    if (nombre.value.trim()=== ""){
        alert("El campo nombre es obligatorio.");
        validacionExitosa = false;
    }
 
    //validar email
 
    if (email.value.trim()=== ""){
        alert("El campo E-mail es obligatorio.");
        validacionExitosa = false;
    }
 
    //validar teléfono
 
    if (telefono.value.trim()=== ""){
        alert("El campo telefono es obligatorio.");
        validacionExitosa = false;
    }else if (!/^\d{11}$/.test(telefono.value)){
        alert("El campo telefono debe contener 11 digitos.");
        validacionExitosa = false;
    }
 
    //validar campo mensaje
 
    if (mensaje.value.trim()=== ""){
        alert("El campo Mensaje es obligatorio.");
        validacionExitosa = false;
    }
 
    //validar select  opciones
 
    if (opciones.value === ""){
        alert("Debe seleccionar una opción: Vende o Compra.");
        validacionExitosa = false;
    }
 
    //Validar si se eligio el telefono como metodo de contacto
    const metodoContacto = document.querySelector("input[name='contacto']:checked");
    if (metodoContacto && metodoContacto.value === "telefono"){
        //validar fecha y hora si se eleigio telefono
        if (fecha.value === ""){
            alert("Debe seleccionar una fecha para ser contactado");
            validacionExitosa = false;
        }
        if (hora.value === ""){
            alert("Debe seleccionar una hora para ser contactado");
            validacionExitosa = false;
        }
    }
 
    //Si todas las validaciones son exitosas, enviar el formulario
 
    if (validacionExitosa){
        alert("Formulario enviado de forma exitosa.");
        formulario.submit();
    }
 
    });
 
});
 