import { FactorialCalculator } from "./Factorial.js";
const numero = document.querySelector("#num_numero");
const btnVerificarFactorial = document.querySelector("#btn_verificar");
const respuesta7 = document.querySelector("#resultado");
function calcularFactorial(e) {
    e.preventDefault();
    const calculadora = new FactorialCalculator();
    respuesta7.innerHTML = "El factorial es: " + calculadora.calcularRecursivo(Number(numero.value));
}
btnVerificarFactorial.addEventListener("click", calcularFactorial);
