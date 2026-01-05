// Script spécifique pour la page produit

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les fonctionnalités spécifiques à la page produit
    initializeProductPage();
});

function initializeProductPage() {
    // Gestion des filtres avancés
    setupAdvancedFilters();
    
    // Gestion de l'affichage responsive
    setupResponsiveLayout();
    
    // Initialiser les modals supplémentaires
    setupServiceModals();
}

function setupAdvancedFilters() {
    // Ajouter un bouton pour afficher/masquer les filtres avancés
    const advancedFilterBtn = document.createElement('button');
    advancedFilterBtn.className = 'btn btn-outline-secondary btn-sm mt-2';
    advancedFilterBtn.innerHTML = '<i class="fas fa-filter"></i> Filtres avancés';
    advancedFilterBtn.onclick = toggleAdvancedFilters;
    
    const filterContainer = document.querySelector('.category-filter .col-12');
    if (filterContainer) {
        filterContainer.appendChild(advancedFilterBtn);
    }
}

function toggleAdvancedFilters() {
    // Créer ou afficher les filtres avancés
    let advancedFilters = document.getElementById('advancedFilters');
    
    if (!advancedFilters) {
        advancedFilters = document.createElement('div');
        advancedFilters.id = 'advancedFilters';
        advancedFilters.className = 'row mt-3';
        advancedFilters.innerHTML = `
            <div class="col-md-3">
                <label for="priceRange" class="form-label">Prix max: <span id="priceValue">200</span>€</label>
                <input type="range" class="form-range" id="priceRange" min="10" max="200" value="200">
            </div>
            <div class="col-md-3">
                <label for="brandFilter" class="form-label">Marque</label>
                <select class="form-select" id="brandFilter">
                    <option value="all">Toutes les marques</option>
                    <option value="iphone">iPhone</option>
                    <option value="samsung">Samsung</option>
                    <option value="autre">Autre</option>
                </select>
            </div>
            <div class="col-md-3">
                <label class="form-label">Stock</label>
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="inStockOnly" checked>
                    <label class="form-check-label" for="inStockOnly">
                        En stock seulement
                    </label>
                </div>
            </div>
            <div class="col-md-3">
                <button class="btn btn-primary mt-4" onclick="applyAdvancedFilters()">
                    Appliquer
                </button>
            </div>
        `;
        
        const filterContainer = document.querySelector('.category-filter .container');
        filterContainer.appendChild(advancedFilters);
        
        // Initialiser l'événement du range
        document.getElementById('priceRange').addEventListener('input', function() {
            document.getElementById('priceValue').textContent = this.value;
        });
    } else {
        advancedFilters.style.display = advancedFilters.style.display === 'none' ? 'block' : 'none';
    }
}

function applyAdvancedFilters() {
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    const brand = document.getElementById('brandFilter').value;
    const inStockOnly = document.getElementById('inStockOnly').checked;
    
    const allProducts = document.querySelectorAll('#all-products-grid .col-md-6');
    
    allProducts.forEach(product => {
        const priceElement = product.querySelector('.price-tag');
        const price = parseFloat(priceElement.textContent.replace(' €', ''));
        const productName = product.querySelector('h5').textContent.toLowerCase();
        const stockText = product.querySelector('.stock-badge').textContent;
        const isInStock = !stockText.includes('Rupture');
        
        let shouldShow = true;
        
        // Filtrer par prix
        if (price > maxPrice) {
            shouldShow = false;
        }
        
        // Filtrer par marque
        if (brand !== 'all') {
            const hasBrand = productName.includes(brand);
            if (!hasBrand) {
                shouldShow = false;
            }
        }
        
        // Filtrer par stock
        if (inStockOnly && !isInStock) {
            shouldShow = false;
        }
        
        product.style.display = shouldShow ? 'block' : 'none';
    });
}

function setupResponsiveLayout() {
    // Ajuster le nombre de colonnes en fonction de la largeur d'écran
    function adjustColumns() {
        const container = document.getElementById('all-products-grid');
        if (!container) return;
        
        const products = container.querySelectorAll('.col-md-6');
        const width = window.innerWidth;
        
        products.forEach(product => {
            if (width < 768) {
                product.className = 'col-12';
            } else if (width < 992) {
                product.className = 'col-md-6 col-lg-4';
            } else {
                product.className = 'col-md-6 col-lg-4 col-xl-3';
            }
        });
    }
    
    // Appeler au chargement et lors du redimensionnement
    adjustColumns();
    window.addEventListener('resize', adjustColumns);
}

