"use strict";
const txtTexto = document.querySelector("#txt_texto");
const btnVerificarTextoInverso = document.querySelector("#btn_verificar");
const respuesta6 = document.querySelector("#resultado");
function verificarTextoInverso(e) {
    e.preventDefault();
    const texto = txtTexto.value;
    const textoInverso = texto.split("").reverse().join("");
    respuesta6.innerHTML = "Texto inverso: " + textoInverso;
}
btnVerificarTextoInverso.addEventListener("click", verificarTextoInverso);
