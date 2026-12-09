/**
 * Main JS - 10 Librería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    updateFooterYear();
    initWhatsAppLinks();
    renderSocialLinks();
}

function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key]) el.textContent = config[key];
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach(el => {
        el.href = `mailto:${config.email}`;
    });

    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li><span>${item[0]}</span><span>${item[1]}</span></li>
        `).join('');
    }

    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap && config.mapEmbedUrl) {
        mapWrap.innerHTML = `<iframe src="${config.mapEmbedUrl}" title="Ubicación de ${config.businessName} en el mapa" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        document.body.classList.toggle('nav-open', open);
    };

    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');

    toggle.addEventListener('click', () => {
        setOpen(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            setOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener('click', (e) => {
        if (!nav.classList.contains('active')) return;
        if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setOpen(false);
    });
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function renderSocialLinks() {
    const config = window.siteConfig;
    const container = document.getElementById('footer-social');
    if (!container || !config || !config.social) return;

    const icons = {
        facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 1.8c-3.1 0-3.5 0-4.8.1-1.1.1-1.5.2-1.8.4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.3-.3.7-.4 1.8-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.5.4 1.8.2.5.4.8.7 1.1.3.3.6.5 1.1.7.3.2.7.3 1.8.4 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.5-.2 1.8-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.3.3-.7.4-1.8.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.5-.4-1.8-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.3-.2-.7-.3-1.8-.4-1.3-.1-1.7-.1-4.8-.1zm0 3.1a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zm5.2-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 3c.4 2.1 1.7 3.6 3.8 3.9v2.6c-1.4.1-2.7-.3-3.9-1.1v5.4c0 3.3-2.2 5.6-5.4 5.6-3 0-5.4-2.3-5.4-5.3 0-3.1 2.6-5.4 5.8-5.1v2.8c-.4-.1-.8-.2-1.2-.2-1.5 0-2.6 1.1-2.6 2.5 0 1.5 1.1 2.6 2.6 2.6 1.6 0 2.7-1.1 2.7-2.9V3h3.6z"/></svg>'
    };
    const labels = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' };

    container.innerHTML = Object.entries(config.social)
        .filter(([key, url]) => url && icons[key])
        .map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${labels[key]}" title="${labels[key]}">${icons[key]}</a>`)
        .join('');
}

function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config || !config.messages) return;

    // Delegación de eventos: funciona también con contenido renderizado después
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-whatsapp]');
        if (!trigger) return;

        e.preventDefault();
        const type = trigger.getAttribute('data-whatsapp');
        const base = config.messages[type] || config.messages.general;
        const extra = trigger.dataset.messageExtra || '';
        const message = extra ? `${base}${extra}` : base;

        window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
}
