// Datos iniciales de ejemplo
let wallets = [
    {
        id: 1,
        name: "Brubank",
        icon: "fab fa-cc-visa",
        rate: 985,
        lastUpdate: "10:45 AM",
        change: { value: 15, percent: 1.55 }
    },
    {
        id: 2,
        name: "MercadoPago",
        icon: "fab fa-cc-mastercard",
        rate: 990,
        lastUpdate: "10:42 AM",
        change: { value: 12, percent: 1.23 }
    },
    {
        id: 3,
        name: "Ualá",
        icon: "fas fa-money-bill-wave",
        rate: 982,
        lastUpdate: "10:38 AM",
        change: { value: -5, percent: -0.51 }
    },
    {
        id: 4,
        name: "Personal Pay",
        icon: "fas fa-wallet",
        rate: 988,
        lastUpdate: "10:50 AM",
        change: { value: 8, percent: 0.82 }
    },
    {
        id: 5,
        name: "Modo",
        icon: "fas fa-mobile-alt",
        rate: 986,
        lastUpdate: "10:40 AM",
        change: { value: 10, percent: 1.02 }
    },
    {
        id: 6,
        name: "Lemon",
        icon: "fas fa-chart-line",
        rate: 992,
        lastUpdate: "10:47 AM",
        change: { value: 18, percent: 1.85 }
    }
];

// Elementos del DOM
const dashboard = document.getElementById('dashboard');
const refreshBtn = document.getElementById('refresh-btn');
const searchInput = document.getElementById('search-input');
const notification = document.getElementById('notification');
const updateTime = document.getElementById('update-time');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    renderWallets();
    setupEventListeners();
    
    // Configurar actualización automática cada 2 minutos
    setInterval(updateValues, 120000);
});

// Configurar event listeners
function setupEventListeners() {
    refreshBtn.addEventListener('click', updateValues);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterWallets(searchTerm);
    });
}

// Renderizar las billeteras en el dashboard
function renderWallets() {
    dashboard.innerHTML = '';
    
    if (wallets.length === 0) {
        dashboard.innerHTML = '<p class="no-wallets">No hay billeteras para mostrar.</p>';
        return;
    }
    
    wallets.forEach(wallet => {
        const card = document.createElement('div');
        card.className = 'card';
        
        const changeType = wallet.change.value >= 0 ? 'positive' : 'negative';
        const arrowIcon = wallet.change.value >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
        const changeSign = wallet.change.value >= 0 ? '+' : '';
        
        card.innerHTML = `
            <div class="card-header">
                <i class="${wallet.icon}"></i>
                <h3>${wallet.name}</h3>
            </div>
            <div class="card-body">
                <p>Dólar Blue</p>
                <div class="exchange-rate">$${wallet.rate}</div>
                <div class="change ${changeType}">
                    <i class="fas ${arrowIcon}"></i>
                    <span>${changeSign}${wallet.change.value} (${changeSign}${wallet.change.percent}%)</span>
                </div>
            </div>
            <div class="card-footer">
                <span>Actualizado: ${wallet.lastUpdate}</span>
                <button class="action-btn" onclick="showWalletDetail(${wallet.id})">Ver más</button>
            </div>
        `;
        
        dashboard.appendChild(card);
    });
}

// Filtrar billeteras según búsqueda
function filterWallets(searchTerm) {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const title = card.querySelector('.card-header h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Actualizar valores
function updateValues() {
    // Simular obtención de nuevos datos
    wallets.forEach(wallet => {
        const changeAmount = Math.floor(Math.random() * 20) - 5;
        const newRate = wallet.rate + changeAmount;
        
        wallet.rate = newRate;
        wallet.change.value = changeAmount;
        wallet.change.percent = (Math.abs(changeAmount)/wallet.rate*100).toFixed(2);
        
        const now = new Date();
        wallet.lastUpdate = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
    });
    
    // Actualizar la interfaz
    renderWallets();
    showNotification('Valores actualizados correctamente');
    
    // Actualizar hora de última actualización
    const now = new Date();
    updateTime.textContent = 'hace unos segundos';
}

// Mostrar notificación
function showNotification(message) {
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.textContent = message;
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Mostrar detalle de billetera
function showWalletDetail(walletId) {
    const wallet = wallets.find(w => w.id === walletId);
    if (!wallet) return;
    
    alert(`Detalles de ${wallet.name}:
- Dólar Blue: $${wallet.rate}
- Variación: ${wallet.change.value >= 0 ? '+' : ''}${wallet.change.value} (${wallet.change.value >= 0 ? '+' : ''}${wallet.change.percent}%)
    
Última actualización: ${wallet.lastUpdate}`);
}
