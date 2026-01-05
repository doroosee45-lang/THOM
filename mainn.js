// ============================================
// GESTION DES DONNÉES - STOCKAGE LOCAL
// ============================================

// Données initiales
let products = JSON.parse(localStorage.getItem('products')) || [
    {
        id: 1,
        name: "Écran iPhone 11",
        description: "Écran OLED original pour iPhone 11. Inclut l'outillage et la garantie de 6 mois.",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "écrans",
        stock: 15
    },
    {
        id: 2,
        name: "Batterie Samsung S21",
        description: "Batterie haute capacité 4000mAh pour Samsung Galaxy S21. Garantie 12 mois.",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "batteries",
        stock: 8
    },
    {
        id: 3,
        name: "Réparation après dégâts des eaux",
        description: "Nettoyage ultrasonique et diagnostic complet. Récupération des données incluse.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "eau",
        stock: 99
    },
    {
        id: 4,
        name: "Restauration système Android",
        description: "Réinstallation du système, déblocage FRP, optimisation des performances.",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "serveur",
        stock: 99
    },
    {
        id: 5,
        name: "Écran Samsung S20",
        description: "Écran AMOLED 120Hz pour Samsung Galaxy S20. Qualité originale.",
        price: 109.99,
        image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "écrans",
        stock: 12
    },
    {
        id: 6,
        name: "Coque de protection iPhone 13",
        description: "Coque silicone anti-choc avec protection renforcée aux angles.",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "accessoires",
        stock: 45
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let blogPosts = JSON.parse(localStorage.getItem('blogPosts')) || [
    {
        id: 1,
        title: "Les nouveautés de la réparation mobile en 2023",
        excerpt: "Découvrez les dernières tendances et technologies dans le domaine de la réparation de téléphones.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        date: "15 juin 2023",
        author: "Admin"
    },
    {
        id: 2,
        title: "Comment prolonger la durée de vie de votre batterie",
        excerpt: "Nos conseils pour optimiser l'autonomie de votre smartphone.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        date: "10 juin 2023",
        author: "Admin"
    }
];

let users = JSON.parse(localStorage.getItem('users')) || [
    {
        id: 1,
        username: "admin",
        email: "admin@phonefixpro.fr",
        password: "admin123",
        role: "admin"
    },
    {
        id: 2,
        username: "client",
        email: "client@example.com",
        password: "client123",
        role: "client"
    }
];

let orders = JSON.parse(localStorage.getItem('orders')) || [];
let comparedProducts = JSON.parse(localStorage.getItem('comparedProducts')) || [];

// ============================================
// FONCTIONS DE GESTION DES DONNÉES
// ============================================

/**
 * Sauvegarde toutes les données dans localStorage
 */
function saveData() {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('comparedProducts', JSON.stringify(comparedProducts));
}

/**
 * Charge toutes les données depuis localStorage
 */
function loadAllData() {
    products = JSON.parse(localStorage.getItem('products')) || products;
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    blogPosts = JSON.parse(localStorage.getItem('blogPosts')) || blogPosts;
    users = JSON.parse(localStorage.getItem('users')) || users;
    orders = JSON.parse(localStorage.getItem('orders')) || [];
    comparedProducts = JSON.parse(localStorage.getItem('comparedProducts')) || [];
}

// ============================================
// INITIALISATION DE L'APPLICATION
// ============================================

/**
 * Initialise l'application au chargement de la page
 */
document.addEventListener('DOMContentLoaded', function() {
    // Charger les données
    loadAllData();
    saveData(); // Assure que les données initiales sont sauvegardées
    
    // Mettre à jour le compteur du panier
    updateCartCount();
    updateCompareCount();
    
    // Vérifier l'authentification
    checkAuth();
    
    // Charger les articles du blog sur la page d'accueil
    loadBlogPosts();
    
    // Initialiser les fonctionnalités spécifiques à chaque page
    initPageSpecificFeatures();
});

/**
 * Initialise les fonctionnalités spécifiques à chaque page
 */
function initPageSpecificFeatures() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('produit.html')) {
        initProductPage();
    } else if (currentPage.includes('panier.html')) {
        initCartPage();
    } else if (currentPage.includes('admin.html')) {
        initAdminPage();
    } else if (currentPage.includes('login.html')) {
        initLoginPage();
    } else if (currentPage.includes('devis.html')) {
        initQuotePage();
    } else if (currentPage.includes('confirmation.html')) {
        initConfirmationPage();
    }
}

