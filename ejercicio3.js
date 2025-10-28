const saldo_inicial = 1000000;      // Saldo inicial definido como constante
let saldo = saldo_inicial;          // Variable que se irá actualizando
let continuar = true;               // Controla si el usuario desea seguir usando el cajero

console.log(`Bienvenido, su saldo es de $${saldo}`);

while (continuar) {
    
     // Solicitamos el monto a retirar
    let retiro = parseInt(prompt("Ingrese el monto a retirar"));

    if (retiro > saldo) {

        // Si el monto es mayor al saldo disponible, no se permite el retiro
        console.log("Fondos insuficientes. Intenta con otro valor");
        
    } else {     // Si pasa las validaciones, se realiza el retiro
        
        saldo -= retiro
        console.log(`Retiro exitoso. Saldo restante $${saldo}`);
        
     // Si el saldo llega a cero, no se pueden hacer más retiros       
    } if (saldo === 0) {
        
        console.log("Su saldo se ha agotado, no permite hacer la transacción");
        
    } 
    
    // Preguntamos si desea realizar otra operación
    let respuesta = prompt("Desea realizar otro retiro? (si / no)");

    // Si la respuesta no es "si", termina el ciclo
    if (respuesta !== "si") {
        
        continuar = false
        console.log(`Su saldo final es de $${saldo}`);

    }

}