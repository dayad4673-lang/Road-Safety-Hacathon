/**
 * RoadSoS AI - Main JavaScript File
 * General utilities and helpers
 */

// ================================================
// DOM Ready Handler
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('RoadSoS AI Application Loaded');
    
    // Initialize tooltips and popovers if using Bootstrap
    initBootstrapComponents();
    
    // Add loading animation on page transitions
    setupLoadingAnimation();
});

// ================================================
// Bootstrap Components Initialization
// ================================================
function initBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// ================================================
// Loading Animation
// ================================================
function setupLoadingAnimation() {
    const loading = document.getElementById('loadingAnimation');
    
    // Show loading on link clicks
    document.querySelectorAll('a[href^="/"]').forEach(link => {
        link.addEventListener('click', function() {
            if (!this.hasAttribute('data-bs-toggle')) {
                showLoading();
            }
        });
    });
}

function showLoading() {
    const loading = document.getElementById('loadingAnimation');
    if (loading) {
        loading.classList.add('active');
        setTimeout(() => {
            loading.classList.remove('active');
        }, 1000);
    }
}

function hideLoading() {
    const loading = document.getElementById('loadingAnimation');
    if (loading) {
        loading.classList.remove('active');
    }
}

// ================================================
// Theme Toggle
// ================================================
function toggleTheme() {
    // This is called from theme.js
    const currentTheme = localStorage.getItem('theme') || 'light';
    console.log('Current theme:', currentTheme);
}

// ================================================
// API Helper Functions
// ================================================

/**
 * Make API call with proper error handling
 */
async function apiCall(url, options = {}) {
    try {
        const defaultOptions = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        const finalOptions = { ...defaultOptions, ...options };
        
        const response = await fetch(url, finalOptions);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        return { success: true, data };
        
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * POST request helper
 */
async function postData(url, data) {
    return apiCall(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
}

/**
 * GET request helper
 */
async function getData(url) {
    return apiCall(url, { method: 'GET' });
}

// ================================================
// Notification Helpers
// ================================================

/**
 * Show success notification
 */
function showNotification(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '80px';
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
// Utility Functions
// ================================================

/**
 * Format phone number
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
}

/**
 * Validate email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number
 */
function isValidPhone(phone) {
    const phoneRegex = /^\d{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

/**
 * Get current time formatted
 */
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
}

/**
 * Get current date formatted
 */
function getCurrentDate() {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Format distance
 */
function formatDistance(km) {
    if (km < 1) {
        return `${Math.round(km * 1000)} m`;
    }
    return `${km.toFixed(1)} km`;
}

// ================================================
// Smooth Scroll
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ================================================
// Log Application Info
// ================================================
console.log('%cRoadSoS AI', 'font-size: 24px; font-weight: bold; color: #FF1744;');
console.log('%cSmart Emergency Road Assistance System', 'font-size: 14px; color: #666;');
console.log('%cVersion 1.0 | Built for Hackathon', 'font-size: 12px; color: #999;');
console.log('Project by Dayalan S - SNS College, Coimbatore - ECE 1st Year');

// ================================================
// Export functions for other scripts
// ================================================
window.RoadSoS = {
    apiCall,
    postData,
    getData,
    showNotification,
    showLoading,
    hideLoading,
    formatPhoneNumber,
    isValidEmail,
    isValidPhone,
    getCurrentTime,
    getCurrentDate,
    formatDistance,
};
