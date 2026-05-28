import {ContarVocales} from "./ContarVocales.js";

//no obliga a indicar de donde procede la asignación
const txtTexto = document.querySelector("#txt_texto") as HTMLInputElement;
const btnVerificarVocales = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta6 = document.querySelector("#resultado") as HTMLElement;

function verificarVocales(e:Event){
    e.preventDefault()
    const texto = txtTexto.value;
    const contarVocales = new ContarVocales();
    contarVocales.setTexto(texto);
    const totalVocales = contarVocales.contarVocales2();
    respuesta6.innerHTML = "Total de vocales: " + totalVocales;
}

btnVerificarVocales.addEventListener("click",verificarVocales);

