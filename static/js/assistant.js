/**
 * RoadSoS AI - AI Safety Assistant Script
 * Chatbot Functionality
 */

// ================================================
// Initialize Chat
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeChat();
});

// ================================================
// Initialize Chat Application
// ================================================
function initializeChat() {
    console.log('AI Safety Assistant Initialized');
    
    // Focus input field
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.focus();
    }
    
    // Scroll to bottom
    scrollToBottom();
}

// ================================================
// Send Message
// ================================================
async function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input
    chatInput.value = '';
    chatInput.focus();
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send to AI backend
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
            }),
        });
        
        const result = await response.json();
        
        // Remove typing indicator
        removeTypingIndicator();
        
        if (result.status === 'success') {
            // Simulate delay for more natural feel
            setTimeout(() => {
                addBotMessage(result.bot_response, result.timestamp);
            }, 500);
        } else {
            addBotMessage('Sorry, I encountered an error. Can you try again?', getCurrentTime());
        }
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        addBotMessage('Sorry, I\'m having trouble connecting. Please try again later.', getCurrentTime());
    }
}

// ================================================
// Add User Message to Chat
// ================================================
function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatMessages');
    const template = document.querySelector('#userMessageTemplate');
    const clone = template.content.cloneNode(true);
    
    clone.querySelector('.message-content').textContent = message;
    clone.querySelector('.message-time').textContent = getCurrentTime();
    
    messagesContainer.appendChild(clone);
    scrollToBottom();
}

// ================================================
// Add Bot Message to Chat
// ================================================
function addBotMessage(message, timestamp) {
    const messagesContainer = document.getElementById('chatMessages');
    const template = document.querySelector('#botMessageTemplate');
    const clone = template.content.cloneNode(true);
    
    const content = clone.querySelector('.message-content');
    
    // Check if message contains markdown-style formatting
    if (message.includes('\n')) {
        const lines = message.split('\n');
        content.innerHTML = '';
        
        lines.forEach(line => {
            if (line.trim()) {
                const p = document.createElement('p');
                p.textContent = line.trim();
                p.style.marginBottom = '0.5rem';
                content.appendChild(p);
            }
        });
    } else {
        content.textContent = message;
    }
    
    clone.querySelector('.message-time').textContent = timestamp;
    
    messagesContainer.appendChild(clone);
    scrollToBottom();
}

// ================================================
// Show Typing Indicator
// ================================================
function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    const template = document.querySelector('#loadingMessageTemplate');
    const clone = template.content.cloneNode(true);
    
    messagesContainer.appendChild(clone);
    scrollToBottom();
}

// ================================================
// Remove Typing Indicator
// ================================================
function removeTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingIndicators = messagesContainer.querySelectorAll('.typing-indicator');
    
    typingIndicators.forEach(indicator => {
        indicator.closest('.message').remove();
    });
}

// ================================================
// Handle Enter Key
// ================================================
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// ================================================
// Ask Predefined Question
// ================================================
function askQuestion(question) {
    const chatInput = document.getElementById('chatInput');
    chatInput.value = question;
    chatInput.focus();
    
    // Send message after a short delay
    setTimeout(() => {
        sendMessage();
    }, 100);
}

// ================================================
// Scroll to Bottom
// ================================================
function scrollToBottom() {
    const messagesContainer = document.getElementById('chatMessages');
    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 100);
}

// ================================================
// Get Current Time
// ================================================
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });
}

// ================================================
// Clear Chat History
// ================================================
function clearChatHistory() {
    const messagesContainer = document.getElementById('chatMessages');
    const messages = messagesContainer.querySelectorAll('.message');
    
    messages.forEach((msg, index) => {
        // Keep welcome message
        if (index > 0) {
            msg.remove();
        }
    });
}

// ================================================
// Export Chat Functions
// ================================================
window.Chat = {
    sendMessage,
    askQuestion,
    clearChatHistory,
};
