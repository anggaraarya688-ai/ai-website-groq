// ============ AUTHENTICATION ============

// Initialize users from localStorage
function initializeUsers() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Toggle between Login and Signup
function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');

    if (type === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
    } else {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
    }
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorMessage = document.getElementById('login-error');

    errorMessage.innerHTML = '';

    if (!email || !password) {
        errorMessage.innerHTML = '❌ Email dan password harus diisi!';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Login berhasil
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        }));
        showApp();
    } else {
        errorMessage.innerHTML = '❌ Email atau password salah!';
    }
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    const errorMessage = document.getElementById('signup-error');

    errorMessage.innerHTML = '';

    // Validation
    if (!name || !email || !password || !confirm) {
        errorMessage.innerHTML = '❌ Semua field harus diisi!';
        return;
    }

    if (password.length < 6) {
        errorMessage.innerHTML = '❌ Password minimal 6 karakter!';
        return;
    }

    if (password !== confirm) {
        errorMessage.innerHTML = '❌ Password tidak sesuai!';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        errorMessage.innerHTML = '❌ Email sudah terdaftar!';
        return;
    }

    // Tambah user baru
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    errorMessage.innerHTML = '✅ Pendaftaran berhasil! Silahkan login';
    
    // Reset form
    document.getElementById('signup-form').reset();
    
    // Switch ke login
    setTimeout(() => {
        toggleAuth('login');
    }, 1500);
}

// Show App
function showApp() {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    document.getElementById('user-name').innerHTML = `👤 ${currentUser.name}`;
    
    authContainer.classList.add('hidden');
    appContainer.classList.remove('hidden');
    
    // Initialize app
    initializeApp();
}

// Logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentChatId');
        location.reload();
    }
}

// Check if user is logged in
function checkAuth() {
    initializeUsers();
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showApp();
    }
}

// Run on page load
window.addEventListener('load', checkAuth);