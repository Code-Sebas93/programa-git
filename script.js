// =======================
// 1. Reloj en tiempo real
// =======================
function actualizarReloj() {
    let fecha = new Date();
    document.getElementById("reloj").innerHTML =
        "Fecha y hora: " + fecha.toLocaleString();
}
setInterval(actualizarReloj, 1000);

// =======================
// 2. Validación de formulario
// =======================
document.getElementById("formContacto").addEventListener("submit", function(e) {
    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Por favor, completa todos los campos antes de enviar.");
        e.preventDefault(); // Evita que se envíe el formulario
    } else {
        alert("Gracias por contactarnos, " + nombre + ". Te responderemos pronto.");
    }
});

// =======================
// 3. Efectos al pasar el mouse sobre productos
// =======================
function cambiarTexto(elemento) {
    elemento.style.color = "gold";
    elemento.style.fontWeight = "bold";
    elemento.innerHTML += " ⭐";
}

function restaurarTexto(elemento) {
    elemento.style.color = "";
    elemento.style.fontWeight = "";
    elemento.innerHTML = elemento.innerHTML.replace(" ⭐", "");
}
