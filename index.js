let precio = 400000;
let cantidad = 0;

const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const valorTotalSpan = document.querySelector(".valor-total");

precioSpan.innerHTML = precio;

function aumentar() {
    cantidad++;
    actualizarPantalla();
}

function disminuir() {
    if (cantidad > 0) { 
        cantidad--;
        actualizarPantalla();
    }
}

function actualizarPantalla() {
    cantidadSpan.innerHTML = cantidad;
    let total = cantidad * precio;
    valorTotalSpan.innerHTML = total;
}