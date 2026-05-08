/**
 * RoadSoS AI - Theme Toggle Script
 * Dark/Light Mode Manager
 */

// ================================================
// Theme Initialization
// ================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    setupThemeToggle();
});

// ================================================
// Initialize Theme from LocalStorage
// ================================================
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    updateThemeButton(savedTheme);
}

// ================================================
// Apply Theme to Document
// ================================================
function applyTheme(theme) {
    const html = document.documentElement;
    
    if (theme === 'dark') {
        html.classList.add('dark-mode');
        document.body.style.backgroundColor = '#0F1419';
        document.body.style.color = '#F3F4F6';
    } else {
        html.classList.remove('dark-mode');
        document.body.style.backgroundColor = '#FFFFFF';
        document.body.style.color = '#1F2937';
    }
    
    localStorage.setItem('theme', theme);
    
    // Dispatch custom event for other scripts to listen
    const event = new CustomEvent('themeChanged', { detail: { theme } });
    document.dispatchEvent(event);
}

// ================================================
// Setup Theme Toggle Button
// ================================================
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        
        // Also allow keyboard shortcut (Ctrl+Shift+D for Dark mode)
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.shiftKey && e.code === 'KeyD') {
                toggleTheme();
            }
        });
    }
}

// ================================================
// Toggle Theme Function
// ================================================
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.classList.contains('dark-mode') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Smooth transition
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    applyTheme(newTheme);
    updateThemeButton(newTheme);
    
    // Show notification
    if (typeof RoadSoS !== 'undefined' && RoadSoS.showNotification) {
        RoadSoS.showNotification(
            `Switched to ${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} Mode`,
            'info'
        );
    }
}

// ================================================
// Update Theme Button Icon
// ================================================
function updateThemeButton(theme) {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            // Remove all icon classes
            icon.className = '';
            
            if (theme === 'dark') {
                icon.className = 'fas fa-sun';
                themeToggle.title = 'Switch to Light Mode';
            } else {
                icon.className = 'fas fa-moon';
                themeToggle.title = 'Switch to Dark Mode';
            }
            
            // Add animation
            icon.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                icon.style.transition = 'transform 0.3s ease';
                icon.style.transform = 'rotate(360deg)';
            }, 10);
        }
    }
}

// ================================================
// Detect System Theme Preference
// ================================================
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// ================================================
// Listen for System Theme Changes
// ================================================
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        const savedTheme = localStorage.getItem('theme');
        
        // Only auto-switch if user hasn't manually set a preference
        if (!savedTheme) {
            const newTheme = e.matches ? 'dark' : 'light';
            applyTheme(newTheme);
            updateThemeButton(newTheme);
        }
    });
}

// ================================================
// Smooth Transition Effects
// ================================================
function enableThemeTransitions() {
    const style = document.createElement('style');
    style.textContent = `
        html, 
        html * {
            transition: background-color 0.3s ease, 
                        color 0.3s ease, 
                        border-color 0.3s ease,
                        box-shadow 0.3s ease,
                        opacity 0.3s ease !important;
        }
    `;
    document.head.appendChild(style);
}

// Enable smooth transitions
enableThemeTransitions();

// ================================================
// Export Theme Functions
// ================================================
window.ThemeManager = {
    toggleTheme,
    applyTheme,
    getCurrentTheme: () => localStorage.getItem('theme') || 'light',
    setTheme: applyTheme,
    detectSystemTheme,
};
