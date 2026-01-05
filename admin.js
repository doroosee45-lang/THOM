// ============================================
// GESTION DE L'ADMINISTRATION
// ============================================

// Initialiser l'interface admin
function initializeAdmin() {
    console.log('Initialisation de l\'interface admin...');
    
    // Vérifier l'authentification et les permissions
    if (!requireAuth('admin')) {
        console.log('Accès admin refusé');
        return;
    }
    
    const currentUser = getCurrentUser();
    console.log('Admin connecté:', currentUser.username, '- Rôle:', currentUser.role);
    
    // Mettre à jour l'affichage de l'admin
    updateAdminUI(currentUser);
    
    // Charger toutes les données
    loadAdminDashboard();
    loadProductsTable();
    loadOrdersTable();
    loadUsersTable();
    loadBlogPostsAdmin();
    initializeCharts();
    
    // Configurer les événements
    setupAdminEvents();
    
    console.log('Interface admin initialisée');
}

// Mettre à jour l'interface utilisateur admin
function updateAdminUI(user) {
    const adminNameElement = document.getElementById('adminName');
    if (adminNameElement) {
        adminNameElement.textContent = user.username;
    }
    
    const adminRoleElement = document.getElementById('adminRole');
    if (adminRoleElement) {
        adminRoleElement.textContent = user.role === 'superadmin' ? 'Super Administrateur' : 'Administrateur';
        adminRoleElement.className = user.role === 'superadmin' ? 'badge bg-danger' : 'badge bg-warning';
    }
}

// Configurer les événements admin
function setupAdminEvents() {
    // Formulaire d'ajout de produit
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addProduct();
        });
    }
    
    // Formulaire de modification de produit
    const editProductForm = document.getElementById('editProductForm');
    if (editProductForm) {
        editProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateProduct();
        });
    }
    
    // Bouton de déconnexion
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            adminLogout();
        });
    }
    
    // Bouton de rafraîchissement
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            refreshAdminData();
        });
    }
    
    // Raccourcis clavier
    document.addEventListener('keydown', function(e) {
        // Ctrl+R pour rafraîchir
        if (e.ctrlKey && e.key === 'r') {
            e.preventDefault();
            refreshAdminData();
        }
        
        // Ctrl+Q pour quitter
        if (e.ctrlKey && e.key === 'q') {
            e.preventDefault();
            adminLogout();
        }
    });
}

// Charger le tableau de bord admin
function loadAdminDashboard() {
    console.log('Chargement du tableau de bord...');
    
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    console.log('Données chargées:', {
        produits: products.length,
        commandes: orders.length,
        utilisateurs: users.length
    });
    
    // Mettre à jour les compteurs
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalOrders').textContent = orders.filter(o => o.status === 'pending').length;
    document.getElementById('totalUsers').textContent = users.length;
    
    // Calculer le chiffre d'affaires du mois
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyRevenue = orders
        .filter(order => {
            const orderDate = new Date(order.date);
            return orderDate.getMonth() === currentMonth && 
                   orderDate.getFullYear() === currentYear;
        })
        .reduce((total, order) => total + order.total, 0);
    
    document.getElementById('totalRevenue').textContent = monthlyRevenue.toFixed(2) + ' €';
    
    // Produits à faible stock
    const lowStockProducts = products.filter(p => p.stock < 5);
    const lowStockContainer = document.getElementById('lowStockProducts');
    if (lowStockContainer) {
        if (lowStockProducts.length === 0) {
            lowStockContainer.innerHTML = '<p class="text-success">Aucun produit en stock faible.</p>';
        } else {
            lowStockContainer.innerHTML = lowStockProducts.map(p => 
                `<div class="mb-2">
                    <strong>${p.name}</strong>: ${p.stock} unités
                    <button class="btn btn-sm btn-warning ms-2" onclick="editProduct(${p.id})">
                        <i class="fas fa-edit"></i> Réapprovisionner
                    </button>
                </div>`
            ).join('');
        }
    }
    
    // Dernières commandes
    const recentOrders = orders.slice(-5).reverse();
    const recentOrdersContainer = document.getElementById('recentOrders');
    if (recentOrdersContainer) {
        if (recentOrders.length === 0) {
            recentOrdersContainer.innerHTML = '<p>Aucune commande récente.</p>';
        } else {
            recentOrdersContainer.innerHTML = recentOrders.map(order => 
                `<div class="mb-2 p-2 border rounded">
                    <strong>Commande #${order.id}</strong> - ${order.total.toFixed(2)} €
                    <br><small>${order.date} - ${order.status}</small>
                </div>`
            ).join('');
        }
    }
    
    // Mettre à jour l'heure
    updateAdminTime();
}