// ============================================
// GESTION DU PANIER
// ============================================

/**
 * Met à jour le compteur d'articles dans le panier
 */
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount, .cart-count');
    
    cartCountElements.forEach(element => {
        if (element) {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            element.textContent = totalItems;
            element.style.display = totalItems > 0 ? 'inline-block' : 'none';
        }
    });
}

/**
 * Ajoute un produit au panier
 * @param {number} productId - ID du produit à ajouter
 * @param {number} quantity - Quantité à ajouter (par défaut: 1)
 */
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showNotification('Produit non trouvé!', 'error');
        return false;
    }
    
    if (product.stock <= 0) {
        showNotification('Ce produit est en rupture de stock.', 'error');
        return false;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        
        if (newQuantity > product.stock) {
            showNotification(`Stock insuffisant. Il reste ${product.stock} unités.`, 'error');
            return false;
        }
        
        existingItem.quantity = newQuantity;
    } else {
        if (quantity > product.stock) {
            showNotification(`Stock insuffisant. Il reste ${product.stock} unités.`, 'error');
            return false;
        }
        
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity,
            stock: product.stock
        });
    }
    
    saveData();
    updateCartCount();
    showNotification('Produit ajouté au panier!', 'success');
    
    // Recharger le panier si on est sur la page panier
    if (window.location.pathname.includes('panier.html')) {
        loadCart();
    }
    
    return true;
}

/**
 * Retire un produit du panier
 * @param {number} productId - ID du produit à retirer
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveData();
    updateCartCount();
    
    if (window.location.pathname.includes('panier.html')) {
        loadCart();
    }
    
    showNotification('Produit retiré du panier.', 'info');
}

/**
 * Met à jour la quantité d'un produit dans le panier
 * @param {number} productId - ID du produit
 * @param {number} newQuantity - Nouvelle quantité
 */
function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification(`Stock insuffisant. Maximum: ${product.stock}`, 'error');
        return;
    }
    
    item.quantity = newQuantity;
    saveData();
    updateCartCount();
    
    if (window.location.pathname.includes('panier.html')) {
        loadCart();
        updateCartSummary();
    }
}

/**
 * Vide complètement le panier
 */
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Êtes-vous sûr de vouloir vider votre panier?')) {
        cart = [];
        saveData();
        updateCartCount();
        
        if (window.location.pathname.includes('panier.html')) {
            loadCart();
        }
        
        showNotification('Panier vidé.', 'info');
    }
}

/**
 * Calcule le total du panier
 * @returns {Object} Totaux (sous-total, TVA, total)
 */
function calculateCartTotals() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.20; // TVA à 20%
    const total = subtotal + tax;
    
    return {
        subtotal: subtotal,
        tax: tax,
        total: total
    };
}

// ============================================
// GESTION DES PRODUITS
// ============================================

/**
 * Initialise la page des produits
 */
function initProductPage() {
    // Ajouter les produits supplémentaires
    addAdditionalProducts();
    
    // Afficher tous les produits
    displayAllProductsGrid();
    
    // Afficher les produits par catégorie
    displayProductsByCategory();
    
    // Initialiser les filtres
    initializeFilters();
    
    // Initialiser la recherche
    initializeSearch();
    
    // Initialiser le système de comparaison
    initializeComparisonSystem();
    
    // Initialiser les compteurs de catégorie
    updateCategoryCounts();
}

/**
 * Ajoute des produits supplémentaires à la base de données
 */
