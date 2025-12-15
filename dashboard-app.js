// Dashboard Application - Modular Architecture
// This file demonstrates how to build pages using the Component Library

// ============================================================================
// DATA LAYER - In production, this would come from API calls
// ============================================================================

const DashboardData = {
    stats: {
        paidPolicies: { value: 847, trend: 'up', trendValue: '+12%', meta: 'KES 12.4M collected' },
        upcomingPayments: { value: 163, trend: 'neutral', trendValue: 'Due soon', meta: 'Next 7 days' },
        overduePayments: { value: 42, trend: 'down', trendValue: '-8%', meta: 'KES 1.8M outstanding' },
        autoReconciled: { value: 834, trend: 'neutral', trendValue: '98.5%', meta: '13 require review' }
    },
    
    recentPayments: [
        { id: 1, customer: 'Sarah Kimani', policy: 'POL-20241213-A8F2', amount: 15000, time: '2 min ago', status: 'reconciled' },
        { id: 2, customer: 'James Omondi', policy: 'POL-20241213-B3C9', amount: 8500, time: '14 min ago', status: 'reconciled' },
        { id: 3, customer: 'Mary Wanjiku', policy: 'POL-20241213-D7E1', amount: 12300, time: '28 min ago', status: 'pending' },
        { id: 4, customer: 'Peter Kariuki', policy: 'POL-20241212-F9A4', amount: 20000, time: '1 hour ago', status: 'reconciled' },
        { id: 5, customer: 'Grace Njeri', policy: 'POL-20241212-C2B8', amount: 18750, time: '2 hours ago', status: 'reconciled' }
    ],
    
    attentionRequired: [
        { id: 1, customer: 'John Mutua', reason: 'Amount mismatch', expected: 10000, received: 9500 },
        { id: 2, customer: 'Ann Cheptoo', reason: 'Duplicate transaction', policy: 'POL-20241210-X1Y2', amount: 7200 },
        { id: 3, customer: 'David Otieno', reason: 'Policy not found', transaction: 'TXN-893749283', amount: 15500 }
    ],
    
    overduePolicies: [
        { id: 1, customer: 'Elizabeth Kamau', initials: 'EK', email: 'elizabeth.k@email.com', policy: 'POL-20241115-M3N7', premium: 22500, dueDate: 'Nov 28, 2024', daysOverdue: 15, severity: 'high' },
        { id: 2, customer: 'Michael Ngugi', initials: 'MN', email: 'm.ngugi@email.com', policy: 'POL-20241120-P8Q4', premium: 18000, dueDate: 'Dec 3, 2024', daysOverdue: 10, severity: 'medium' },
        { id: 3, customer: 'Rachel Kiplagat', initials: 'RK', email: 'r.kiplagat@email.com', policy: 'POL-20241128-R7S2', premium: 12800, dueDate: 'Dec 6, 2024', daysOverdue: 7, severity: 'low' }
    ]
};

// ============================================================================
// COMPONENT BUILDERS - Create specific dashboard components
// ============================================================================

