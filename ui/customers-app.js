// Customers Application - Modular Architecture
// Demonstrates component-based customer management

// ============================================================================
// DATA LAYER
// ============================================================================

const CustomersData = {
    stats: {
        total: 1247,
        active: 1189,
        avgPolicies: 2.4,
        needsAttention: 58
    },
    
    customers: [
        { 
            id: 1, 
            firstName: 'Sarah', 
            lastName: 'Kimani', 
            initials: 'SK',
            customerId: 'CUST-2024-001',
            email: 'sarah.kimani@email.com', 
            phone: '+254 712 345 678', 
            policies: 3, 
            totalPremium: 45000, 
            status: 'active',
            joinedDate: 'Jan 15, 2024'
        },
        { 
            id: 2, 
            firstName: 'James', 
            lastName: 'Omondi', 
            initials: 'JO',
            customerId: 'CUST-2024-002',
            email: 'james.o@email.com', 
            phone: '+254 723 456 789', 
            policies: 2, 
            totalPremium: 28500, 
            status: 'active',
            joinedDate: 'Feb 3, 2024'
        },
        { 
            id: 3, 
            firstName: 'Mary', 
            lastName: 'Wanjiku', 
            initials: 'MW',
            customerId: 'CUST-2024-003',
            email: 'mary.w@email.com', 
            phone: '+254 734 567 890', 
            policies: 4, 
            totalPremium: 62300, 
            status: 'needs_review',
            joinedDate: 'Jan 28, 2024'
        },
        { 
            id: 4, 
            firstName: 'Peter', 
            lastName: 'Kariuki', 
            initials: 'PK',
            customerId: 'CUST-2023-087',
            email: 'peter.k@email.com', 
            phone: '+254 745 678 901', 
            policies: 1, 
            totalPremium: 20000, 
            status: 'active',
            joinedDate: 'Dec 10, 2023'
        },
        { 
            id: 5, 
            firstName: 'Grace', 
            lastName: 'Njeri', 
            initials: 'GN',
            customerId: 'CUST-2024-004',
            email: 'grace.njeri@email.com', 
            phone: '+254 756 789 012', 
            policies: 2, 
            totalPremium: 35000, 
            status: 'active',
            joinedDate: 'Mar 5, 2024'
        }
    ]
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const CustomersState = {
    searchQuery: '',
    statusFilter: '',
    sortBy: 'newest',
    
    getFilteredCustomers() {
        let filtered = [...CustomersData.customers];
        
        // Apply search
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(c => 
                c.firstName.toLowerCase().includes(query) ||
                c.lastName.toLowerCase().includes(query) ||
                c.email.toLowerCase().includes(query) ||
                c.customerId.toLowerCase().includes(query)
            );
        }
        
        // Apply status filter
        if (this.statusFilter) {
            filtered = filtered.filter(c => c.status === this.statusFilter);
        }
        
        // Apply sorting
        if (this.sortBy === 'newest') {
            filtered.sort((a, b) => new Date(b.joinedDate) - new Date(a.joinedDate));
        } else if (this.sortBy === 'oldest') {
            filtered.sort((a, b) => new Date(a.joinedDate) - new Date(b.joinedDate));
        } else if (this.sortBy === 'name') {
            filtered.sort((a, b) => a.lastName.localeCompare(b.lastName));
        } else if (this.sortBy === 'policies') {
            filtered.sort((a, b) => b.policies - a.policies);
        }
        
        return filtered;
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const CustomersComponents = {
    buildStatsGrid() {
        const { total, active, avgPolicies, needsAttention } = CustomersData.stats;
        
        return `
            <section class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" stroke="currentColor" stroke-width="2"/>',
                    value: total.toLocaleString(),
                    label: 'Total Customers',
                    trend: 'up',
                    trendValue: '+8%',
                    variant: 'primary'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
                    value: active.toLocaleString(),
                    label: 'Active Customers',
                    variant: 'success'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<rect x="3" y="6" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M7 10H11M7 14H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: avgPolicies,
                    label: 'Avg Policies/Customer',
                    variant: 'info'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 8V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="currentColor"/>',
                    value: needsAttention,
                    label: 'Needs Attention',
                    variant: 'warning'
                })}
            </section>
        `;
    },
    
    buildFiltersBar() {
        return `
            <div class="filters-bar">
                <div class="filter-item">
                    <span class="filter-label">Status:</span>
                    <select class="form-select" style="width: auto; padding: 0.5rem 2rem 0.5rem 0.75rem;" id="statusFilter" onchange="handleStatusFilter(this.value)">
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="needs_review">Needs Review</option>
                    </select>
                </div>
                <div class="filter-item">
                    <span class="filter-label">Sort by:</span>
                    <select class="form-select" style="width: auto; padding: 0.5rem 2rem 0.5rem 0.75rem;" id="sortFilter" onchange="handleSortChange(this.value)">
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="name">Name (A-Z)</option>
                        <option value="policies">Most Policies</option>
                    </select>
                </div>
                <button class="btn btn-secondary btn-small" style="margin-left: auto;" onclick="exportCustomers()">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 2V10M3 6L7 10L11 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2 12H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    Export
                </button>
            </div>
        `;
    },
    
    buildCustomersTable() {
        const customers = CustomersState.getFilteredCustomers();
        
        if (customers.length === 0) {
            return ComponentLibrary.Card({
                title: 'Customers',
                subtitle: 'No customers found',
                children: ComponentLibrary.EmptyState({
                    icon: '<circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="2"/><path d="M32 20V32M32 44H32.02" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    title: 'No customers found',
                    description: 'Try adjusting your search or filters',
                    action: '<button class="btn btn-primary" onclick="resetFilters()">Reset Filters</button>'
                })
            });
        }
        
        const statusBadge = (status) => {
            const variants = {
                active: 'success',
                inactive: 'default',
                needs_review: 'warning',
                suspended: 'danger'
            };
            const labels = {
                active: 'Active',
                inactive: 'Inactive',
                needs_review: 'Needs Review',
                suspended: 'Suspended'
            };
            return `<span class="badge badge-${variants[status]}">${labels[status]}</span>`;
        };
        
        const rowsHTML = customers.map(customer => `
            <tr onclick="openCustomerDetail(${customer.id})" style="cursor: pointer;">
                <td>
                    <div class="customer-cell">
                        <div class="customer-avatar">${customer.initials}</div>
                        <div>
                            <div class="customer-name">${customer.firstName} ${customer.lastName}</div>
                            <div class="customer-email">ID: ${customer.customerId}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <div>${customer.email}</div>
                    <div style="font-size: 0.8125rem; color: var(--color-text-tertiary);">${customer.phone}</div>
                </td>
                <td>${customer.policies} active</td>
                <td><span class="amount">KES ${customer.totalPremium.toLocaleString()}</span></td>
                <td>${statusBadge(customer.status)}</td>
                <td>${customer.joinedDate}</td>
                <td>
                    <button class="action-button" onclick="event.stopPropagation(); showCustomerMenu(event, ${customer.id})">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="4" r="1" fill="currentColor"/>
                            <circle cx="8" cy="8" r="1" fill="currentColor"/>
                            <circle cx="8" cy="12" r="1" fill="currentColor"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `).join('');
        
        const tableHTML = `
            <div class="table-container">
                <table class="data-table" id="customersTable">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Contact</th>
                            <th>Policies</th>
                            <th>Total Premium</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHTML}
                    </tbody>
                </table>
            </div>
        `;
        
        return ComponentLibrary.Card({
            title: 'Customers',
            subtitle: `${customers.length} customer${customers.length !== 1 ? 's' : ''} found`,
            children: tableHTML
        });
    },
    
    buildAddCustomerModal() {
        const formHTML = `
            <form id="addCustomerForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                    ${ComponentLibrary.FormField({
                        label: 'First Name',
                        type: 'text',
                        name: 'firstName',
                        placeholder: 'e.g. Sarah',
                        required: true
                    })}
                    ${ComponentLibrary.FormField({
                        label: 'Last Name',
                        type: 'text',
                        name: 'lastName',
                        placeholder: 'e.g. Kimani',
                        required: true
                    })}
                </div>
                ${ComponentLibrary.FormField({
                    label: 'Email Address',
                    type: 'email',
                    name: 'email',
                    placeholder: 'email@example.com',
                    required: true
                })}
                ${ComponentLibrary.FormField({
                    label: 'Phone Number',
                    type: 'tel',
                    name: 'phone',
                    placeholder: '+254 712 345 678',
                    required: true
                })}
                ${ComponentLibrary.FormField({
                    label: 'Date of Birth',
                    type: 'date',
                    name: 'dob',
                    placeholder: '',
                    required: true
                })}
                <div class="form-group">
                    <label class="form-label">Address</label>
                    <textarea class="form-textarea" name="address" placeholder="Street address, City, Postal Code"></textarea>
                </div>
            </form>
        `;
        
        const footerHTML = `
            <button class="btn btn-secondary" onclick="closeModal('addCustomerModal')">Cancel</button>
            <button class="btn btn-primary" onclick="submitCustomer()">Add Customer</button>
        `;
        
        return ComponentLibrary.Modal({
            id: 'addCustomerModal',
            title: 'Add New Customer',
            content: formHTML,
            footer: footerHTML,
            size: 'medium'
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderCustomers() {
    const content = `
        ${ComponentLibrary.TopBar({ 
            title: 'Customers', 
            subtitle: 'Manage customer profiles and information',
            showSearch: true,
            showNotifications: false
        })}
        
        <div style="display: flex; justify-content: flex-end; margin-bottom: var(--space-lg);">
            <button class="btn btn-primary" onclick="openModal('addCustomerModal')">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span>Add Customer</span>
            </button>
        </div>
        
        ${CustomersComponents.buildStatsGrid()}
        ${CustomersComponents.buildFiltersBar()}
        ${CustomersComponents.buildCustomersTable()}
        
        <div class="pagination">
            <div class="page-item disabled">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <div class="page-item active">1</div>
            <div class="page-item">2</div>
            <div class="page-item">3</div>
            <div class="page-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'customers',
        title: 'Customers',
        subtitle: 'Customer management',
        content: content
    });
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', CustomersComponents.buildAddCustomerModal());
    
    // Setup search
    setupSearch();
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            CustomersState.searchQuery = e.target.value;
            updateCustomersTable();
        });
    }
}

function handleStatusFilter(value) {
    CustomersState.statusFilter = value;
    updateCustomersTable();
}

function handleSortChange(value) {
    CustomersState.sortBy = value;
    updateCustomersTable();
}

function updateCustomersTable() {
    const tableContainer = document.querySelector('.card');
    if (tableContainer) {
        const newTableHTML = CustomersComponents.buildCustomersTable();
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(newTableHTML, 'text/html');
        const newTable = newDoc.querySelector('.card');
        tableContainer.parentNode.replaceChild(newTable, tableContainer);
    }
}

function resetFilters() {
    CustomersState.searchQuery = '';
    CustomersState.statusFilter = '';
    CustomersState.sortBy = 'newest';
    
    document.querySelector('.search-input').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('sortFilter').value = 'newest';
    
    updateCustomersTable();
}

function openCustomerDetail(id) {
    window.location.href = `customer-detail.html?id=${id}`;
}

function showCustomerMenu(event, id) {
    event.stopPropagation();
    console.log('Show menu for customer:', id);
    ComponentLibrary.showToast('Customer menu would appear here', 'info');
}

function exportCustomers() {
    ComponentLibrary.showToast('Exporting customers...', 'success');
    console.log('Export:', CustomersState.getFilteredCustomers());
}

function submitCustomer() {
    const form = document.getElementById('addCustomerForm');
    const formData = new FormData(form);
    const customer = Object.fromEntries(formData);
    
    console.log('New customer:', customer);
    ComponentLibrary.showToast('Customer added successfully!', 'success');
    closeModal('addCustomerModal');
    
    // In production, this would make an API call
    // Then update the table
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderCustomers();
    
    // Page fade-in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('Customers page loaded - fully modular');
});