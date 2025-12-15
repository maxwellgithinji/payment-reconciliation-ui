// Modular Component System - Reusable UI Components
// This file contains all shared components that can easily migrate to React/Next.js

class ComponentLibrary {
    // Sidebar Navigation Component
    static Sidebar({ activeItem = 'Dashboard', user = null }) {
        const navItems = [
            { id: 'dashboard', icon: 'grid', label: 'Dashboard', href: 'dashboard.html' },
            { id: 'customers', icon: 'users', label: 'Customers', href: 'customers.html' },
            { id: 'policies', icon: 'file', label: 'Policies', href: 'policies.html' },
            { id: 'payments', icon: 'clock', label: 'Payments', href: 'payments.html' },
            { id: 'reconciliation', icon: 'check', label: 'Reconciliation', href: 'reconciliation.html' }
        ];

        const icons = {
            grid: '<rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="3" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="11" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/>',
            users: '<circle cx="10" cy="6" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M4 17C4 14.2386 6.23858 12 9 12H11C13.7614 12 16 14.2386 16 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
            file: '<rect x="3" y="5" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M3 9H17" stroke="currentColor" stroke-width="1.5"/><path d="M7 5V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M13 5V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
            clock: '<circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M10 6V10L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
            check: '<path d="M3 10L8 15L17 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 15L10 17L19 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/>'
        };

        const navHTML = navItems.map(item => `
            <a href="${item.href}" class="nav-item ${item.id === activeItem.toLowerCase() ? 'active' : ''}">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    ${icons[item.icon]}
                </svg>
                <span>${item.label}</span>
            </a>
        `).join('');

        const userInfo = user || {
            initials: 'AM',
            name: 'Accounts Manager',
            status: 'Active Session'
        };

        return `
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <rect x="4" y="4" width="24" height="24" rx="6" fill="currentColor" opacity="0.1"/>
                            <path d="M12 10L20 16L12 22V10Z" fill="currentColor"/>
                        </svg>
                        <span class="logo-text">SecureFlow</span>
                    </div>
                </div>
                <nav class="nav-menu">
                    ${navHTML}
                </nav>
                <div class="sidebar-footer">
                    <button class="theme-toggle" onclick="toggleTheme()" title="Toggle theme">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" class="theme-icon-sun">
                            <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M10 2V3M10 17V18M18 10H17M3 10H2M15.5 4.5L14.8 5.2M5.2 14.8L4.5 15.5M15.5 15.5L14.8 14.8M5.2 5.2L4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" class="theme-icon-moon" style="display: none;">
                            <path d="M17 11.5C15.5 13 13 13.5 10.5 13C8 12.5 6 10.5 5.5 8C5 5.5 5.5 3 7 1.5C4.5 2 2.5 4 2 6.5C1.5 9 2 11.5 3.5 13.5C5 15.5 7.5 16.5 10 16.5C12.5 16.5 15 15.5 16.5 13.5C17 12.8 17.3 12.2 17 11.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span class="theme-toggle-text">Light Mode</span>
                    </button>
                    <div class="user-profile">
                        <div class="user-avatar">${userInfo.initials}</div>
                        <div class="user-info">
                            <div class="user-name">${userInfo.name}</div>
                            <div class="user-role">${userInfo.status}</div>
                        </div>
                    </div>
                </div>
            </aside>
        `;
    }

    // Top Bar Component
    static TopBar({ title, subtitle, showSearch = true, showNotifications = true }) {
        return `
            <header class="top-bar">
                <div class="top-bar-left">
                    <h1 class="page-title">${title}</h1>
                    ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ''}
                </div>
                <div class="top-bar-right">
                    ${showSearch ? `
                        <div class="search-box">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M12 12L16 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            <input type="text" placeholder="Search..." class="search-input">
                        </div>
                    ` : ''}
                    ${showNotifications ? `
                        <button class="icon-button notifications">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 3C7.79086 3 6 4.79086 6 7V10L4 14H16L14 10V7C14 4.79086 12.2091 3 10 3Z" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M8 14V15C8 16.1046 8.89543 17 10 17C11.1046 17 12 16.1046 12 15V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            <span class="notification-badge">3</span>
                        </button>
                    ` : ''}
                </div>
            </header>
        `;
    }

    // Card Component
    static Card({ title, subtitle, actions, children, className = '' }) {
        return `
            <section class="card ${className}">
                <div class="card-header">
                    <div>
                        <h2 class="card-title">${title}</h2>
                        ${subtitle ? `<p class="card-subtitle">${subtitle}</p>` : ''}
                    </div>
                    ${actions ? `<div class="card-actions">${actions}</div>` : ''}
                </div>
                <div class="card-body">
                    ${children}
                </div>
            </section>
        `;
    }

