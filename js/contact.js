/**
 * Contact JS - 10 Librería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (form && config) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const name = formData.get('name');
            const userMessage = formData.get('message');

            const intro = config.messages.order || 'Hola, deseo realizar un pedido.';
            const message = `${intro}\n\n*Solicitud de Pedido/Consulta:*\n- Cliente: ${name}\n- Detalle: ${userMessage}`;

            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                window.open(url, '_blank');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                form.reset();
            }, 800);
        });
    }
}