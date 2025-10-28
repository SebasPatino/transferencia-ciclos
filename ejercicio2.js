let continuar = true

while (continuar) {
    
    let numero = parseInt(prompt("Ingrese un número"));

    if (typeof numero === 'number') {
        for (let i = 1; i <= 12; i++) {

            let resultado = numero * i;
            console.log(`${numero} x ${i} = ${resultado}`);

        }

    } else {

        console.log("Por favor, ingrese un valor válido.");

    }

    let respuesta = prompt("Desea consultar otra tabla? (si / no)");

    if (respuesta !== "si") {

    continuar = false
    console.log("Programa finalizado");
    
    }

}
