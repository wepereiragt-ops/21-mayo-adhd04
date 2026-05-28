export class FactorialCalculator {
    // Método recursivo
    public calcularRecursivo(n: number): number {
        if (n < 0) {
            throw new Error("El número no puede ser negativo");
        }
        // Caso base
        if (n === 0 || n === 1) {
            return 1;
        }
        // Llamada recursiva
        return n * this.calcularRecursivo(n - 1);
    }
}

