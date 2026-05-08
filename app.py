"""
RoadSoS AI - Smart Emergency Road Assistance System
Flask Backend Application
Author: Dayalan S (SNS College, Coimbatore - ECE 1st Year)
"""

from flask import Flask, render_template, request, jsonify
from datetime import datetime
import json
import os

# Initialize Flask Application
app = Flask(__name__, template_folder='templates', static_folder='static')

# Configuration
app.config['SECRET_KEY'] = 'roadsos-ai-hackathon-2026'
app.config['JSON_SORT_KEYS'] = False

# Global variable to store accident reports (in-memory storage)
accident_reports = []


# ============================================
# ROUTE: Home/Landing Page
# ============================================
@app.route('/')
def home():
    """Render the landing page with hero section and features"""
    return render_template('index.html')


# ============================================
# ROUTE: Emergency Dashboard
# ============================================
@app.route('/dashboard')
def dashboard():
    """Render the emergency dashboard"""
    return render_template('dashboard.html')


# ============================================
# ROUTE: AI Safety Assistant (Chatbot)
# ============================================
@app.route('/assistant')
def assistant():
    """Render the AI safety assistant page"""
    return render_template('assistant.html')


# ============================================
# ROUTE: Accident Reporting System
# ============================================
@app.route('/report')
def report():
    """Render the accident report form"""
    return render_template('report.html')


# ============================================
# API ENDPOINT: Submit Accident Report
# ============================================
@app.route('/api/report-accident', methods=['POST'])
def submit_report():
    """
    Handle accident report submission
    Expected JSON data:
    {
        'location': string,
        'description': string,
        'emergency_type': string,
        'phone': string,
        'name': string
    }
    """
    try:
        data = request.get_json()
        
        # Validate required fields
        if not all(key in data for key in ['location', 'description', 'emergency_type']):
            return jsonify({'status': 'error', 'message': 'Missing required fields'}), 400
        
        # Create report object
        report_data = {
            'id': len(accident_reports) + 1,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'location': data.get('location', ''),
            'description': data.get('description', ''),
            'emergency_type': data.get('emergency_type', ''),
            'phone': data.get('phone', ''),
            'name': data.get('name', 'Anonymous'),
            'status': 'Reported'
        }
        
        # Store report
        accident_reports.append(report_data)
        
        # Return success response
        return jsonify({
            'status': 'success',
            'message': 'Report submitted successfully',
            'report_id': report_data['id'],
            'data': report_data
        }), 201
    
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500


# ============================================
# API ENDPOINT: Get All Reports
# ============================================
@app.route('/api/reports', methods=['GET'])
def get_reports():
    """Retrieve all submitted accident reports"""
    return jsonify({
        'status': 'success',
        'count': len(accident_reports),
        'reports': accident_reports
    }), 200


# ============================================
# API ENDPOINT: Get Mock Emergency Data
# ============================================
@app.route('/api/emergency-contacts', methods=['GET'])
def get_emergency_contacts():
    """Return mock emergency contact data"""
    location = request.args.get('location', 'Coimbatore')
    
    contacts = {
        'hospitals': [
            {
                'id': 1,
                'name': 'Emergency Care Hospital',
                'distance': '1.2 km',
                'phone': '1234-567-890',
                'address': 'Main Street, ' + location,
                'rating': 4.8
            },
            {
                'id': 2,
                'name': 'City Medical Center',
                'distance': '2.5 km',
                'phone': '9876-543-210',
                'address': 'Hospital Lane, ' + location,
                'rating': 4.6
            },
            {
                'id': 3,
                'name': 'Priority Clinic',
                'distance': '3.1 km',
                'phone': '5555-666-777',
                'address': 'Health Plaza, ' + location,
                'rating': 4.5
            }
        ],
        'police_stations': [
            {
                'id': 1,
                'name': 'Central Police Station',
                'distance': '0.8 km',
                'phone': '100',
                'address': 'Police Lane, ' + location
            },
            {
                'id': 2,
                'name': 'North Police Station',
                'distance': '2.2 km',
                'phone': '100',
                'address': 'North Avenue, ' + location
            },
            {
                'id': 3,
                'name': 'Traffic Police Unit',
                'distance': '1.5 km',
                'phone': '100',
                'address': 'Highway Station, ' + location
            }
        ],
        'ambulance_services': [
            {
                'id': 1,
                'name': 'Emergency Ambulance Service',
                'distance': '1.0 km',
                'phone': '102',
                'availability': 'Available Now',
                'response_time': '5-7 minutes'
            },
            {
                'id': 2,
                'name': 'City Ambulance Service',
                'distance': '2.0 km',
                'phone': '102',
                'availability': 'Available Now',
                'response_time': '8-10 minutes'
            }
        ]
    }
    
    return jsonify({
        'status': 'success',
        'location': location,
        'data': contacts
    }), 200


