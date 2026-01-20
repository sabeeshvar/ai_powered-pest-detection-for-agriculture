// ============ MAIN APPLICATION MODULE ============

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    // Show loading screen
    showLoadingScreen();
    
    // Initialize application after loading
    setTimeout(() => {
        hideLoadingScreen();
        showSection('landing');
    }, 2000);
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup modal close handlers
    setupModalHandlers();
});

// ============ LOADING SCREEN ============
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
        loadingScreen.style.opacity = '1';
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainNav = document.getElementById('mainNav');
    
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            loadingScreen.style.display = 'none';
        }, 500);
    }
    
    if (mainNav) {
        mainNav.classList.remove('hidden');
    }
}

// ============ NAVIGATION ============
function showSection(section) {
    // Hide all sections
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    
    // Show selected section
    const sectionEl = document.getElementById(section + 'Section');
    if (sectionEl) {
        sectionEl.classList.remove('hidden');
    }

    // Handle protected routes
    if ((section === 'dashboard' || section === 'detect' || section === 'profile') && !isAuthenticated()) {
        showSection('login');
        showToast('Please login to continue', 'warning');
        return;
    }

    // Update dashboard if showing
    if (section === 'dashboard' && isAuthenticated()) {
        updateDashboard();
    }

    // Update profile if showing
    if (section === 'profile' && isAuthenticated()) {
        updateProfileSection();
    }

    // Close mobile menu if open
    closeMobileMenu();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update active nav link
    updateActiveNavLink(section);
}

// ============ UPDATE ACTIVE NAV LINK ============
function updateActiveNavLink(section) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('font-bold');
    });
    
    const activeLink = document.querySelector(`.nav-link[data-section="${section}"]`);
    if (activeLink) {
        activeLink.classList.add('font-bold');
    }
}

// ============ MOBILE MENU ============
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
}

// ============ TOAST NOTIFICATIONS ============
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');
    
    if (!toast || !toastMessage) return;
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon and colors based on type
    let bgClass, iconClass;
    switch (type) {
        case 'success':
            bgClass = 'bg-green-600';
            iconClass = 'fa-check-circle';
            break;
        case 'error':
            bgClass = 'bg-red-600';
            iconClass = 'fa-times-circle';
            break;
        case 'warning':
            bgClass = 'bg-yellow-500';
            iconClass = 'fa-exclamation-triangle';
            break;
        default:
            bgClass = 'bg-blue-600';
            iconClass = 'fa-info-circle';
    }
    
    // Update toast appearance
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 fade-in flex items-center gap-3 ${bgClass} text-white`;
    
    if (toastIcon) {
        toastIcon.className = `fas ${iconClass}`;
    }
    
    // Show toast
    toast.classList.remove('hidden');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// ============ SETUP EVENT LISTENERS ============
function setupEventListeners() {
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeRecommendations();
            closeMobileMenu();
        }
    });
    
    // Click outside to close mobile menu
    document.addEventListener('click', (e) => {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuButton = document.getElementById('mobileMenuButton');
        
        if (mobileMenu && !mobileMenu.contains(e.target) && !menuButton?.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Form submissions
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', updateProfile);
    }
    
    // Image input
    const imageInput = document.getElementById('imageInput');
    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
    }
    
    // Pest search
    const pestSearch = document.getElementById('pestSearch');
    if (pestSearch) {
        pestSearch.addEventListener('input', (e) => {
            searchPestDatabase(e.target.value);
        });
    }
}

// ============ SETUP MODAL HANDLERS ============
function setupModalHandlers() {
    // Close modal on backdrop click
    const modal = document.getElementById('recommendationsModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeRecommendations();
            }
        });
    }
}

// ============ UTILITY FUNCTIONS ============
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days < 7) return `${days} days ago`;
    
    return date.toLocaleDateString();
}

// ============ PRINT REPORT ============
function printReport() {
    window.print();
}

// ============ EXPORT DATA ============
function exportAllData() {
    const user = getCurrentUser();
    if (!user) {
        showToast('Please login to export data', 'warning');
        return;
    }
    
    const data = {
        user: {
            name: user.name,
            email: user.email,
            role: user.role
        },
        reports: getUserReports(),
        exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pasumai-export-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Data exported successfully!', 'success');
}

// ============ SCROLL TO TOP ============
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============ SHOW SCROLL TO TOP BUTTON ============
window.addEventListener('scroll', () => {
    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (scrollBtn) {
        if (window.scrollY > 300) {
            scrollBtn.classList.remove('hidden');
        } else {
            scrollBtn.classList.add('hidden');
        }
    }
});

// ============ SERVICE WORKER REGISTRATION (FOR PWA) ============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration would go here for PWA support
        console.log('Pasumai - AI Pest Detection App Loaded');
    });
}

// ============ CONSOLE BRANDING ============
console.log('%c🌾 Pasumai - AI Pest Detection', 'color: #16a34a; font-size: 24px; font-weight: bold;');
console.log('%cProtecting crops with AI technology', 'color: #22c55e; font-size: 14px;');