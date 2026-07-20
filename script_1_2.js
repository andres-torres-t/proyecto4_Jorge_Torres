//entrada de datos - tarea 1
let numero1 = parseFloat(prompt("Ingrese primer número"));
let numero2 = parseFloat(prompt("Ingrese segundo número"));

//operaciones matematicas
const suma = numero1 + numero2;
const resta = numero1 - numero2;
const multiplicacion = numero1 * numero2;
const division = numero1 / numero2;
//ejemplo de if
if (suma > 10) {
    console.log("La suma es mayor que 10");
}
//ejemplo de if/elese
if(multiplicacion > 20){
    console.log("La multiplicación es mayor que 20");
} else {
    console.log("La multiplicación no es mayor que 20");
}
//ejemplo de switch
switch (division){
    case 0:{
        console.log("La division es igual a 0");
        break;
    }
    case 2:{
        console.log("La división es igual a 2");
        break;
    }
    case 4:{
        console.log("La división es igual a 4");
        break;
    }
    default:{
        console.log("La división no es igual a 0, 2 ni 4");
        break;
    }
}   

//salida de datos
console.log("Primer número: " + numero1);
console.log("Segundo número: " + numero2);
console.log("Suma: " + suma);
console.log("Resta: " + resta);
console.log("Multiplicación: " + multiplicacion);
console.log("División: " + division);

