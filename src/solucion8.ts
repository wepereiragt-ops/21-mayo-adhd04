import { NumeroPerfecto } from "./NumeroPerfecto.js";

//no obliga a indicar de donde procede la asignación
const numeroPerfecto = document.querySelector("#num_numero") as HTMLInputElement;
const btnVerificarPerfecto = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta8     = document.querySelector("#resultado") as HTMLElement;

function verificarNumeroPerfecto(e:Event){
    e.preventDefault()
    const objetoNumeroPerfecto = new NumeroPerfecto();

    if(objetoNumeroPerfecto.verificarNumeroPerfecto(Number(numeroPerfecto.value))){
        respuesta8.innerHTML="El número es perfecto";
    }else{
        respuesta8.innerHTML="El número no es perfecto";
    }
}

btnVerificarPerfecto.addEventListener("click", verificarNumeroPerfecto);