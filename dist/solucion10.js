import { ContarVocales } from "./ContarVocales.js";
const txtTexto = document.querySelector("#txt_texto");
const btnVerificarVocales = document.querySelector("#btn_verificar");
const respuesta6 = document.querySelector("#resultado");
function verificarVocales(e) {
    e.preventDefault();
    const texto = txtTexto.value;
    const contarVocales = new ContarVocales();
    contarVocales.setTexto(texto);
    const totalVocales = contarVocales.contarVocales2();
    respuesta6.innerHTML = "Total de vocales: " + totalVocales;
}
btnVerificarVocales.addEventListener("click", verificarVocales);
