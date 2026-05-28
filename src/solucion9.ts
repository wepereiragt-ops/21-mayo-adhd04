import { NumeroPrimo } from "./NumeroPrimo.js";

const numeroPrimo = document.querySelector("#num_numero") as HTMLInputElement;
const btnVerificarPrimo = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta9     = document.querySelector("#resultado") as HTMLElement;

function verificarNumeroPrimo(e:Event){
    e.preventDefault()
    const objetoNumeroPrimo = new NumeroPrimo();

    if(objetoNumeroPrimo.verificarNumeroPrimo(Number(numeroPrimo.value))){
        respuesta9.innerHTML="El número es primo";
    }else{
        respuesta9.innerHTML="El número no es primo";
    }
    
}

btnVerificarPrimo.addEventListener("click", verificarNumeroPrimo);