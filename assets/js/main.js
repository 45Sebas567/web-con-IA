// ==========================================================================
// LÓGICA Y COMPORTAMIENTO PRINCIPAL - VANILLA JAVASCRIPT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSearchToggle();
    renderArticles(articlesData);
    initArticleFilters();
    renderPodcasts(podcastsData);
    renderGallery(galleryData);
    initLightbox();
    initNewsletterForm();
});

// 1. CONTROL DEL MENÚ MÓVIL Y ACCESIBILIDAD ARIA
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');
    const links = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('hidden');
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
    }

    btn.addEventListener('click', toggleMenu);

    links.forEach(link => {
        link.addEventListener('click', () => {
            if (!menu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });
}

// CONTROL BÚSQUEDA
function initSearchToggle() {
    const searchBtn = document.getElementById('search-btn');
    const searchBar = document.getElementById('search-bar');
    const searchSubmit = document.getElementById('search-submit');

    searchBtn.addEventListener('click', () => {
        searchBar.classList.toggle('hidden');
        if(!searchBar.classList.contains('hidden')) {
            document.getElementById('search-input').focus();
        }
    });

    searchSubmit.addEventListener('click', () => {
        alert('Función de búsqueda simulada en prototipo frontend.');
        searchBar.classList.add('hidden');
    });
}

// 2. RENDERIZADO Y FILTRADO DE ARTÍCULOS
function renderArticles(items) {
    const container = document.getElementById('articles-container');
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = `<p class="col-span-full text-center py-8 text-gray-500">No se encontraron artículos en esta categoría.</p>`;
        return;
    }

    items.forEach(art => {
        const articleEl = document.createElement('article');
        articleEl.className = 'bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md card-transition flex flex-col justify-between';
        
        articleEl.innerHTML = `
            <div>
                <div class="relative h-48 overflow-hidden bg-gray-100">
                    <img src="${art.image}" alt="${art.imageAlt}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
                    <span class="absolute top-3 left-3 bg-brand-petroleo text-brand-dorado text-xs font-semibold px-2.5 py-1 rounded">
                        ${art.categoryName}
                    </span>
                </div>
                <div class="p-6">
                    <div class="flex items-center text-xs text-gray-500 space-x-2 mb-3">
                        <span>${art.date}</span>
                        <span>•</span>
                        <span>${art.readTime}</span>
                    </div>
                    <h3 class="font-serif font-bold text-xl text-brand-petroleo mb-3 leading-snug hover:text-brand-verde transition-colors">
                        ${art.title}
                    </h3>
                    <p class="text-gray-600 text-sm leading-relaxed mb-4">
                        ${art.excerpt}
                    </p>
                </div>
            </div>
            <div class="px-6 pb-6 pt-0 border-t border-gray-100 flex items-center justify-between mt-auto">
                <span class="text-xs font-semibold text-gray-700">${art.author}</span>
                <button type="button" onclick="alert('Abriendo análisis completo...')" class="text-brand-verde hover:text-brand-petroleo text-sm font-semibold inline-flex items-center transition focus:outline-none" aria-label="Leer artículo ${art.title}">
                    Leer análisis →
                </button>
            </div>
        `;
        container.appendChild(articleEl);
    });
}

function initArticleFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-brand-petroleo', 'text-white', 'active');
                b.classList.add('bg-gray-100', 'text-gray-700');
                b.setAttribute('aria-selected', 'false');
            });

            btn.classList.remove('bg-gray-100', 'text-gray-700');
            btn.classList.add('bg-brand-petroleo', 'text-white', 'active');
            btn.setAttribute('aria-selected', 'true');

            const category = btn.getAttribute('data-filter');
            
            if (category === 'todos') {
                renderArticles(articlesData);
            } else {
                const filtered = articlesData.filter(a => a.category === category);
                renderArticles(filtered);
            }
        });
    });
}

