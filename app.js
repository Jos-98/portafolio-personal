// Espera a que el documento HTML esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Obtiene el elemento del botón usando su ID
    const button = document.getElementById('ctaButton');
    
    // 2. Define la función que se ejecutará al hacer clic
    function handleCtaClick() {
        alert('¡Genial! Esto es una simulación de interactividad JavaScript. En un portafolio real, aquí se podría mostrar un modal, cargar una sección de habilidades dinámicamente o filtrar proyectos.');
    }
    
    // 3. Asigna el "escuchador de eventos" (event listener)
    // Cuando el usuario haga clic en el botón, se llama a la función handleCtaClick
    if (button) {
        button.addEventListener('click', handleCtaClick);
    }
    
});