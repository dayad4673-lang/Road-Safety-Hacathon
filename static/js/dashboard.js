/**
 * RoadSoS AI - Emergency Dashboard Script
 * SOS Button and Emergency Services
 */

// ================================================
// Initialize Dashboard
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupSOSButton();
    loadEmergencyContacts();
    updateCurrentLocation();
});

// ================================================
// Dashboard Initialization
// ================================================
function initializeDashboard() {
    console.log('Emergency Dashboard Initialized');
    
    // Set default date/time
    const now = new Date();
    document.getElementById('reportDate').valueAsDate = now;
    
    // Fetch and display emergency contacts
    loadEmergencyContacts();
}

// ================================================
// SOS Button Functionality
// ================================================
function setupSOSButton() {
    const sosButton = document.getElementById('sosButton');
    let sosTimeout;
    
    if (sosButton) {
        // Button click handler
        sosButton.addEventListener('click', () => {
            triggerSOS();
        });
        
        // Long press handler (3 seconds)
        sosButton.addEventListener('mousedown', () => {
            sosTimeout = setTimeout(() => {
                triggerSOS();
                showNotification('SOS Emergency Alert Sent!', 'danger');
            }, 3000);
        });
        
        sosButton.addEventListener('mouseup', () => {
            clearTimeout(sosTimeout);
        });
        
        sosButton.addEventListener('mouseleave', () => {
            clearTimeout(sosTimeout);
        });
    }
}

// ================================================
// Trigger SOS Alert
// ================================================
function triggerSOS() {
    console.log('SOS Alert Triggered');
    
    // Get current location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                const accuracy = position.coords.accuracy;
                
                sendSOSAlert(lat, lon, accuracy);
            },
            (error) => {
                console.error('Geolocation error:', error);
                sendSOSAlert(null, null, null);
            }
        );
    } else {
        sendSOSAlert(null, null, null);
    }
}

// ================================================
// Send SOS Alert
// ================================================
function sendSOSAlert(latitude, longitude, accuracy) {
    // Create SOS data
    const sosData = {
        timestamp: new Date().toISOString(),
        latitude: latitude,
        longitude: longitude,
        accuracy: accuracy,
        user_agent: navigator.userAgent,
    };
    
    console.log('SOS Alert Data:', sosData);
    
    // Show SOS modal
    const sosModal = new bootstrap.Modal(document.getElementById('sosModal'));
    sosModal.show();
    
    // Update location in modal
    if (latitude && longitude) {
        document.getElementById('sosLocation').innerHTML = `
            <strong>${latitude.toFixed(4)}, ${longitude.toFixed(4)}</strong><br>
            <small>Accuracy: ±${accuracy.toFixed(0)}m</small>
        `;
    } else {
        document.getElementById('sosLocation').innerHTML = 'Location not available';
    }
    
    // Store in sessionStorage
    sessionStorage.setItem('lastSOS', JSON.stringify(sosData));
    
    // Play alert sound
    playAlertSound();
    
    // Send notification
    if (typeof RoadSoS !== 'undefined' && RoadSoS.showNotification) {
        RoadSoS.showNotification('Emergency services have been notified', 'danger');
    }
}

// ================================================
// Play Alert Sound
// ================================================
function playAlertSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 1000; // 1000 Hz
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// ================================================
// Current Location Display
// ================================================
function updateCurrentLocation() {
    const locationDisplay = document.getElementById('currentLocation');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                locationDisplay.innerHTML = `
                    <i class="fas fa-map-marker-alt me-2"></i>
                    <strong>${lat.toFixed(4)}, ${lon.toFixed(4)}</strong>
                `;
            },
            (error) => {
                locationDisplay.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i>Location access denied';
            }
        );
    } else {
        locationDisplay.innerHTML = '<i class="fas fa-times me-2"></i>Geolocation not supported';
    }
}

// ================================================
// Load Emergency Contacts
// ================================================
async function loadEmergencyContacts() {
    console.log('Loading emergency contacts...');
    
    try {
        // Get location
        const location = 'Coimbatore'; // Default location
        
        // Fetch emergency contacts
        const response = await fetch(`/api/emergency-contacts?location=${location}`);
        const result = await response.json();
        
        if (result.status === 'success') {
            displayHospitals(result.data.hospitals);
            displayPoliceStations(result.data.police_stations);
            displayAmbulanceServices(result.data.ambulance_services);
        }
    } catch (error) {
        console.error('Error loading contacts:', error);
        showNotification('Error loading emergency services', 'danger');
    }
}