function addAdditionalProducts() {
    const additionalProducts = [
        {
            id: 7,
            name: "Écran iPhone 12 Pro Max",
            description: "Écran OLED Super Retina XDR pour iPhone 12 Pro Max. Compatibilité parfaite et qualité d'origine.",
            price: 139.99,
            image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "écrans",
            stock: 7
        },
        {
            id: 8,
            name: "Écran Samsung S22 Ultra",
            description: "Écran Dynamic AMOLED 2X avec taux de rafraîchissement adaptatif jusqu'à 120Hz.",
            price: 169.99,
            image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "écrans",
            stock: 4
        },
        {
            id: 9,
            name: "Batterie iPhone XR",
            description: "Batterie haute capacité 2942mAh pour iPhone XR. Autonomie optimisée et garantie 12 mois.",
            price: 39.99,
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "batteries",
            stock: 12
        },
        {
            id: 10,
            name: "Batterie Samsung A52",
            description: "Batterie 4500mAh pour Samsung Galaxy A52. Autonomie exceptionnelle et installation rapide.",
            price: 34.99,
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "batteries",
            stock: 9
        },
        {
            id: 11,
            name: "Diagnostic complet eau",
            description: "Diagnostic approfondi après contact avec l'eau. Nettoyage ultrasonique et prévention corrosion.",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "eau",
            stock: 99
        },
        {
            id: 12,
            name: "Récupération données après eau",
            description: "Service spécialisé de récupération de données après dégâts des eaux.",
            price: 99.99,
            image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "eau",
            stock: 99
        },
        {
            id: 13,
            name: "Déblocage iCloud/FRP",
            description: "Déblocage iCloud pour iPhone et FRP pour Android. Service rapide et discret.",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "serveur",
            stock: 99
        },
        {
            id: 14,
            name: "Mise à jour et optimisation",
            description: "Mise à jour du système d'exploitation, optimisation des performances et nettoyage complet.",
            price: 29.99,
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "serveur",
            stock: 99
        },
        {
            id: 15,
            name: "Chargeur rapide USB-C 30W",
            description: "Chargeur rapide USB-C Power Delivery 30W avec câble inclus. Charge votre appareil à 50% en 30min.",
            price: 29.99,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "accessoires",
            stock: 25
        },
        {
            id: 16,
            name: "Écran de protection verre trempé",
            description: "Protection en verre trempé 9H résistant aux rayures et chocs. Compatible avec la plupart des smartphones.",
            price: 14.99,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "accessoires",
            stock: 38
        },
        {
            id: 17,
            name: "Écran iPhone SE 2020",
            description: "Écran LCD Retina pour iPhone SE 2020. Qualité originale avec garantie 6 mois.",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "écrans",
            stock: 11
        },
        {
            id: 18,
            name: "Ensemble outils de réparation",
            description: "Kit complet d'outils professionnels pour réparation de smartphones. 56 pièces incluses.",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            category: "accessoires",
            stock: 15
        }
    ];
    
    // Vérifier si les produits supplémentaires existent déjà
    const existingIds = products.map(p => p.id);
    const productsToAdd = additionalProducts.filter(p => !existingIds.includes(p.id));
    
    if (productsToAdd.length > 0) {
        products.push(...productsToAdd);
        saveData();
    }
}

/**
 * Affiche tous les produits dans la grille
 */
function displayAllProductsGrid() {
    const container = document.getElementById('all-products-grid');
    if (!container) return;

    container.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product, true);
        container.innerHTML += productCard;
    });
}

/**
 * Affiche les produits par catégorie
 */
function displayProductsByCategory() {
    const categories = {
        'écrans': document.getElementById('ecrans-products'),
        'batteries': document.getElementById('batteries-products'),
        'eau': document.getElementById('eau-products'),
        'serveur': document.getElementById('serveur-products'),
        'accessoires': document.getElementById('accessoires-products')
    };

    // Initialiser tous les conteneurs
    Object.values(categories).forEach(container => {
        if (container) container.innerHTML = '';
    });

    // Grouper les produits par catégorie
    const groupedProducts = {};
    Object.keys(categories).forEach(category => {
        groupedProducts[category] = products.filter(p => p.category === category);
    });

    // Afficher les produits dans chaque catégorie (maximum 4 par catégorie)
    Object.keys(groupedProducts).forEach(category => {
        const categoryProducts = groupedProducts[category].slice(0, 4);
        const container = categories[category];
        
        if (container) {
            categoryProducts.forEach(product => {
                const productCard = createProductCard(product);
                container.innerHTML += productCard;
            });
        }
    });
}

/**
 * Crée une carte produit HTML
 * @param {Object} product - Données du produit
 * @param {boolean} showCategory - Afficher la catégorie
 * @returns {string} HTML de la carte produit
 */
