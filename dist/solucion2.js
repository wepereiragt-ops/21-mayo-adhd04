"use strict";
const numAltura = document.querySelector("#num_altura");
const numBase = document.querySelector("#num_base");
const btnArea = document.querySelector("#btn_area");
const respuesta2 = document.querySelector("#resultado");
function calcularAreaTriangulo(e) {
    e.preventDefault();
    let area;
    area = (parseFloat(numBase.value) * parseFloat(numAltura.value)) / 2;
    respuesta2.innerHTML = "El área es: " + area;
}
btnArea.addEventListener("click", calcularAreaTriangulo);
