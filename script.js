// Seleccionamos los elementos del DOM (Document Object Model)
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close-btn');

// Abrir el Lightbox al hacer clic en cualquier imagen
galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
        lightbox.style.display = 'flex'; // Cambia de oculto a visible
        lightboxImg.src = e.target.src;  // Copia la ruta de la imagen original
        captionText.innerHTML = e.target.alt; // Usa el texto "alt" como descripción
    });
});

// Cerrar el Lightbox al hacer clic en la "X"
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Cerrar el Lightbox si se hace clic en el fondo oscuro
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});