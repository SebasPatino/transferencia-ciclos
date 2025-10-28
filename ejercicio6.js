// Genera un número aleatorio entre 1 y 20
const azar = Math.floor(Math.random() * 20) + 1;

// Controla si el usuario ya adivinó el número 
let adivinar = false;

// El ciclo se repite hasta que el usuario adivine
while (!adivinar) {
    
    let intento = parseInt(prompt("Ingrese un número:"))

    // Compara el intento del usuario con el número secreto
    if (intento === azar) {

        console.log(`Advinaste el número: ${azar}`);
        adivinar = true
        
    } else if (intento < azar) {

        console.log("El número aleatorio es mayor");     // Si el número es menor al secreto, damos una pista

    } else {

        console.log("El número secreto es menor");       // Si el número es mayor al secreto, damos otra pista
        
    }

}