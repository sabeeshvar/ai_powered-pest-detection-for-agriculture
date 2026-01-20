// ============ DASHBOARD MODULE ============

// ============ UPDATE DASHBOARD ============
function updateDashboard() {
    const user = getCurrentUser();
    if (!user) return;

    // Update welcome message
    document.getElementById('dashUserName').textContent = user.name;
    
    // Get user reports
    const userReports = getUserReports();
    
    // Update stats
    document.getElementById('totalScans').textContent = userReports.length;
    document.getElementById('pestsDetected').textContent = userReports.length;
    document.getElementById('cropsProtected').textContent = 
        [...new Set(userReports.map(r => r.crop))].length;

    // Update recent activity
    updateRecentActivity(userReports);
    
    // Update reports table
    updateReportsTable(userReports);
    
    // Update analytics
    updateAnalytics(userReports);
}

// ============ UPDATE RECENT ACTIVITY ============
function updateRecentActivity(userReports) {
    const recentActivity = document.getElementById('recentActivity');
    
    if (userReports.length > 0) {
        const recent = userReports.slice(-5).reverse();
        recentActivity.innerHTML = recent.map(r => `
            <div class="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer" onclick="viewReportDetails(${r.id})">
                <div class="w-10 h-10 ${getSeverityBgClass(r.severity)} rounded-full flex items-center justify-center">
                    <i class="fas fa-bug ${getSeverityTextClass(r.severity)}"></i>
                </div>
                <div class="flex-1">
                    <p class="font-medium text-gray-800">${r.pestName}</p>
                    <p class="text-sm text-gray-500">${r.crop} • ${formatDate(r.timestamp)}</p>
                </div>
                <span class="px-2 py-1 text-xs rounded-full ${getSeverityBadgeClass(r.severity)}">${r.severity}</span>
            </div>
        `).join('');
    } else {
        recentActivity.innerHTML = `
            <div class="text-center py-8">
                <div class="text-4xl mb-2">📷</div>
                <p class="text-gray-500">No recent activity</p>
                <button onclick="showSection('detect')" class="mt-3 px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium">
                    Start Your First Scan
                </button>
            </div>
        `;
    }
}

// ============ UPDATE REPORTS TABLE ============
function updateReportsTable(userReports) {
    const reportsTable = document.getElementById('reportsTable');
    
    if (userReports.length > 0) {
        reportsTable.innerHTML = userReports.slice().reverse().map(r => `
            <tr class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 text-sm text-gray-600">${formatDate(r.timestamp)}</td>
                <td class="px-6 py-4">
                    <div class="font-medium text-gray-800">${r.pestName}</div>
                    <div class="text-xs text-gray-500">${r.pestScientific || ''}</div>
                </td>
                <td class="px-6 py-4 text-gray-600">${r.crop}</td>
                <td class="px-6 py-4">
                    <span class="px-2 py-1 text-xs rounded-full ${getSeverityBadgeClass(r.severity)}">${r.severity}</span>
                </td>
                <td class="px-6 py-4 text-gray-600">${r.confidence}%</td>
                <td class="px-6 py-4">
                    <button onclick="viewReportDetails(${r.id})" class="text-blue-600 hover:text-blue-800 mr-2" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="downloadReportById(${r.id})" class="text-green-600 hover:text-green-800 mr-2" title="Download">
                        <i class="fas fa-download"></i>
                    </button>
                    <button onclick="deleteReportById(${r.id})" class="text-red-600 hover:text-red-800" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    } else {
        reportsTable.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                    <div class="text-4xl mb-2">📋</div>
                    <p>No reports yet</p>
                    <button onclick="showSection('detect')" class="mt-3 px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium">
                        Create Your First Report
                    </button>
                </td>
            </tr>
        `;
    }
}

// ============ UPDATE ANALYTICS ============
function updateAnalytics(userReports) {
    if (userReports.length === 0) return;
    
    // Calculate severity distribution
    const severityCounts = {
        Low: userReports.filter(r => r.severity === 'Low').length,
        Medium: userReports.filter(r => r.severity === 'Medium').length,
        High: userReports.filter(r => r.severity === 'High').length
    };
    
    const total = userReports.length;
    
    // Update severity bars
    const lowPercent = Math.round((severityCounts.Low / total) * 100) || 0;
    const mediumPercent = Math.round((severityCounts.Medium / total) * 100) || 0;
    const highPercent = Math.round((severityCounts.High / total) * 100) || 0;
    
    // Update the analytics display (if elements exist)
    const lowBar = document.querySelector('[data-severity="low"]');
    const mediumBar = document.querySelector('[data-severity="medium"]');
    const highBar = document.querySelector('[data-severity="high"]');
    
    if (lowBar) lowBar.style.width = `${lowPercent}%`;
    if (mediumBar) mediumBar.style.width = `${mediumPercent}%`;
    if (highBar) highBar.style.width = `${highPercent}%`;
}

// ============ SWITCH DASHBOARD TAB ============
function switchDashboardTab(tab) {
    // Hide all tabs
    document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.add('hidden'));
    
    // Show selected tab
    const tabEl = document.getElementById(tab + 'Tab');
    if (tabEl) {
        tabEl.classList.remove('hidden');
    }

    // Update sidebar active state
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
        link.classList.add('text-gray-600', 'hover:bg-gray-100');
    });
    
    if (event && event.target) {
        const clickedLink = event.target.closest('.sidebar-link');
        if (clickedLink) {
            clickedLink.classList.add('active');
            clickedLink.classList.remove('text-gray-600', 'hover:bg-gray-100');
        }
    }
    
    // Special handling for pest database tab
    if (tab === 'pestdb') {
        populatePestDatabase();
    }
    
    // Special handling for admin tab
    if (tab === 'admin') {
        updateAdminPanel();
    }
}

