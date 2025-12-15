// Login Page - Modular JavaScript

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const LoginState = {
    selectedRole: 'admin',
    isPasswordVisible: false
};

// ============================================================================
// PASSWORD TOGGLE
// ============================================================================

function togglePassword() {
    const input = document.getElementById('passwordInput');
    const btn = document.getElementById('togglePasswordBtn');
    
    LoginState.isPasswordVisible = !LoginState.isPasswordVisible;
    input.type = LoginState.isPasswordVisible ? 'text' : 'password';
    
    // Update icon
    btn.innerHTML = LoginState.isPasswordVisible
        ? `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
               <path d="M2 2L18 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
               <path d="M10 5C5.5 5 2 10 2 10s1 1.5 2.5 3" stroke="currentColor" stroke-width="1.5"/>
               <circle cx="10" cy="10" r="2" stroke="currentColor" stroke-width="1.5"/>
           </svg>`
        : `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
               <path d="M10 5C5.5 5 2 10 2 10s3.5 5 8 5 8-5 8-5-3.5-5-8-5z" stroke="currentColor" stroke-width="1.5"/>
               <circle cx="10" cy="10" r="2" stroke="currentColor" stroke-width="1.5"/>
           </svg>`;
}

// ============================================================================
// ROLE SELECTION
// ============================================================================

function initializeRoleSelection() {
    const roleOptions = document.querySelectorAll('.role-option');
    
    roleOptions.forEach(option => {
        option.addEventListener('click', () => {
            const radioInput = option.querySelector('input[type="radio"]');
            radioInput.checked = true;
            LoginState.selectedRole = radioInput.value;
            
            // Update all role options
            roleOptions.forEach(opt => {
                if (opt === option) {
                    opt.classList.add('active');
                } else {
                    opt.classList.remove('active');
                }
            });
        });
    });
    
    // Set initial active state
    const checkedOption = document.querySelector('.role-option input[type="radio"]:checked')?.closest('.role-option');
    if (checkedOption) {
        checkedOption.classList.add('active');
    }
}

// ============================================================================
// FORM SUBMISSION
// ============================================================================

function handleLogin(e) {
    e.preventDefault();
    
    const button = e.target.querySelector('.login-button');
    const originalText = button.textContent;
    
    // Update button state
    button.textContent = 'Signing in...';
    button.disabled = true;
    button.style.background = 'var(--color-gray-400)';
    
    // Simulate authentication
    setTimeout(() => {
        // In production, this would call an API
        console.log('Logging in with role:', LoginState.selectedRole);
        window.location.href = 'dashboard.html';
    }, 1000);
}

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================

function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Alt+1 for Admin role
        if (e.altKey && e.key === '1') {
            e.preventDefault();
            const adminRadio = document.querySelector('input[name="role"][value="admin"]');
            if (adminRadio) {
                adminRadio.click();
            }
        }
        
        // Alt+2 for Manager role
        if (e.altKey && e.key === '2') {
            e.preventDefault();
            const managerRadio = document.querySelector('input[name="role"][value="manager"]');
            if (managerRadio) {
                managerRadio.click();
            }
        }
    });
}

// ============================================================================
// ANIMATIONS
// ============================================================================

function initializeAnimations() {
    // Fade in the container
    const container = document.querySelector('.login-container');
    if (container) {
        setTimeout(() => {
            container.style.opacity = '1';
        }, 100);
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize password toggle
    const toggleBtn = document.getElementById('togglePasswordBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', togglePassword);
    }
    
    // Initialize role selection
    initializeRoleSelection();
    
    // Initialize form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Initialize keyboard shortcuts
    initializeKeyboardShortcuts();
    
    // Initialize animations
    initializeAnimations();
    
    console.log('✅ Login page loaded - modular architecture');
});