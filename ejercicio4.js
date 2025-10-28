const estudiantes = 5;      // Número total de estudiantes


// Ciclo principal: recorre a cada estudiante
for (let i = 1; i <= estudiantes; i++) {

    console.log(`Estudiante N° ${i}`);
    

    let suma_notas = 0;     // Acumulador para las notas del estudiante

     // Ciclo interno: pide las 3 notas de cada estudiante
    for (let n = 1; n <= 3; n++) {

        let nota = parseInt(prompt(`Ingrese la nota ${n} del estudiante ${i}:`));
        suma_notas += nota;     // Se van sumando las notas

    }
    
     // Calculamos el promedio del estudiante
    let promedio = suma_notas / 3;

    console.log(`El promedio del estudiante ${i} es ${promedio}`);
    
    // Si el promedio es mayor o igual a 3, el estudiante aprueba
    if (promedio >= 3) {
        
        console.log("Aprobado");
    
     // Si el promedio es menor que 3, el estudiante reprueba
    } else {

        console.log("Reprobado");
        
    }

}