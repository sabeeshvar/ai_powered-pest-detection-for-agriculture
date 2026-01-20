// ============ AUTHENTICATION MODULE ============

// State
let currentUser = null;

// ============ INITIALIZATION ============
function initAuth() {
    const savedUser = localStorage.getItem('pasumai_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

// ============ LOGIN HANDLER ============
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simulate API call
    const users = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
    const user = users.find(u => u.email === email);

    if (user && user.password === btoa(password)) {
        currentUser = user;
        
        // Generate JWT token (simulated)
        const token = generateToken(user);
        user.token = token;
        
        localStorage.setItem('pasumai_user', JSON.stringify(user));
        localStorage.setItem('pasumai_token', token);
        
        updateAuthUI();
        showSection('dashboard');
        showToast('Welcome back, ' + user.name + '!', 'success');
    } else if (!user) {
        showToast('User not found. Please register.', 'error');
    } else {
        showToast('Invalid password', 'error');
    }
}

// ============ REGISTRATION HANDLER ============
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const role = document.getElementById('regRole').value;
    const password = document.getElementById('regPassword').value;

    // Validate inputs
    if (!validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    const users = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('Email already registered', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        role,
        password: btoa(password), // Base64 encoding (simulated hashing)
        createdAt: new Date().toISOString(),
        phone: '',
        location: '',
        avatar: getAvatarByRole(role)
    };

    // Generate JWT token (simulated)
    const token = generateToken(newUser);
    newUser.token = token;

    users.push(newUser);
    localStorage.setItem('pasumai_users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('pasumai_user', JSON.stringify(newUser));
    localStorage.setItem('pasumai_token', token);
    
    updateAuthUI();
    showSection('dashboard');
    showToast('Account created successfully!', 'success');
}

// ============ LOGOUT ============
function logout() {
    currentUser = null;
    localStorage.removeItem('pasumai_user');
    localStorage.removeItem('pasumai_token');
    updateAuthUI();
    showSection('landing');
    showToast('Logged out successfully', 'success');
}

// ============ UPDATE AUTH UI ============
function updateAuthUI() {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const adminBtn = document.getElementById('adminPanelBtn');
    const mobileAuthButtons = document.getElementById('mobileAuthButtons');
    const mobileUserMenu = document.getElementById('mobileUserMenu');

    if (currentUser) {
        authButtons.classList.add('hidden');
        userMenu.classList.remove('hidden');
        userMenu.classList.add('flex');
        userName.textContent = currentUser.name;
        
        // Show admin panel for admins
        if (currentUser.role === 'admin') {
            adminBtn.classList.remove('hidden');
        } else {
            adminBtn.classList.add('hidden');
        }

        // Mobile menu
        if (mobileAuthButtons) mobileAuthButtons.classList.add('hidden');
        if (mobileUserMenu) mobileUserMenu.classList.remove('hidden');
    } else {
        authButtons.classList.remove('hidden');
        userMenu.classList.add('hidden');
        userMenu.classList.remove('flex');
        
        // Mobile menu
        if (mobileAuthButtons) mobileAuthButtons.classList.remove('hidden');
        if (mobileUserMenu) mobileUserMenu.classList.add('hidden');
    }
}

// ============ PASSWORD TOGGLE ============
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ============ PROFILE UPDATE ============
function updateProfile(e) {
    e.preventDefault();
    if (!currentUser) return;

    currentUser.name = document.getElementById('profileNameInput').value;
    currentUser.phone = document.getElementById('profilePhone').value;
    currentUser.location = document.getElementById('profileLocation').value;

    // Update in storage
    localStorage.setItem('pasumai_user', JSON.stringify(currentUser));
    
    const users = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
    const index = users.findIndex(u => u.id === currentUser.id);
    if (index !== -1) {
        users[index] = currentUser;
        localStorage.setItem('pasumai_users', JSON.stringify(users));
    }

    updateAuthUI();
    updateProfileSection();
    showToast('Profile updated successfully!', 'success');
}

// ============ UPDATE PROFILE SECTION ============
function updateProfileSection() {
    if (!currentUser) return;
    
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileRole').textContent = 
        currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
    document.getElementById('profileNameInput').value = currentUser.name;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileLocation').value = currentUser.location || '';
}

// ============ HELPER FUNCTIONS ============
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function generateToken(user) {
    // Simulated JWT token generation
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    }));
    const signature = btoa(user.id + user.email + Date.now());
    
    return `${header}.${payload}.${signature}`;
}

function getAvatarByRole(role) {
    switch (role) {
        case 'farmer':
            return '👨‍🌾';
        case 'expert':
            return '👨‍🔬';
        case 'admin':
            return '👨‍💼';
        default:
            return '👤';
    }
}

function isAuthenticated() {
    return currentUser !== null;
}

function getCurrentUser() {
    return currentUser;
}

function hasRole(role) {
    return currentUser && currentUser.role === role;
}

// ============ PASSWORD RESET (SIMULATED) ============
function requestPasswordReset(email) {
    const users = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (user) {
        // Simulate sending reset email
        showToast('Password reset link sent to your email', 'success');
        return true;
    } else {
        showToast('Email not found', 'error');
        return false;
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initAuth);