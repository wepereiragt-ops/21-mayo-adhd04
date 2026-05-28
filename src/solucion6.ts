//no obliga a indicar de donde procede la asignación
const txtTexto = document.querySelector("#txt_texto") as HTMLInputElement;
const btnVerificarTextoInverso = document.querySelector("#btn_verificar") as HTMLButtonElement;
const respuesta6 = document.querySelector("#resultado") as HTMLElement;

function verificarTextoInverso(e:Event){
    e.preventDefault()
    const texto = txtTexto.value;
    const textoInverso = texto.split("").reverse().join("");
    respuesta6.innerHTML = "Texto inverso: " + textoInverso;
}

btnVerificarTextoInverso.addEventListener("click",verificarTextoInverso);

