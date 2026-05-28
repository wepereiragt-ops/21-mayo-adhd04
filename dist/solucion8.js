import { NumeroPerfecto } from "./NumeroPerfecto.js";
const numeroPerfecto = document.querySelector("#num_numero");
const btnVerificarPerfecto = document.querySelector("#btn_verificar");
const respuesta8 = document.querySelector("#resultado");
function verificarNumeroPerfecto(e) {
    e.preventDefault();
    const objetoNumeroPerfecto = new NumeroPerfecto();
    if (objetoNumeroPerfecto.verificarNumeroPerfecto(Number(numeroPerfecto.value))) {
        respuesta8.innerHTML = "El número es perfecto";
    }
    else {
        respuesta8.innerHTML = "El número no es perfecto";
    }
}
btnVerificarPerfecto.addEventListener("click", verificarNumeroPerfecto);
