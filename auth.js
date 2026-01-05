// ============================================
// GESTION DE L'AUTHENTIFICATION SÉCURISÉE
// ============================================

// Fonction de connexion utilisateur
function loginUser(email, password) {
    console.log('Tentative de connexion avec:', email);
    
    // Récupérer les utilisateurs
    const users = JSON.parse(localStorage.getItem('users')) || [];
    console.log('Utilisateurs dans localStorage:', users);
    
    // Rechercher l'utilisateur
    const user = users.find(u => u.email === email && u.password === password);
    console.log('Utilisateur trouvé:', user);
    
    if (user) {
        // Ne pas stocker le mot de passe dans currentUser
        const { password, ...userWithoutPassword } = user;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        
        console.log('Connexion réussie pour:', user.email, 'Rôle:', user.role);
        
        // Journaliser la connexion réussie
        logSecurityEvent('LOGIN_SUCCESS', user.id, { 
            email: user.email,
            role: user.role 
        });
        
        return true;
    } else {
        // Journaliser la tentative échouée
        logSecurityEvent('LOGIN_FAILED', null, { 
            email: email,
            timestamp: new Date().toISOString() 
        });
        
        console.log('Échec de connexion pour:', email);
        return false;
    }
}

// Fonction d'inscription utilisateur
function registerUser(username, email, password) {
    console.log('Tentative d\'inscription:', username, email);
    
    // Validation des entrées
    if (!username || !email || !password) {
        alert('Tous les champs sont obligatoires');
        return false;
    }
    
    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Veuillez entrer une adresse email valide');
        return false;
    }
    
    // Validation du mot de passe
    if (password.length < 6) {
        alert('Le mot de passe doit contenir au moins 6 caractères');
        return false;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Vérifier si l'utilisateur existe déjà
    if (users.find(u => u.email === email)) {
        alert('Cette adresse email est déjà utilisée');
        return false;
    }
    
    // Créer le nouvel utilisateur
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password: password, // ⚠️ En production, hasher le mot de passe!
        role: 'client', // Par défaut, tous les nouveaux utilisateurs sont clients
        createdAt: new Date().toISOString(),
        phone: '',
        address: '',
        lastLogin: null
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    console.log('Inscription réussie pour:', newUser.email, 'ID:', newUser.id);
    
    // Journaliser l'inscription
    logSecurityEvent('REGISTER', newUser.id, { 
        email: newUser.email, 
        username: newUser.username 
    });
    
    return true;
}

// Fonction de déconnexion
function logoutUser() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        // Journaliser la déconnexion
        logSecurityEvent('LOGOUT', currentUser.id, {
            timestamp: new Date().toISOString()
        });
    }
    
    localStorage.removeItem('currentUser');
    console.log('Utilisateur déconnecté');
    window.location.href = 'index.html';
}

// Vérifier si l'utilisateur est admin
function isAdmin() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin');
    console.log('Vérification admin:', isAdmin, 'Utilisateur:', currentUser?.role);
    return isAdmin;
}

// Vérifier l'authentification avec rôle requis
function requireAuth(requiredRole = 'client') {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        console.log('Non authentifié, redirection vers login');
        window.location.href = 'login.html';
        return false;
    }
    
    // Hiérarchie des rôles
    const rolesHierarchy = {
        'client': 1,
        'moderator': 2,
        'admin': 3,
        'superadmin': 4
    };
    
    const userRoleLevel = rolesHierarchy[currentUser.role] || 0;
    const requiredRoleLevel = rolesHierarchy[requiredRole] || 0;
    
    if (userRoleLevel < requiredRoleLevel) {
        console.log('Permissions insuffisantes:', currentUser.role, '<', requiredRole);
        alert('Accès non autorisé. Vous n\'avez pas les permissions nécessaires.');
        window.location.href = 'index.html';
        return false;
    }
    
    console.log('Accès autorisé pour:', currentUser.role);
    return true;
}

// Fonction de log de sécurité
function logSecurityEvent(event, userId, details = {}) {
    try {
        const logs = JSON.parse(localStorage.getItem('securityLogs') || '[]');
        
        logs.push({
            timestamp: new Date().toISOString(),
            event: event,
            userId: userId || 'anonymous',
            userAgent: navigator.userAgent,
            details: details
        });
        
        // Garder seulement les 100 derniers logs
        if (logs.length > 100) {
            logs.shift();
        }
        
        localStorage.setItem('securityLogs', JSON.stringify(logs));
        console.log('Événement de sécurité enregistré:', event);
    } catch (error) {
        console.error('Erreur lors de l\'enregistrement du log:', error);
    }
}

// Vérifier si l'utilisateur est connecté
function isLoggedIn() {
    const loggedIn = localStorage.getItem('currentUser') !== null;
    console.log('Utilisateur connecté:', loggedIn);
    return loggedIn;
}