const DashboardComponents = {
    // Stats Grid Component
    buildStatsGrid() {
        const stats = DashboardData.stats;
        
        return `
            <section class="stats-grid">
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 11L12 14L22 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3.89543 5 5 5 5 5H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.paidPolicies.value,
                    label: 'Paid Policies',
                    trend: stats.paidPolicies.trend,
                    trendValue: stats.paidPolicies.trendValue,
                    variant: 'primary'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7V13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="currentColor"/>',
                    value: stats.upcomingPayments.value,
                    label: 'Upcoming Payments',
                    trend: stats.upcomingPayments.trend,
                    trendValue: stats.upcomingPayments.trendValue,
                    variant: 'warning'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 8V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 16H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
                    value: stats.overduePayments.value,
                    label: 'Overdue Payments',
                    trend: stats.overduePayments.trend,
                    trendValue: stats.overduePayments.trendValue,
                    variant: 'danger'
                })}
                ${ComponentLibrary.StatsCard({
                    icon: '<path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>',
                    value: stats.autoReconciled.value,
                    label: 'Auto-Reconciled',
                    trend: stats.autoReconciled.trend,
                    trendValue: stats.autoReconciled.trendValue,
                    variant: 'info'
                })}
            </section>
        `;
    },
    
    // Recent Payments Component
    buildRecentPayments() {
        const paymentsHTML = DashboardData.recentPayments.map(payment => {
            const statusIcon = payment.status === 'reconciled' 
                ? '<path d="M3 8L6 11L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                : '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/><path d="M8 4V8L11 11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
            
            const statusClass = payment.status === 'reconciled' ? 'reconciled' : 'pending';
            const statusText = payment.status === 'reconciled' ? 'Auto-matched' : 'Reviewing';
            
            return `
                <div class="payment-item">
                    <div class="payment-icon ${statusClass}">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">${statusIcon}</svg>
                    </div>
                    <div class="payment-details">
                        <div class="payment-customer">${payment.customer}</div>
                        <div class="payment-policy">${payment.policy}</div>
                    </div>
                    <div class="payment-meta">
                        <div class="payment-amount">KES ${payment.amount.toLocaleString()}</div>
                        <div class="payment-time">${payment.time}</div>
                    </div>
                    <div class="payment-status status-${statusClass}">${statusText}</div>
                </div>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Recent Payments',
            subtitle: 'Last 24 hours',
            actions: '<button class="btn btn-secondary btn-small">View All</button>',
            children: `<div class="payment-list">${paymentsHTML}</div>`
        });
    },
    
    // Attention Required Component
    buildAttentionRequired() {
        const attentionHTML = DashboardData.attentionRequired.map(item => {
            const detailsHTML = item.expected 
                ? `
                    <div class="detail-row">
                        <span class="detail-label">Expected:</span>
                        <span class="detail-value">KES ${item.expected.toLocaleString()}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Received:</span>
                        <span class="detail-value highlight">KES ${item.received.toLocaleString()}</span>
                    </div>
                `
                : item.policy
                ? `
                    <div class="detail-row">
                        <span class="detail-label">Policy:</span>
                        <span class="detail-value">${item.policy}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Amount:</span>
                        <span class="detail-value">KES ${item.amount.toLocaleString()}</span>
                    </div>
                `
                : `
                    <div class="detail-row">
                        <span class="detail-label">Transaction:</span>
                        <span class="detail-value">${item.transaction}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Amount:</span>
                        <span class="detail-value">KES ${item.amount.toLocaleString()}</span>
                    </div>
                `;
            
            return `
                <div class="attention-item">
                    <div class="attention-header">
                        <div class="attention-icon mismatch">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M7 2V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                <circle cx="7" cy="11" r="0.5" fill="currentColor"/>
                            </svg>
                        </div>
                        <div class="attention-info">
                            <div class="attention-customer">${item.customer}</div>
                            <div class="attention-reason">${item.reason}</div>
                        </div>
                        <button class="btn btn-ghost btn-small" onclick="reviewItem(${item.id})">Review</button>
                    </div>
                    <div class="attention-details">
                        ${detailsHTML}
                    </div>
                </div>
            `;
        }).join('');
        
        return ComponentLibrary.Card({
            title: 'Requires Attention',
            subtitle: 'Manual review needed',
            actions: '<span class="badge badge-danger">13</span>',
            children: `<div class="attention-list">${attentionHTML}</div>`
        });
    },
    
    // Overdue Policies Table Component
    buildOverdueTable() {
        const columns = [
            { key: 'customer', label: 'Customer' },
            { key: 'policy', label: 'Policy Number' },
            { key: 'premium', label: 'Premium' },
            { key: 'dueDate', label: 'Due Date' },
            { key: 'daysOverdue', label: 'Days Overdue' },
            { key: 'status', label: 'Status' }
        ];
        
        const renderRow = (row) => `
            <tr>
                <td>
                    <div class="customer-cell">
                        <div class="customer-avatar">${row.initials}</div>
                        <div>
                            <div class="customer-name">${row.customer}</div>
                            <div class="customer-email">${row.email}</div>
                        </div>
                    </div>
                </td>
                <td><span class="policy-number">${row.policy}</span></td>
                <td><span class="amount">KES ${row.premium.toLocaleString()}</span></td>
                <td>${row.dueDate}</td>
                <td><span class="overdue-days ${row.severity}">${row.daysOverdue} days</span></td>
                <td><span class="table-status overdue">Overdue</span></td>
                <td>
                    <button class="action-button" onclick="showPolicyMenu(event, ${row.id})">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="4" r="1" fill="currentColor"/>
                            <circle cx="8" cy="8" r="1" fill="currentColor"/>
                            <circle cx="8" cy="12" r="1" fill="currentColor"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
        
        const tableHTML = `
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${columns.map(col => `<th>${col.label}</th>`).join('')}
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${DashboardData.overduePolicies.map(renderRow).join('')}
                    </tbody>
                </table>
            </div>
        `;
        
        return ComponentLibrary.Card({
            title: 'Overdue Policies',
            subtitle: '42 policies • KES 1.8M outstanding',
            actions: `
                <div class="header-actions">
                    <button class="btn btn-ghost btn-small">Export</button>
                    <button class="btn btn-ghost btn-small">Send Reminders</button>
                </div>
            `,
            children: tableHTML,
            className: 'overdue-table'
        });
    }
};

// ============================================================================
// PAGE RENDERING
// ============================================================================

function renderDashboard() {
    const content = `
        ${ComponentLibrary.TopBar({ 
            title: 'Payment Tracking', 
            subtitle: 'Real-time reconciliation dashboard',
            showSearch: true,
            showNotifications: true
        })}
        
        ${DashboardComponents.buildStatsGrid()}
        
        <div class="content-grid">
            ${DashboardComponents.buildRecentPayments()}
            ${DashboardComponents.buildAttentionRequired()}
        </div>
        
        ${DashboardComponents.buildOverdueTable()}
    `;
    
    document.getElementById('root').innerHTML = PageLayout.render({
        activePage: 'dashboard',
        title: 'Payment Tracking',
        subtitle: 'Real-time reconciliation dashboard',
        content: content
    });
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function reviewItem(id) {
    console.log('Review item:', id);
    ComponentLibrary.showToast(`Opening review for item ${id}...`, 'info');
    // In production, this would open a modal with review form
}

function showPolicyMenu(event, id) {
    event.stopPropagation();
    console.log('Show menu for policy:', id);
    // In production, this would show a context menu
}

// ============================================================================
// REAL-TIME UPDATES (Simulated)
// ============================================================================

class DashboardRealtimeUpdates {
    constructor() {
        this.updateInterval = null;
    }
    
    start() {
        this.updateInterval = setInterval(() => {
            this.simulateNewPayment();
        }, 15000); // Every 15 seconds
    }
    
    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
    
    simulateNewPayment() {
        const customers = ['Alice Mwangi', 'Brian Koech', 'Catherine Njoroge'];
        const amounts = [8500, 12000, 15000, 20000];
        
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const amount = amounts[Math.floor(Math.random() * amounts.length)];
        
        // Update stats
        DashboardData.stats.paidPolicies.value++;
        
        // Show notification
        ComponentLibrary.showToast(
            `New payment: ${customer} - KES ${amount.toLocaleString()}`,
            'success'
        );
        
        // Update stats display with animation
        const statValue = document.querySelector('.stat-primary .stat-value');
        if (statValue) {
            statValue.style.transform = 'scale(1.1)';
            statValue.style.color = 'var(--color-success)';
            
            setTimeout(() => {
                statValue.textContent = DashboardData.stats.paidPolicies.value;
                setTimeout(() => {
                    statValue.style.transform = 'scale(1)';
                    statValue.style.color = '';
                }, 200);
            }, 100);
        }
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Render dashboard
    renderDashboard();
    
    // Start real-time updates
    const realtimeUpdates = new DashboardRealtimeUpdates();
    realtimeUpdates.start();
    
    // Add page fade-in animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('Dashboard loaded - fully modular architecture');
});

// ============================================================================
// EXPORT FOR PRODUCTION
// ============================================================================

// In production, you would export these for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DashboardData,
        DashboardComponents,
        renderDashboard
    };
}