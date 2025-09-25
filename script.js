function toggleDescripcion(id) {
    let desc = document.getElementById(id);
    if (desc.style.display === "none" || desc.style.display === "") {
        desc.style.display = "block";
    } else {
        desc.style.display = "none";
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function agregarVehiculo() {
    let nuevo = document.createElement("article");

    let idDescripcion = "desc-" + Date.now();
    let idImagen = "img-" + Date.now();
    let idFile = "file-" + Date.now();

    nuevo.innerHTML = `
        <img id="${idImagen}" src="placeholder.jpg" alt="Vehículo nuevo" width="250">
        <h1 contenteditable="true">Nuevo Vehículo (edita aquí)</h1>
        <p id="${idDescripcion}" contenteditable="true">
            Escribe aquí la descripción del vehículo...
        </p>
        <input type="file" id="${idFile}" accept="image/*" onchange="cargarImagen('${idImagen}', '${idFile}')">
        <br><br>
        <button onclick="toggleDescripcion('${idDescripcion}')">Mostrar/Ocultar</button>
        <button onclick="eliminarEsteVehiculo(this)">Eliminar</button>
    `;

    document.getElementById("extra").appendChild(nuevo);
    actualizarContador();
}

function cargarImagen(idImagen, idFile) {
    let fileInput = document.getElementById(idFile);
    if (fileInput.files && fileInput.files[0]) {
        let reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById(idImagen).src = e.target.result;
        };
        reader.readAsDataURL(fileInput.files[0]);
    }
}

function eliminarEsteVehiculo(boton) {
    let articulo = boton.closest("article");
    articulo.remove();
    actualizarContador();
}

function validarNumero() {
    try {
        let input = prompt("Ingresa un número:");
        if (isNaN(input) || input === "") {
            throw "El valor no es un número válido.";
        }
        alert("Ingresaste el número: " + input);
    } catch (error) {
        alert("Error: " + error);
    }
}

function actualizarContador() {
    let total = document.querySelectorAll("article").length;
    document.getElementById("contador").textContent = "Total de vehículos: " + total;
}

document.addEventListener("DOMContentLoaded", actualizarContador);