// Obtenir l'utilisateur courant
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    const parsedUser = user ? JSON.parse(user) : null;
    console.log('Utilisateur courant:', parsedUser);
    return parsedUser;
}

// Fonction pour créer un compte admin de test
function createTestAdmin() {
    console.warn('⚠️ Création d\'un compte admin de test');
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Vérifier si un admin existe déjà avec cet email
    const adminExists = users.some(u => u.email === 'admin@test.com');
    
    if (!adminExists) {
        const testAdmin = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            username: 'Administrateur',
            email: 'admin@test.com',
            password: 'admin123', // ⚠️ À changer en production!
            role: 'admin',
            createdAt: new Date().toISOString(),
            phone: '+33 1 23 45 67 89',
            address: '123 Rue de l\'Admin, Paris'
        };
        
        users.push(testAdmin);
        localStorage.setItem('users', JSON.stringify(users));
        
        console.log('✅ Compte admin de test créé:');
        console.log('   Email: admin@test.com');
        console.log('   Mot de passe: admin123');
        console.log('   ⚠️ Attention: Changez ces identifiants en production!');
        
        return true;
    } else {
        console.log('✅ Un compte admin existe déjà');
        return false;
    }
}

// Initialiser les données de test si nécessaire
function initializeTestData() {
    // Vérifier si nous sommes en développement
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Mode développement détecté, initialisation des données de test...');
        
        // Créer un admin de test
        createTestAdmin();
        
        // Initialiser d'autres données si nécessaire
        if (!localStorage.getItem('products')) {
            initializeSampleProducts();
        }
        
        if (!localStorage.getItem('orders')) {
            initializeSampleOrders();
        }
    }
}

// Initialiser des produits d'exemple
function initializeSampleProducts() {
    const sampleProducts = [
        {
            id: 1,
            name: 'Écran iPhone 13',
            description: 'Écran OLED original pour iPhone 13',
            price: 149.99,
            stock: 25,
            category: 'écrans',
            image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop'
        },
        {
            id: 2,
            name: 'Batterie iPhone 12',
            description: 'Batterie haute capacité 4000mAh',
            price: 79.99,
            stock: 40,
            category: 'batteries',
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w-400&h=400&fit=crop'
        },
        {
            id: 3,
            name: 'Vitre Arrière iPhone 14 Pro',
            description: 'Vitre arrière originale avec logo',
            price: 89.99,
            stock: 15,
            category: 'pièces',
            image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w-400&h=400&fit=crop'
        }
    ];
    
    localStorage.setItem('products', JSON.stringify(sampleProducts));
    console.log('Produits d\'exemple initialisés');
}

// Initialiser des commandes d'exemple
function initializeSampleOrders() {
    const sampleOrders = [
        {
            id: 1,
            userId: 1,
            userName: 'Client Test',
            date: '2024-01-15',
            items: [
                { productId: 1, quantity: 1, price: 149.99 }
            ],
            total: 149.99,
            status: 'completed'
        },
        {
            id: 2,
            userId: 2,
            userName: 'Autre Client',
            date: '2024-01-16',
            items: [
                { productId: 2, quantity: 2, price: 79.99 }
            ],
            total: 159.98,
            status: 'pending'
        }
    ];
    
    localStorage.setItem('orders', JSON.stringify(sampleOrders));
    console.log('Commandes d\'exemple initialisées');
}

// Nettoyer toutes les données (pour les tests)
function clearAllData() {
    if (confirm('⚠️ Cette action va supprimer TOUTES les données. Continuer?')) {
        localStorage.clear();
        alert('Toutes les données ont été supprimées. La page va se recharger.');
        window.location.reload();
    }
}

// Changer le mot de passe de l'utilisateur courant
function changePassword(currentPassword, newPassword) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Vous devez être connecté pour changer votre mot de passe');
        return false;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex === -1) {
        alert('Utilisateur non trouvé');
        return false;
    }
    
    // Vérifier l'ancien mot de passe
    if (users[userIndex].password !== currentPassword) {
        alert('Mot de passe actuel incorrect');
        return false;
    }
    
    // Valider le nouveau mot de passe
    if (newPassword.length < 6) {
        alert('Le nouveau mot de passe doit contenir au moins 6 caractères');
        return false;
    }
    
    // Mettre à jour le mot de passe
    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    
    logSecurityEvent('PASSWORD_CHANGE', currentUser.id, {
        timestamp: new Date().toISOString()
    });
    
    alert('Mot de passe changé avec succès');
    return true;
}

// Initialisation automatique en mode développement
document.addEventListener('DOMContentLoaded', function() {
    console.log('Auth.js chargé');
    initializeTestData();
});