// ================================================
// Display Hospitals
// ================================================
function displayHospitals(hospitals) {
    const container = document.getElementById('hospitalsList');
    container.innerHTML = '';
    
    hospitals.forEach(hospital => {
        const template = document.querySelector('#hospitalTemplate');
        const clone = template.content.cloneNode(true);
        
        clone.querySelector('.hospital-name').textContent = hospital.name;
        clone.querySelector('.hospital-distance').textContent = hospital.distance;
        clone.querySelector('.hospital-distance-value').textContent = hospital.distance;
        clone.querySelector('.hospital-address').textContent = hospital.address;
        clone.querySelector('.hospital-rating').textContent = hospital.rating;
        
        clone.querySelector('.hospital-call').onclick = () => callService(hospital.phone);
        clone.querySelector('.hospital-direction').onclick = () => {
            window.open(`https://maps.google.com/?q=${hospital.address}`, '_blank');
        };
        
        container.appendChild(clone);
    });
}

// ================================================
// Display Police Stations
// ================================================
function displayPoliceStations(stations) {
    const container = document.getElementById('policeList');
    container.innerHTML = '';
    
    stations.forEach(station => {
        const template = document.querySelector('#policeTemplate');
        const clone = template.content.cloneNode(true);
        
        clone.querySelector('.police-name').textContent = station.name;
        clone.querySelector('.police-distance').textContent = station.distance;
        clone.querySelector('.police-distance-value').textContent = station.distance;
        clone.querySelector('.police-address').textContent = station.address;
        
        clone.querySelector('.police-call').onclick = () => callService(station.phone);
        clone.querySelector('.police-direction').onclick = () => {
            window.open(`https://maps.google.com/?q=${station.address}`, '_blank');
        };
        
        container.appendChild(clone);
    });
}

// ================================================
// Display Ambulance Services
// ================================================
function displayAmbulanceServices(ambulances) {
    const container = document.getElementById('ambulanceList');
    container.innerHTML = '';
    
    ambulances.forEach(ambulance => {
        const template = document.querySelector('#ambulanceTemplate');
        const clone = template.content.cloneNode(true);
        
        clone.querySelector('.ambulance-name').textContent = ambulance.name;
        clone.querySelector('.ambulance-distance').textContent = ambulance.distance;
        clone.querySelector('.ambulance-response').textContent = ambulance.response_time;
        clone.querySelector('.ambulance-availability').textContent = ambulance.availability;
        
        clone.querySelector('.ambulance-call').onclick = () => callService(ambulance.phone);
        
        container.appendChild(clone);
    });
}

// ================================================
// Call Service
// ================================================
function callService(serviceNumber) {
    const telLink = `tel:${serviceNumber}`;
    
    if (confirm(`Call ${serviceNumber}?`)) {
        window.location.href = telLink;
        if (typeof RoadSoS !== 'undefined' && RoadSoS.showNotification) {
            RoadSoS.showNotification(
                `Calling ${serviceNumber}...`,
                'info'
            );
        }
    }
}

// ================================================
// Open Emergency Report
// ================================================
function openEmergencyReport() {
    const sosData = JSON.parse(sessionStorage.getItem('lastSOS') || '{}');
    
    // Store in session for report form
    sessionStorage.setItem('emergencyReport', JSON.stringify({
        type: 'SOS_TRIGGERED',
        sos_data: sosData,
        timestamp: new Date().toISOString(),
    }));
    
    // Redirect to report page
    window.location.href = '/report';
}

// ================================================
// Show Notification
// ================================================
function showNotification(message, type = 'info') {
    if (typeof RoadSoS !== 'undefined' && RoadSoS.showNotification) {
        RoadSoS.showNotification(message, type);
    }
}

// ================================================
// Refresh Contacts
// ================================================
function refreshContacts() {
    loadEmergencyContacts();
}

// ================================================
// Setup Auto-refresh
// ================================================
setInterval(() => {
    updateCurrentLocation();
}, 10000); // Update every 10 seconds

// ================================================
// Export Dashboard Functions
// ================================================
window.Dashboard = {
    triggerSOS,
    loadEmergencyContacts,
    callService,
    openEmergencyReport,
    refreshContacts,
};