// ============ POPULATE PEST DATABASE ============
function populatePestDatabase() {
    const grid = document.getElementById('pestGrid');
    if (!grid) return;
    
    grid.innerHTML = pestDatabase.map(pest => `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
            <div class="gradient-bg p-4 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <h3 class="text-xl font-bold">${pest.name}</h3>
                        <p class="text-sm opacity-80 italic">${pest.scientific}</p>
                    </div>
                    <span class="text-3xl">${pest.image || '🐛'}</span>
                </div>
            </div>
            <div class="p-4">
                <p class="text-gray-600 text-sm mb-3">${pest.description}</p>
                <div class="mb-3">
                    <p class="text-sm font-medium text-gray-700 mb-1">Affected Crops:</p>
                    <div class="flex flex-wrap gap-1">
                        ${pest.crops.map(c => `<span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">${c}</span>`).join('')}
                    </div>
                </div>
                <div class="mb-3">
                    <p class="text-sm font-medium text-gray-700 mb-1">Severity Levels:</p>
                    <div class="flex gap-1">
                        ${pest.severity.map(s => `<span class="px-2 py-1 text-xs rounded-full ${getSeverityBadgeClass(s)}">${s}</span>`).join('')}
                    </div>
                </div>
                <button onclick="viewPestDetails(${pest.id})" class="w-full py-2 border border-green-600 text-green-600 rounded-lg text-sm font-medium hover:bg-green-50 transition">
                    <i class="fas fa-info-circle mr-1"></i>View Details & Treatment
                </button>
            </div>
        </div>
    `).join('');
}

// ============ SEARCH PEST DATABASE ============
function searchPestDatabase(query) {
    const grid = document.getElementById('pestGrid');
    if (!grid) return;
    
    const filteredPests = pestDatabase.filter(pest => 
        pest.name.toLowerCase().includes(query.toLowerCase()) ||
        pest.scientific.toLowerCase().includes(query.toLowerCase()) ||
        pest.crops.some(c => c.toLowerCase().includes(query.toLowerCase()))
    );
    
    if (filteredPests.length > 0) {
        grid.innerHTML = filteredPests.map(pest => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div class="gradient-bg p-4 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-xl font-bold">${pest.name}</h3>
                            <p class="text-sm opacity-80 italic">${pest.scientific}</p>
                        </div>
                        <span class="text-3xl">${pest.image || '🐛'}</span>
                    </div>
                </div>
                <div class="p-4">
                    <p class="text-gray-600 text-sm mb-3">${pest.description}</p>
                    <div class="mb-3">
                        <p class="text-sm font-medium text-gray-700 mb-1">Affected Crops:</p>
                        <div class="flex flex-wrap gap-1">
                            ${pest.crops.map(c => `<span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">${c}</span>`).join('')}
                        </div>
                    </div>
                    <button onclick="viewPestDetails(${pest.id})" class="w-full py-2 border border-green-600 text-green-600 rounded-lg text-sm font-medium hover:bg-green-50 transition">
                        <i class="fas fa-info-circle mr-1"></i>View Details & Treatment
                    </button>
                </div>
            </div>
        `).join('');
    } else {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <div class="text-4xl mb-2">🔍</div>
                <p class="text-gray-500">No pests found matching "${query}"</p>
            </div>
        `;
    }
}

