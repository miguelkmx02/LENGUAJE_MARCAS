/*
console.log('¡El archivo de JS está funcionando!');

const patata = document.getElementById('boton');
const lechuga = document.getElementById('mensaje');

patata.addEventListener('click',() => {
    console.log('El botón ha sido pulsado corecctamente.');
    lechuga.textContent = 'Este mensaje ha sido generado por arte de magia';
});
*/
console.log('¡El archivo de JS está funcionando!');
const btn = document.getElementById('boton');
const btn1 = document.getElementById('boton1');
const btn2 = document.getElementById('boton2');
const btn3 = document.getElementById('boton3');
const btn4 = document.getElementById('boton4');
const btn5 = document.getElementById('boton5');
const btn6 = document.getElementById('boton6');
const btn7 = document.getElementById('boton7');
const btn8 = document.getElementById('boton8');
const btn9 = document.getElementById('boton9');
const btn10 = document.getElementById('boton10');
const btn11 = document.getElementById('boton11');
const btn12 = document.getElementById('boton12');
const mnsj = document.getElementById('mensaje');

btn.addEventListener('click', () => {
    console.log('El botón funciona');
    mnsj.textContent = 'Hola Mundo';
});

btn1.addEventListener('click', () => {
    console.log('El botón 1 funciona');
    //paso 1 declarar una variable.
    let lado = 5;
    //pas 2 calcular el area.
    let area = lado * lado;
    //mostraeos el resultado.
    mnsj.textContent = 'El area del cuadrado es: ' + area;
});

btn2.addEventListener('click', () => {
    console.log('El botón 2 funciona');
    //paso 1 declarar una variable.
    let lado1 = Number(prompt('Introduce el lado del cuadrado'));
    //pas 2 calcular el area.
    let area1 = lado1 * lado1;
    //mostraeos el resultado.
    mnsj.textContent = 'El area del cuadrado es: ' + area1;
});

btn3.addEventListener('click', () => {
    console.log('El boton 3 funciona');
    //Capturando el primer numero
    let numero1 = Number(prompt("Introduce el primer numero"));
    //Capturando el segundo numero
    let numero2 = Number(prompt("Introduce el segundo numero"));

    let suma = numero1 + numero2;
    let resta = numero1 - numero2;
    let multiplicación = numero1 * numero2;
    let división = numero1 / numero2;
    mnsj.textContent = 'El suma de los numeros ' + numero1 + ' y ' + numero2 + " es: " + suma + ". Su resta es: " + resta + ". Su multiplicación es: " + multiplicación + ". Su division es:" + división + "." ;
});

btn4.addEventListener('click', () => {
    console.log('El boton 4 funciona');
    let radio = Number(prompt("Introduce el radio"));

    let longitud = 2 * Math.PI * radio;
    let areacirculo = Math.PI * radio ** 2;
    let volumenesfera = (4/3) * Math.PI * radio ** 3;
    mnsj.textContent = "Tu radio es: " + radio + ". Su longitud es: " + longitud.toFixed(2) + ". Su area es: " + areacirculo.toFixed(2) + ". Su volumen es: " + volumenesfera.toFixed(2) +"." ;
});