// Mettre à jour l'heure dans l'admin
function updateAdminTime() {
    const now = new Date();
    const timeString = now.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const timeElement = document.getElementById('adminTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// Vérifier l'accès admin
function checkAdminAccess() {
    if (!isAdmin()) {
        alert('Accès refusé. Seuls les administrateurs peuvent accéder à cette page.');
        window.location.href = 'index.html';
        return false;
    }
    
    // Vérifier la session (30 minutes d'inactivité max)
    const currentUser = getCurrentUser();
    if (currentUser) {
        const lastActivity = localStorage.getItem('lastAdminActivity');
        const now = Date.now();
        
        if (lastActivity && (now - parseInt(lastActivity)) > 30 * 60 * 1000) {
            alert('Session expirée. Veuillez vous reconnecter.');
            adminLogout();
            return false;
        }
        
        // Mettre à jour le timestamp d'activité
        localStorage.setItem('lastAdminActivity', now.toString());
    }
    
    return true;
}

// Charger la table des produits
function loadProductsTable() {
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const table = document.getElementById('productsTable');
    
    if (!table) {
        console.error('Table des produits non trouvée');
        return;
    }
    
    if (products.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle"></i> Aucun produit disponible
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    table.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>
                <img src="${product.image}" alt="${product.name}" 
                     style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
            </td>
            <td>${product.name}</td>
            <td><span class="badge bg-primary">${product.category}</span></td>
            <td>${product.price.toFixed(2)} €</td>
            <td>
                ${product.stock > 10 ? 
                    `<span class="badge bg-success">${product.stock}</span>` : 
                    product.stock > 5 ? 
                    `<span class="badge bg-warning">${product.stock}</span>` :
                    `<span class="badge bg-danger">${product.stock}</span>`
                }
            </td>
            <td>
                <button class="btn btn-sm btn-warning me-2" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Ajouter un produit
function addProduct() {
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        category: document.getElementById('productCategory').value,
        image: document.getElementById('productImage').value || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop',
        createdAt: new Date().toISOString()
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    // Journaliser l'action
    logSecurityEvent('PRODUCT_ADDED', getCurrentUser()?.id, {
        productId: newProduct.id,
        productName: newProduct.name
    });
    
    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addProductModal'));
    modal.hide();
    
    // Réinitialiser le formulaire
    document.getElementById('addProductForm').reset();
    
    // Recharger les données
    loadProductsTable();
    loadAdminDashboard();
    
    alert('✅ Produit ajouté avec succès!');
}

// Éditer un produit
function editProduct(productId) {
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        alert('Produit non trouvé');
        return;
    }
    
    // Remplir le formulaire d'édition
    document.getElementById('editProductId').value = product.id;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductDescription').value = product.description;
    document.getElementById('editProductPrice').value = product.price;
    document.getElementById('editProductStock').value = product.stock;
    document.getElementById('editProductCategory').value = product.category;
    document.getElementById('editProductImage').value = product.image;
    
    // Afficher le modal
    const modal = new bootstrap.Modal(document.getElementById('editProductModal'));
    modal.show();
}

// Mettre à jour un produit
function updateProduct() {
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const productId = parseInt(document.getElementById('editProductId').value);
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        alert('Produit non trouvé');
        return;
    }
    
    const oldProduct = { ...products[productIndex] };
    
    products[productIndex] = {
        ...products[productIndex],
        name: document.getElementById('editProductName').value,
        description: document.getElementById('editProductDescription').value,
        price: parseFloat(document.getElementById('editProductPrice').value),
        stock: parseInt(document.getElementById('editProductStock').value),
        category: document.getElementById('editProductCategory').value,
        image: document.getElementById('editProductImage').value,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('products', JSON.stringify(products));
    
    // Journaliser l'action
    logSecurityEvent('PRODUCT_UPDATED', getCurrentUser()?.id, {
        productId: productId,
        changes: {
            name: { from: oldProduct.name, to: products[productIndex].name },
            price: { from: oldProduct.price, to: products[productIndex].price },
            stock: { from: oldProduct.stock, to: products[productIndex].stock }
        }
    });
    
    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editProductModal'));
    modal.hide();
    
    // Recharger les données
    loadProductsTable();
    loadAdminDashboard();
    
    alert('✅ Produit mis à jour avec succès!');
}

// Supprimer un produit
function deleteProduct(productId) {
    if (!checkAdminAccess()) return;
    
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit? Cette action est irréversible.')) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        alert('Produit non trouvé');
        return;
    }
    
    const deletedProduct = products[productIndex];
    const filteredProducts = products.filter(p => p.id !== productId);
    
    localStorage.setItem('products', JSON.stringify(filteredProducts));
    
    // Journaliser l'action
    logSecurityEvent('PRODUCT_DELETED', getCurrentUser()?.id, {
        productId: productId,
        productName: deletedProduct.name
    });
    
    // Recharger les données
    loadProductsTable();
    loadAdminDashboard();
    
    alert('✅ Produit supprimé avec succès!');
}

// Charger la table des commandes
function loadOrdersTable() {
    if (!checkAdminAccess()) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const table = document.getElementById('ordersTable');
    
    if (!table) {
        console.error('Table des commandes non trouvée');
        return;
    }
    
    if (orders.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle"></i> Aucune commande disponible
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    table.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.userName || 'Anonyme'}</td>
            <td>${order.date}</td>
            <td>${order.total.toFixed(2)} €</td>
            <td>
                ${order.status === 'pending' ? 
                    `<span class="badge bg-warning">En attente</span>` :
                    order.status === 'processing' ?
                    `<span class="badge bg-info">En traitement</span>` :
                    order.status === 'completed' ?
                    `<span class="badge bg-success">Terminée</span>` :
                    `<span class="badge bg-danger">Annulée</span>`
                }
            </td>
            <td>
                <div class="btn-group">
                    <button class="btn btn-sm btn-info me-1" onclick="viewOrderDetails(${order.id})" title="Voir les détails">
                        <i class="fas fa-eye"></i>
                    </button>
                    ${order.status === 'pending' ? 
                        `<button class="btn btn-sm btn-success me-1" onclick="updateOrderStatus(${order.id}, 'processing')" title="Traiter la commande">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="cancelOrder(${order.id})" title="Annuler la commande">
                            <i class="fas fa-times"></i>
                        </button>` : 
                    order.status === 'processing' ?
                        `<button class="btn btn-sm btn-success me-1" onclick="updateOrderStatus(${order.id}, 'completed')" title="Marquer comme terminée">
                            <i class="fas fa-check-double"></i>
                        </button>` : ''
                    }
                </div>
            </td>
        </tr>
    `).join('');
}

// Annuler une commande
function cancelOrder(orderId) {
    if (!checkAdminAccess()) return;
    
    if (!confirm('Êtes-vous sûr de vouloir annuler cette commande?')) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
        alert('Commande non trouvée');
        return;
    }
    
    orders[orderIndex].status = 'cancelled';
    orders[orderIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Journaliser l'action
    logSecurityEvent('ORDER_CANCELLED', getCurrentUser()?.id, {
        orderId: orderId,
        previousStatus: 'pending'
    });
    
    // Recharger les données
    loadOrdersTable();
    loadAdminDashboard();
    
    alert('✅ Commande annulée avec succès!');
}

// Mettre à jour le statut d'une commande
function updateOrderStatus(orderId, newStatus) {
    if (!checkAdminAccess()) return;
    
    const statusMessages = {
        'processing': 'mettre en traitement',
        'completed': 'marquer comme terminée'
    };
    
    const message = statusMessages[newStatus] || 'mettre à jour';
    
    if (!confirm(`Êtes-vous sûr de vouloir ${message} cette commande?`)) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
        alert('Commande non trouvée');
        return;
    }
    
    const oldStatus = orders[orderIndex].status;
    orders[orderIndex].status = newStatus;
    orders[orderIndex].updatedAt = new Date().toISOString();
    
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Journaliser l'action
    logSecurityEvent('ORDER_STATUS_CHANGED', getCurrentUser()?.id, {
        orderId: orderId,
        from: oldStatus,
        to: newStatus
    });
    
    // Recharger les données
    loadOrdersTable();
    loadAdminDashboard();
    
    alert(`✅ Commande ${message} avec succès!`);
}

// Charger la table des utilisateurs
function loadUsersTable() {
    if (!checkAdminAccess()) return;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const table = document.getElementById('usersTable');
    
    if (!table) {
        console.error('Table des utilisateurs non trouvée');
        return;
    }
    
    if (users.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle"></i> Aucun utilisateur enregistré
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    table.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>
                ${user.role === 'superadmin' ? 
                    `<span class="badge bg-danger">Super Admin</span>` :
                    user.role === 'admin' ? 
                    `<span class="badge bg-warning">Admin</span>` :
                    `<span class="badge bg-primary">Client</span>`
                }
            </td>
            <td>${new Date(user.createdAt || Date.now()).toLocaleDateString('fr-FR')}</td>
            <td>
                <div class="btn-group">
                    <button class="btn btn-sm btn-warning me-1" onclick="editUser(${user.id})" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    ${user.role !== 'superadmin' ? 
                        `<button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})" title="Supprimer">
                            <i class="fas fa-trash"></i>
                        </button>` : 
                        '<span class="badge bg-secondary">Protégé</span>'
                    }
                </div>
            </td>
        </tr>
    `).join('');
}

