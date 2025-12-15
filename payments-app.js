// Payments Application - Transaction Tracking

// ============================================================================
// DATA LAYER
// ============================================================================

const PaymentsData = {
    stats: {
        totalCollected: 12400000,
        collectedGrowth: 12,
        successful: 847,
        pending: 23,
        failed: 12
    },
    
    payments: [
        { id: 1, date: '2024-12-13', time: '14:30', customer: 'Sarah Kimani', policy: 'POL-20241213-A8F2', amount: 15000, method: 'M-Pesa', status: 'completed', reconciled: true, reference: 'MPE-2024121314301234' },
        { id: 2, date: '2024-12-13', time: '12:15', customer: 'James Omondi', policy: 'POL-20241213-B3C9', amount: 8500, method: 'M-Pesa', status: 'completed', reconciled: true, reference: 'MPE-2024121312155678' },
        { id: 3, date: '2024-12-13', time: '10:45', customer: 'Mary Wanjiku', policy: 'POL-20241213-D7E1', amount: 12300, method: 'Bank Transfer', status: 'pending', reconciled: false, reference: 'BNK-2024121310459012' },
        { id: 4, date: '2024-12-12', time: '16:20', customer: 'Peter Kariuki', policy: 'POL-20241212-F9A4', amount: 20000, method: 'Card', status: 'completed', reconciled: true, reference: 'CRD-2024121216203456' },
        { id: 5, date: '2024-12-12', time: '14:10', customer: 'Grace Njeri', policy: 'POL-20241212-C2B8', amount: 18750, method: 'Auto-debit', status: 'completed', reconciled: true, reference: 'ADB-2024121214107890' },
        { id: 6, date: '2024-12-12', time: '11:30', customer: 'John Mutua', policy: 'POL-20241210-X5Y8', amount: 10000, method: 'M-Pesa', status: 'failed', reconciled: false, reference: 'MPE-2024121211301122' },
        { id: 7, date: '2024-12-11', time: '15:45', customer: 'Ann Cheptoo', policy: 'POL-20241210-X1Y2', amount: 7200, method: 'Bank Transfer', status: 'completed', reconciled: true, reference: 'BNK-2024121115453344' },
        { id: 8, date: '2024-12-11', time: '09:20', customer: 'David Otieno', policy: 'POL-20241211-Z9W3', amount: 15500, method: 'M-Pesa', status: 'pending', reconciled: false, reference: 'MPE-2024121109205566' }
    ]
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const PaymentsState = {
    statusFilter: '',
    methodFilter: '',
    
    getFilteredPayments() {
        let filtered = [...PaymentsData.payments];
        
        if (this.statusFilter) {
            filtered = filtered.filter(p => p.status === this.statusFilter);
        }
        
        if (this.methodFilter) {
            filtered = filtered.filter(p => p.method === this.methodFilter);
        }
        
        return filtered;
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const PaymentsComponents = {
    buildStatsGrid() {
        const stats = PaymentsData.stats;
        
        return `
            <section class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: 'KES ' + (stats.totalCollected / 1000000).toFixed(1) + 'M',
                    label: 'Total Collected',
                    trend: 'up',
                    trendValue: '+' + stats.collectedGrowth + '%',
                    variant: 'primary'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
                    value: stats.successful.toLocaleString(),
                    label: 'Successful',
                    variant: 'success'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7V13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.pending,
                    label: 'Pending',
                    variant: 'warning'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 9L15 15M15 9L9 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.failed,
                    label: 'Failed',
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
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                    </select>
                </div>
                <div class="filter-item">
                    <span class="filter-label">Method:</span>
                    <select class="form-select" style="width: auto; padding: 0.5rem 2rem 0.5rem 0.75rem;" id="methodFilter" onchange="handleMethodFilter(this.value)">
                        <option value="">All Methods</option>
                        <option value="M-Pesa">M-Pesa</option>
                        <option value="Card">Card</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Auto-debit">Auto-debit</option>
                    </select>
                </div>
                <button class="btn btn-secondary btn-small" style="margin-left: auto;" onclick="exportPayments()">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 2V10M3 6L7 10L11 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2 12H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    Export
                </button>
            </div>
        `;
    },
    
    buildPaymentsTable() {
        const payments = PaymentsState.getFilteredPayments();
        
        if (payments.length === 0) {
            return ComponentLibrary.EmptyState({
                icon: '<circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="2"/>',
                title: 'No payments found',
                description: 'Try adjusting your filters',
                action: '<button class="btn btn-primary" onclick="resetFilters()">Reset Filters</button>'
            });
        }
        
        const methodIcons = {
            'M-Pesa': '<path d="M3 8L8 3L13 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
            'Card': '<rect x="2" y="5" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M2 8H14" stroke="currentColor" stroke-width="1.5"/>',
            'Bank Transfer': '<path d="M2 12L8 6L14 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 8H14" stroke="currentColor" stroke-width="1.5"/>',
            'Auto-debit': '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 5V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
        };
        
        const rowsHTML = payments.map(payment => {
            const statusConfig = {
                'completed': { variant: 'success', label: 'Completed' },
                'pending': { variant: 'warning', label: 'Pending' },
                'failed': { variant: 'danger', label: 'Failed' }
            }[payment.status];
            
            return `
                <tr onclick="openPaymentDetail(${payment.id})" style="cursor: pointer;">
                    <td>
                        <div style="display: flex; align-items: center; gap: var(--space-sm);">
                            <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--color-${statusConfig.variant}-light); color: var(--color-${statusConfig.variant}); display: flex; align-items: center; justify-content: center;">
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                    ${methodIcons[payment.method] || methodIcons['M-Pesa']}
                                </svg>
                            </div>
                            <div>
                                <div style="font-weight: 600;">${payment.customer}</div>
                                <div style="font-size: 0.8125rem; color: var(--color-text-tertiary);">${payment.policy}</div>
                            </div>
                        </div>
                    </td>
                    <td><span class="amount">KES ${payment.amount.toLocaleString()}</span></td>
                    <td>
                        <div>${payment.date}</div>
                        <div style="font-size: 0.8125rem; color: var(--color-text-tertiary);">${payment.time}</div>
                    </td>
                    <td><span class="badge badge-primary">${payment.method}</span></td>
                    <td><span class="badge badge-${statusConfig.variant}">${statusConfig.label}</span></td>
                    <td>
                        ${payment.reconciled 
                            ? '<span style="color: var(--color-success); font-weight: 600;">Yes</span>' 
                            : '<span style="color: var(--color-text-tertiary);">No</span>'
                        }
                    </td>
                    <td style="font-family: Monaco, monospace; font-size: 0.8125rem; color: var(--color-text-tertiary);">${payment.reference}</td>
                </tr>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Payment Transactions',
            subtitle: `${payments.length} ${payments.length === 1 ? 'transaction' : 'transactions'}`,
            children: `
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Customer / Policy</th>
                                <th>Amount</th>
                                <th>Date / Time</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Reconciled</th>
                                <th>Reference</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHTML}</tbody>
                    </table>
                </div>
            `
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderPayments() {
    const content = `
        <div style="padding-bottom: var(--space-2xl);">
            ${ComponentLibrary.TopBar({ 
                title: 'Payments', 
                subtitle: 'Track all payment transactions',
                showSearch: false,
                showNotifications: false
            })}
            
            ${PaymentsComponents.buildStatsGrid()}
            ${PaymentsComponents.buildFiltersBar()}
            ${PaymentsComponents.buildPaymentsTable()}
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'payments',
        title: 'Payments',
        subtitle: 'Transaction tracking',
        content: content
    });
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function handleStatusFilter(value) {
    PaymentsState.statusFilter = value;
    updatePaymentsTable();
}

function handleMethodFilter(value) {
    PaymentsState.methodFilter = value;
    updatePaymentsTable();
}

function updatePaymentsTable() {
    const tableContainer = document.querySelector('.card');
    if (tableContainer) {
        const newTable = PaymentsComponents.buildPaymentsTable();
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(newTable, 'text/html');
        const newCard = newDoc.querySelector('.card');
        tableContainer.parentNode.replaceChild(newCard, tableContainer);
    }
}

function resetFilters() {
    PaymentsState.statusFilter = '';
    PaymentsState.methodFilter = '';
    
    document.getElementById('statusFilter').value = '';
    document.getElementById('methodFilter').value = '';
    
    updatePaymentsTable();
}

function exportPayments() {
    ComponentLibrary.showToast('Exporting payments...', 'success');
    console.log('Export:', PaymentsState.getFilteredPayments());
}

function openPaymentDetail(id) {
    ComponentLibrary.showToast('Payment detail view would open', 'info');
    console.log('Open payment:', id);
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderPayments();
    
    // Page fade-in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('✅ Payments page loaded - modular architecture');
});