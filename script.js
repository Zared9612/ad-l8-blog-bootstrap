function enviarMensaje(event) {
    event.preventDefault();

    document.getElementById("alerta").classList.remove("d-none");
}

function cerrarAlerta() {
    document.getElementById("alerta").classList.add("d-none");
}