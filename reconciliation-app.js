// Reconciliation Application - Payment Matching & Review

// ============================================================================
// DATA LAYER
// ============================================================================

const ReconciliationData = {
    stats: {
        autoMatched: 834,
        autoMatchRate: 98.5,
        requiresReview: 13,
        totalVariance: 45000,
        avgProcessingTime: 3.2
    },
    
    transactions: [
        { id: 1, customer: 'John Mutua', customerId: 'JM', policy: 'POL-20241210-X5Y8', expected: 10000, received: 9500, variance: -500, status: 'requires_review', reason: 'Amount mismatch', date: '2024-12-10', method: 'M-Pesa' },
        { id: 2, customer: 'Ann Cheptoo', policy: 'POL-20241210-X1Y2', expected: 7200, received: 7200, variance: 0, status: 'auto_matched', reason: 'Perfect match', date: '2024-12-10', method: 'Bank Transfer' },
        { id: 3, customer: 'David Otieno', customerId: 'DO', policy: 'Unknown', expected: 15500, received: 15500, variance: 0, status: 'requires_review', reason: 'Policy not found', date: '2024-12-11', method: 'M-Pesa' },
        { id: 4, customer: 'Sarah Kimani', policy: 'POL-20241213-A8F2', expected: 15000, received: 15000, variance: 0, status: 'auto_matched', reason: 'Perfect match', date: '2024-12-13', method: 'Auto-debit' },
        { id: 5, customer: 'Grace Wambui', customerId: 'GW', policy: 'POL-20241209-K3L9', expected: 8000, received: 8500, variance: 500, status: 'requires_review', reason: 'Overpayment', date: '2024-12-09', method: 'Card' },
        { id: 6, customer: 'Peter Kamau', policy: 'POL-20241212-F9A4', expected: 20000, received: 20000, variance: 0, status: 'auto_matched', reason: 'Perfect match', date: '2024-12-12', method: 'M-Pesa' },
        { id: 7, customer: 'Mary Njeri', customerId: 'MN', policy: 'POL-20241208-C2B8', expected: 12000, received: 11000, variance: -1000, status: 'disputed', reason: 'Partial payment dispute', date: '2024-12-08', method: 'Bank Transfer' },
        { id: 8, customer: 'James Omondi', policy: 'POL-20241213-B3C9', expected: 8500, received: 8500, variance: 0, status: 'auto_matched', reason: 'Perfect match', date: '2024-12-13', method: 'M-Pesa' }
    ]
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const ReconciliationState = {
    activeTab: 'all',
    
    getFilteredTransactions() {
        const transactions = ReconciliationData.transactions;
        
        if (this.activeTab === 'all') {
            return transactions;
        } else if (this.activeTab === 'auto_matched') {
            return transactions.filter(t => t.status === 'auto_matched');
        } else if (this.activeTab === 'requires_review') {
            return transactions.filter(t => t.status === 'requires_review');
        } else if (this.activeTab === 'disputed') {
            return transactions.filter(t => t.status === 'disputed');
        }
        
        return transactions;
    }
};

// ============================================================================
// COMPONENT BUILDERS
// ============================================================================

const ReconciliationComponents = {
    buildStatsGrid() {
        const stats = ReconciliationData.stats;
        
        return `
            <section class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>',
                    value: stats.autoMatched.toLocaleString(),
                    label: 'Auto-Matched',
                    trend: 'neutral',
                    trendValue: stats.autoMatchRate + '%',
                    variant: 'success'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 8V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="currentColor"/>',
                    value: stats.requiresReview,
                    label: 'Requires Review',
                    variant: 'warning'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
                    value: 'KES ' + (stats.totalVariance / 1000).toFixed(0) + 'K',
                    label: 'Total Variance',
                    variant: 'danger'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.avgProcessingTime + ' min',
                    label: 'Avg Processing Time',
                    variant: 'info'
                })}
            </section>
        `;
    },
    
    buildTabs() {
        const tabs = [
            { id: 'all', label: 'All', count: ReconciliationData.transactions.length },
            { id: 'auto_matched', label: 'Auto-Matched', count: ReconciliationData.transactions.filter(t => t.status === 'auto_matched').length },
            { id: 'requires_review', label: 'Requires Review', count: ReconciliationData.transactions.filter(t => t.status === 'requires_review').length },
            { id: 'disputed', label: 'Disputed', count: ReconciliationData.transactions.filter(t => t.status === 'disputed').length }
        ];
        
        return `
            <div class="tabs-container">
                <div class="tabs">
                    ${tabs.map(tab => `
                        <button class="tab ${ReconciliationState.activeTab === tab.id ? 'active' : ''}" onclick="switchTab('${tab.id}')">
                            ${tab.label}
                            <span class="tab-count">${tab.count}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    buildReconciliationTable() {
        const transactions = ReconciliationState.getFilteredTransactions();
        
        if (transactions.length === 0) {
            return ComponentLibrary.EmptyState({
                icon: '<circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="2"/><path d="M32 20V32M32 44H32.02" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                title: 'No transactions found',
                description: 'All payments have been reconciled',
                action: ''
            });
        }
        
        const rowsHTML = transactions.map(transaction => {
            const statusConfig = {
                'auto_matched': { variant: 'success', label: 'Auto-Matched', icon: '<path d="M3 8L6 11L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
                'requires_review': { variant: 'warning', label: 'Requires Review', icon: '<path d="M8 3V9M8 12H8.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
                'disputed': { variant: 'danger', label: 'Disputed', icon: '<path d="M8 3V9M8 12H8.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' }
            }[transaction.status];
            
            const varianceColor = transaction.variance < 0 ? 'var(--color-danger)' : transaction.variance > 0 ? 'var(--color-warning)' : 'var(--color-success)';
            const varianceSign = transaction.variance >= 0 ? '+' : '';
            
            return `
                <tr>
                    <td>
                        <div style="display: flex; align-items: center; gap: var(--space-sm);">
                            <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--color-${statusConfig.variant}-light); color: var(--color-${statusConfig.variant}); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    ${statusConfig.icon}
                                </svg>
                            </div>
                            <div>
                                <div style="font-weight: 600;">${transaction.customer}</div>
                                <div style="font-size: 0.8125rem; color: var(--color-text-tertiary);">${transaction.reason}</div>
                            </div>
                        </div>
                    </td>
                    <td><span class="policy-number">${transaction.policy}</span></td>
                    <td><span class="amount">KES ${transaction.expected.toLocaleString()}</span></td>
                    <td><span class="amount">KES ${transaction.received.toLocaleString()}</span></td>
                    <td><span style="font-weight: 600; color: ${varianceColor};">${varianceSign}KES ${Math.abs(transaction.variance).toLocaleString()}</span></td>
                    <td><span class="badge badge-${statusConfig.variant}">${statusConfig.label}</span></td>
                    <td>
                        ${transaction.status !== 'auto_matched' 
                            ? `<button class="btn btn-primary btn-small" onclick="openReviewModal(${transaction.id})">Review</button>`
                            : `<span style="color: var(--color-text-tertiary); font-size: 0.875rem;">—</span>`
                        }
                    </td>
                </tr>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Reconciliation Queue',
            subtitle: `${transactions.length} ${transactions.length === 1 ? 'transaction' : 'transactions'}`,
            children: `
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Customer / Issue</th>
                                <th>Policy</th>
                                <th>Expected</th>
                                <th>Received</th>
                                <th>Variance</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHTML}</tbody>
                    </table>
                </div>
            `
        });
    },
    
    buildReviewModal(transaction) {
        if (!transaction) return '';
        
        const varianceColor = transaction.variance < 0 ? 'var(--color-danger)' : transaction.variance > 0 ? 'var(--color-warning)' : 'var(--color-success)';
        
        const formHTML = `
            <div style="display: grid; gap: var(--space-lg);">
                <!-- Transaction Details -->
                <div style="padding: var(--space-lg); background: var(--color-gray-50); border-radius: var(--radius-md);">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); margin-bottom: var(--space-md);">
                        <div>
                            <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.25rem;">Customer</div>
                            <div style="font-weight: 600;">${transaction.customer}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.25rem;">Policy</div>
                            <div style="font-family: Monaco, monospace; font-weight: 600;">${transaction.policy}</div>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--space-md);">
                        <div>
                            <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.25rem;">Expected Amount</div>
                            <div style="font-weight: 600;">KES ${transaction.expected.toLocaleString()}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.25rem;">Received Amount</div>
                            <div style="font-weight: 600;">KES ${transaction.received.toLocaleString()}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.25rem;">Variance</div>
                            <div style="font-weight: 600; color: ${varianceColor};">${transaction.variance >= 0 ? '+' : ''}KES ${transaction.variance.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Issue -->
                <div>
                    <div style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-bottom: 0.5rem; font-weight: 600;">Issue Detected</div>
                    <div style="padding: var(--space-md); background: var(--color-warning-light); border-left: 3px solid var(--color-warning); border-radius: var(--radius-sm);">
                        ${transaction.reason}
                    </div>
                </div>
                
                <!-- Resolution Action -->
                <div class="form-group">
                    <label class="form-label">Resolution Action</label>
                    <select class="form-select" id="resolutionAction">
                        <option value="">Select an action...</option>
                        <option value="approve">Approve & Reconcile</option>
                        <option value="request_payment">Request Remaining Amount</option>
                        <option value="refund">Process Refund</option>
                        <option value="dispute">Mark as Disputed</option>
                        <option value="manual">Manual Review Required</option>
                    </select>
                </div>
                
                <!-- Notes -->
                <div class="form-group">
                    <label class="form-label">Notes</label>
                    <textarea class="form-textarea" id="reviewNotes" placeholder="Add any additional notes or comments about this reconciliation..."></textarea>
                </div>
            </div>
        `;
        
        return ComponentLibrary.Modal({
            id: 'reviewModal',
            title: 'Review Transaction',
            content: formHTML,
            footer: `
                <button class="btn btn-secondary" onclick="closeModal('reviewModal')">Cancel</button>
                <button class="btn btn-primary" onclick="submitReview(${transaction.id})">Submit Review</button>
            `,
            size: 'medium'
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderReconciliation() {
    const content = `
        <div style="padding-bottom: var(--space-2xl);">
            ${ComponentLibrary.TopBar({ 
                title: 'Payment Reconciliation', 
                subtitle: 'Automated matching and manual review',
                showSearch: false,
                showNotifications: false
            })}
            
            ${ReconciliationComponents.buildStatsGrid()}
            ${ReconciliationComponents.buildTabs()}
            ${ReconciliationComponents.buildReconciliationTable()}
        </div>
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'reconciliation',
        title: 'Reconciliation',
        subtitle: 'Payment matching',
        content: content
    });
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function switchTab(tabId) {
    ReconciliationState.activeTab = tabId;
    
    // Update tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.closest('.tab').classList.add('active');
    
    // Update table
    updateReconciliationTable();
}

function updateReconciliationTable() {
    const tableContainer = document.querySelector('.card');
    if (tableContainer) {
        const newTable = ReconciliationComponents.buildReconciliationTable();
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(newTable, 'text/html');
        const newCard = newDoc.querySelector('.card');
        tableContainer.parentNode.replaceChild(newCard, tableContainer);
    }
}

function openReviewModal(id) {
    const transaction = ReconciliationData.transactions.find(t => t.id === id);
    if (!transaction) return;
    
    // Add modal to page
    const existingModal = document.getElementById('reviewModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', ReconciliationComponents.buildReviewModal(transaction));
    openModal('reviewModal');
}

function submitReview(id) {
    const action = document.getElementById('resolutionAction').value;
    const notes = document.getElementById('reviewNotes').value;
    
    if (!action) {
        ComponentLibrary.showToast('Please select a resolution action', 'warning');
        return;
    }
    
    console.log('Submitting review:', { id, action, notes });
    
    // In production, make API call
    ComponentLibrary.showToast('Review submitted successfully!', 'success');
    closeModal('reviewModal');
    
    // Update the transaction status
    const transaction = ReconciliationData.transactions.find(t => t.id === id);
    if (transaction) {
        if (action === 'approve') {
            transaction.status = 'auto_matched';
            transaction.reason = 'Manually approved';
        } else if (action === 'dispute') {
            transaction.status = 'disputed';
        }
        
        // Update stats
        ReconciliationData.stats.requiresReview--;
        if (action === 'approve') {
            ReconciliationData.stats.autoMatched++;
        }
        
        // Re-render
        setTimeout(() => {
            renderReconciliation();
        }, 500);
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    renderReconciliation();
    
    // Page fade-in
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('✅ Reconciliation page loaded - modular architecture');
});