    // Button Component
    static Button({ text, variant = 'primary', size = 'medium', icon = null, onClick = '' }) {
        const classes = `btn btn-${variant} btn-${size}`;
        return `
            <button class="${classes}" onclick="${onClick}">
                ${icon ? `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">${icon}</svg>` : ''}
                <span>${text}</span>
            </button>
        `;
    }

    // Badge Component
    static Badge({ text, variant = 'default' }) {
        return `<span class="badge badge-${variant}">${text}</span>`;
    }

    // Empty State Component
    static EmptyState({ icon, title, description, action = null }) {
        return `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        ${icon}
                    </svg>
                </div>
                <h3 class="empty-state-title">${title}</h3>
                <p class="empty-state-description">${description}</p>
                ${action ? `<div class="empty-state-action">${action}</div>` : ''}
            </div>
        `;
    }

    // Table Component
    static Table({ columns, data, actions = null }) {
        const headerHTML = columns.map(col => `<th>${col.label}</th>`).join('');
        
        const rowsHTML = data.map(row => {
            const cellsHTML = columns.map(col => {
                const value = row[col.key];
                return `<td>${col.render ? col.render(value, row) : value}</td>`;
            }).join('');
            
            return `<tr>${cellsHTML}${actions ? `<td>${actions(row)}</td>` : ''}</tr>`;
        }).join('');

        return `
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>${headerHTML}${actions ? '<th></th>' : ''}</tr>
                    </thead>
                    <tbody>
                        ${rowsHTML}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Modal Component
    static Modal({ id, title, content, footer, size = 'medium' }) {
        return `
            <div id="${id}" class="modal-overlay" style="display: none;">
                <div class="modal-content modal-${size}">
                    <div class="modal-header">
                        <h2>${title}</h2>
                        <button class="modal-close" onclick="closeModal('${id}')">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                    ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
                </div>
            </div>
        `;
    }

    // Form Field Component
    static FormField({ label, type = 'text', name, placeholder, value = '', required = false, error = null }) {
        return `
            <div class="form-group ${error ? 'has-error' : ''}">
                <label class="form-label" for="${name}">
                    ${label} ${required ? '<span class="required">*</span>' : ''}
                </label>
                <input 
                    type="${type}" 
                    id="${name}" 
                    name="${name}" 
                    class="form-input" 
                    placeholder="${placeholder}"
                    value="${value}"
                    ${required ? 'required' : ''}
                >
                ${error ? `<span class="form-error">${error}</span>` : ''}
            </div>
        `;
    }

    // Select Component
    static Select({ label, name, options, value = '', required = false }) {
        const optionsHTML = options.map(opt => 
            `<option value="${opt.value}" ${opt.value === value ? 'selected' : ''}>${opt.label}</option>`
        ).join('');

        return `
            <div class="form-group">
                <label class="form-label" for="${name}">
                    ${label} ${required ? '<span class="required">*</span>' : ''}
                </label>
                <select id="${name}" name="${name}" class="form-select" ${required ? 'required' : ''}>
                    ${optionsHTML}
                </select>
            </div>
        `;
    }

    // Stats Card Component
    static StatsCard({ icon, value, label, trend, trendValue, variant = 'primary' }) {
        const trendClass = trend === 'up' ? 'positive' : trend === 'down' ? 'negative' : 'neutral';
        const trendIcon = trend === 'up' 
            ? '<path d="M12 6L8 10L4 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 8 8)"/>'
            : trend === 'down'
            ? '<path d="M12 6L8 10L4 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'
            : '';

        return `
            <div class="stat-card stat-${variant}">
                <div class="stat-header">
                    <div class="stat-icon ${variant}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            ${icon}
                        </svg>
                    </div>
                    ${trendValue ? `
                        <div class="stat-trend ${trendClass}">
                            ${trend !== 'neutral' ? `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">${trendIcon}</svg>` : ''}
                            <span>${trendValue}</span>
                        </div>
                    ` : ''}
                </div>
                <div class="stat-body">
                    <h3 class="stat-value">${value}</h3>
                    <p class="stat-label">${label}</p>
                </div>
            </div>
        `;
    }

    // Notification Toast Component
    static showToast(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                ${type === 'success' ? '<path d="M5 10L8 13L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : 
                  type === 'error' ? '<path d="M6 6L14 14M6 14L14 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' :
                  '<circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="2"/>'}
            </svg>
            <span>${message}</span>
        `;

        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
}

// Modal Utility Functions
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'flex';
        // Force reflow for animation
        modal.offsetHeight;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Close modal when clicking overlay
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        const modalId = e.target.id;
        if (modalId) closeModal(modalId);
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal-overlay.show');
        if (openModal) {
            closeModal(openModal.id);
        }
    }
});

// ============================================================================
// THEME MANAGEMENT
// ============================================================================

function initializeTheme() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const sunIcon = document.querySelector('.theme-icon-sun');
    const moonIcon = document.querySelector('.theme-icon-moon');
    const themeText = document.querySelector('.theme-toggle-text');
    
    if (theme === 'dark') {
        // In dark mode, show moon icon (current mode)
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'block';
        if (themeText) themeText.textContent = 'Dark Mode';
    } else {
        // In light mode, show sun icon (current mode)
        if (sunIcon) sunIcon.style.display = 'block';
        if (moonIcon) moonIcon.style.display = 'none';
        if (themeText) themeText.textContent = 'Light Mode';
    }
}

// Initialize theme on page load
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeTheme);
    } else {
        initializeTheme();
    }
}

// Page Layout Helper
class PageLayout {
    static render({ activePage, title, subtitle, content }) {
        const layout = `
            ${ComponentLibrary.Sidebar({ activeItem: activePage })}
            <main class="main-content">
                ${content}
            </main>
        `;
        
        return layout;
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ComponentLibrary, PageLayout };
}