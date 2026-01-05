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
    },
    {
        id: 3,
        title: "Protégez votre téléphone des dégâts des eaux",
        excerpt: "Les meilleures pratiques pour éviter les accidents liés à l'eau.",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "https://images.unsplash.com/photo-1592910147752-1fbb6d187c04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        date: "5 juin 2023",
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

// Sauvegarder les données dans localStorage
function saveData() {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Initialiser l'application
document.addEventListener('DOMContentLoaded', function() {
    saveData();
    updateCartCount();
    
    // Charger les articles du blog sur la page d'accueil
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        loadBlogPosts();
    }
    
    // Charger les produits sur la page produit.html - SANS AUTORISATION REQUISE
    if (window.location.pathname.includes('produit.html')) {
        loadProductsOnProductPage();
    }
    
    // Charger le panier si on est sur la page panier.html
    if (window.location.pathname.includes('panier.html')) {
        loadCart();
    }
    
    // Initialiser l'admin si on est sur la page admin.html (nécessite authentification)
    if (window.location.pathname.includes('admin.html')) {
        // Vérifier d'abord l'authentification
        checkAuthForAdmin();
        initializeAdmin();
    }
    
    // Vérifier l'authentification pour les pages qui en ont besoin
    // Les pages publiques (index, produit) n'ont pas besoin d'authentification
    if (window.location.pathname.includes('login.html') || 
        window.location.pathname.includes('admin.html') ||
        window.location.pathname.includes('panier.html')) {
        checkAuth();
    }
});

// Mettre à jour le compteur du panier (fonction publique)
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Charger les articles du blog (publique)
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
                        <a href="#" class="btn btn-sm btn-outline-primary read-more-btn" data-post-id="${post.id}">Lire la suite</a>
                    </div>
                </div>
            </div>
        `;
        blogContainer.innerHTML += postElement;
    });
    
    // Ajouter les événements pour les boutons "Lire la suite"
    document.querySelectorAll('.read-more-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const postId = parseInt(this.getAttribute('data-post-id'));
            showBlogPostModal(postId);
        });
    });
}

// Afficher un article de blog complet dans un modal
function showBlogPostModal(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;
    
    // Créer un modal simple pour afficher l'article complet
    const modalHtml = `
        <div class="modal fade" id="blogModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${post.title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <img src="${post.image}" alt="${post.title}" class="img-fluid mb-3 rounded">
                        <p><small class="text-muted">${post.date} | Par ${post.author}</small></p>
                        <p>${post.content}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ajouter le modal au corps du document
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Afficher le modal
    const modal = new bootstrap.Modal(document.getElementById('blogModal'));
    modal.show();
    
    // Nettoyer le modal après sa fermeture
    document.getElementById('blogModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

// CHARGER LES PRODUITS SUR LA PAGE PRODUIT.HTML - SANS AUTORISATION
function loadProductsOnProductPage() {
    // Cette fonction charge les produits sur la page produit.html
    // Elle ne nécessite aucune authentification
    
    // Fusionner avec les produits supplémentaires depuis product.html si nécessaire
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
    
    // Fusionner les produits existants avec les produits supplémentaires
    const existingIds = products.map(p => p.id);
    const productsToAdd = additionalProducts.filter(p => !existingIds.includes(p.id));
    
    if (productsToAdd.length > 0) {
        products = [...products, ...productsToAdd];
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    // Afficher les produits par catégorie
    displayProductsByCategory(products);
    
    // Afficher tous les produits dans la grille
    displayAllProductsGrid(products);
    
    // Initialiser les filtres et la recherche
    initializeFilters();
    initializeSearch();
}

// Afficher les produits par catégorie (publique)
function displayProductsByCategory(allProducts) {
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
        groupedProducts[category] = allProducts.filter(p => p.category === category);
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

// Afficher tous les produits dans la grille (publique)
function displayAllProductsGrid(allProducts) {
    const container = document.getElementById('all-products-grid');
    if (!container) return;

    container.innerHTML = '';
    
    allProducts.forEach(product => {
        const productCard = createProductCard(product, true);
        container.innerHTML += productCard;
    });
}

// Créer une carte produit (publique)
function createProductCard(product, showCategory = false) {
    const stockClass = product.stock > 10 ? 'bg-success' : product.stock > 5 ? 'bg-warning' : 'bg-danger';
    const stockText = product.stock > 10 ? 'En stock' : product.stock > 5 ? 'Stock faible' : 'Rupture';
    
    return `
        <div class="col-md-6 col-lg-4 col-xl-3" data-category="${product.category}">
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
                        </div>
                    </div>
                    <small class="text-muted d-block mt-2">Stock: ${product.stock} unités</small>
                </div>
            </div>
        </div>
    `;
}

// Initialiser les filtres (publique)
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

// Initialiser la recherche (publique)
function initializeSearch() {
    const searchInput = document.getElementById('searchProducts');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchProducts(searchTerm);
        });
    }
}

// Filtrer les produits (publique)
function filterProducts(category) {
    const allProducts = document.querySelectorAll('#all-products-grid .col-md-6');
    
    allProducts.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
    
    // Si on filtre par catégorie, faire défiler jusqu'à cette catégorie
    if (category !== 'all') {
        const section = document.getElementById(category);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Rechercher des produits (publique)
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

// Afficher les détails d'un produit (publique)
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Remplir le modal avec les informations du produit
    document.getElementById('productModalTitle').textContent = product.name;
    document.getElementById('productModalImage').src = product.image;
    document.getElementById('productModalImage').alt = product.name;
    document.getElementById('productModalName').textContent = product.name;
    document.getElementById('productModalPrice').textContent = product.price.toFixed(2) + ' €';
    document.getElementById('productModalCategory').textContent = product.category;
    document.getElementById('productModalDescription').textContent = product.description;
    document.getElementById('productModalStock').textContent = product.stock + ' unités';
    document.getElementById('productModalQuantity').value = 1;
    
    // Afficher le modal
    const modal = new bootstrap.Modal(document.getElementById('productDetailsModal'));
    modal.show();
}

// AJOUTER AU PANIER - FONCTION PUBLIQUE SANS AUTORISATION
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (product.stock <= 0) {
        alert('Ce produit est en rupture de stock.');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            alert('Stock insuffisant pour ajouter plus de ce produit.');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            stock: product.stock
        });
    }
    
    saveData();
    updateCartCount();
    
    // Notification personnalisée
    showNotification(`${product.name} ajouté au panier!`, 'success');
    
    // Recharger le panier si on est sur la page panier
    if (window.location.pathname.includes('panier.html')) {
        loadCart();
    }
}

