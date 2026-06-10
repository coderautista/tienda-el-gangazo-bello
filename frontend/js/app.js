// Esta función se ejecuta cuando se hace clic en el botón
function mostrarMensaje() {

    // Busca el elemento con id="mensaje"
    const elementoMensaje = document.getElementById('mensaje');
    const boton = document.querySelector('button');

    // Cambia su texto
    elementoMensaje.textContent = '🛍️ Tenemos: Vasos, ollas, ropa, zapatos y más!';

    // Cambiar el texto del botón
    boton.textContent = '¡Gracias por visitar nuestra tienda!';
}