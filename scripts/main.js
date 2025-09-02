document.addEventListener('DOMContentLoaded', function() {
    // Función para mostrar un mensaje de bienvenida
    function showWelcomeMessage() {
        alert('¡Bienvenido a nuestra peluquería! Explora nuestros peinados y contáctanos para más información.');
    }

    // Llamar a la función de bienvenida al cargar la página
    showWelcomeMessage();

    // Agregar evento al botón de WhatsApp
    const whatsappButton = document.querySelector('.whatsapp-button');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function() {
            window.open('https://wa.me/5358942896', '_blank');
        });
    }
});