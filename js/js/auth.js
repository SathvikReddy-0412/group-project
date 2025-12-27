// Authentication Logic

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// Student Login Handler
const studentLoginForm = document.getElementById('studentLoginForm');
if (studentLoginForm) {
    studentLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation (demo purposes)
        if (username === 'student' && password === 'password') {
            // Store user info in localStorage
            localStorage.setItem('currentUser', JSON.stringify({
                username: username,
                role: 'student'
            }));
            
            showToast('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = 'student-dashboard.html';
            }, 1000);
        } else {
            showToast('Invalid credentials! Use: student / password', 'error');
        }
    });
}

// Admin Login Handler
const adminLoginForm = document.getElementById('adminLoginForm');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation (demo purposes)
        if (username === 'admin' && password === 'admin123') {
            // Store user info in localStorage
            localStorage.setItem('currentUser', JSON.stringify({
                username: username,
                role: 'admin'
            }));
            
            showToast('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = 'admin-dashboard.html';
            }, 1000);
        } else {
            showToast('Invalid credentials! Use: admin / admin123', 'error');
        }
    });
}

// Check authentication on protected pages
function checkAuth(requiredRole) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'index.html';
        return null;
    }
    
    if (requiredRole && currentUser.role !== requiredRole) {
        window.location.href = 'index.html';
        return null;
    }
    
    return currentUser;
}