export class NumeroPerfecto {

    verificarNumeroPerfecto(numero: number): boolean {

        let suma: number = 0;

        for (let i = 1; i < numero; i++) {

            if (numero % i === 0) {
                suma += i;
            }

        }

        if (suma === numero) {
            return true;
        } else {
            return false;
        }

    }

}