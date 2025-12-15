// Policies Application - Card-Based Grid View

// ============================================================================
// DATA LAYER
// ============================================================================

const PoliciesData = {
    stats: {
        total: 1052,
        active: 994,
        lapsed: 42,
        expired: 16,
        totalPremium: 45600000,
        avgPremium: 45856
    },
    
    policies: [
        { id: 101, number: 'POL-20241213-A8F2', type: 'Life Insurance Premium', customer: 'Sarah Kimani', customerId: 'SK', premium: 15000, frequency: 'Monthly', status: 'active', nextDue: '2024-12-19', daysUntil: 6 },
        { id: 102, number: 'POL-20241213-B3C9', type: 'Health Coverage Plus', customer: 'Sarah Kimani', customerId: 'SK', premium: 8500, frequency: 'Monthly', status: 'active', nextDue: '2024-12-17', daysUntil: 4 },
        { id: 103, number: 'POL-20241210-C7D1', type: 'Auto Insurance', customer: 'James Omondi', customerId: 'JO', premium: 12000, frequency: 'Monthly', status: 'active', nextDue: '2024-12-20', daysUntil: 7 },
        { id: 104, number: 'POL-20241205-E2F8', type: 'Property Insurance', customer: 'Mary Wanjiku', customerId: 'MW', premium: 18500, frequency: 'Monthly', status: 'active', nextDue: '2024-12-18', daysUntil: 5 },
        { id: 105, number: 'POL-20241120-G9H3', type: 'Life Insurance Basic', customer: 'Peter Kariuki', customerId: 'PK', premium: 10000, frequency: 'Monthly', status: 'lapsed', nextDue: '2024-11-25', daysUntil: -18 },
        { id: 106, number: 'POL-20241115-K4L7', type: 'Health Coverage Basic', customer: 'Grace Njeri', customerId: 'GN', premium: 6500, frequency: 'Monthly', status: 'active', nextDue: '2024-12-21', daysUntil: 8 }
    ]
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const PoliciesState = {
    statusFilter: '',
    productFilter: '',
    
    getFilteredPolicies() {
        let filtered = [...PoliciesData.policies];
        
        if (this.statusFilter) {
            filtered = filtered.filter(p => p.status === this.statusFilter);
        }
        
        if (this.productFilter) {
            filtered = filtered.filter(p => p.type.includes(this.productFilter));
        }
        
        return filtered;
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const PoliciesComponents = {
    buildStatsGrid() {
        const stats = PoliciesData.stats;
        
        return `
            <section class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${ComponentLibrary.StatsCard({
                    icon: '<rect x="3" y="6" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M7 10H11M7 14H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.total.toLocaleString(),
                    label: 'Total Policies',
                    trend: 'up',
                    trendValue: '+5%',
                    variant: 'primary'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
                    value: stats.active.toLocaleString(),
                    label: 'Active Policies',
                    variant: 'success'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 8V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="currentColor"/>',
                    value: stats.lapsed,
                    label: 'Lapsed',
                    variant: 'warning'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 9L15 15M15 9L9 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.expired,
                    label: 'Expired',
                    variant: 'danger'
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
                        <option value="lapsed">Lapsed</option>
                        <option value="expired">Expired</option>
                    </select>
                </div>
                <div class="filter-item">
                    <span class="filter-label">Product:</span>
                    <select class="form-select" style="width: auto; padding: 0.5rem 2rem 0.5rem 0.75rem;" id="productFilter" onchange="handleProductFilter(this.value)">
                        <option value="">All Products</option>
                        <option value="Life Insurance">Life Insurance</option>
                        <option value="Health">Health Coverage</option>
                        <option value="Auto">Auto Insurance</option>
                        <option value="Property">Property Insurance</option>
                    </select>
                </div>
                <button class="btn btn-primary btn-small" style="margin-left: auto;" onclick="addNewPolicy()">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 2V12M2 7H12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    New Policy
                </button>
            </div>
        `;
    },
    
    buildPolicyCard(policy) {
        const statusVariant = {
            'active': 'success',
            'lapsed': 'warning',
            'expired': 'danger',
            'cancelled': 'default'
        }[policy.status];
        
        const urgency = policy.daysUntil <= 3 ? 'urgent' : policy.daysUntil <= 7 ? 'soon' : 'normal';
        const urgencyColor = urgency === 'urgent' ? 'var(--color-danger)' : urgency === 'soon' ? 'var(--color-warning)' : 'var(--color-text-secondary)';
        
        return `
            <div class="policy-card" onclick="openPolicyDetail(${policy.id})">
                <div class="policy-card-header">
                    <div>
                        <div class="policy-product">${policy.type}</div>
                        <div class="policy-number">${policy.number}</div>
                    </div>
                    <span class="badge badge-${statusVariant}">${policy.status}</span>
                </div>
                
                <div class="policy-card-body">
                    <div class="policy-detail">
                        <span class="policy-detail-label">Premium</span>
                        <span class="policy-detail-value">KES ${policy.premium.toLocaleString()}</span>
                    </div>
                    <div class="policy-detail">
                        <span class="policy-detail-label">Frequency</span>
                        <span class="policy-detail-value">${policy.frequency}</span>
                    </div>
                    <div class="policy-detail">
                        <span class="policy-detail-label">Next Payment</span>
                        <span class="policy-detail-value" style="color: ${urgencyColor}">
                            ${new Date(policy.nextDue).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                    <div class="policy-detail">
                        <span class="policy-detail-label">Days Until</span>
                        <span class="policy-detail-value" style="color: ${urgencyColor}">
                            ${policy.daysUntil > 0 ? policy.daysUntil + ' days' : Math.abs(policy.daysUntil) + ' days ago'}
                        </span>
                    </div>
                </div>
                
                <div class="policy-card-footer">
                    <div class="policy-customer">
                        <div class="customer-avatar-small">${policy.customerId}</div>
                        <span>${policy.customer}</span>
                    </div>
                </div>
            </div>
        `;
    },
    
    buildPoliciesGrid() {
        const policies = PoliciesState.getFilteredPolicies();
        
        if (policies.length === 0) {
            return ComponentLibrary.EmptyState({
                icon: '<rect x="8" y="8" width="48" height="48" rx="4" stroke="currentColor" stroke-width="2"/>',
                title: 'No policies found',
                description: 'Try adjusting your filters',
                action: '<button class="btn btn-primary" onclick="resetFilters()">Reset Filters</button>'
            });
        }
        
        return `
            <div class="policy-grid">
                ${policies.map(policy => this.buildPolicyCard(policy)).join('')}
            </div>
        `;
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderPolicies() {
    const content = `
        <div style="padding-bottom: var(--space-2xl);">
            ${ComponentLibrary.TopBar({ 
                title: 'Policies', 
                subtitle: 'Manage insurance policies',
                showSearch: false,
                showNotifications: false
            })}
            
            ${PoliciesComponents.buildStatsGrid()}
            ${PoliciesComponents.buildFiltersBar()}
            ${PoliciesComponents.buildPoliciesGrid()}
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'policies',
        title: 'Policies',
        subtitle: 'Policy management',
        content: content
    });
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function handleStatusFilter(value) {
    PoliciesState.statusFilter = value;
    updatePoliciesGrid();
}

function handleProductFilter(value) {
    PoliciesState.productFilter = value;
    updatePoliciesGrid();
}

function updatePoliciesGrid() {
    const gridContainer = document.querySelector('.policy-grid') || document.querySelector('.empty-state')?.parentElement;
    if (gridContainer) {
        const newGrid = PoliciesComponents.buildPoliciesGrid();
        gridContainer.innerHTML = newGrid;
    }
}

function resetFilters() {
    PoliciesState.statusFilter = '';
    PoliciesState.productFilter = '';
    
    document.getElementById('statusFilter').value = '';
    document.getElementById('productFilter').value = '';
    
    updatePoliciesGrid();
}

function addNewPolicy() {
    ComponentLibrary.showToast('Add policy modal would open', 'info');
}

function openPolicyDetail(id) {
    window.location.href = `policy-detail.html?id=${id}`;
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderPolicies();
    
    // Page fade-in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('✅ Policies page loaded - modular architecture');
});