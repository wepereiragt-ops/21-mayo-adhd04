export class NumeroPerfecto {
    verificarNumeroPerfecto(numero) {
        let suma = 0;
        for (let i = 1; i < numero; i++) {
            if (numero % i === 0) {
                suma += i;
            }
        }
        if (suma === numero) {
            return true;
        }
        else {
            return false;
        }
    }
}
