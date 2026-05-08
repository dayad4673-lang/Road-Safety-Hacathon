/**
 * RoadSoS AI - Accident Report Form Script
 * Form Handling and Validation
 */

// ================================================
// Initialize Report Form
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeReportForm();
    setupFormValidation();
    populateSOSData();
});

// ================================================
// Initialize Report Form
// ================================================
function initializeReportForm() {
    console.log('Accident Report Form Initialized');
    
    // Set default date/time
    const now = new Date();
    document.getElementById('reportDate').valueAsDate = now;
    
    // Add real-time validation
    setupRealTimeValidation();
}

// ================================================
// Setup Form Validation
// ================================================
function setupFormValidation() {
    const form = document.getElementById('accidentReportForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitReport(e);
        }
    });
}

// ================================================
// Real-time Validation
// ================================================
function setupRealTimeValidation() {
    // Phone number validation
    const phoneInput = document.getElementById('reportPhone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !isValidPhone(this.value)) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    }
    
    // Email validation (if added)
    const nameInput = document.getElementById('reportName');
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.length < 3) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    }
}

// ================================================
// Validate Form
// ================================================
function validateForm() {
    const form = document.getElementById('accidentReportForm');
    
    // Get form data
    const formData = new FormData(form);
    
    // Check required fields
    const requiredFields = ['reportName', 'reportPhone', 'reportLocation', 'reportDate', 'emergencyType', 'reportDescription'];
    
    for (let field of requiredFields) {
        const element = document.getElementById(field);
        if (!element || !element.value.trim()) {
            showFieldError(field, 'This field is required');
            return false;
        }
    }
    
    // Validate phone
    if (!isValidPhone(document.getElementById('reportPhone').value)) {
        showFieldError('reportPhone', 'Please enter a valid phone number');
        return false;
    }
    
    // Validate name
    const name = document.getElementById('reportName').value.trim();
    if (name.length < 3) {
        showFieldError('reportName', 'Name must be at least 3 characters');
        return false;
    }
    
    // Validate description
    const description = document.getElementById('reportDescription').value.trim();
    if (description.length < 20) {
        showFieldError('reportDescription', 'Please provide a detailed description (at least 20 characters)');
        return false;
    }
    
    // Check agreement
    if (!document.getElementById('agreeTerms').checked) {
        showNotification('Please agree to the terms', 'warning');
        return false;
    }
    
    return true;
}

// ================================================
// Show Field Error
// ================================================
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-invalid');
    
    if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('invalid-feedback')) {
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback d-block';
        feedback.textContent = message;
        field.parentNode.insertBefore(feedback, field.nextSibling);
    } else {
        field.nextElementSibling.textContent = message;
    }
}

// ================================================
// Validate Phone Number
// ================================================
function isValidPhone(phone) {
    const phoneRegex = /^\d{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ================================================
// Submit Report
// ================================================
async function submitReport(event) {
    event.preventDefault();
    
    // Show loading
    showLoading();
    
    try {
        // Collect form data
        const reportData = {
            name: document.getElementById('reportName').value,
            phone: document.getElementById('reportPhone').value,
            location: document.getElementById('reportLocation').value,
            description: document.getElementById('reportDescription').value,
            emergency_type: document.getElementById('emergencyType').value,
            date: document.getElementById('reportDate').value,
            people_injured: parseInt(document.getElementById('peopleInjured').value) || 0,
            severity: document.getElementById('severityLevel').value,
            vehicle_type: document.getElementById('vehicleType').value,
            vehicle_registration: document.getElementById('vehicleRegistration').value,
            witness_info: document.getElementById('witnessInfo').value,
            share_data: document.getElementById('shareData').checked,
        };
        
        console.log('Submitting report:', reportData);
        
        // Send to backend
        const response = await fetch('/api/report-accident', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(reportData),
        });
        
        const result = await response.json();
        
        hideLoading();
        
        if (result.status === 'success') {
            // Show success modal
            showSuccessModal(result.report_id);
            
            // Reset form
            document.getElementById('accidentReportForm').reset();
            
            // Store report ID
            sessionStorage.setItem('lastReportId', result.report_id);
            
        } else {
            showErrorModal(result.message || 'Failed to submit report');
        }
        
    } catch (error) {
        console.error('Error:', error);
        hideLoading();
        showErrorModal('An error occurred while submitting the report');
    }
}

// ================================================
// Show Success Modal
// ================================================
function showSuccessModal(reportId) {
    document.getElementById('referenceId').textContent = `#RoadSoS-${reportId}-${Date.now()}`;
    
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    // Show notification
    showNotification('Report submitted successfully!', 'success');
}

// ================================================
// Show Error Modal
// ================================================
function showErrorModal(message) {
    document.getElementById('errorMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('errorModal'));
    modal.show();
    
    // Show notification
    showNotification('Error: ' + message, 'danger');
}

// ================================================
// Populate SOS Data
// ================================================
function populateSOSData() {
    const sosData = JSON.parse(sessionStorage.getItem('lastSOS') || '{}');
    
    if (sosData.latitude && sosData.longitude) {
        document.getElementById('reportLocation').value = 
            `${sosData.latitude.toFixed(4)}, ${sosData.longitude.toFixed(4)}`;
    }
    
    // Also check for emergency report data
    const emergency = JSON.parse(sessionStorage.getItem('emergencyReport') || '{}');
    if (emergency.type === 'SOS_TRIGGERED') {
        document.getElementById('emergencyType').value = 'Emergency';
        document.getElementById('reportDescription').value += 
            ' [Triggered via SOS Button]';
    }
}

// ================================================
// Show Loading
// ================================================
function showLoading() {
    const loadingDiv = document.getElementById('loadingAnimation');
    if (loadingDiv) {
        loadingDiv.classList.add('active');
    }
}

// ================================================
// Hide Loading
// ================================================
function hideLoading() {
    const loadingDiv = document.getElementById('loadingAnimation');
    if (loadingDiv) {
        loadingDiv.classList.remove('active');
    }
}

// ================================================
// Show Notification
// ================================================
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '120px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    const typeIcon = {
        'success': '<i class="fas fa-check-circle me-2"></i>',
        'danger': '<i class="fas fa-exclamation-circle me-2"></i>',
        'warning': '<i class="fas fa-exclamation-triangle me-2"></i>',
        'info': '<i class="fas fa-info-circle me-2"></i>'
    };
    
    alertDiv.innerHTML = `
        ${typeIcon[type] || ''}
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ================================================
// Character Counter for Textarea
// ================================================
function setupCharacterCounter() {
    const textarea = document.getElementById('reportDescription');
    
    if (textarea) {
        textarea.addEventListener('input', function() {
            const count = this.value.length;
            console.log(`Characters: ${count}`);
        });
    }
}

setupCharacterCounter();

// ================================================
// Export Report Functions
// ================================================
window.Report = {
    submitReport,
    validateForm,
    showSuccessModal,
    showErrorModal,
};
