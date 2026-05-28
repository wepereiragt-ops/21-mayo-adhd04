//no obliga a indicar de donde procede la asignación
const Numero = document.querySelector("#numero") as HTMLInputElement;
const btnVerificar = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta3 = document.querySelector("#resultado") as HTMLElement;

function verificarNumeroPar(e:Event){
    e.preventDefault()
    let esPar:boolean;
    esPar = parseFloat(Numero.value) % 2 === 0;
    respuesta3.innerHTML="El número es: " + (esPar ? "par" : "impar");
}

btnVerificar.addEventListener("click",verificarNumeroPar);

