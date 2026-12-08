
console.log("Bienvenido a Explora Ecuador");

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    document.getElementById("respuesta").textContent =
        "¡Gracias, " + nombre + "! Tu solicitud ha sido registrada.";

    formulario.reset();
});
// Tercera mejora: mensaje de bienvenida
window.addEventListener("load", function () {
    console.log("¡Bienvenido a Explora Ecuador!");
});