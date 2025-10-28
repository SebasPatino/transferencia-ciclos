// Mostrar mensaje inicial en consola
console.log("Número primos entre 1 y 50");

// Recorremos todos los números del 1 al 50
for (let i = 2; i <= 50; i++) {

    let primo = true;        // Suponemos que el número es primo
    
    // Recorremos los posibles divisores del número actual (desde 2 hasta uno antes de él)
    for (let numero = 2; numero < i; numero++) {
        // Si el número actual (i) es divisible por otro número (numero), entonces no es primo.
        if (i % numero === 0){
            primo = false;
        }
    }

    // Si después del ciclo interno sigue siendo primo, significa que no se encontró ningún divisor.
    if (primo) {
    console.log(i);
    }

}