// Charger les articles du blog (admin)
function loadBlogPostsAdmin() {
    if (!checkAdminAccess()) return;
    
    const blogPosts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    const container = document.getElementById('blogPostsAdmin');
    
    if (!container) return;
    
    if (blogPosts.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info">
                    <i class="fas fa-info-circle"></i> Aucun article de blog disponible
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = blogPosts.map(post => `
        <div class="col-md-6 mb-4">
            <div class="card h-100">
                <img src="${post.image || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop'}" 
                     class="card-img-top" alt="${post.title}" 
                     style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${post.title}</h5>
                    <p class="card-text">${post.excerpt || post.content?.substring(0, 100) + '...'}</p>
                    <small class="text-muted">${post.date} | Par ${post.author || 'Admin'}</small>
                </div>
                <div class="card-footer">
                    <button class="btn btn-sm btn-warning me-2" onclick="editBlogPost(${post.id})">
                        <i class="fas fa-edit"></i> Modifier
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteBlogPost(${post.id})">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialiser les graphiques
function initializeCharts() {
    if (!checkAdminAccess()) return;
    
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Graphique des ventes par mois
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        try {
            // Données pour les 6 derniers mois
            const months = [];
            const salesData = [];
            
            for (let i = 5; i >= 0; i--) {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                months.push(date.toLocaleDateString('fr-FR', { month: 'short' }));
                
                // Simuler des données de vente
                const monthSales = orders
                    .filter(order => {
                        const orderDate = new Date(order.date);
                        return orderDate.getMonth() === date.getMonth() && 
                               orderDate.getFullYear() === date.getFullYear();
                    })
                    .reduce((total, order) => total + order.total, 0);
                
                salesData.push(monthSales || Math.floor(Math.random() * 5000) + 1000);
            }
            
            // Détruire le graphique existant s'il y en a un
            if (salesCtx.chart) {
                salesCtx.chart.destroy();
            }
            
            salesCtx.chart = new Chart(salesCtx, {
                type: 'line',
                data: {
                    labels: months,
                    datasets: [{
                        label: 'Chiffre d\'affaires (€)',
                        data: salesData,
                        borderColor: 'rgb(75, 192, 192)',
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Ventes mensuelles',
                            font: { size: 16 }
                        },
                        legend: {
                            position: 'bottom'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + ' €';
                                }
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Erreur lors de la création du graphique des ventes:', error);
        }
    }
    
    // Graphique des catégories de produits
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        try {
            // Compter les produits par catégorie
            const categories = {};
            products.forEach(product => {
                categories[product.category] = (categories[product.category] || 0) + 1;
            });
            
            const labels = Object.keys(categories);
            const data = Object.values(categories);
            
            // Détruire le graphique existant s'il y en a un
            if (categoryCtx.chart) {
                categoryCtx.chart.destroy();
            }
            
            categoryCtx.chart = new Chart(categoryCtx, {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: [
                            'rgb(255, 99, 132)',
                            'rgb(54, 162, 235)',
                            'rgb(255, 205, 86)',
                            'rgb(75, 192, 192)',
                            'rgb(153, 102, 255)',
                            'rgb(201, 203, 207)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Produits par catégorie',
                            font: { size: 16 }
                        },
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Erreur lors de la création du graphique des catégories:', error);
        }
    }
}

// Rafraîchir toutes les données admin
function refreshAdminData() {
    if (!checkAdminAccess()) return;
    
    console.log('Rafraîchissement des données admin...');
    
    loadAdminDashboard();
    loadProductsTable();
    loadOrdersTable();
    loadUsersTable();
    loadBlogPostsAdmin();
    initializeCharts();
    
    // Mettre à jour le timestamp de rafraîchissement
    const refreshTime = new Date().toLocaleTimeString('fr-FR');
    const refreshElement = document.getElementById('lastRefresh');
    if (refreshElement) {
        refreshElement.textContent = `Dernier rafraîchissement: ${refreshTime}`;
    }
    
    alert('✅ Données rafraîchies avec succès!');
}

// Déconnexion admin
function adminLogout() {
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        logSecurityEvent('ADMIN_LOGOUT', currentUser.id, {
            timestamp: new Date().toISOString(),
            action: 'manual_logout'
        });
    }
    
    // Nettoyer le timestamp d'activité
    localStorage.removeItem('lastAdminActivity');
    
    // Déconnexion standard
    logoutUser();
}

// Initialiser automatiquement l'admin quand la page est chargée
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin.js chargé');
    
    // Vérifier si nous sommes sur la page admin
    if (window.location.pathname.includes('admin.html') || 
        document.getElementById('productsTable')) {
        setTimeout(initializeAdmin, 100);
    }
    
    // Mettre à jour l'heure toutes les minutes
    setInterval(updateAdminTime, 60000);
});