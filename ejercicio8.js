// Usuario y contraseña correctos
const usario_correcto = "sebas";
const contrasena_correcta = 12345;

let intento = 0;    // Contador de intentos

// Mientras el usuario tenga menos de 3 intentos
while (intento < 3) {
    
    // Pedimos los datos al usuario
    let usuario = prompt("Ingresa el usuario:")
    let contrasena = parseInt(prompt("Ingresa la contraseña:"))

     // Comprobamos si ambos son correctos
    if (usuario === usario_correcto && contrasena === contrasena_correcta) {
        
        console.log("Acceso concedido");
        break;  // Salimos del ciclo si es correcto

    } else {
        
        console.log("Acceso denegado. Usuario o contraseña incorrectos. Favor verifica e intentalo de nuevo.");
        intento++;  // Sumamos un intento

    }

    // Si ya usó los 3 intentos
    if (intento === 3) {
        
        console.log("Acceso denegado. Muchos intentos fallidos.");
        
    }

}
