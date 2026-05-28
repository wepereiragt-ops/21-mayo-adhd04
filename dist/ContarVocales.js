export class ContarVocales {
    constructor() {
        this.texto = "";
        this.contar = 0;
        this.vocales = "aeiouAEIOUáéíóúÁÉÍÓÚ";
    }
    getTexto() {
        return this.texto;
    }
    setTexto(texto) {
        this.texto = texto;
    }
    contarVocales2() {
        for (let letra of this.texto) {
            if (this.vocales.includes(letra)) {
                this.contar++;
            }
        }
        return this.contar;
    }
}