// Notification personnalisée
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer automatiquement après 3 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Vérifier l'authentification (pour les pages qui en ont besoin)
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const authButton = document.getElementById('authButton');
    
    if (!authButton) return;
    
    if (currentUser) {
        authButton.innerHTML = `<i class="fas fa-user"></i> ${currentUser.username}`;
        authButton.href = "#";
        authButton.onclick = function() {
            if (confirm('Voulez-vous vous déconnecter?')) {
                localStorage.removeItem('currentUser');
                window.location.reload();
            }
        };
        
        // Ajouter le lien admin si l'utilisateur est admin
        if (currentUser.role === 'admin') {
            const adminLink = document.getElementById('adminLink') || (() => {
                const link = document.createElement('a');
                link.id = 'adminLink';
                link.href = 'admin.html';
                link.className = 'btn btn-outline-warning ms-2';
                link.innerHTML = '<i class="fas fa-cog"></i> Admin';
                return link;
            })();
            
            if (!document.getElementById('adminLink')) {
                authButton.parentNode.appendChild(adminLink);
            }
        } else {
            // Retirer le lien admin si l'utilisateur n'est pas admin
            const adminLink = document.getElementById('adminLink');
            if (adminLink) adminLink.remove();
        }
    } else {
        authButton.innerHTML = '<i class="fas fa-user"></i> Connexion';
        authButton.href = 'login.html';
        authButton.onclick = null;
        
        // Retirer le lien admin
        const adminLink = document.getElementById('adminLink');
        if (adminLink) adminLink.remove();
    }
}

