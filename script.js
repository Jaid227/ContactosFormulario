document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let formMsg = document.getElementById("formMsg");

    if(nombre.length < 3){
        formMsg.innerText = "Nombre inválido";
        formMsg.style.color = "red";
        return;
    }

    if(!email.includes("@")){
        formMsg.innerText = "Correo inválido";
        formMsg.style.color = "red";
        return;
    }

    if(telefono.length < 8){
        formMsg.innerText = "Teléfono inválido";
        formMsg.style.color = "red";
        return;
    }

    if(mensaje.length < 5){
        formMsg.innerText = "Mensaje muy corto";
        formMsg.style.color = "red";
        return;
    }

    let datos = {
        nombre: nombre,
        email: email,
        telefono: telefono,
        mensaje: mensaje
    };

    fetch("https://script.google.com/macros/s/AKfycbyNQdIAQfLRgaZ2q_2_Bc_3IRhQHebJWVxznNvQYeowPzX2swmvS1Q2Yfj2854MDUrazQ/exec", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(response => response.text())
    .then(data => {
        formMsg.innerText = "Mensaje guardado correctamente ✅";
        formMsg.style.color = "lightgreen";
        document.getElementById("contactForm").reset();
    })
    .catch(error => {
        formMsg.innerText = "Error al guardar ❌";
        formMsg.style.color = "red";
        console.log(error);
    });


});