function createProductCard(product, showCategory = false) {
    const stockClass = product.stock > 10 ? 'bg-success' : product.stock > 5 ? 'bg-warning' : 'bg-danger';
    const stockText = product.stock > 10 ? 'En stock' : product.stock > 5 ? 'Stock faible' : 'Rupture';
    
    return `
        <div class="col-md-6 col-lg-4 col-xl-3" data-category="${product.category}" data-product-id="${product.id}">
            <div class="product-card h-100">
                <div class="product-image-container position-relative">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <span class="stock-badge badge ${stockClass}">${stockText}</span>
                    ${showCategory ? 
                        `<span class="category-badge badge bg-primary">${product.category}</span>` : 
                        ''
                    }
                    <button class="btn btn-sm btn-primary quick-view-btn" onclick="showProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> Aperçu rapide
                    </button>
                </div>
                <div class="p-3">
                    <h5 class="mb-2">${product.name}</h5>
                    <p class="text-muted small mb-3" style="height: 60px; overflow: hidden;">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="price-tag">${product.price.toFixed(2)} €</span>
                        <div class="product-actions">
                            ${product.stock > 0 ? 
                                `<button class="btn btn-sm btn-primary" onclick="addToCart(${product.id})">
                                    <i class="fas fa-cart-plus"></i> Ajouter
                                </button>` :
                                `<button class="btn btn-sm btn-secondary" disabled>
                                    <i class="fas fa-times-circle"></i> Rupture
                                </button>`
                            }
                            <button class="btn btn-sm btn-outline-warning ms-1" onclick="toggleCompare(${product.id})">
                                <i class="fas fa-balance-scale"></i>
                            </button>
                        </div>
                    </div>
                    <small class="text-muted d-block mt-2">Stock: ${product.stock} unités</small>
                </div>
            </div>
        </div>
    `;
}

/**
 * Initialise les filtres de produits
 */
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Appliquer le filtre
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
            
            // Faire défiler jusqu'à la section correspondante
            if (filter !== 'all') {
                const section = document.getElementById(filter);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

/**
 * Initialise la recherche de produits
 */
function initializeSearch() {
    const searchInput = document.getElementById('searchProducts');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchProducts(searchTerm);
        });
    }
}

/**
 * Filtre les produits par catégorie
 * @param {string} category - Catégorie à filtrer
 */
