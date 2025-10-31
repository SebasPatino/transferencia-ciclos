let continuar = true    // Controla si el programa sigue repitiéndose

while (continuar) {
    
    let numero = parseInt(prompt("Ingrese un número"));      // Pedimos al usuario un número

    // Verificamos si el valor ingresado es un número válido (no NaN)
    if (typeof numero === 'number') {

        // Si es un número, mostramos su tabla hasta el 12
        for (let i = 1; i <= 12; i++) {

            let resultado = numero * i;
            console.log(`${numero} x ${i} = ${resultado}`);

        }

    } else {

         // Si no es un número, mostramos un mensaje de error
        console.log("Por favor, ingrese un valor válido.");

    }

    // Preguntamos si desea continuar
    let respuesta = prompt("Desea consultar otra tabla? (si / no)");

    // Si la respuesta no es “si”, se detiene el ciclo
    if (respuesta !== "si") {

        continuar = false
        console.log("Programa finalizado");

    }

}
