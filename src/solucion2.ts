//no obliga a indicar de donde procede la asignación
const numAltura = document.querySelector("#num_altura") as HTMLInputElement;
const numBase = document.querySelector("#num_base") as HTMLInputElement;
const btnArea = document.querySelector("#btn_area") as HTMLButtonElement;
const respuesta2 = document.querySelector("#resultado") as HTMLElement;

function calcularAreaTriangulo(e:Event){
    e.preventDefault()
    let area:number;
    area = (parseFloat(numBase.value) * parseFloat(numAltura.value)) / 2;
    respuesta2.innerHTML="El área es: " + area;
}

btnArea.addEventListener("click",calcularAreaTriangulo);

