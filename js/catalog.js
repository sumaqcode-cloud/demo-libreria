/**
 * Catalog JS - 10 Librería Template
 */

const config = window.siteConfig;
const FALLBACK_IMG = 'assets/images/placeholder.svg';
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    initFilters();
    setFilter('all');
    renderPromotions();
});

function renderCategories() {
    const container = document.getElementById('categories-list');
    if (!container || !config.categories) return;

    container.innerHTML = config.categories.map(cat => `
        <a href="#catalogo" class="category-card" data-filter="${cat.id}">
            <span class="category-img">
                <img src="${cat.image}" alt="" decoding="async" loading="lazy"
                     onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            </span>
            <h3>${cat.name}</h3>
        </a>
    `).join('');

    container.addEventListener('click', (e) => {
        const card = e.target.closest('.category-card');
        if (!card) return;
        e.preventDefault();
        setFilter(card.dataset.filter);
        document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

/* Portada de libro dibujada (diseño propio: no reproduce portadas reales) */
const MOTIFS = {
    sol: '<circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="2">' + Array.from({ length: 12 }, (_, i) => `<line x1="50" y1="24" x2="50" y2="16" transform="rotate(${i * 30} 50 50)"/>`).join('') + '</g>',
    rio: '<path d="M14 40q12-8 24 0t24 0 24 0M14 52q12-8 24 0t24 0 24 0M14 64q12-8 24 0t24 0 24 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    linea: '<rect x="26" y="26" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 74 74 26" stroke="#c0392b" stroke-width="3"/>',
    mano: '<path d="M40 74V46a4 4 0 0 1 8 0v18V36a4 4 0 0 1 8 0v28V40a4 4 0 0 1 8 0v26l4-8a4 4 0 0 1 7 4l-9 16H40z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    estrella: '<path d="M50 22l7 17 18 1-14 11 5 18-16-10-16 10 5-18-14-11 18-1z" fill="currentColor"/><circle cx="72" cy="72" r="3" fill="currentColor"/><circle cx="24" cy="66" r="2" fill="currentColor"/>'
};
function bookCover(c) {
    return `<div class="book" style="--b:${c.bg};--f:${c.fg}" role="img" aria-label="Portada de ${c.title}, de ${c.author}">
        <div class="book-front">
            <span class="book-author">${c.author}</span>
            <svg class="book-motif" viewBox="0 0 100 100" aria-hidden="true">${MOTIFS[c.motif] || ''}</svg>
            <strong class="book-title">${c.title}</strong>
            ${c.sub ? `<span class="book-sub">${c.sub}</span>` : ''}
        </div>
    </div>`;
}

function renderProducts(filter) {
    const container = document.getElementById('products-list');
    if (!container || !config.products) return;

    const filtered = filter === 'all'
        ? config.products
        : config.products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = '<p class="no-results">No hay productos disponibles en esta categoría.</p>';
        return;
    }

    container.innerHTML = filtered.map(prod => `
        <article class="product-card">
            <div class="product-image${prod.cover ? ' is-book' : ''}">
                ${prod.cover ? bookCover(prod.cover) : `<img src="${prod.image}" alt="${prod.name}" decoding="async" loading="lazy"
                     onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">`}
            </div>
            <div class="product-body">
                <span class="product-cat">${getCategoryName(prod.category)}</span>
                <h3>${prod.name}</h3>
                <p class="product-desc">${prod.description}</p>
                <div class="product-footer">
                    <span class="product-price">${prod.price ? 'S/ ' + prod.price : 'Consultar'}</span>
                    <a href="#" class="btn-buy-ws" data-whatsapp="product" data-message-extra="${prod.name}"
                       role="button" aria-label="Consultar por WhatsApp: ${prod.name}" title="Consultar por WhatsApp">
                        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.78 14.03c-.24.68-1.4 1.3-1.93 1.38-.49.08-1.11.11-1.79-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.09 1-2.37c.26-.28.57-.35.76-.35s.38 0 .55.01c.18.01.41-.07.64.49.24.58.81 1.98.88 2.12.07.14.12.31.03.5-.09.19-.14.31-.28.47-.14.16-.3.36-.42.48-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.05 1.29 2.34 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.7-.17 1.38z"/>
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

function initFilters() {
    const filterContainer = document.querySelector('.filter-controls');
    if (!filterContainer) return;

    const activeCategories = [...new Set(config.products.map(p => p.category))];

    activeCategories.forEach(catId => {
        const cat = config.categories.find(c => c.id === catId);
        if (!cat) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.filter = catId;
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = cat.name;
        filterContainer.appendChild(btn);
    });

    filterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (btn) setFilter(btn.dataset.filter);
    });
}

function setFilter(filter) {
    currentFilter = filter || 'all';

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === currentFilter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    renderProducts(currentFilter);
}

function getCategoryName(id) {
    const cat = config.categories.find(c => c.id === id);
    return cat ? cat.name : id;
}

function renderPromotions() {
    const container = document.getElementById('promos-list');
    if (!container) return;

    const promotions = config.promotions || [];
    const section = document.querySelector('.promos-section');

    if (promotions.length === 0) {
        if (section) section.hidden = true;
        return;
    }

    container.innerHTML = promotions.map(promo => `
        <article class="promo-card">
            <div class="promo-image">
                <img src="${promo.image}" alt="${promo.title}" decoding="async"
                     onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            </div>
            <div class="promo-body">
                <span class="promo-badge">Promoción</span>
                <h3>${promo.title}</h3>
                <p>${promo.description}</p>
                <div class="promo-footer">
                    <span class="promo-valid">${promo.validUntil || ''}</span>
                    <a href="#" class="button button-primary" data-whatsapp="promotion" data-message-extra="${promo.title}">
                        Consultar promoción
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}