# ============================================
# API ENDPOINT: Get AI Chatbot Response
# ============================================
@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Get AI safety assistant response
    Expected JSON: {'message': string}
    """
    try:
        data = request.get_json()
        user_message = data.get('message', '').lower()
        
        # Mock AI responses (keyword-based)
        responses = {
            'accident': 'In case of an accident: 1) Check if anyone is injured 2) Call 100 for police 3) Call 102 for ambulance 4) Move to a safe location 5) Take photos for evidence. Stay safe!',
            'help': 'I can help with: road safety tips, emergency procedures, first aid basics, accident reporting, and contact information. What would you like to know?',
            'emergency': 'For emergencies: Call 100 (Police), 102 (Ambulance), 101 (Fire). Always provide your location and situation clearly.',
            'injury': 'For injuries: Keep the person calm and still. Call 102 for ambulance immediately. Apply basic first aid if trained. Do NOT move the person unnecessarily.',
            'safe driving': 'Safe driving tips: 1) Always wear seatbelt 2) Follow speed limits 3) Never use phone while driving 4) Maintain vehicle 5) Stay alert and rested.',
            'first aid': 'Basic first aid: For injuries, remember CPR steps, stop bleeding with pressure, immobilize fractures, and keep person warm until help arrives.',
            'default': 'I\'m RoadSoS AI Safety Assistant! Ask me about road safety, emergency procedures, or accident reporting. How can I help you stay safe on the road?'
        }
        
        # Find matching response
        response_text = responses['default']
        for keyword, response in responses.items():
            if keyword in user_message and keyword != 'default':
                response_text = response
                break
        
        return jsonify({
            'status': 'success',
            'user_message': data.get('message'),
            'bot_response': response_text,
            'timestamp': datetime.now().strftime('%H:%M:%S')
        }), 200
    
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500


# ============================================
# API ENDPOINT: Get Statistics Data
# ============================================
@app.route('/api/statistics', methods=['GET'])
def get_statistics():
    """Return mock accident and safety statistics"""
    stats = {
        'total_accidents': 2847,
        'accidents_today': 34,
        'lives_saved': 156,
        'emergency_response_time': 7.5,  # in minutes
        'safety_awareness_percentage': 78,
        'users_active': 5432,
        'emergency_services_nearby': 24,
        'accident_trend': [
            {'month': 'Jan', 'accidents': 245},
            {'month': 'Feb', 'accidents': 198},
            {'month': 'Mar', 'accidents': 267},
            {'month': 'Apr', 'accidents': 312},
            {'month': 'May', 'accidents': 289},
            {'month': 'Jun', 'accidents': 234}
        ]
    }
    
    return jsonify({
        'status': 'success',
        'data': stats
    }), 200


# ============================================
# ERROR HANDLERS
# ============================================
@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({'status': 'error', 'message': 'Page not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({'status': 'error', 'message': 'Internal server error'}), 500


# ============================================
# MAIN APPLICATION ENTRY POINT
# ============================================
if __name__ == '__main__':
    # Enable debug mode for development
    app.run(debug=True, host='127.0.0.1', port=5000)
    
    # Note: To run this application:
    # 1. Install Flask: pip install flask
    # 2. Run: python app.py
    # 3. Open browser and go to: http://127.0.0.1:5000/
