// Customer Detail Application - Full Profile View & Management
// Demonstrates detailed view with related policies and payment history

// ============================================================================
// DATA LAYER
// ============================================================================

const CustomerDetailData = {
    customer: null,
    
    // Simulated customer data with full details
    customers: {
        1: {
            id: 1,
            customerId: 'CUST-2024-001',
            firstName: 'Sarah',
            lastName: 'Kimani',
            initials: 'SK',
            email: 'sarah.kimani@email.com',
            phone: '+254 712 345 678',
            dateOfBirth: '1990-05-15',
            address: {
                street: '123 Kilimani Road',
                city: 'Nairobi',
                postalCode: '00100',
                country: 'Kenya'
            },
            status: 'active',
            joinedDate: '2024-01-15',
            lastActivity: '2024-12-13 10:30',
            totalPolicies: 3,
            activePolicies: 3,
            totalPremium: 45000,
            totalPaid: 135000,
            lastPayment: '2024-12-13',
            nextPayment: '2024-12-20',
            tags: ['VIP', 'Auto-pay'],
            notes: 'Premium customer. Always pays on time.'
        },
        2: {
            id: 2,
            customerId: 'CUST-2024-002',
            firstName: 'James',
            lastName: 'Omondi',
            initials: 'JO',
            email: 'james.o@email.com',
            phone: '+254 723 456 789',
            dateOfBirth: '1985-08-22',
            address: {
                street: '45 Westlands Avenue',
                city: 'Nairobi',
                postalCode: '00100',
                country: 'Kenya'
            },
            status: 'active',
            joinedDate: '2024-02-03',
            lastActivity: '2024-12-12 15:45',
            totalPolicies: 2,
            activePolicies: 2,
            totalPremium: 28500,
            totalPaid: 85500,
            lastPayment: '2024-12-10',
            nextPayment: '2024-12-18',
            tags: ['Corporate'],
            notes: 'Works at tech startup.'
        }
    },
    
    policies: {
        1: [
            { id: 101, number: 'POL-2024-001', type: 'Life Insurance Premium', premium: 15000, frequency: 'Monthly', status: 'active', startDate: '2024-01-15', nextDue: '2024-12-20' },
            { id: 102, number: 'POL-2024-002', type: 'Health Coverage Plus', premium: 20000, frequency: 'Monthly', status: 'active', startDate: '2024-02-01', nextDue: '2024-12-20' },
            { id: 103, number: 'POL-2024-003', type: 'Auto Insurance', premium: 10000, frequency: 'Monthly', status: 'active', startDate: '2024-03-10', nextDue: '2024-12-20' }
        ],
        2: [
            { id: 201, number: 'POL-2024-004', type: 'Life Insurance Basic', premium: 12000, frequency: 'Monthly', status: 'active', startDate: '2024-02-03', nextDue: '2024-12-18' },
            { id: 202, number: 'POL-2024-005', type: 'Property Insurance', premium: 16500, frequency: 'Monthly', status: 'active', startDate: '2024-03-01', nextDue: '2024-12-18' }
        ]
    },
    
    paymentHistory: {
        1: [
            { id: 1, date: '2024-12-13', amount: 15000, policy: 'POL-2024-001', method: 'M-Pesa', status: 'completed', reference: 'TXN-12345' },
            { id: 2, date: '2024-11-20', amount: 45000, policy: 'All Policies', method: 'Bank Transfer', status: 'completed', reference: 'TXN-12344' },
            { id: 3, date: '2024-10-20', amount: 45000, policy: 'All Policies', method: 'M-Pesa', status: 'completed', reference: 'TXN-12343' }
        ],
        2: [
            { id: 4, date: '2024-12-10', amount: 28500, policy: 'All Policies', method: 'Card', status: 'completed', reference: 'TXN-12342' },
            { id: 5, date: '2024-11-10', amount: 28500, policy: 'All Policies', method: 'M-Pesa', status: 'completed', reference: 'TXN-12341' }
        ]
    },
    
    loadCustomer(id) {
        this.customer = this.customers[id];
        return this.customer;
    },
    
    getCustomerPolicies(id) {
        return this.policies[id] || [];
    },
    
    getPaymentHistory(id) {
        return this.paymentHistory[id] || [];
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const CustomerDetailComponents = {
    buildCustomerHeader(customer) {
        const statusVariant = {
            'active': 'success',
            'inactive': 'default',
            'needs_review': 'warning',
            'suspended': 'danger'
        }[customer.status];
        
        return `
            <div style="background: white; border-radius: var(--radius-lg); padding: var(--space-xl); margin-bottom: var(--space-xl); box-shadow: var(--shadow-sm);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-xl);">
                    <div style="display: flex; gap: var(--space-lg); align-items: center;">
                        <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary), var(--color-info)); color: white; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 600;">
                            ${customer.initials}
                        </div>
                        <div>
                            <h1 style="font-family: var(--font-display); font-size: 2rem; margin-bottom: 0.25rem;">${customer.firstName} ${customer.lastName}</h1>
                            <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: 0.5rem;">
                                <span style="font-family: Monaco, monospace; color: var(--color-text-secondary); font-size: 0.875rem;">${customer.customerId}</span>
                                <span class="badge badge-${statusVariant}">${customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}</span>
                                ${customer.tags.map(tag => `<span class="badge badge-info">${tag}</span>`).join('')}
                            </div>
                            <div style="color: var(--color-text-secondary); font-size: 0.875rem;">
                                Member since ${new Date(customer.joinedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; gap: var(--space-sm);">
                        <button class="btn btn-secondary" onclick="editCustomer()">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M11 2L14 5L5 14H2V11L11 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Edit
                        </button>
                        <button class="btn btn-primary" onclick="addPolicy()">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                            Add Policy
                        </button>
                    </div>
                </div>
                
                <!-- Contact and Personal Information Grid -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-lg); padding: var(--space-lg); background: var(--color-gray-50); border-radius: var(--radius-md); margin-bottom: var(--space-lg);">
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem; font-weight: 600;">Email</div>
                        <div style="font-weight: 500; color: var(--color-text-primary);">${customer.email}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem; font-weight: 600;">Phone</div>
                        <div style="font-weight: 500; color: var(--color-text-primary);">${customer.phone}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem; font-weight: 600;">Date of Birth</div>
                        <div style="font-weight: 500; color: var(--color-text-primary);">${new Date(customer.dateOfBirth).toLocaleDateString()}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem; font-weight: 600;">Last Activity</div>
                        <div style="font-weight: 500; color: var(--color-text-primary);">${new Date(customer.lastActivity).toLocaleString()}</div>
                    </div>
                </div>
                
                <!-- Address and Notes -->
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: var(--space-xl);">
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; font-weight: 600;">Address</div>
                        <div style="color: var(--color-text-secondary); line-height: 1.6;">
                            ${customer.address.street}<br>
                            ${customer.address.city}, ${customer.address.postalCode}<br>
                            ${customer.address.country}
                        </div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; font-weight: 600;">Notes</div>
                        <div style="color: var(--color-text-secondary); font-style: italic;">${customer.notes}</div>
                    </div>
                </div>
            </div>
        `;
    },
    
    buildStatsCards(customer) {
        return `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-lg); margin-bottom: var(--space-xl);">
                ${ComponentLibrary.StatsCard({
                    icon: '<rect x="3" y="6" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M7 10H11M7 14H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: customer.activePolicies,
                    label: 'Active Policies',
                    variant: 'primary'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: 'KES ' + customer.totalPremium.toLocaleString(),
                    label: 'Monthly Premium',
                    variant: 'info'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: 'KES ' + customer.totalPaid.toLocaleString(),
                    label: 'Total Paid',
                    variant: 'success'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M3 9H21M9 3V21" stroke="currentColor" stroke-width="2"/>',
                    value: new Date(customer.nextPayment).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    label: 'Next Payment Due',
                    variant: 'warning'
                })}
            </div>
        `;
    },
    
    buildPoliciesTable(policies) {
        if (policies.length === 0) {
            return ComponentLibrary.Card({
                title: 'Policies',
                subtitle: 'No policies found',
                children: ComponentLibrary.EmptyState({
                    icon: '<rect x="8" y="8" width="48" height="48" rx="4" stroke="currentColor" stroke-width="2"/>',
                    title: 'No policies yet',
                    description: 'Add a policy to get started',
                    action: '<button class="btn btn-primary" onclick="addPolicy()">Add Policy</button>'
                })
            });
        }
        
        const rowsHTML = policies.map(policy => `
            <tr onclick="openPolicyDetail(${policy.id})" style="cursor: pointer;">
                <td><span class="policy-number">${policy.number}</span></td>
                <td>${policy.type}</td>
                <td><span class="amount">KES ${policy.premium.toLocaleString()}</span></td>
                <td>${policy.frequency}</td>
                <td>${new Date(policy.startDate).toLocaleDateString()}</td>
                <td>${new Date(policy.nextDue).toLocaleDateString()}</td>
                <td><span class="badge badge-success">${policy.status}</span></td>
                <td>
                    <button class="action-button" onclick="event.stopPropagation(); showPolicyMenu(event, ${policy.id})">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="4" r="1" fill="currentColor"/>
                            <circle cx="8" cy="8" r="1" fill="currentColor"/>
                            <circle cx="8" cy="12" r="1" fill="currentColor"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `).join('');
        
        return ComponentLibrary.Card({
            title: 'Policies',
            subtitle: `${policies.length} active ${policies.length === 1 ? 'policy' : 'policies'}`,
            className: 'policies-table',
            children: `
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Policy Number</th>
                                <th>Type</th>
                                <th>Premium</th>
                                <th>Frequency</th>
                                <th>Start Date</th>
                                <th>Next Due</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>${rowsHTML}</tbody>
                    </table>
                </div>
            `
        });
    },
    
    buildPaymentHistory(payments) {
        const rowsHTML = payments.map(payment => {
            const statusBadge = {
                'completed': 'success',
                'pending': 'warning',
                'failed': 'danger'
            }[payment.status];
            
            return `
                <tr>
                    <td>${new Date(payment.date).toLocaleDateString()}</td>
                    <td><span class="policy-number">${payment.policy}</span></td>
                    <td><span class="amount">KES ${payment.amount.toLocaleString()}</span></td>
                    <td><span class="badge badge-primary">${payment.method}</span></td>
                    <td><span class="badge badge-${statusBadge}">${payment.status}</span></td>
                    <td style="font-family: Monaco, monospace; font-size: 0.8125rem;">${payment.reference}</td>
                </tr>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Payment History',
            subtitle: `${payments.length} ${payments.length === 1 ? 'transaction' : 'transactions'}`,
            className: 'payment-history-table',
            children: `
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Policy</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Reference</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHTML}</tbody>
                    </table>
                </div>
            `
        });
    },
    
    buildCustomerInfo(customer) {
        return ComponentLibrary.Card({
            title: 'Customer Information',
            subtitle: 'Personal details',
            children: `
                <div style="display: grid; gap: var(--space-lg);">
                    <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-md); padding: var(--space-md) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Full Name</div>
                        <div>${customer.firstName} ${customer.lastName}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-md); padding: var(--space-md) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Customer ID</div>
                        <div style="font-family: Monaco, monospace;">${customer.customerId}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-md); padding: var(--space-md) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Address</div>
                        <div>
                            ${customer.address.street}<br>
                            ${customer.address.city}, ${customer.address.postalCode}<br>
                            ${customer.address.country}
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 200px 1fr; gap: var(--space-md); padding: var(--space-md) 0;">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Notes</div>
                        <div style="color: var(--color-text-secondary); font-style: italic;">${customer.notes}</div>
                    </div>
                </div>
            `
        });
    },
    
    buildEditModal(customer) {
        const formHTML = `
            <form id="editCustomerForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                    ${ComponentLibrary.FormField({
                        label: 'First Name',
                        type: 'text',
                        name: 'firstName',
                        value: customer.firstName,
                        required: true
                    })}
                    ${ComponentLibrary.FormField({
                        label: 'Last Name',
                        type: 'text',
                        name: 'lastName',
                        value: customer.lastName,
                        required: true
                    })}
                </div>
                ${ComponentLibrary.FormField({
                    label: 'Email Address',
                    type: 'email',
                    name: 'email',
                    value: customer.email,
                    required: true
                })}
                ${ComponentLibrary.FormField({
                    label: 'Phone Number',
                    type: 'tel',
                    name: 'phone',
                    value: customer.phone,
                    required: true
                })}
                ${ComponentLibrary.FormField({
                    label: 'Date of Birth',
                    type: 'date',
                    name: 'dob',
                    value: customer.dateOfBirth,
                    required: true
                })}
                <div class="form-group">
                    <label class="form-label">Address</label>
                    <textarea class="form-textarea" name="address">${customer.address.street}
