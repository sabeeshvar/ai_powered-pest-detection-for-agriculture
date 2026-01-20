// ============ PEST DETECTION MODULE ============

// State
let currentDetection = null;
let reports = [];

// ============ INITIALIZATION ============
function initDetection() {
    // Load saved reports
    const savedReports = localStorage.getItem('pasumai_reports');
    if (savedReports) {
        reports = JSON.parse(savedReports);
    }
    
    // Setup drag and drop
    setupDragDrop();
}

// ============ DRAG & DROP SETUP ============
function setupDragDrop() {
    const zone = document.getElementById('uploadZone');
    if (!zone) return;
    
    zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            processImage(file);
        } else {
            showToast('Please upload an image file', 'error');
        }
    });
}

// ============ IMAGE UPLOAD HANDLER ============
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        processImage(file);
    }
}

// ============ PROCESS IMAGE ============
function processImage(file) {
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showToast('Image size must be less than 10MB', 'error');
        return;
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
        showToast('Please upload JPG, PNG, or WEBP image', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        displayImagePreview(e.target.result);
    };
    reader.onerror = () => {
        showToast('Error reading file', 'error');
    };
    reader.readAsDataURL(file);
}

// ============ DISPLAY IMAGE PREVIEW ============
function displayImagePreview(imageSrc) {
    document.getElementById('uploadPlaceholder').classList.add('hidden');
    document.getElementById('imagePreviewContainer').classList.remove('hidden');
    document.getElementById('imagePreview').src = imageSrc;
    document.getElementById('detectBtn').disabled = false;
    
    // Reset previous results
    document.getElementById('heatmapOverlay').classList.add('hidden');
    document.getElementById('noResults').classList.remove('hidden');
    document.getElementById('detectionResults').classList.add('hidden');
}