// Vérifier l'authentification spécifiquement pour la page admin
function checkAuthForAdmin() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.role !== 'admin') {
        // Rediriger vers la page de connexion si l'utilisateur n'est pas admin
        alert('Accès refusé. Vous devez être administrateur pour accéder à cette page.');
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

// Initialiser l'interface admin
function initializeAdmin() {
    if (!checkAuthForAdmin()) return;
    
    // Charger les statistiques
    loadAdminStats();
    
    // Charger les produits pour l'admin
    loadAdminProducts();
    
    // Charger les commandes pour l'admin
    loadAdminOrders();
    
    // Charger les utilisateurs pour l'admin
    loadAdminUsers();
}

// Fonction pour charger le panier (sera dans panier.js)
function loadCart() {
    // Cette fonction sera implémentée dans panier.js
    // Pour l'instant, on vérifie simplement si on est sur la bonne page
    if (!window.location.pathname.includes('panier.html')) return;
    
    // Rediriger vers login si l'utilisateur n'est pas connecté
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('Vous devez vous connecter pour accéder au panier.');
        window.location.href = 'login.html';
        return;
    }
    
    // Le reste de la logique sera dans panier.js
}

// Fonctions admin (simplifiées pour l'exemple)
function loadAdminStats() {
    const statsElement = document.getElementById('adminStats');
    if (!statsElement) return;
    
    const stats = {
        totalProducts: products.length,
        totalOrders: orders.length,
        totalUsers: users.length,
        lowStockProducts: products.filter(p => p.stock < 5).length
    };
    
    statsElement.innerHTML = `
        <div class="row">
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body text-center">
                        <h3>${stats.totalProducts}</h3>
                        <p>Produits</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body text-center">
                        <h3>${stats.totalOrders}</h3>
                        <p>Commandes</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body text-center">
                        <h3>${stats.totalUsers}</h3>
                        <p>Utilisateurs</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body text-center">
                        <h3>${stats.lowStockProducts}</h3>
                        <p>Stock faible</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadAdminProducts() {
    // À implémenter selon votre structure admin
}

function loadAdminOrders() {
    // À implémenter selon votre structure admin
}

function loadAdminUsers() {
    // À implémenter selon votre structure admin
}

// Ajouter des styles CSS pour les animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .custom-notification {
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        border-radius: 8px;
    }
`;
document.head.appendChild(style);

// Exporter les fonctions nécessaires pour product.html
// Ces fonctions seront appelées depuis product.html
window.addToCart = addToCart;
window.showProductDetails = showProductDetails;
window.updateCartCount = updateCartCount;
window.filterProducts = filterProducts;
window.searchProducts = searchProducts;

// Fonctions supplémentaires pour product.html (depuis le script inline)
window.increaseQuantity = function() {
    const quantityInput = document.getElementById('productModalQuantity');
    let quantity = parseInt(quantityInput.value);
    
    if (quantity < 100) { // Limite raisonnable
        quantityInput.value = quantity + 1;
    }
};

window.decreaseQuantity = function() {
    const quantityInput = document.getElementById('productModalQuantity');
    let quantity = parseInt(quantityInput.value);
    
    if (quantity > 1) {
        quantityInput.value = quantity - 1;
    }
};

window.addToCartFromModal = function() {
    const quantityInput = document.getElementById('productModalQuantity');
    const quantity = parseInt(quantityInput.value);
    
    // Récupérer le produit actuel depuis le modal
    const productName = document.getElementById('productModalName').textContent;
    const product = products.find(p => p.name === productName);
    
    if (!product) return;
    
    // Ajouter la quantité spécifiée au panier
    for (let i = 0; i < quantity; i++) {
        addToCart(product.id);
    }
    
    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('productDetailsModal'));
    modal.hide();
};