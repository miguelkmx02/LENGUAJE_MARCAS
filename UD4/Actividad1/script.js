console.log('¡El archivo de JS está funcionando!');

const patata = document.getElementById('boton');
const lechuga = document.getElementById('mensaje');

patata.addEventListener('click',() => {
    console.log('El botón ha sido pulsado corecctamente.');
    lechuga.textContent = 'Este mensaje ha sido generado por arte de magia';
});