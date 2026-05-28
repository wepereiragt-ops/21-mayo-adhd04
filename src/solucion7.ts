
import { FactorialCalculator } from "./Factorial.js";

//no obliga a indicar de donde procede la asignación
const numero = document.querySelector("#num_numero") as HTMLInputElement;
const btnVerificarFactorial = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta7     = document.querySelector("#resultado") as HTMLElement;

function calcularFactorial(e:Event){
    e.preventDefault()
    const calculadora = new FactorialCalculator();

    respuesta7.innerHTML="El factorial es: " + calculadora.calcularRecursivo(Number(numero.value));
}

btnVerificarFactorial.addEventListener("click", calcularFactorial);
