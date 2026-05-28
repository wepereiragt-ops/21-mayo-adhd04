"use strict";
const Numero = document.querySelector("#numero");
const btnVerificar = document.querySelector("#btn_verificar");
const respuesta3 = document.querySelector("#resultado");
function verificarNumeroPar(e) {
    e.preventDefault();
    let esPar;
    esPar = parseFloat(Numero.value) % 2 === 0;
    respuesta3.innerHTML = "El número es: " + (esPar ? "par" : "impar");
}
btnVerificar.addEventListener("click", verificarNumeroPar);
