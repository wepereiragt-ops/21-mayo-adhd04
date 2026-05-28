/*export servirá para poder utilizar la clase en otro archivo que sera donde cree el objeto*/
export class MayorMenor {
    private valor1: number= 0;
    private valor2: number= 0;
    private valor3: number= 0;

    setValor1(valor1: number): void {
        this.valor1 = valor1;
    }

    setValor2(valor2: number): void {
        this.valor2 = valor2;
    }

    setValor3(valor3: number): void {
        this.valor3 = valor3;
    }

    getValor1(): number {
        return this.valor1;
    }

    getValor2(): number {
        return this.valor2;
    }  

    getValor3(): number {
        return this.valor3;
    }

    /*método para calcular el valor mayor */
    calcularMayor(): number {
        let mayor: number = this.valor1;

            if (this.valor2 > mayor) {
                mayor = this.valor2;
            }
            if (this.valor3 > mayor) {
                mayor = this.valor3;
            }
        return mayor;
 
    }

    /*método para calcular el valor menor */
    calcularMenor(): number {
        let menor: number = this.valor1;
            if (this.valor2 < menor) {
                menor = this.valor2;
            }
            if (this.valor3 < menor) {
                menor = this.valor3;
            }
        return menor;
    }
}
