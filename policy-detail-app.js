// Policy Detail Application - Complete Policy View & Management

// ============================================================================
// DATA LAYER
// ============================================================================

const PolicyDetailData = {
    policy: null,
    
    policies: {
        101: {
            id: 101,
            policyNumber: 'POL-2024-001',
            productType: 'Life Insurance Premium',
            status: 'active',
            customer: {
                id: 1,
                name: 'Sarah Kimani',
                customerId: 'CUST-2024-001',
                email: 'sarah.kimani@email.com',
                phone: '+254 712 345 678'
            },
            coverage: {
                sumInsured: 5000000,
                beneficiaries: ['John Kimani', 'Jane Kimani'],
                coverageType: 'Comprehensive'
            },
            premium: {
                amount: 15000,
                frequency: 'Monthly',
                paymentMethod: 'Auto-debit',
                nextDue: '2024-12-20'
            },
            dates: {
                startDate: '2024-01-15',
                endDate: '2029-01-15',
                renewalDate: '2029-01-15',
                lastPayment: '2024-11-20'
            },
            paymentSchedule: [
                { month: 'January 2024', due: '2024-01-20', amount: 15000, status: 'paid', date: '2024-01-18' },
                { month: 'February 2024', due: '2024-02-20', amount: 15000, status: 'paid', date: '2024-02-19' },
                { month: 'November 2024', due: '2024-11-20', amount: 15000, status: 'paid', date: '2024-11-20' },
                { month: 'December 2024', due: '2024-12-20', amount: 15000, status: 'upcoming', date: null }
            ],
            documents: [
                { id: 1, name: 'Policy Certificate', type: 'PDF', size: '245 KB', uploadedDate: '2024-01-15' },
                { id: 2, name: 'Terms & Conditions', type: 'PDF', size: '1.2 MB', uploadedDate: '2024-01-15' },
                { id: 3, name: 'Premium Schedule', type: 'PDF', size: '180 KB', uploadedDate: '2024-01-15' }
            ],
            claims: [
                { id: 1, date: '2024-06-15', amount: 50000, status: 'approved', reason: 'Medical Emergency' }
            ]
        },
        102: {
            id: 102,
            policyNumber: 'POL-2024-002',
            productType: 'Health Coverage Plus',
            status: 'active',
            customer: {
                id: 1,
                name: 'Sarah Kimani',
                customerId: 'CUST-2024-001',
                email: 'sarah.kimani@email.com',
                phone: '+254 712 345 678'
            },
            coverage: {
                sumInsured: 10000000,
                beneficiaries: ['Self'],
                coverageType: 'Family Plan'
            },
            premium: {
                amount: 20000,
                frequency: 'Monthly',
                paymentMethod: 'M-Pesa',
                nextDue: '2024-12-20'
            },
            dates: {
                startDate: '2024-02-01',
                endDate: '2029-02-01',
                renewalDate: '2029-02-01',
                lastPayment: '2024-11-20'
            },
            paymentSchedule: [],
            documents: [],
            claims: []
        }
    },
    
    loadPolicy(id) {
        this.policy = this.policies[id];
        return this.policy;
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const PolicyDetailComponents = {
    buildPolicyHeader(policy) {
        const statusVariant = {
            'active': 'success',
            'lapsed': 'danger',
            'expired': 'default',
            'cancelled': 'default'
        }[policy.status];
        
        const daysUntilDue = Math.ceil((new Date(policy.premium.nextDue) - new Date()) / (1000 * 60 * 60 * 24));
        
        return `
            <div style="background: white; border-radius: var(--radius-lg); padding: var(--space-xl); margin-bottom: var(--space-xl); box-shadow: var(--shadow-sm);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-lg);">
                    <div>
                        <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-sm);">
                            <h1 style="font-family: var(--font-display); font-size: 2rem;">${policy.productType}</h1>
                            <span class="badge badge-${statusVariant}">${policy.status.toUpperCase()}</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: var(--space-md); color: var(--color-text-secondary);">
                            <span style="font-family: Monaco, monospace; font-size: 0.875rem;">${policy.policyNumber}</span>
                            <span>•</span>
                            <span>Coverage: KES ${policy.coverage.sumInsured.toLocaleString()}</span>
                        </div>
                    </div>
                    <div style="display: flex; gap: var(--space-sm);">
                        <button class="btn btn-secondary" onclick="downloadPolicy()">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 2V10M8 10L5 7M8 10L11 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M2 12V13C2 14.1046 2.89543 15 4 15H12C13.1046 15 14 14.1046 14 13V12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            Download
                        </button>
                        <button class="btn btn-outline" onclick="editPolicy()">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M11 2L14 5L5 14H2V11L11 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Edit
                        </button>
                        ${policy.status === 'active' ? `
                            <button class="btn btn-danger" onclick="cancelPolicy()">Cancel Policy</button>
                        ` : ''}
                    </div>
                </div>
                
                <div style="padding: var(--space-lg); background: ${daysUntilDue <= 7 ? 'var(--color-warning-light)' : 'var(--color-gray-50)'}; border-radius: var(--radius-md); border-left: 4px solid ${daysUntilDue <= 7 ? 'var(--color-warning)' : 'var(--color-primary)'};">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div style="font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 0.25rem;">Next Payment Due</div>
                            <div style="font-size: 1.5rem; font-weight: 600;">${new Date(policy.premium.nextDue).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                            <div style="font-size: 0.875rem; color: var(--color-text-secondary);">${daysUntilDue} days remaining</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 0.25rem;">Amount Due</div>
                            <div style="font-size: 1.5rem; font-weight: 600;">KES ${policy.premium.amount.toLocaleString()}</div>
                            <button class="btn btn-primary btn-small" onclick="makePayment()" style="margin-top: var(--space-sm);">Pay Now</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    buildCustomerInfo(customer) {
        return ComponentLibrary.Card({
            title: 'Policyholder',
            subtitle: 'Customer information',
            children: `
                <div onclick="window.location.href='customer-detail.html?id=${customer.id}'" style="cursor: pointer; padding: var(--space-md); border-radius: var(--radius-md); transition: background 0.15s;">
                    <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary), var(--color-info)); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600;">
                            ${customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <div style="font-weight: 600; font-size: 1.125rem;">${customer.name}</div>
                            <div style="font-size: 0.875rem; color: var(--color-text-secondary); font-family: Monaco, monospace;">${customer.customerId}</div>
                        </div>
                    </div>
                    <div style="display: grid; gap: var(--space-sm);">
                        <div style="display: flex; align-items: center; gap: var(--space-sm); color: var(--color-text-secondary); font-size: 0.875rem;">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M2 5L8 9L14 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            ${customer.email}
                        </div>
                        <div style="display: flex; align-items: center; gap: var(--space-sm); color: var(--color-text-secondary); font-size: 0.875rem;">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 4C3 3.44772 3.44772 3 4 3H6L7 6L5.5 7C6.5 9 8 10.5 10 11.5L11 10L14 11V13C14 13.5523 13.5523 14 13 14C7.47715 14 3 9.52285 3 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            ${customer.phone}
                        </div>
                    </div>
                </div>
            `
        });
    },
    
    buildPolicyDetails(policy) {
        return ComponentLibrary.Card({
            title: 'Policy Details',
            subtitle: 'Coverage information',
            children: `
                <div style="display: grid; gap: var(--space-md);">
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Sum Insured</div>
                        <div style="font-weight: 600; color: var(--color-primary);">KES ${policy.coverage.sumInsured.toLocaleString()}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Coverage Type</div>
                        <div>${policy.coverage.coverageType}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Premium</div>
                        <div>KES ${policy.premium.amount.toLocaleString()} / ${policy.premium.frequency}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Payment Method</div>
                        <div>${policy.premium.paymentMethod}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Start Date</div>
                        <div>${new Date(policy.dates.startDate).toLocaleDateString()}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0; border-bottom: 1px solid var(--color-gray-200);">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">End Date</div>
                        <div>${new Date(policy.dates.endDate).toLocaleDateString()}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 160px 1fr; gap: var(--space-md); padding: var(--space-sm) 0;">
                        <div style="font-weight: 600; color: var(--color-text-secondary);">Beneficiaries</div>
                        <div>${policy.coverage.beneficiaries.join(', ')}</div>
                    </div>
                </div>
            `
        });
    },
    
    buildPaymentSchedule(schedule) {
        if (schedule.length === 0) {
            return '';
        }
        
        const rowsHTML = schedule.map(payment => {
            const statusVariant = {
                'paid': 'success',
                'upcoming': 'warning',
                'overdue': 'danger'
            }[payment.status];
            
            return `
                <tr>
                    <td>${payment.month}</td>
                    <td>${new Date(payment.due).toLocaleDateString()}</td>
                    <td><span class="amount">KES ${payment.amount.toLocaleString()}</span></td>
                    <td>${payment.date ? new Date(payment.date).toLocaleDateString() : '—'}</td>
                    <td><span class="badge badge-${statusVariant}">${payment.status}</span></td>
                </tr>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Payment Schedule',
            subtitle: `${schedule.filter(p => p.status === 'paid').length} of ${schedule.length} payments made`,
            children: `
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Period</th>
                                <th>Due Date</th>
                                <th>Amount</th>
                                <th>Paid On</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHTML}</tbody>
                    </table>
                </div>
            `
        });
    },
    
    buildDocuments(documents) {
        if (documents.length === 0) {
            return '';
        }
        
        const docsHTML = documents.map(doc => `
            <div onclick="downloadDocument(${doc.id})" style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-md); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); cursor: pointer; transition: all 0.15s;">
                <div style="display: flex; align-items: center; gap: var(--space-md);">
                    <div style="width: 40px; height: 40px; background: var(--color-primary-light); color: var(--color-primary); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.75rem;">
                        ${doc.type}
                    </div>
                    <div>
                        <div style="font-weight: 600;">${doc.name}</div>
                        <div style="font-size: 0.8125rem; color: var(--color-text-secondary);">${doc.size} • Uploaded ${new Date(doc.uploadedDate).toLocaleDateString()}</div>
                    </div>
                </div>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4V12M10 12L7 9M10 12L13 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4 14V15C4 16.1046 4.89543 17 6 17H14C15.1046 17 16 16.1046 16 15V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
            </div>
        `).join('');
        
        return ComponentLibrary.Card({
            title: 'Documents',
            subtitle: `${documents.length} ${documents.length === 1 ? 'file' : 'files'}`,
            children: `<div style="display: grid; gap: var(--space-sm);">${docsHTML}</div>`
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderPolicyDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const policyId = parseInt(urlParams.get('id')) || 101;
    
    const policy = PolicyDetailData.loadPolicy(policyId);
    
    if (!policy) {
        document.getElementById('root').innerHTML = `
            <div style="padding: var(--space-2xl); text-align: center;">
                <h1>Policy Not Found</h1>
                <button class="btn btn-primary" onclick="window.location.href='policies.html'">Back to Policies</button>
            </div>
        `;
        return;
    }
    
    const content = `
        <div style="padding-bottom: var(--space-2xl);">
            <div style="margin-bottom: var(--space-lg);">
                <button class="btn btn-ghost" onclick="window.location.href='policies.html'">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Back to Policies
                </button>
            </div>
            
            ${PolicyDetailComponents.buildPolicyHeader(policy)}
            
            <div class="detail-page-grid" style="display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: var(--space-xl); margin-bottom: var(--space-xl);">
                <div style="display: grid; gap: var(--space-xl); min-width: 0; overflow: hidden;">
                    ${PolicyDetailComponents.buildPaymentSchedule(policy.paymentSchedule)}
                    ${PolicyDetailComponents.buildDocuments(policy.documents)}
                </div>
                <div style="display: grid; gap: var(--space-xl); align-content: start; min-width: 0; overflow: hidden;">
                    ${PolicyDetailComponents.buildCustomerInfo(policy.customer)}
                    ${PolicyDetailComponents.buildPolicyDetails(policy)}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'policies',
        title: policy.productType,
        subtitle: 'Policy Details',
        content: content
    });
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function downloadPolicy() {
    ComponentLibrary.showToast('Policy certificate download started', 'success');
}

function editPolicy() {
    ComponentLibrary.showToast('Edit policy modal would open', 'info');
}

function cancelPolicy() {
    if (confirm('Are you sure you want to cancel this policy?')) {
        ComponentLibrary.showToast('Policy cancellation initiated', 'warning');
    }
}

function makePayment() {
    ComponentLibrary.showToast('Payment gateway would open', 'info');
}

function downloadDocument(id) {
    ComponentLibrary.showToast('Document download started', 'success');
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderPolicyDetail();
    
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('✅ Policy detail page loaded');
});