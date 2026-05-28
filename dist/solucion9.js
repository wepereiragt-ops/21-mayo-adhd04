import { NumeroPrimo } from "./NumeroPrimo.js";
const numeroPrimo = document.querySelector("#num_numero");
const btnVerificarPrimo = document.querySelector("#btn_verificar");
const respuesta9 = document.querySelector("#resultado");
function verificarNumeroPrimo(e) {
    e.preventDefault();
    const objetoNumeroPrimo = new NumeroPrimo();
    if (objetoNumeroPrimo.verificarNumeroPrimo(Number(numeroPrimo.value))) {
        respuesta9.innerHTML = "El número es primo";
    }
    else {
        respuesta9.innerHTML = "El número no es primo";
    }
}
btnVerificarPrimo.addEventListener("click", verificarNumeroPrimo);
