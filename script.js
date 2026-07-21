let numeroAnterior = "";
let operacion = "";
let numeroActual = "";

const pantalla = document.getElementById("pantalla");


function agregarNumero(numero) {

    numeroActual = numeroActual + numero;

    pantalla.value = numeroActual;
}


function seleccionarOperacion(op) {

    if (numeroActual === "") {
        return;
    }

    numeroAnterior = numeroActual;

    operacion = op;

    numeroActual = "";

    pantalla.value = numeroAnterior + " " + op;
}


function calcular() {

    if (numeroAnterior === "" || numeroActual === "" || operacion === "") {
        return;
    }

    let resultado;

    let num1 = Number(numeroAnterior);
    let num2 = Number(numeroActual);

    if (operacion === "+") {
        resultado = num1 + num2;
    } 
    else if (operacion === "-") {
        resultado = num1 - num2;
    } 
    else if (operacion === "*") {
        resultado = num1 * num2;
    } 
    else if (operacion === "/") {

        if (num2 === 0) {
            pantalla.value = "Error";
            return;
        }

        resultado = num1 / num2;
    }

    pantalla.value = resultado;

    numeroActual = resultado.toString();

    numeroAnterior = "";
    operacion = "";
}


function limpiar() {

    numeroAnterior = "";
    operacion = "";
    numeroActual = "";

    pantalla.value = "";
}