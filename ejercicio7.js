let pares = 0;
let impares = 0;

for (i = 1; i <= 10; i++) {

    let numero = parseInt(prompt("Ingresa 10 números:"));

    if (numero % 2 === 0) {
        pares++;

    } else {
        impares++;
    }
    
}

console.log(`
    Números pares: ${pares}
    Números impares: ${impares}
    `);

