"use strict";
const numBase2 = document.querySelector("#num_base");
const numExponente = document.querySelector("#num_exponente");
const btnPotencia = document.querySelector("#btn_area");
const respuesta5 = document.querySelector("#resultado");
function calcularPotencia(e) {
    e.preventDefault();
    let potencia;
    potencia = Math.pow(parseFloat(numBase2.value), parseFloat(numExponente.value));
    respuesta5.innerHTML = "La potencia es: " + potencia.toString();
}
btnPotencia.addEventListener("click", calcularPotencia);
