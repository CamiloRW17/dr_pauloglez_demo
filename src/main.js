// Importamos el CSS
import './style.css'

/* FUNCIONES GLOBALES (Accesibles desde el HTML) */
window.closeModal = function() {
    const modal = document.getElementById('demo-modal');
    if (modal) {
        modal.style.transition = "opacity 0.3s ease";
        modal.style.opacity = "0";
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

window.demoAlert = function() {
    alert("MODO DEMOSTRACIÓN:\n\nAquí conectaríamos:\n- WhatsApp del Dr. Paulo\n- Citas en Hospital Ángeles\n- Correo");
}

/* LÓGICA AUTOMÁTICA (Menú y Scroll) */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Móvil
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Animaciones de Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
});