function setupServiceModals() {
    // Modals pour les services additionnels
    const modals = [
        {
            id: 'warrantyModal',
            title: 'Garantie Étendue',
            content: `
                <h5>Profitez de notre garantie étendue de 12 mois</h5>
                <p>Notre garantie étendue vous offre une protection complète pendant 12 mois sur toutes nos réparations.</p>
                <h6>Ce qui est inclus :</h6>
                <ul>
                    <li>Pièces défectueuses remplacées gratuitement</li>
                    <li>Main d'œuvre incluse</li>
                    <li>Support technique prioritaire</li>
                    <li>Service de prêt d'appareil pendant la réparation</li>
                </ul>
                <p><strong>Prix : 19.99€ pour 12 mois</strong></p>
            `
        },
        {
            id: 'homeServiceModal',
            title: 'Service à Domicile',
            content: `
                <h5>Service de réparation à domicile</h5>
                <p>Nos techniciens certifiés se déplacent chez vous pour des réparations rapides et efficaces.</p>
                <h6>Zones couvertes :</h6>
                <ul>
                    <li>Paris intra-muros</li>
                    <li>Petite Couronne</li>
                    <li>Grande Couronne (frais supplémentaires)</li>
                </ul>
                <h6>Tarifs :</h6>
                <ul>
                    <li>Diagnostic à domicile : 29.99€</li>
                    <li>Réparation simple (écran, batterie) : à partir de 49.99€</li>
                    <li>Réparation complexe : devis sur place</li>
                </ul>
                <p><em>Frais de déplacement inclus dans la zone Paris intra-muros</em></p>
            `
        },
        {
            id: 'tradeInModal',
            title: 'Reprise de votre ancien appareil',
            content: `
                <h5>Estimez la valeur de votre ancien appareil</h5>
                <form id="tradeInForm">
                    <div class="mb-3">
                        <label for="deviceBrand" class="form-label">Marque</label>
                        <select class="form-select" id="deviceBrand">
                            <option value="">Sélectionnez une marque</option>
                            <option value="apple">Apple</option>
                            <option value="samsung">Samsung</option>
                            <option value="huawei">Huawei</option>
                            <option value="xiaomi">Xiaomi</option>
                            <option value="autre">Autre</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label for="deviceModel" class="form-label">Modèle</label>
                        <input type="text" class="form-control" id="deviceModel" placeholder="Ex: iPhone 12, Galaxy S21...">
                    </div>
                    <div class="mb-3">
                        <label for="deviceCondition" class="form-label">État</label>
                        <select class="form-select" id="deviceCondition">
                            <option value="excellent">Excellent (comme neuf)</option>
                            <option value="good">Bon (quelques micro-rayures)</option>
                            <option value="fair">Moyen (écran rayé mais fonctionnel)</option>
                            <option value="poor">Mauvais (écran cassé, ne fonctionne pas)</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label for="deviceStorage" class="form-label">Capacité de stockage</label>
                        <select class="form-select" id="deviceStorage">
                            <option value="64">64 Go</option>
                            <option value="128">128 Go</option>
                            <option value="256">256 Go</option>
                            <option value="512">512 Go</option>
                            <option value="1024">1 To</option>
                        </select>
                    </div>
                    <button type="button" class="btn btn-primary" onclick="estimateTradeInValue()">
                        Estimer la valeur
                    </button>
                </form>
                <div id="estimateResult" class="mt-3" style="display: none;">
                    <div class="alert alert-success">
                        <h6>Estimation de valeur : <span id="estimatedValue">0</span>€</h6>
                        <p>Cette estimation peut varier après inspection physique de l'appareil.</p>
                    </div>
                </div>
            `
        }
    ];
    
    // Créer les modals dynamiquement
    modals.forEach(modal => {
        const modalHtml = `
            <div class="modal fade" id="${modal.id}" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${modal.title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            ${modal.content}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Ajouter le modal au body
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    });
}

function estimateTradeInValue() {
    const brand = document.getElementById('deviceBrand').value;
    const model = document.getElementById('deviceModel').value;
    const condition = document.getElementById('deviceCondition').value;
    const storage = parseInt(document.getElementById('deviceStorage').value);
    
    if (!brand || !model) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
    }
    
    // Valeurs de base par marque
    const brandValues = {
        'apple': 100,
        'samsung': 80,
        'huawei': 60,
        'xiaomi': 50,
        'autre': 40
    };
    
    // Multiplicateurs par condition
    const conditionMultipliers = {
        'excellent': 1.0,
        'good': 0.7,
        'fair': 0.4,
        'poor': 0.1
    };
    
    // Valeur par stockage (€ par Go)
    const storageValue = 0.5;
    
    // Calcul de l'estimation
    let baseValue = brandValues[brand] || 40;
    let totalValue = baseValue + (storage * storageValue);
    totalValue *= conditionMultipliers[condition];
    
    // Arrondir à l'entier le plus proche
    totalValue = Math.round(totalValue);
    
    // Afficher le résultat
    document.getElementById('estimatedValue').textContent = totalValue;
    document.getElementById('estimateResult').style.display = 'block';
}

// Fonction pour partager un produit
function shareProduct(productId) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const shareText = `Découvrez ${product.name} sur PhoneFix Pro pour seulement ${product.price.toFixed(2)}€ !`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: product.name,
            text: shareText,
            url: shareUrl
        });
    } else {
        // Fallback pour les navigateurs qui ne supportent pas l'API Web Share
        const tempInput = document.createElement('input');
        tempInput.value = `${shareText} ${shareUrl}`;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        
        alert('Lien copié dans le presse-papiers !');
    }
}

// Ajouter des boutons de partage aux produits
function addShareButtons() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productId = card.closest('[data-category]').dataset.productId;
        if (productId) {
            const shareBtn = document.createElement('button');
            shareBtn.className = 'btn btn-sm btn-outline-secondary mt-2';
            shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> Partager';
            shareBtn.onclick = () => shareProduct(parseInt(productId));
            
            const actionsDiv = card.querySelector('.product-actions');
            if (actionsDiv) {
                actionsDiv.appendChild(shareBtn);
            }
        }
    });
}

// Appeler cette fonction après le chargement des produits
// addShareButtons();