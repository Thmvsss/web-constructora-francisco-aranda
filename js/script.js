// --- Funcionalidad para el Carrusel de Imágenes (Sección SOMOS) ---
function moverCarrusel(direccion) {
    const carousel = document.getElementById("somosCarousel");
    
    // Calcula el ancho visible del carrusel para saber cuánto desplazarse (básicamente, el ancho de una foto)
    const scrollAmount = carousel.clientWidth; 
    
    // Desplaza el carrusel hacia la izquierda (-1) o derecha (1)
    carousel.scrollBy({
        left: direccion * scrollAmount,
        behavior: "smooth"
    });
}

// --- Funcionalidad para las Preguntas Frecuentes (Acordeón) ---
const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        // Alternar la clase 'active' en el botón
        this.classList.toggle("active");
        
        // Obtener el div del contenido que está justo debajo del botón
        const content = this.nextElementSibling;
        const icon = this.querySelector(".icon");
        
        // Si el contenido está abierto, ciérralo. Si está cerrado, ábrelo.
        if (content.style.display === "block") {
            content.style.display = "none";
            icon.textContent = "+";
        } else {
            content.style.display = "block";
            icon.textContent = "-";
        }
    });
});