function filterProducts(category) {
    const allProducts = document.querySelectorAll('#all-products-grid .col-md-6');
    
    allProducts.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

/**
 * Recherche des produits
 * @param {string} searchTerm - Terme de recherche
 */
function searchProducts(searchTerm) {
    const allProducts = document.querySelectorAll('#all-products-grid .col-md-6');
    
    allProducts.forEach(product => {
        const productName = product.querySelector('h5').textContent.toLowerCase();
        const productDesc = product.querySelector('.text-muted').textContent.toLowerCase();
        
        if (productName.includes(searchTerm) || productDesc.includes(searchTerm) || searchTerm === '') {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

/**
 * Met à jour les compteurs de catégorie
 */
function updateCategoryCounts() {
    const categories = ['écrans', 'batteries', 'eau', 'serveur', 'accessoires'];
    
    categories.forEach(category => {
        const count = products.filter(p => p.category === category).length;
        const filterBtn = document.getElementById(`filter-${category}`);
        if (filterBtn) {
            const badge = filterBtn.querySelector('.badge') || document.createElement('span');
            badge.className = 'badge bg-secondary ms-1';
            badge.textContent = count;
            
            if (!filterBtn.querySelector('.badge')) {
                filterBtn.appendChild(badge);
            }
        }
    });
}

// ============================================
// GESTION DU BLOG
// ============================================

/**
 * Charge les articles du blog
 */
function loadBlogPosts() {
    const blogContainer = document.getElementById('blogPosts');
    if (!blogContainer) return;
    
    blogContainer.innerHTML = '';
    const postsToShow = blogPosts.slice(0, 3); // Afficher seulement les 3 derniers
    
    postsToShow.forEach(post => {
        const postElement = `
            <div class="col-md-4">
                <div class="blog-card h-100">
                    <img src="${post.image}" alt="${post.title}" class="blog-image">
                    <div class="p-3">
                        <small class="text-muted">${post.date} | Par ${post.author}</small>
                        <h5 class="mt-2">${post.title}</h5>
                        <p>${post.excerpt}</p>
                        <a href="#" class="btn btn-sm btn-outline-primary" onclick="showBlogPost(${post.id})">Lire la suite</a>
                    </div>
                </div>
            </div>
        `;
        blogContainer.innerHTML += postElement;
    });
}

/**
 * Affiche un article de blog complet
 * @param {number} postId - ID de l'article
 */
function showBlogPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;
    
    // Créer un modal pour afficher l'article complet
    const modalHtml = `
        <div class="modal fade" id="blogPostModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${post.title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <img src="${post.image}" alt="${post.title}" class="img-fluid rounded mb-3">
                        <div class="text-muted mb-3">
                            <small>${post.date} | Par ${post.author}</small>
                        </div>
                        <div>${post.content}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter le modal au body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Afficher le modal
    const modal = new bootstrap.Modal(document.getElementById('blogPostModal'));
    modal.show();
    
    // Supprimer le modal après fermeture
    modal._element.addEventListener('hidden.bs.modal', function() {
        document.getElementById('blogPostModal').remove();
    });
}

// ============================================
// GESTION DE L'AUTHENTIFICATION
// ============================================

/**
 * Vérifie l'authentification de l'utilisateur
 */
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const authButton = document.getElementById('authButton');
    
    if (!authButton) return;
    
    if (currentUser) {
        authButton.innerHTML = `<i class="fas fa-user"></i> ${currentUser.username}`;
        authButton.href = "#";
        authButton.onclick = function() {
            if (confirm('Voulez-vous vous déconnecter?')) {
                logoutUser();
            }
        };
        
        // Ajouter le lien admin si l'utilisateur est admin
        if (currentUser.role === 'admin') {
            addAdminLink();
        }
    } else {
        authButton.innerHTML = '<i class="fas fa-user"></i> Connexion';
        authButton.href = 'login.html';
    }
}

/**
 * Ajoute un lien vers l'administration
 */
function addAdminLink() {
    // Vérifier si le lien admin existe déjà
    if (document.querySelector('.admin-link')) return;
    
    const adminLink = document.createElement('a');
    adminLink.href = 'admin.html';
    adminLink.className = 'btn btn-outline-warning ms-2 admin-link';
    adminLink.innerHTML = '<i class="fas fa-cog"></i> Admin';
    
    const authButton = document.getElementById('authButton');
    if (authButton && authButton.parentNode) {
        authButton.parentNode.appendChild(adminLink);
    }
}

// ============================================
// GESTION DE LA PAGE PANIER
// ============================================

/**
 * Initialise la page du panier
 */
function initCartPage() {
    loadCart();
    updateCartSummary();
    
    // Initialiser les événements
    document.getElementById('checkoutBtn')?.addEventListener('click', checkout);
    document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);
}

/**
 * Charge le contenu du panier
 */
function loadCart() {
    const container = document.getElementById('cartContainer');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const summary = document.getElementById('cartSummary');
    
    if (!container || !emptyMessage || !summary) return;
    
    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
        container.innerHTML = '';
        summary.style.display = 'none';
        return;
    }
    
    emptyMessage.style.display = 'none';
    summary.style.display = 'block';
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                </div>
                <div class="col-md-4">
                    <h5>${item.name}</h5>
                    <p class="text-muted small">Stock disponible: ${item.stock}</p>
                </div>
                <div class="col-md-2">
                    <span class="product-price">${item.price.toFixed(2)} €</span>
                </div>
                <div class="col-md-2">
                    <div class="input-group">
                        <button class="btn btn-outline-secondary" type="button" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="text" class="form-control cart-quantity text-center" value="${item.quantity}" readonly>
                        <button class="btn btn-outline-secondary" type="button" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2">
                    <span class="fw-bold">${(item.price * item.quantity).toFixed(2)} €</span>
                    <button class="btn btn-sm btn-danger mt-2" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Met à jour le récapitulatif du panier
 */
function updateCartSummary() {
    const totals = calculateCartTotals();
    
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = totals.subtotal.toFixed(2) + ' €';
    if (taxElement) taxElement.textContent = totals.tax.toFixed(2) + ' €';
    if (totalElement) totalElement.textContent = totals.total.toFixed(2) + ' €';
}

/**
 * Procède au paiement
 */
function checkout() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (cart.length === 0) {
        showNotification('Votre panier est vide!', 'error');
        return;
    }
    
    if (!currentUser) {
        if (confirm('Vous devez être connecté pour passer commande. Voulez-vous vous connecter?')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    // Créer la commande
    const orderId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    const totals = calculateCartTotals();
    
    const newOrder = {
        id: orderId,
        userId: currentUser.id,
        userName: currentUser.username,
        userEmail: currentUser.email,
        date: new Date().toLocaleDateString('fr-FR'),
        time: new Date().toLocaleTimeString('fr-FR'),
        items: [...cart],
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        status: 'pending',
        shippingAddress: currentUser.address || 'À définir',
        paymentMethod: 'À définir'
    };
    
    orders.push(newOrder);
    
    // Mettre à jour les stocks
    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (product) {
            product.stock -= cartItem.quantity;
        }
    });
    
    // Vider le panier
    cart = [];
    
    // Sauvegarder les données
    saveData();
    updateCartCount();
    
    // Rediriger vers la page de confirmation
    window.location.href = `confirmation.html?orderId=${orderId}`;
}

// ============================================
// GESTION DE LA COMPARAISON DE PRODUITS
// ============================================

/**
 * Initialise le système de comparaison
 */
function initializeComparisonSystem() {
    // Créer le bouton de comparaison fixe
    createComparisonButton();
    
    // Ajouter les boutons de comparaison aux produits
    addCompareButtonsToProducts();
}

/**
 * Crée le bouton de comparaison fixe
 */
function createComparisonButton() {
    // Vérifier si le bouton existe déjà
    if (document.getElementById('compareBtn')) return;
    
    const compareBtn = document.createElement('button');
    compareBtn.id = 'compareBtn';
    compareBtn.className = 'btn btn-outline-warning position-fixed bottom-0 end-0 m-3';
    compareBtn.style.zIndex = '1000';
    compareBtn.innerHTML = '<i class="fas fa-balance-scale"></i> Comparer (<span id="compareCount">0</span>)';
    compareBtn.onclick = showComparisonModal;
    
    document.body.appendChild(compareBtn);
}

/**
 * Ajoute des boutons de comparaison aux produits
 */
function addCompareButtonsToProducts() {
    // Les boutons sont déjà inclus dans createProductCard
}

/**
 * Ajoute ou retire un produit de la comparaison
 * @param {number} productId - ID du produit
 */
function toggleCompare(productId) {
    const index = comparedProducts.indexOf(productId);
    
    if (index === -1) {
        if (comparedProducts.length >= 3) {
            showNotification('Vous pouvez comparer maximum 3 produits.', 'warning');
            return;
        }
        comparedProducts.push(productId);
        showNotification('Produit ajouté à la comparaison', 'success');
    } else {
        comparedProducts.splice(index, 1);
        showNotification('Produit retiré de la comparaison', 'info');
    }
    
    saveData();
    updateCompareCount();
}

/**
 * Met à jour le compteur de comparaison
 */
function updateCompareCount() {
    const compareCount = document.getElementById('compareCount');
    if (compareCount) {
        compareCount.textContent = comparedProducts.length;
        const compareBtn = document.getElementById('compareBtn');
        if (compareBtn) {
            compareBtn.style.display = comparedProducts.length > 0 ? 'block' : 'none';
        }
    }
}

/**
 * Affiche le modal de comparaison
 */
function showComparisonModal() {
    if (comparedProducts.length < 2) {
        showNotification('Sélectionnez au moins 2 produits à comparer.', 'warning');
        return;
    }
    
    const productsToCompare = products.filter(p => comparedProducts.includes(p.id));
    
    // Créer le modal de comparaison
    const comparisonHtml = `
        <div class="modal fade" id="comparisonModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Comparaison de produits</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="table-responsive">
                            <table class="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Caractéristique</th>
                                        ${productsToCompare.map(p => `<th>${p.name}</th>`).join('')}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Image</td>
                                        ${productsToCompare.map(p => `
                                            <td><img src="${p.image}" alt="${p.name}" style="width: 100px; height: 100px; object-fit: cover;"></td>
                                        `).join('')}
                                    </tr>
                                    <tr>
                                        <td>Prix</td>
                                        ${productsToCompare.map(p => `
                                            <td class="fw-bold text-primary">${p.price.toFixed(2)}€</td>
                                        `).join('')}
                                    </tr>
                                    <tr>
                                        <td>Catégorie</td>
                                        ${productsToCompare.map(p => `
                                            <td><span class="badge bg-primary">${p.category}</span></td>
                                        `).join('')}
                                    </tr>
                                    <tr>
                                        <td>Stock</td>
                                        ${productsToCompare.map(p => `
                                            <td>${p.stock} unités</td>
                                        `).join('')}
                                    </tr>
                                    <tr>
                                        <td>Description</td>
                                        ${productsToCompare.map(p => `
                                            <td class="small">${p.description}</td>
                                        `).join('')}
                                    </tr>
                                    <tr>
                                        <td>Actions</td>
                                        ${productsToCompare.map(p => `
                                            <td>
                                                <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">
                                                    <i class="fas fa-cart-plus"></i> Ajouter
                                                </button>
                                            </td>
                                        `).join('')}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                        <button type="button" class="btn btn-danger" onclick="clearComparison()">
                            <i class="fas fa-trash"></i> Vider la comparaison
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter ou mettre à jour le modal
    let modal = document.getElementById('comparisonModal');
    if (modal) {
        modal.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', comparisonHtml);
    modal = document.getElementById('comparisonModal');
    
    // Afficher le modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Supprimer le modal après fermeture
    modal.addEventListener('hidden.bs.modal', function() {
        modal.remove();
    });
}

/**
 * Vide la comparaison
 */
function clearComparison() {
    comparedProducts = [];
    saveData();
    updateCompareCount();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('comparisonModal'));
    if (modal) {
        modal.hide();
    }
    
    showNotification('Comparaison vidée.', 'info');
}

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

/**
 * Affiche une notification
 * @param {string} message - Message à afficher
 * @param {string} type - Type de notification (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const types = {
        success: { class: 'success', icon: 'check-circle' },
        error: { class: 'danger', icon: 'exclamation-circle' },
        warning: { class: 'warning', icon: 'exclamation-triangle' },
        info: { class: 'info', icon: 'info-circle' }
    };
    
    const notificationType = types[type] || types.info;
    
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${notificationType.class} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${notificationType.icon} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer automatiquement après 5 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

/**
 * Formate un prix
 * @param {number} price - Prix à formater
 * @returns {string} Prix formaté
 */
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2
    }).format(price);
}

/**
 * Vérifie si l'utilisateur est admin
 * @returns {boolean} True si admin, false sinon
 */
function isAdmin() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    return currentUser && currentUser.role === 'admin';
}

