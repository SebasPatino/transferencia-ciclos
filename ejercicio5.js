let continuar = true;       // Controla si el usuario sigue comprando
let total_compra = 0;       // Acumula el valor total de los productos

while (continuar) {
    
    // Pedimos el precio del producto
    let precio = parseInt(prompt("Ingrese el precio del producto:"));
    total_compra += precio;      // Acumulamos el total de la compra
    console.log(`Producto agregado. Total acumulado: $${total_compra}`);

    // Preguntamos si el usuario desea continuar
    let respuesta = prompt("Quieres agregar otro producto? (si / no)");

     // Si la respuesta no es "si", se termina el ciclo
    if (respuesta !== "si") {

        continuar = false;
        
    }

}

// Si el total supera los $100.000, se aplica el 10% de descuento
if (total_compra > 100000) {
    
    let descuento = total_compra * 0.10;
    let final = total_compra - descuento;

    console.log(
        `Total de la compra: $${total_compra}
        Total a pagar con descuento (10%): $${final}`
    );
    
// Si no cumple la condición, no se aplica descuento
} else {
    
    console.log(
        `Total de la compra: $${total_compra}
        No aplica descuento`
    );
    
}