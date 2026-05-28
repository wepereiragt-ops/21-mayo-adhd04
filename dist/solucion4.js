import { MayorMenor } from "./MayorMenor.js";
const objetoMayorMenor = new MayorMenor();
const btnVerificarMayorMenor = document.querySelector("#btn_verificarMayorMenor");
const respuesta4 = document.querySelector("#resultado");
btnVerificarMayorMenor.addEventListener("click", (e) => {
    e.preventDefault();
    const valor1 = Number(document.querySelector("#num_numero1").value);
    const valor2 = Number(document.querySelector("#num_numero2").value);
    const valor3 = Number(document.querySelector("#num_numero3").value);
    objetoMayorMenor.setValor1(valor1);
    objetoMayorMenor.setValor2(valor2);
    objetoMayorMenor.setValor3(valor3);
    respuesta4.innerHTML = "El número mayor es: " + objetoMayorMenor.calcularMayor() + "<br>El número menor es: " + objetoMayorMenor.calcularMenor();
});
