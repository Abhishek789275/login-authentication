// User storage
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let pageHistory = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
    if (currentUser) {
        showPage('dashboard');
    } else {
        showPage('home');
    }
    
    // Form event listeners
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('login-form').addEventListener('submit', handleLogin);
});

// Show/hide pages
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show selected page
    document.getElementById(pageName + '-page').classList.remove('hidden');
    
    // Update username display for dashboard
    if (pageName === 'dashboard' && currentUser) {
        document.getElementById('username-display').textContent = currentUser.username;
    }
}

// Go back to previous page
function goBack() {
    showPage('home');
}

// Update navigation based on login status
function updateNavigation() {
    const authNav = document.getElementById('auth-nav');
    
    if (currentUser) {
        authNav.innerHTML = `
            <button onclick="showPage('dashboard')">Dashboard</button>
            <button onclick="logout()">Logout</button>
        `;
    } else {
        authNav.innerHTML = `
            <button onclick="showPage('login')">Login</button>
            <button onclick="showPage('register')">Register</button>
        `;
    }
}

// Show flash message
function showFlash(message, type = 'error') {
    const flashDiv = document.getElementById('flash-message');
    flashDiv.textContent = message;
    flashDiv.className = `flash ${type}`;
    flashDiv.classList.remove('hidden');
    
    setTimeout(() => {
        flashDiv.classList.add('hidden');
    }, 3000);
}

// Handle registration
function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    
    // Check if user exists
    if (users.find(user => user.username === username)) {
        showFlash('Username already exists');
        return;
    }
    
    // Create new user
    const newUser = { username, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showFlash('Registration successful! Please login.', 'success');
    document.getElementById('register-form').reset();
    showPage('login');
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateNavigation();
        showPage('dashboard');
        document.getElementById('login-form').reset();
    } else {
        showFlash('Invalid username or password');
    }
}

// Handle logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavigation();
    showFlash('You have been logged out', 'success');
    showPage('home');
}