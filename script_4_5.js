// =================================================================
// LECCIÓN 4: Funciones en JavaScript
// =================================================================

// 1. Crear funciones para cada operación matemática.
// 2. Implementar una función que reciba parámetros y retorne un resultado.
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Error";
    }
    return a / b;
}

// =================================================================
// LECCIÓN 5: Conceptos básicos de objetos en JavaScript
// =================================================================

// 1. Crear un objeto con propiedades y valores.
const gestorCalculadora = {
    // Propiedades
    usuario: "Estudiante JS",
    historial: [], // Aquí guardaremos nuestro arreglo de objetos

    // 2. Implementar métodos dentro de un objeto.
    registrarOperacion: function(num1, num2, tipoOperacion, resultadoFinal) {
        // Objeto interno que representa una sola operación
        const nuevoRegistro = {
            numero1: num1,
            numero2: num2,
            operacion: tipoOperacion,
            resultado: resultadoFinal
        };
        
        // Guardamos el objeto en el arreglo
        this.historial.push(nuevoRegistro);
    },

    // 3. Usar un arreglo de objetos y recorrerlo con forEach().
    imprimirHistorial: function() {
        console.log(`\n=== Historial de Operaciones de ${this.usuario} ===`);
        
        this.historial.forEach(function(item, index) {
            console.log(`Operación ${index + 1}: ${item.numero1} ${item.operacion} ${item.numero2} = ${item.resultado}`);
        });
    }
};

// =================================================================
// INTEGRACIÓN: Llamar funciones dentro de otras funciones
// =================================================================

// 3. (Lección 4) Llamar funciones dentro de otras funciones para optimizar.
function iniciarPrograma() {
    // Simulamos la entrada de datos (puedes cambiarlo a prompt si lo deseas)
    let n1 = parseFloat(prompt("Ingresa el primer número:"));
    let n2 = parseFloat(prompt("Ingresa el segundo número:"));

    if (isNaN(n1) || isNaN(n2)) {
        console.log("Por favor, ingresa números válidos.");
        return; 
    }

    // Llamamos a las funciones matemáticas pasándoles los parámetros
    let resSuma = sumar(n1, n2);
    let resMultiplicacion = multiplicar(n1, n2);

    // Llamamos a los métodos del objeto para guardar la información
    gestorCalculadora.registrarOperacion(n1, n2, "+", resSuma);
    gestorCalculadora.registrarOperacion(n1, n2, "*", resMultiplicacion);

    // Finalmente, llamamos al método que recorre e imprime el arreglo
    gestorCalculadora.imprimirHistorial();
}

// Ejecutamos la función principal
iniciarPrograma();