// 3. RENDERIZADO Y CONTROL DE PODCASTS
function renderPodcasts(podcasts) {
    const container = document.getElementById('podcasts-container');
    container.innerHTML = '';

    podcasts.forEach(pod => {
        const podEl = document.createElement('div');
        podEl.className = 'bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-white/10 transition';

        podEl.innerHTML = `
            <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
                <img src="${pod.image}" alt="${pod.imageAlt}" loading="lazy" class="w-20 h-20 rounded-md object-cover flex-shrink-0">
                <div>
                    <div class="flex items-center space-x-2 text-xs text-brand-dorado font-medium mb-1">
                        <span>${pod.episode}</span>
                        <span>•</span>
                        <span>${pod.duration}</span>
                        <span>•</span>
                        <span>${pod.date}</span>
                    </div>
                    <h3 class="font-serif font-bold text-lg text-white mb-1">${pod.title}</h3>
                    <p class="text-sm text-gray-300 max-w-2xl">${pod.description}</p>
                </div>
            </div>
            <div class="flex items-center gap-3 w-full md:w-auto justify-end">
                <button type="button" data-podcast-id="${pod.id}" class="podcast-play-btn inline-flex items-center px-4 py-2 bg-brand-dorado text-brand-petroleo rounded-md font-semibold text-sm hover:bg-yellow-500 transition focus:outline-none">
                    <svg class="w-4 h-4 mr-2 play-icon" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
                    <span class="btn-text">Reproducir</span>
                </button>
            </div>
        `;
        container.appendChild(podEl);
    });

    document.querySelectorAll('.podcast-play-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const isPlaying = this.classList.contains('playing');
            
            document.querySelectorAll('.podcast-play-btn').forEach(b => {
                b.classList.remove('playing', 'bg-green-600', 'text-white');
                b.classList.add('bg-brand-dorado', 'text-brand-petroleo');
                b.querySelector('.btn-text').textContent = 'Reproducir';
            });

            if (!isPlaying) {
                this.classList.add('playing', 'bg-green-600', 'text-white');
                this.classList.remove('bg-brand-dorado', 'text-brand-petroleo');
                this.querySelector('.btn-text').textContent = 'Reproduciendo...';
            }
        });
    });
}

// 4. GALERÍA Y LIGHTBOX
function renderGallery(gallery) {
    const container = document.getElementById('gallery-container');
    container.innerHTML = '';

    gallery.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'group relative overflow-hidden rounded-lg bg-gray-200 cursor-pointer shadow-sm';
        itemEl.setAttribute('tabindex', '0');
        itemEl.setAttribute('role', 'button');
        itemEl.setAttribute('aria-label', `Ver imagen ampliada de ${item.title}`);

        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.alt}" loading="lazy" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-brand-petroleo/90 via-brand-petroleo/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
            <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
                <span class="text-xs font-semibold text-brand-dorado uppercase tracking-wider">${item.category}</span>
                <h3 class="font-serif font-bold text-base mt-1">${item.title}</h3>
            </div>
        `;

        itemEl.addEventListener('click', () => openLightbox(item));
        itemEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(item);
            }
        });

        container.appendChild(itemEl);
    });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(item) {
    lightboxImg.src = item.image;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightbox.classList.remove('hidden');
    lightboxClose.focus();
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function initLightbox() {
    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
            closeLightbox();
        }
    });
}

// 5. NEWSLETTER FORM VALIDATION
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const message = document.getElementById('newsletter-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();

        if (validateEmail(email)) {
            message.textContent = '¡Gracias por suscribirte! Recibirás nuestras novedades en tu correo.';
            message.className = 'mt-4 text-sm font-semibold text-yellow-200 block';
            emailInput.value = '';
        } else {
            message.textContent = 'Por favor, ingresa una dirección de correo electrónico válida.';
            message.className = 'mt-4 text-sm font-semibold text-red-200 block';
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}