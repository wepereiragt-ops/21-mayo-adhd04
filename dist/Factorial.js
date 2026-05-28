export class FactorialCalculator {
    calcularRecursivo(n) {
        if (n < 0) {
            throw new Error("El número no puede ser negativo");
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        return n * this.calcularRecursivo(n - 1);
    }
}
