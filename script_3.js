// =================================================================
// LECCIÓN 3: Arreglos y ciclos
// =================================================================

// 1. Crear un arreglo con una lista de elementos.
// Vamos a simular una lista de números que un usuario ingresó a la calculadora.
const valoresNumericos = [15, -5, 0, 24, -8, 10, 3];

console.log("=== ARREGLO ORIGINAL ===");
console.log(valoresNumericos);

// =================================================================
// 2. Usar 'for' y 'while' para recorrer arreglos.
// =================================================================

console.log("\n=== RECORRIENDO CON FOR ===");
// El ciclo for es ideal cuando sabemos exactamente cuántos elementos hay (usando .length)
for (let i = 0; i < valoresNumericos.length; i++) {
    console.log(`Elemento en el índice ${i}: ${valoresNumericos[i]}`);
}

console.log("\n=== RECORRIENDO CON WHILE ===");
// El ciclo while requiere que declaremos el contador afuera y lo incrementemos adentro
let contador = 0;
while (contador < valoresNumericos.length) {
    console.log(`Valor procesado: ${valoresNumericos[contador]}`);
    contador++; // Crucial: si olvidamos esto, creamos un bucle infinito
}

// =================================================================
// 3. Implementar una función que filtre elementos según una condición.
// =================================================================

// Esta función recibe un arreglo completo y devuelve uno nuevo solo con los números mayores a cero.
function filtrarNumerosPositivos(arreglo) {
    let arregloFiltrado = []; // Creamos un nuevo arreglo vacío para guardar los resultados
    
    for (let i = 0; i < arreglo.length; i++) {
        // CONDICIÓN: Si el número actual es mayor a 0, lo guardamos.
        if (arreglo[i] > 0) {
            arregloFiltrado.push(arreglo[i]);
        }
    }
    
    return arregloFiltrado; // Retornamos el nuevo arreglo
}

console.log("\n=== FILTRANDO ELEMENTOS ===");
// Ejecutamos la función pasándole nuestro arreglo original
const soloPositivos = filtrarNumerosPositivos(valoresNumericos);

console.log("Arreglo original:", valoresNumericos);
console.log("Arreglo filtrado (solo positivos):", soloPositivos);