// ============ USE SAMPLE IMAGE ============
function useSampleImage(type) {
    const imageSrc = sampleImages[type];
    if (imageSrc) {
        displayImagePreview(imageSrc);
        showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} sample loaded`, 'info');
    }
}

// ============ DETECT PEST ============
function detectPest() {
    if (!isAuthenticated()) {
        showToast('Please login to use detection', 'warning');
        showSection('login');
        return;
    }

    // Show scanning animation
    document.getElementById('scanningOverlay').classList.remove('hidden');
    document.getElementById('detectBtn').disabled = true;
    document.getElementById('detectBtn').innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Analyzing...';

    // Simulate AI processing with delay
    setTimeout(() => {
        performDetection();
    }, 3000);
}

// ============ PERFORM DETECTION (SIMULATED AI) ============
function performDetection() {
    // Hide scanning overlay
    document.getElementById('scanningOverlay').classList.add('hidden');
    
    // Show heatmap overlay
    document.getElementById('heatmapOverlay').classList.remove('hidden');
    
    // Generate random detection result (simulating AI model)
    const pest = pestDatabase[Math.floor(Math.random() * pestDatabase.length)];
    const severities = ['Low', 'Medium', 'High'];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const confidence = (Math.random() * 15 + 85).toFixed(1);
    const crop = pest.crops[Math.floor(Math.random() * pest.crops.length)];

    currentDetection = {
        pest,
        severity,
        confidence,
        crop,
        timestamp: new Date().toISOString(),
        imageData: document.getElementById('imagePreview').src
    };

    // Display results
    displayResults(currentDetection);
    
    // Save report
    saveDetectionReport(currentDetection);

    // Reset button
    document.getElementById('detectBtn').disabled = false;
    document.getElementById('detectBtn').innerHTML = '<i class="fas fa-search mr-2"></i>Detect Pest';
    
    showToast('Detection completed successfully!', 'success');
}

// ============ DISPLAY RESULTS ============
function displayResults(detection) {
    document.getElementById('noResults').classList.add('hidden');
    document.getElementById('detectionResults').classList.remove('hidden');

    // Update pest info
    document.getElementById('pestName').textContent = detection.pest.name;
    document.getElementById('pestScientific').textContent = detection.pest.scientific;
    document.getElementById('confidenceScore').textContent = detection.confidence + '%';
    document.getElementById('confidenceText').textContent = detection.confidence + '%';
    document.getElementById('affectedCrop').textContent = detection.crop;

    // Update severity
    const severityCard = document.getElementById('severityCard');
    const severityLevel = document.getElementById('severityLevel');
    severityLevel.textContent = detection.severity;
    
    // Remove previous severity classes
    severityCard.classList.remove('severity-low', 'severity-medium', 'severity-high');
    
    // Add appropriate severity class
    switch (detection.severity) {
        case 'Low':
            severityCard.classList.add('severity-low');
            break;
        case 'Medium':
            severityCard.classList.add('severity-medium');
            break;
        case 'High':
            severityCard.classList.add('severity-high');
            break;
    }

    // Animate confidence ring
    animateConfidenceRing(detection.confidence);
}

// ============ ANIMATE CONFIDENCE RING ============
function animateConfidenceRing(confidence) {
    const progressCircle = document.getElementById('progressCircle');
    const circumference = 2 * Math.PI * 56; // radius = 56
    const offset = circumference - (confidence / 100 * circumference);
    
    // Animate the stroke-dashoffset
    progressCircle.style.transition = 'stroke-dashoffset 1s ease-out';
    progressCircle.style.strokeDashoffset = offset;
}

// ============ SAVE DETECTION REPORT ============
function saveDetectionReport(detection) {
    const user = getCurrentUser();
    if (!user) return;
    
    const report = {
        id: Date.now(),
        pestId: detection.pest.id,
        pestName: detection.pest.name,
        pestScientific: detection.pest.scientific,
        severity: detection.severity,
        confidence: detection.confidence,
        crop: detection.crop,
        timestamp: detection.timestamp,
        userId: user.id,
        userName: user.name,
        status: 'completed'
    };
    
    reports.push(report);
    localStorage.setItem('pasumai_reports', JSON.stringify(reports));
}

// ============ RESET DETECTION ============
function resetDetection() {
    document.getElementById('uploadPlaceholder').classList.remove('hidden');
    document.getElementById('imagePreviewContainer').classList.add('hidden');
    document.getElementById('heatmapOverlay').classList.add('hidden');
    document.getElementById('noResults').classList.remove('hidden');
    document.getElementById('detectionResults').classList.add('hidden');
    document.getElementById('detectBtn').disabled = true;
    document.getElementById('imageInput').value = '';
    
    // Reset confidence ring
    const progressCircle = document.getElementById('progressCircle');
    if (progressCircle) {
        progressCircle.style.strokeDashoffset = 352;
    }
    
    currentDetection = null;
}

// ============ SHOW RECOMMENDATIONS ============
function showRecommendations() {
    if (!currentDetection) {
        showToast('No detection results to show', 'warning');
        return;
    }

    const modal = document.getElementById('recommendationsModal');
    modal.classList.remove('hidden');

    // Update modal header
    document.getElementById('recPestName').textContent = 
        `Treatment for ${currentDetection.pest.name} (${currentDetection.severity} Severity)`;

    // Populate organic treatments
    const organicList = document.getElementById('organicTreatments');
    organicList.innerHTML = currentDetection.pest.organic.map(t => 
        `<li class="flex items-start gap-2">
            <i class="fas fa-check-circle text-green-500 mt-1 flex-shrink-0"></i>
            <span class="text-gray-700">${t}</span>
        </li>`
    ).join('');

    // Populate chemical treatments
    const chemicalList = document.getElementById('chemicalTreatments');
    chemicalList.innerHTML = currentDetection.pest.chemical.map(t => 
        `<li class="flex items-start gap-2">
            <i class="fas fa-check-circle text-blue-500 mt-1 flex-shrink-0"></i>
            <span class="text-gray-700">${t}</span>
        </li>`
    ).join('');

    // Populate preventive measures
    const preventiveList = document.getElementById('preventiveMeasures');
    preventiveList.innerHTML = currentDetection.pest.preventive.map(t => 
        `<li class="flex items-start gap-2">
            <i class="fas fa-check-circle text-yellow-500 mt-1 flex-shrink-0"></i>
            <span class="text-gray-700">${t}</span>
        </li>`
    ).join('');

    // Weather advice based on severity
    const weatherAdvice = getWeatherAdvice(currentDetection.severity);
    document.getElementById('weatherAdvice').textContent = weatherAdvice;
}

// ============ GET WEATHER ADVICE ============
function getWeatherAdvice(severity) {
    const baseAdvice = `Current temperature: ${weatherData.temperature}°C, Humidity: ${weatherData.humidity}%. `;
    
    switch (severity) {
        case 'Low':
            return baseAdvice + 'Conditions are manageable. Apply preventive measures during early morning. Regular monitoring recommended.';
        case 'Medium':
            return baseAdvice + 'Take action within 2-3 days. Apply treatments during early morning or late evening. Avoid if rain expected within 24 hours.';
        case 'High':
            return baseAdvice + 'Immediate action required! Apply treatments as soon as possible. Consider both organic and chemical options for severe infestations.';
        default:
            return baseAdvice + 'Monitor conditions and apply treatments as needed.';
    }
}

// ============ CLOSE RECOMMENDATIONS ============
function closeRecommendations() {
    document.getElementById('recommendationsModal').classList.add('hidden');
}

// ============ SAVE REPORT ============
function saveReport() {
    if (!currentDetection) {
        showToast('No report to save', 'warning');
        return;
    }
    
    // Report is already saved during detection
    showToast('Report saved to your dashboard!', 'success');
}

// ============ SHARE REPORT ============
function shareReport() {
    if (!currentDetection) {
        showToast('No report to share', 'warning');
        return;
    }
    
    // Try Web Share API
    if (navigator.share) {
        navigator.share({
            title: 'Pasumai Pest Detection Report',
            text: `Detected: ${currentDetection.pest.name}\nSeverity: ${currentDetection.severity}\nCrop: ${currentDetection.crop}\nConfidence: ${currentDetection.confidence}%`,
            url: window.location.href
        }).then(() => {
            showToast('Report shared successfully!', 'success');
        }).catch(() => {
            copyReportToClipboard();
        });
    } else {
        copyReportToClipboard();
    }
}

// ============ COPY REPORT TO CLIPBOARD ============
function copyReportToClipboard() {
    if (!currentDetection) return;
    
    const reportText = `
Pasumai Pest Detection Report
=============================
Pest: ${currentDetection.pest.name} (${currentDetection.pest.scientific})
Crop: ${currentDetection.crop}
Severity: ${currentDetection.severity}
Confidence: ${currentDetection.confidence}%
Date: ${new Date(currentDetection.timestamp).toLocaleString()}

Organic Treatments:
${currentDetection.pest.organic.map(t => '• ' + t).join('\n')}

Chemical Treatments:
${currentDetection.pest.chemical.map(t => '• ' + t).join('\n')}

Preventive Measures:
${currentDetection.pest.preventive.map(t => '• ' + t).join('\n')}
    `.trim();
    
    navigator.clipboard.writeText(reportText).then(() => {
        showToast('Report copied to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy report', 'error');
    });
}

// ============ DOWNLOAD REPORT ============
function downloadReport() {
    if (!currentDetection) {
        showToast('No report to download', 'warning');
        return;
    }
    
    const reportData = {
        ...currentDetection,
        generatedAt: new Date().toISOString(),
        user: getCurrentUser() ? getCurrentUser().name : 'Anonymous'
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pasumai-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Report downloaded!', 'success');
}

// ============ GET USER REPORTS ============
function getUserReports() {
    const user = getCurrentUser();
    if (!user) return [];
    
    return reports.filter(r => r.userId === user.id);
}

// ============ GET ALL REPORTS (ADMIN) ============
function getAllReports() {
    return reports;
}

// ============ DELETE REPORT ============
function deleteReport(reportId) {
    const index = reports.findIndex(r => r.id === reportId);
    if (index !== -1) {
        reports.splice(index, 1);
        localStorage.setItem('pasumai_reports', JSON.stringify(reports));
        showToast('Report deleted', 'success');
        return true;
    }
    return false;
}

// ============ VIEW PEST DETAILS ============
function viewPestDetails(pestId) {
    const pest = pestDatabase.find(p => p.id === pestId);
    if (pest) {
        currentDetection = {
            pest,
            severity: 'Medium',
            confidence: 95,
            crop: pest.crops[0],
            timestamp: new Date().toISOString()
        };
        showRecommendations();
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDetection);