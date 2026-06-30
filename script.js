document.addEventListener('DOMContentLoaded', () => {
    const productsDatabase = [
        { id: 101, title: "Pro Wireless Work Mouse", price: 79.99, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400" },
        { id: 102, title: "Minimalist Desk Pad XL", price: 35.00, img: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=400" },
        { id: 103, title: "Anodized Headphone Stand", price: 45.00, img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400" },
        { id: 104, title: "Portable 4K Desk Monitor", price: 299.99, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" }
    ];

    let activeCartCount = 0;
    const catalogGrid = document.getElementById('catalog-grid');
    const cartCounter = document.getElementById('cart-counter');
    function renderOptimizedCatalog() {
        catalogGrid.innerHTML = '';

        productsDatabase.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            card.innerHTML = `
                <div class="image-wrapper">
                    <!-- Native loading="lazy" optimization parameter supported in all modern browser layouts -->
                    <img src="${product.img}" alt="${product.title}" loading="lazy" class="lazy-asset">
                </div>
                <h3>${product.title}</h3>
                <div class="product-meta">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="btn-add-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            `;

            catalogGrid.appendChild(card);
        });

        attachInteractionEvents();
        initializeImageLoadWatchers();
    }

    function initializeImageLoadWatchers() {
        const lazyImages = document.querySelectorAll('.lazy-asset');
        
        lazyImages.forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
            }
        });
    }

    function attachInteractionEvents() {
        const addButtons = document.querySelectorAll('.btn-add-cart');
        
        addButtons.forEach(button => {
            button.addEventListener('click', () => {
                activeCartCount++;
                cartCounter.textContent = activeCartCount;
                const originalText = button.textContent;
                button.textContent = "Added!";
                button.style.backgroundColor = "#16a34a";
                button.disabled = true;

                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.backgroundColor = "";
                    button.disabled = false;
                }, 800);
            });
        });
    }
    renderOptimizedCatalog();
});