${customer.address.city}, ${customer.address.postalCode}
${customer.address.country}</textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Notes</label>
                    <textarea class="form-textarea" name="notes">${customer.notes}</textarea>
                </div>
            </form>
        `;
        
        return ComponentLibrary.Modal({
            id: 'editCustomerModal',
            title: 'Edit Customer',
            content: formHTML,
            footer: `
                <button class="btn btn-secondary" onclick="closeModal('editCustomerModal')">Cancel</button>
                <button class="btn btn-primary" onclick="saveCustomer()">Save Changes</button>
            `
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderCustomerDetail() {
    // Get customer ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const customerId = parseInt(urlParams.get('id')) || 1;
    
    // Load customer data
    const customer = CustomerDetailData.loadCustomer(customerId);
    
    if (!customer) {
        document.getElementById('root').innerHTML = `
            <div style="padding: var(--space-2xl); text-align: center;">
                <h1>Customer Not Found</h1>
                <p>The customer you're looking for doesn't exist.</p>
                <button class="btn btn-primary" onclick="window.location.href='customers.html'">Back to Customers</button>
            </div>
        `;
        return;
    }
    
    const policies = CustomerDetailData.getCustomerPolicies(customerId);
    const payments = CustomerDetailData.getPaymentHistory(customerId);
    
    const content = `
        <div style="padding-bottom: var(--space-2xl);">
            <div style="margin-bottom: var(--space-lg);">
                <button class="btn btn-ghost" onclick="window.location.href='customers.html'" style="margin-bottom: var(--space-md);">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Back to Customers
                </button>
            </div>
            
            ${CustomerDetailComponents.buildCustomerHeader(customer)}
            ${CustomerDetailComponents.buildStatsCards(customer)}
            ${CustomerDetailComponents.buildPoliciesTable(policies)}
            ${CustomerDetailComponents.buildPaymentHistory(payments)}
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'customers',
        title: `${customer.firstName} ${customer.lastName}`,
        subtitle: 'Customer Details',
        content: content
    });
    
    // Add edit modal
    document.body.insertAdjacentHTML('beforeend', CustomerDetailComponents.buildEditModal(customer));
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function editCustomer() {
    openModal('editCustomerModal');
}

function saveCustomer() {
    const form = document.getElementById('editCustomerForm');
    const formData = new FormData(form);
    const updates = Object.fromEntries(formData);
    
    console.log('Saving customer updates:', updates);
    ComponentLibrary.showToast('Customer updated successfully!', 'success');
    closeModal('editCustomerModal');
    
    // In production, make API call then reload page
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

function addPolicy() {
    ComponentLibrary.showToast('Add policy modal would open here', 'info');
    // In production, open add policy modal
}

function openPolicyDetail(id) {
    window.location.href = `policy-detail.html?id=${id}`;
}

function showPolicyMenu(event, id) {
    event.stopPropagation();
    console.log('Show menu for policy:', id);
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderCustomerDetail();
    
    // Page fade-in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('✅ Customer detail page loaded');
});