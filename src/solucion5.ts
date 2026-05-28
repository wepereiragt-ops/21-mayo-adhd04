//no obliga a indicar de donde procede la asignación
const numBase2 = document.querySelector("#num_base") as HTMLInputElement;
const numExponente = document.querySelector("#num_exponente") as HTMLInputElement;

const btnPotencia = document.querySelector("#btn_area") as HTMLButtonElement;
const respuesta5 = document.querySelector("#resultado") as HTMLElement;

function calcularPotencia(e:Event){
    e.preventDefault()
    let potencia:number;
    potencia = Math.pow(parseFloat(numBase2.value), parseFloat(numExponente.value));
    respuesta5.innerHTML="La potencia es: " + potencia.toString();
}

btnPotencia.addEventListener("click",calcularPotencia);