/**
 * Requiert une authentification
 * @param {string} requiredRole - Rôle requis (client ou admin)
 * @returns {boolean} True si authentifié, false sinon
 */
function requireAuth(requiredRole = 'client') {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'login.html';
        return false;
    }
    
    if (requiredRole === 'admin' && currentUser.role !== 'admin') {
        window.location.href = 'index.html';
        return false;
    }
    
    return true;
}

// ============================================
// FONCTIONS POUR LES MODALS DE PRODUIT
// ============================================

let currentProductModal = null;

/**
 * Affiche les détails d'un produit dans un modal
 * @param {number} productId - ID du produit
 */
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProductModal = product;
    
    // Créer le modal
    const modalHtml = `
        <div class="modal fade" id="productDetailsModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${product.name}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-6">
                                <img src="${product.image}" alt="${product.name}" class="img-fluid rounded">
                            </div>
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <span class="price-tag fs-4">${formatPrice(product.price)}</span>
                                    <span class="badge bg-primary ms-2">${product.category}</span>
                                </div>
                                <p class="mb-4">${product.description}</p>
                                <div class="mb-3">
                                    <strong>Stock disponible:</strong>
                                    <span class="ms-2 ${product.stock > 5 ? 'text-success' : 'text-warning'}">
                                        ${product.stock} unités
                                    </span>
                                </div>
                                <div class="mb-4">
                                    <strong>Garantie:</strong>
                                    <span class="ms-2">6 mois sur pièces et main d'œuvre</span>
                                </div>
                                <div class="d-flex gap-2 align-items-center">
                                    <div class="input-group" style="width: 150px;">
                                        <button class="btn btn-outline-secondary" type="button" onclick="decreaseModalQuantity()">-</button>
                                        <input type="text" class="form-control text-center" value="1" id="productModalQuantity" readonly>
                                        <button class="btn btn-outline-secondary" type="button" onclick="increaseModalQuantity()">+</button>
                                    </div>
                                    <button class="btn btn-primary flex-grow-1" onclick="addToCartFromModal()">
                                        <i class="fas fa-cart-plus"></i> Ajouter au panier
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter ou mettre à jour le modal
    let modal = document.getElementById('productDetailsModal');
    if (modal) {
        modal.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    modal = document.getElementById('productDetailsModal');
    
    // Afficher le modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Supprimer le modal après fermeture
    modal.addEventListener('hidden.bs.modal', function() {
        modal.remove();
        currentProductModal = null;
    });
}

/**
 * Augmente la quantité dans le modal
 */
function increaseModalQuantity() {
    if (!currentProductModal) return;
    
    const quantityInput = document.getElementById('productModalQuantity');
    let quantity = parseInt(quantityInput.value);
    
    if (quantity < currentProductModal.stock) {
        quantityInput.value = quantity + 1;
    }
}

/**
 * Diminue la quantité dans le modal
 */
function decreaseModalQuantity() {
    const quantityInput = document.getElementById('productModalQuantity');
    let quantity = parseInt(quantityInput.value);
    
    if (quantity > 1) {
        quantityInput.value = quantity - 1;
    }
}

/**
 * Ajoute au panier depuis le modal
 */
function addToCartFromModal() {
    if (!currentProductModal) return;
    
    const quantity = parseInt(document.getElementById('productModalQuantity').value);
    
    if (addToCart(currentProductModal.id, quantity)) {
        const modal = bootstrap.Modal.getInstance(document.getElementById('productDetailsModal'));
        if (modal) {
            modal.hide();
        }
    }
}

// ============================================
// FONCTIONS POUR LES PAGES SPÉCIFIQUES
// ============================================

function initAdminPage() {
    // Fonction définie dans admin.js
    if (typeof initializeAdmin === 'function') {
        initializeAdmin();
    }
}

function initLoginPage() {
    // Initialisation spécifique à la page login
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function initQuotePage() {
    // Initialisation spécifique à la page devis
    const quoteForm = document.getElementById('quoteForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleQuoteSubmission);
    }
}

function initConfirmationPage() {
    // Initialisation spécifique à la page confirmation
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    
    if (orderId) {
        displayOrderConfirmation(orderId);
    }
}

// ============================================
// GESTIONNAIRES D'ÉVÉNEMENTS
// ============================================

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (loginUser(email, password)) {
        showNotification('Connexion réussie!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showNotification('Email ou mot de passe incorrect!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas!', 'error');
        return;
    }
    
    if (registerUser(username, email, password)) {
        showNotification('Compte créé avec succès!', 'success');
        
        // Basculer vers l'onglet connexion
        const loginTab = document.getElementById('login-tab');
        if (loginTab) {
            loginTab.click();
        }
        
        // Pré-remplir le formulaire de connexion
        const loginEmail = document.getElementById('loginEmail');
        if (loginEmail) {
            loginEmail.value = email;
        }
    } else {
        showNotification('Un compte avec cet email existe déjà!', 'error');
    }
}

function handleQuoteSubmission(e) {
    e.preventDefault();
    
    // Récupérer les données du formulaire
    const quoteData = {
        name: document.getElementById('quoteName').value,
        email: document.getElementById('quoteEmail').value,
        phone: document.getElementById('quotePhone').value,
        device: document.getElementById('quoteDevice').value,
        model: document.getElementById('quoteModel').value,
        problem: document.getElementById('quoteProblem').value,
        description: document.getElementById('quoteDescription').value,
        urgent: document.getElementById('quoteUrgent').checked,
        date: new Date().toLocaleDateString('fr-FR'),
        status: 'pending'
    };
    
    // Sauvegarder la demande de devis
    let quotes = JSON.parse(localStorage.getItem('quotes')) || [];
    const quoteId = quotes.length > 0 ? Math.max(...quotes.map(q => q.id)) + 1 : 1;
    quoteData.id = quoteId;
    quotes.push(quoteData);
    localStorage.setItem('quotes', JSON.stringify(quotes));
    
    // Réinitialiser le formulaire
    e.target.reset();
    
    // Afficher une confirmation
    showNotification('Votre demande de devis a été envoyée! Nous vous contacterons sous 2 heures.', 'success');
}

function displayOrderConfirmation(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id == orderId);
    
    if (!order) return;
    
    // Mettre à jour les éléments de la page
    const orderIdElement = document.getElementById('orderId');
    const orderTotalElement = document.getElementById('orderTotal');
    
    if (orderIdElement) orderIdElement.textContent = orderId;
    if (orderTotalElement) orderTotalElement.textContent = formatPrice(order.total);
    
    // Mettre à jour le récapitulatif
    const orderSummary = document.getElementById('orderSummary');
    if (orderSummary) {
        orderSummary.innerHTML = `
            <p><strong>Commande #${order.id}</strong></p>
            <p>Date: ${order.date} à ${order.time}</p>
            <p>Total: ${formatPrice(order.total)}</p>
            <p>Statut: <span class="badge bg-warning">${order.status}</span></p>
        `;
    }
}

// ============================================
// EXPORT DES FONCTIONS POUR L'UTILISATION GLOBALE
// ============================================

// Exposer les fonctions nécessaires globalement
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.clearCart = clearCart;
window.checkout = checkout;
window.showProductDetails = showProductDetails;
window.toggleCompare = toggleCompare;
window.showComparisonModal = showComparisonModal;
window.clearComparison = clearComparison;
window.increaseModalQuantity = increaseModalQuantity;
window.decreaseModalQuantity = decreaseModalQuantity;
window.addToCartFromModal = addToCartFromModal;
window.showBlogPost = showBlogPost;
window.requireAuth = requireAuth;
window.isAdmin = isAdmin;