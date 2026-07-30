import './style.css'
import { productsData } from './productsData.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 2. Typing Effect (Hero)
    const typingSpan = document.querySelector('.typing-text');
    if (typingSpan) {
        const text = typingSpan.getAttribute('data-text');
        let charIndex = 0;
        typingSpan.textContent = '';
        
        function typeWriter() {
            if (charIndex < text.length) {
                typingSpan.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 40);
            } else {
                const cursor = document.querySelector('.typing-cursor');
                if(cursor) cursor.style.animation = 'blink 1s step-start infinite';
            }
        }
        setTimeout(typeWriter, 1000);
    }

    // 3. Scroll Animations (Fade Up)
    const fadeElements = document.querySelectorAll('.fade-up');
    const fadeObserverOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, fadeObserverOptions);
    fadeElements.forEach(el => fadeObserver.observe(el));

    // 4. Number Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    const counterObserverOptions = { root: null, rootMargin: '0px', threshold: 0.5 };
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, counterObserverOptions);
    counters.forEach(counter => counterObserver.observe(counter));
    
    // 5. Navbar Sticky effect
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
                header.classList.remove('py-4');
                header.classList.add('py-2');
            } else {
                header.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
                header.classList.remove('py-2');
                header.classList.add('py-4');
            }
        });
    }

    // 6. RENDER PRODUCTS EN INDEX.HTML
    const productsGrid = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    
    function renderProducts(products) {
        if (!productsGrid) return;
        if (products.length === 0) {
            productsGrid.innerHTML = '<div class="col-span-full text-center py-12"><p class="text-xl text-gray-500">No se encontraron productos con esa búsqueda.</p></div>';
            return;
        }
        let html = '';
        products.forEach(product => {
            const wppMessage = encodeURIComponent(`Hola, quisiera cotizar el producto: ${product.name}`);
            html += `
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden group fade-up visible">
                    <div class="h-64 overflow-hidden relative bg-gray-100 p-4">
                        <img src="${product.img}" alt="${product.name}" class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110">
                    </div>
                    <div class="p-6 flex flex-col h-[calc(100%-16rem)]">
                        <h3 class="text-2xl mb-2 text-brand-blue group-hover:text-brand-yellow transition-colors">${product.name}</h3>
                        <p class="text-gray-600 mb-6 flex-grow">${product.description}</p>
                        <div class="flex flex-col gap-3">
                            <a href="https://wa.me/56950632401?text=${wppMessage}" target="_blank" class="btn--dark w-full text-center">Cotizar</a>
                            <a href="producto.html?id=${product.id}" class="btn--outline-dark w-full text-center">Ver más</a>
                        </div>
                    </div>
                </div>
            `;
        });
        productsGrid.innerHTML = html;
        // Observe new elements
        document.querySelectorAll('#products-grid .fade-up').forEach(el => fadeObserver.observe(el));
    }

    if (productsGrid) {
        // Initial render
        renderProducts(productsData);
    }

    // Search Logic for Desktop and Mobile (Global)
    const searchInputs = [document.getElementById('search-input'), document.getElementById('search-input-mobile')];
    
    // Handle search query from URL (if redirected from another page)
    const urlParamsSearch = new URLSearchParams(window.location.search);
    const searchQuery = urlParamsSearch.get('search');
    
    if (searchQuery && productsGrid) {
        searchInputs.forEach(input => { if(input) input.value = searchQuery; });
        const term = searchQuery.toLowerCase();
        const filtered = productsData.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.description.toLowerCase().includes(term)
        );
        renderProducts(filtered);
        setTimeout(() => {
            const productsSection = document.getElementById('productos');
            if (productsSection) {
                const top = productsSection.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }, 500);
    }

    searchInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                
                // Sync the inputs if needed
                searchInputs.forEach(syncInput => {
                    if (syncInput && syncInput !== input) syncInput.value = term;
                });
                
                if (productsGrid) {
                    const filtered = productsData.filter(p => 
                        p.name.toLowerCase().includes(term) || 
                        p.description.toLowerCase().includes(term)
                    );
                    renderProducts(filtered);
                    
                    // Scroll to products section if typing
                    if(term.length > 2) {
                        const productsSection = document.getElementById('productos');
                        if (productsSection) {
                            const top = productsSection.getBoundingClientRect().top + window.scrollY - 100;
                            window.scrollTo({ top, behavior: 'smooth' });
                        }
                    }
                }
            });

            // Redirect if pressing Enter on a page that doesn't have productsGrid
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !productsGrid) {
                    window.location.href = `index.html?search=${encodeURIComponent(e.target.value)}`;
                }
            });
        }
    });

    // 7. RENDER PRODUCT DETAILS EN PRODUCTO.HTML
    const productContainer = document.getElementById('product-container');
    const productLoading = document.getElementById('product-loading');
    
    if (productContainer && productLoading) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = productsData.find(p => p.id === productId);

        if (product) {
            document.getElementById('prod-name').textContent = product.name;
            document.getElementById('prod-desc').textContent = product.description;
            document.getElementById('prod-img').src = product.img;

            const sizesContainer = document.getElementById('prod-sizes');
            let sizesHtml = '';
            
            product.sizes.forEach(size => {
                const wppSubMessage = encodeURIComponent(`Hola, quisiera cotizar el producto: ${product.name} en medida de ${size}`);
                sizesHtml += `
                    <div class="bg-brand-light p-5 rounded-2xl border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 hover:border-brand-yellow transition-colors">
                        <div>
                            <span class="text-sm text-gray-500 block mb-1">Medida/Tipo</span>
                            <h4 class="text-xl font-bold text-brand-blue">${size}</h4>
                        </div>
                        <a href="https://wa.me/56950632401?text=${wppSubMessage}" target="_blank" class="btn--dark whitespace-nowrap">
                            Cotizar esta medida
                        </a>
                    </div>
                `;
            });
            
            sizesContainer.innerHTML = sizesHtml;

            // Show container
            productLoading.classList.add('hidden');
            productContainer.classList.remove('hidden');
            fadeObserver.observe(productContainer);
        } else {
            productLoading.innerHTML = `
                <h2 class="text-3xl text-brand-blue mb-4">Producto no encontrado</h2>
                <a href="index.html#productos" class="btn--dark inline-block">Volver al catálogo</a>
            `;
        }
    }
});
