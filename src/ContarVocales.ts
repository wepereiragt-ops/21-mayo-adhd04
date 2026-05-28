export class ContarVocales {

    private texto:string= "";
    private contar:number= 0;
    private vocales:string = "aeiouAEIOUáéíóúÁÉÍÓÚ";
    
    public getTexto(): string {
        return this.texto;
    }
    public setTexto(texto: string): void {
        this.texto = texto;
    }

    public contarVocales2():number {
        for(let letra of this.texto){
            if(this.vocales.includes(letra)){
                this.contar++;
            }
        }
        return this.contar;
    }
}