// ============ UPDATE ADMIN PANEL ============
function updateAdminPanel() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') return;
    
    const allUsers = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
    const allReports = getAllReports();
    
    // Update admin stats
    const totalUsersEl = document.getElementById('adminTotalUsers');
    const totalScansEl = document.getElementById('adminTotalScans');
    
    if (totalUsersEl) totalUsersEl.textContent = allUsers.length;
    if (totalScansEl) totalScansEl.textContent = allReports.length;
    
    // Update users table
    updateUsersTable(allUsers);
}

// ============ UPDATE USERS TABLE ============
function updateUsersTable(users) {
    const usersTableBody = document.getElementById('usersTableBody');
    if (!usersTableBody) return;
    
    usersTableBody.innerHTML = users.map(user => `
        <tr class="hover:bg-gray-50 transition">
            <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 ${getRoleBgClass(user.role)} rounded-full flex items-center justify-center">
                        ${getAvatarByRole(user.role)}
                    </div>
                    <div>
                        <p class="font-medium">${user.name}</p>
                        <p class="text-sm text-gray-500">${user.email}</p>
                    </div>
                </div>
            </td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 ${getRoleBadgeClass(user.role)} rounded-full text-sm">${capitalizeFirst(user.role)}</span>
            </td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Active</span>
            </td>
            <td class="px-4 py-3 text-sm text-gray-500">${formatDate(user.createdAt)}</td>
            <td class="px-4 py-3">
                <button onclick="editUser(${user.id})" class="text-blue-600 hover:text-blue-800 mr-2" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteUser(${user.id})" class="text-red-600 hover:text-red-800" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// ============ VIEW REPORT DETAILS ============
function viewReportDetails(reportId) {
    const report = reports.find(r => r.id === reportId);
    if (!report) {
        showToast('Report not found', 'error');
        return;
    }
    
    const pest = pestDatabase.find(p => p.id === report.pestId);
    if (pest) {
        currentDetection = {
            pest,
            severity: report.severity,
            confidence: report.confidence,
            crop: report.crop,
            timestamp: report.timestamp
        };
        showRecommendations();
    }
}

// ============ DOWNLOAD REPORT BY ID ============
function downloadReportById(reportId) {
    const report = reports.find(r => r.id === reportId);
    if (!report) {
        showToast('Report not found', 'error');
        return;
    }
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pasumai-report-${reportId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Report downloaded!', 'success');
}

// ============ DELETE REPORT BY ID ============
function deleteReportById(reportId) {
    if (confirm('Are you sure you want to delete this report?')) {
        if (deleteReport(reportId)) {
            updateDashboard();
        }
    }
}

// ============ EDIT USER (ADMIN) ============
function editUser(userId) {
    showToast('Edit user feature - Coming soon!', 'info');
}

// ============ DELETE USER (ADMIN) ============
function deleteUser(userId) {
    const currentUserData = getCurrentUser();
    if (currentUserData && currentUserData.id === userId) {
        showToast('Cannot delete your own account', 'error');
        return;
    }
    
    if (confirm('Are you sure you want to delete this user?')) {
        const users = JSON.parse(localStorage.getItem('pasumai_users') || '[]');
        const index = users.findIndex(u => u.id === userId);
        
        if (index !== -1) {
            users.splice(index, 1);
            localStorage.setItem('pasumai_users', JSON.stringify(users));
            updateAdminPanel();
            showToast('User deleted successfully', 'success');
        }
    }
}

// ============ HELPER FUNCTIONS ============
function getSeverityBgClass(severity) {
    switch (severity) {
        case 'Low': return 'bg-green-100';
        case 'Medium': return 'bg-yellow-100';
        case 'High': return 'bg-red-100';
        default: return 'bg-gray-100';
    }
}

function getSeverityTextClass(severity) {
    switch (severity) {
        case 'Low': return 'text-green-600';
        case 'Medium': return 'text-yellow-600';
        case 'High': return 'text-red-600';
        default: return 'text-gray-600';
    }
}

function getSeverityBadgeClass(severity) {
    switch (severity) {
        case 'Low': return 'bg-green-100 text-green-800';
        case 'Medium': return 'bg-yellow-100 text-yellow-800';
        case 'High': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function getRoleBgClass(role) {
    switch (role) {
        case 'farmer': return 'bg-green-100';
        case 'expert': return 'bg-blue-100';
        case 'admin': return 'bg-purple-100';
        default: return 'bg-gray-100';
    }
}

function getRoleBadgeClass(role) {
    switch (role) {
        case 'farmer': return 'bg-green-100 text-green-800';
        case 'expert': return 'bg-blue-100 text-blue-800';
        case 'admin': return 'bg-purple-100 text-purple-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============ SEARCH EVENT LISTENER ============
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('pestSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchPestDatabase(e.target.value);
        });
    }
});