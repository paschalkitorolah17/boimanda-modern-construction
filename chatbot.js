/* ============================================
   chatbot.js - Boimanda Modern Construction
   ============================================
   TABLE OF CONTENTS
   ============================================
   1. Configuration & Constants
   2. Utility Functions
   3. Chat UI Management
   4. Message Management
   5. Response System
   6. Quote Form Handling
   7. Chatbot State Management
   8. Event Handlers
   9. Initialization
   ============================================ */

// ============================================
// 1. CONFIGURATION & CONSTANTS
// ============================================

const CHATBOT_CONFIG = {
    // WhatsApp number (replace with actual)
    whatsappNumber: '255XXXXXXXXX',
    
    // Bot responses
    responses: {
        greeting: {
            message: 'Hello 👋<br><br>Welcome to <strong>Boimanda Modern Construction</strong>.<br><br>How can we help you today?',
            quickReplies: [
                { id: 'about', label: '🏠 About Company' },
                { id: 'services', label: '🏗 Services' },
                { id: 'projects', label: '📁 Projects' },
                { id: 'quote', label: '💰 Request Quotation' },
                { id: 'contact', label: '📞 Contact Us' },
                { id: 'location', label: '📍 Office Location' },
                { id: 'whatsapp', label: '💬 WhatsApp' }
            ]
        },
        about: {
            message: '🏠 <strong>About Boimanda Modern Construction</strong><br><br>Boimanda Modern Construction is a premier construction and civil engineering company headquartered in Iringa, Tanzania. We have been delivering excellence since 2010.<br><br>🏗️ We specialize in:<br>• Building Construction<br>• Civil Engineering<br>• Road Construction<br>• Renovation & Remodeling<br>• Project Management<br>• Architectural Design<br>• Steel Structures<br>• Property Maintenance<br><br>💡 Our mission is to deliver exceptional construction solutions that exceed client expectations while contributing to Tanzania\'s sustainable development.<br><br>📍 <strong>Location:</strong> Iringa, Tanzania<br>📞 <strong>Phone:</strong> +255 XXX XXX XXX<br>✉️ <strong>Email:</strong> info@boimandaconstruction.com'
        },
        services: {
            message: '🏗 <strong>Our Services</strong><br><br>We offer comprehensive construction solutions:<br><br>🏢 <strong>Building Construction</strong><br>Residential and commercial buildings designed for durability and aesthetics.<br><br>🛣️ <strong>Civil Engineering</strong><br>Infrastructure projects including bridges, dams, and water systems.<br><br>🔨 <strong>Renovation & Remodeling</strong><br>Transform existing spaces with modern upgrades and improvements.<br><br>🛤️ <strong>Road Construction</strong><br>Quality roads and transportation infrastructure for communities.<br><br>📋 <strong>Project Management</strong><br>End-to-end project coordination and quality assurance.<br><br>✏️ <strong>Architectural Design</strong><br>Innovative designs that combine functionality with aesthetics.<br><br>🏗️ <strong>Steel Structures</strong><br>Durable steel frameworks for industrial and commercial buildings.<br><br>🔧 <strong>Property Maintenance</strong><br>Comprehensive maintenance services for commercial properties.<br><br>📞 <strong>Ready to start your project?</strong><br>Contact us today for a free consultation!'
        },
        projects: {
            message: '📁 <strong>Our Featured Projects</strong><br><br>We have successfully delivered 250+ projects across Tanzania:<br><br>🏢 <strong>Iringa Luxury Apartments</strong><br>Modern residential complex with 50 units<br><br>🏢 <strong>Iringa Business Centre</strong><br>Premium commercial office complex<br><br>🛣️ <strong>Iringa Ring Road</strong><br>15km highway connecting key areas<br><br>🏨 <strong>Iringa Grand Hotel</strong><br>Complete renovation and modernization<br><br>🏡 <strong>Green Valley Estate</strong><br>100-unit gated community<br><br>🛒 <strong>Iringa City Mall</strong><br>Modern shopping and entertainment complex<br><br>🌟 <strong>Want to see more?</strong><br>Visit our Projects section on the website!'
        },
        contact: {
            message: '📞 <strong>Contact Us</strong><br><br>We\'d love to hear from you!<br><br>📍 <strong>Office Location:</strong><br>Iringa, Tanzania<br><br>📞 <strong>Phone:</strong><br><a href="tel:+255XXXXXXXXX" style="color: #D4A017;">+255 XXX XXX XXX</a><br><br>✉️ <strong>Email:</strong><br><a href="mailto:info@boimandaconstruction.com" style="color: #D4A017;">info@boimandaconstruction.com</a><br><br>🕐 <strong>Working Hours:</strong><br>Mon - Fri: 8:00 AM - 6:00 PM<br>Sat: 9:00 AM - 2:00 PM<br><br>💬 <strong>WhatsApp:</strong><br><a href="https://wa.me/255XXXXXXXXX" target="_blank" style="color: #D4A017;">Chat with us on WhatsApp</a><br><br>📋 <strong>Or fill out our contact form</strong><br>on the website for a quick response!'
        },
        location: {
            message: '📍 <strong>Our Office Location</strong><br><br>We are located in the heart of Iringa, Tanzania.<br><br>🏢 <strong>Address:</strong><br>Iringa, Tanzania<br><br>🗺️ <strong>Directions:</strong><br>We\'re easily accessible from all parts of the city.<br><br>📞 <strong>Need directions?</strong><br>Call us at <a href="tel:+255XXXXXXXXX" style="color: #D4A017;">+255 XXX XXX XXX</a><br><br>🕐 <strong>Visit us during:</strong><br>Mon - Fri: 8:00 AM - 6:00 PM<br>Sat: 9:00 AM - 2:00 PM<br><br>🌐 <strong>Find us on Google Maps</strong><br>Check the map on our website!'
        },
        quote: {
            message: '💰 <strong>Request a Quotation</strong><br><br>Please fill in the details below and our team will get back to you within 24 hours.<br><br><em>We\'ll provide you with a detailed, competitive quote for your project.</em>'
        },
        quoteSuccess: {
            message: '✅ <strong>Thank You!</strong><br><br>Your quotation request has been submitted successfully.<br><br>📋 Our team will review your requirements and contact you shortly.<br><br>⏰ We typically respond within 24 hours.<br><br>🌟 <strong>We look forward to working with you!</strong>'
        },
        default: {
            message: '🤔 I\'m not sure I understand. Could you please rephrase your question?<br><br>Here are some things you can ask about:<br>• About our company<br>• Our services<br>• Our projects<br>• Request a quote<br>• Contact information<br>• Our location'
        },
        error: {
            message: '⚠️ <strong>Oops!</strong><br><br>Something went wrong. Please try again or contact us directly.<br><br>📞 <a href="tel:+255XXXXXXXXX" style="color: #D4A017;">Call us</a> or <a href="mailto:info@boimandaconstruction.com" style="color: #D4A017;">email us</a> for immediate assistance.'
        }
    }
};

// ============================================
// 2. UTILITY FUNCTIONS
// ============================================

/**
 * Create DOM element with attributes and content
 * @param {string} tag - HTML tag name
 * @param {Object} attributes - Element attributes
 * @param {string|Element} content - Inner content
 * @returns {Element} Created element
 */
const createElement = (tag, attributes = {}, content = '') => {
    const element = document.createElement(tag);
    
    Object.keys(attributes).forEach((key) => {
        if (key === 'className') {
            element.className = attributes[key];
        } else if (key === 'dataset') {
            Object.keys(attributes[key]).forEach((dataKey) => {
                element.dataset[dataKey] = attributes[key][dataKey];
            });
        } else {
            element.setAttribute(key, attributes[key]);
        }
    });
    
    if (content) {
        if (typeof content === 'string') {
            element.innerHTML = content;
        } else if (content instanceof Element) {
            element.appendChild(content);
        }
    }
    
    return element;
};

/**
 * Format timestamp for chat messages
 * @returns {string} Formatted time
 */
const getTimestamp = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
};

/**
 * Generate unique ID for messages
 * @returns {string} Unique ID
 */
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
const escapeHTML = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

// ============================================
// 3. CHAT UI MANAGEMENT
// ============================================

/**
 * Chat UI Manager - Handles DOM manipulation for chat interface
 */
const ChatUI = {
    /**
     * Initialize chat UI
     */
    init() {
        this.createChatElements();
        this.cacheElements();
        this.setupEventListeners();
        this.bindChatbotMethods();
    },

    /**
     * Create chat HTML elements and add to DOM
     */
    createChatElements() {
        // Chat container
        const chatContainer = createElement('div', {
            className: 'chatbot-container',
            id: 'chatbotContainer',
            role: 'dialog',
            'aria-label': 'Chat assistant',
            'aria-modal': 'true'
        });

        // Chat button
        const chatButton = createElement('button', {
            className: 'chatbot-toggle',
            id: 'chatbotToggle',
            'aria-label': 'Open chat assistant',
            'aria-expanded': 'false'
        });
        chatButton.innerHTML = '<i class="bi bi-chat-dots-fill"></i>';

        // Chat window
        const chatWindow = createElement('div', {
            className: 'chatbot-window',
            id: 'chatbotWindow'
        });

        // Chat header
        const chatHeader = createElement('div', {
            className: 'chatbot-header'
        });
        chatHeader.innerHTML = `
            <div class="chatbot-header-info">
                <div class="chatbot-avatar">
                    <i class="bi bi-building"></i>
                </div>
                <div>
                    <div class="chatbot-title">Boimanda Assistant</div>
                    <div class="chatbot-status">Online</div>
                </div>
            </div>
            <div class="chatbot-actions">
                <button class="chatbot-minimize" aria-label="Minimize chat">
                    <i class="bi bi-dash-lg"></i>
                </button>
                <button class="chatbot-close" aria-label="Close chat">
                    <i class="bi bi-x-lg"></i>
                </button>
            </div>
        `;

        // Chat body (messages area)
        const chatBody = createElement('div', {
            className: 'chatbot-body',
            id: 'chatbotBody'
        });

        // Chat footer (input area)
        const chatFooter = createElement('div', {
            className: 'chatbot-footer'
        });
        chatFooter.innerHTML = `
            <div class="chatbot-input-wrapper">
                <input type="text" 
                       class="chatbot-input" 
                       id="chatbotInput" 
                       placeholder="Type your message..."
                       aria-label="Type your message">
                <button class="chatbot-send" id="chatbotSend" aria-label="Send message">
                    <i class="bi bi-send-fill"></i>
                </button>
            </div>
            <div class="chatbot-footer-text">
                Powered by Boimanda Modern Construction
            </div>
        `;

        // Assemble chat window
        chatWindow.appendChild(chatHeader);
        chatWindow.appendChild(chatBody);
        chatWindow.appendChild(chatFooter);

        // Assemble container
        chatContainer.appendChild(chatButton);
        chatContainer.appendChild(chatWindow);

        // Add to DOM
        document.body.appendChild(chatContainer);
    },

    /**
     * Cache DOM elements for performance
     */
    cacheElements() {
        this.container = document.getElementById('chatbotContainer');
        this.toggle = document.getElementById('chatbotToggle');
        this.window = document.getElementById('chatbotWindow');
        this.body = document.getElementById('chatbotBody');
        this.input = document.getElementById('chatbotInput');
        this.sendBtn = document.getElementById('chatbotSend');
        this.minimizeBtn = this.window.querySelector('.chatbot-minimize');
        this.closeBtn = this.window.querySelector('.chatbot-close');
        this.isOpen = false;
        this.isMinimized = false;
    },

    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Toggle chat
        this.toggle.addEventListener('click', () => {
            this.toggleChat();
        });

        // Send message
        this.sendBtn.addEventListener('click', () => {
            this.handleSendMessage();
        });

        // Enter key for input
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });

        // Minimize
        this.minimizeBtn.addEventListener('click', () => {
            this.toggleMinimize();
        });

        // Close
        this.closeBtn.addEventListener('click', () => {
            this.closeChat();
        });

        // Click outside to close (optional)
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.container.contains(e.target)) {
                // Don't close on outside click - user must close manually
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeChat();
            }
        });
    },

    /**
     * Bind chatbot methods to UI
     */
    bindChatbotMethods() {
        // Reference to chatbot instance will be set during initialization
        this.chatbot = null;
    },

    /**
     * Toggle chat open/closed
     */
    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    },

    /**
     * Open chat
     */
    openChat() {
        this.isOpen = true;
        this.container.classList.add('open');
        this.toggle.setAttribute('aria-expanded', 'true');
        this.window.style.display = 'flex';
        
        // Focus input after animation
        setTimeout(() => {
            this.input.focus();
        }, 300);

        // If first time opening, show greeting
        if (!this.hasGreeted) {
            this.hasGreeted = true;
            if (this.chatbot) {
                this.chatbot.showGreeting();
            }
        }

        // Scroll to bottom
        this.scrollToBottom();
    },

    /**
     * Close chat
     */
    closeChat() {
        this.isOpen = false;
        this.container.classList.remove('open');
        this.toggle.setAttribute('aria-expanded', 'false');
        
        setTimeout(() => {
            this.window.style.display = 'none';
        }, 300);
    },

    /**
     * Toggle minimize/maximize
     */
    toggleMinimize() {
        this.isMinimized = !this.isMinimized;
        this.window.classList.toggle('minimized');
        
        const icon = this.minimizeBtn.querySelector('i');
        if (icon) {
            icon.className = this.isMinimized ? 'bi bi-plus-lg' : 'bi bi-dash-lg';
        }
        
        if (!this.isMinimized) {
            this.scrollToBottom();
            setTimeout(() => {
                this.input.focus();
            }, 300);
        }
    },

    /**
     * Scroll chat body to bottom
     */
    scrollToBottom() {
        if (this.body) {
            this.body.scrollTop = this.body.scrollHeight;
        }
    },

    /**
     * Handle sending a message
     */
    handleSendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Clear input
        this.input.value = '';

        // Add user message
        this.addMessage(message, 'user');

        // Process with chatbot
        if (this.chatbot) {
            this.chatbot.handleUserInput(message);
        }

        // Scroll to bottom
        this.scrollToBottom();
    },

    /**
     * Add a message to the chat
     * @param {string} content - Message content (HTML allowed)
     * @param {string} type - 'user' or 'bot'
     * @param {Array} quickReplies - Optional quick replies
     */
    addMessage(content, type = 'bot', quickReplies = null) {
        const messageWrapper = createElement('div', {
            className: `chatbot-message-wrapper ${type}`
        });

        const messageDiv = createElement('div', {
            className: `chatbot-message ${type}`
        });

        // Add avatar for bot
        if (type === 'bot') {
            const avatar = createElement('div', {
                className: 'chatbot-message-avatar'
            });
            avatar.innerHTML = '<i class="bi bi-building"></i>';
            messageWrapper.appendChild(avatar);
        }

        // Add content
        const contentDiv = createElement('div', {
            className: 'chatbot-message-content'
        });
        contentDiv.innerHTML = content;

        // Add timestamp
        const timestamp = createElement('span', {
            className: 'chatbot-message-time'
        });
        timestamp.textContent = getTimestamp();
        contentDiv.appendChild(timestamp);

        messageDiv.appendChild(contentDiv);
        messageWrapper.appendChild(messageDiv);

        // Add quick replies if provided
        if (quickReplies && quickReplies.length > 0) {
            const repliesContainer = createElement('div', {
                className: 'chatbot-quick-replies'
            });

            quickReplies.forEach((reply) => {
                const btn = createElement('button', {
                    className: 'quick-reply-btn',
                    'data-id': reply.id
                });
                btn.textContent = reply.label;

                btn.addEventListener('click', () => {
                    if (this.chatbot) {
                        this.chatbot.handleQuickReply(reply.id, reply.label);
                    }
                });

                repliesContainer.appendChild(btn);
            });

            messageWrapper.appendChild(repliesContainer);
        }

        this.body.appendChild(messageWrapper);
        this.scrollToBottom();

        return messageWrapper;
    },

    /**
     * Show typing indicator
     * @returns {Element} Typing indicator element
     */
    showTyping() {
        const typingWrapper = createElement('div', {
            className: 'chatbot-message-wrapper bot',
            id: 'typingIndicator'
        });

        const avatar = createElement('div', {
            className: 'chatbot-message-avatar'
        });
        avatar.innerHTML = '<i class="bi bi-building"></i>';
        typingWrapper.appendChild(avatar);

        const typingDiv = createElement('div', {
            className: 'chatbot-message bot chatbot-typing'
        });
        typingDiv.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        typingWrapper.appendChild(typingDiv);
        this.body.appendChild(typingWrapper);
        this.scrollToBottom();

        return typingWrapper;
    },

    /**
     * Remove typing indicator
     */
    removeTyping() {
        const typing = document.getElementById('typingIndicator');
        if (typing) {
            typing.remove();
        }
    },

    /**
     * Clear all messages
     */
    clearMessages() {
        this.body.innerHTML = '';
    },

    /**
     * Reset chat to initial state
     */
    reset() {
        this.clearMessages();
        this.hasGreeted = false;
        if (this.chatbot) {
            this.chatbot.showGreeting();
        }
    }
};

// ============================================
// 4. MESSAGE MANAGEMENT
// ============================================

/**
 * Message Manager - Handles message processing and formatting
 */
const MessageManager = {
    /**
     * Process message content
     * @param {string} content - Raw message content
     * @returns {string} Processed content with links
     */
    processMessage(content) {
        // Auto-link URLs
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        content = content.replace(urlRegex, (url) => {
            return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color: #D4A017;">${url}</a>`;
        });

        // Auto-link phone numbers
        const phoneRegex = /\+255[\d\s\-()]{7,14}/g;
        content = content.replace(phoneRegex, (phone) => {
            const clean = phone.replace(/\s/g, '');
            return `<a href="tel:${clean}" style="color: #D4A017;">${phone}</a>`;
        });

        // Auto-link emails
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        content = content.replace(emailRegex, (email) => {
            return `<a href="mailto:${email}" style="color: #D4A017;">${email}</a>`;
        });

        return content;
    },

    /**
     * Format a message for display
     * @param {string} content - Raw content
     * @param {string} type - 'user' or 'bot'
     * @returns {string} Formatted content
     */
    formatMessage(content, type = 'bot') {
        if (type === 'user') {
            return escapeHTML(content);
        }
        return this.processMessage(content);
    }
};

// ============================================
// 5. RESPONSE SYSTEM
// ============================================

/**
 * Response System - Handles generating responses
 */
const ResponseSystem = {
    /**
     * Get response for user input
     * @param {string} input - User input
     * @returns {Object} Response object with message and quick replies
     */
    getResponse(input) {
        const normalizedInput = input.toLowerCase().trim();

        // Check for keywords
        if (this.matches(normalizedInput, ['about', 'company', 'who are you', 'what is', 'boimanda'])) {
            return this.getAboutResponse();
        }

        if (this.matches(normalizedInput, ['service', 'services', 'offer', 'provide', 'do you', 'what services', 'construction'])) {
            return this.getServicesResponse();
        }

        if (this.matches(normalizedInput, ['project', 'projects', 'portfolio', 'work', 'built', 'building', 'completed'])) {
            return this.getProjectsResponse();
        }

        if (this.matches(normalizedInput, ['contact', 'phone', 'email', 'call', 'reach', 'message', 'contact information'])) {
            return this.getContactResponse();
        }

        if (this.matches(normalizedInput, ['location', 'address', 'where', 'find', 'office', 'directions', 'map'])) {
            return this.getLocationResponse();
        }

        if (this.matches(normalizedInput, ['quote', 'quotation', 'estimate', 'cost', 'price', 'budget', 'request quotation', 'pricing'])) {
            return this.getQuoteResponse();
        }

        if (this.matches(normalizedInput, ['whatsapp', 'wa', 'what\'s app', 'chat', 'message'])) {
            return this.getWhatsAppResponse();
        }

        if (this.matches(normalizedInput, ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'])) {
            return this.getGreetingResponse();
        }

        // Default response
        return this.getDefaultResponse();
    },

    /**
     * Check if input matches any keywords
     * @param {string} input - Normalized input
     * @param {Array} keywords - Array of keywords to match
     * @returns {boolean} True if match found
     */
    matches(input, keywords) {
        return keywords.some(keyword => input.includes(keyword));
    },

    /**
     * Get about response
     * @returns {Object} Response object
     */
    getAboutResponse() {
        return {
            message: CHATBOT_CONFIG.responses.about.message,
            quickReplies: null
        };
    },

    /**
     * Get services response
     * @returns {Object} Response object
     */
    getServicesResponse() {
        return {
            message: CHATBOT_CONFIG.responses.services.message,
            quickReplies: null
        };
    },

    /**
     * Get projects response
     * @returns {Object} Response object
     */
    getProjectsResponse() {
        return {
            message: CHATBOT_CONFIG.responses.projects.message,
            quickReplies: null
        };
    },

    /**
     * Get contact response
     * @returns {Object} Response object
     */
    getContactResponse() {
        return {
            message: CHATBOT_CONFIG.responses.contact.message,
            quickReplies: null
        };
    },

    /**
     * Get location response
     * @returns {Object} Response object
     */
    getLocationResponse() {
        return {
            message: CHATBOT_CONFIG.responses.location.message,
            quickReplies: null
        };
    },

    /**
     * Get quote response
     * @returns {Object} Response object
     */
    getQuoteResponse() {
        return {
            message: CHATBOT_CONFIG.responses.quote.message,
            quickReplies: null,
            showQuoteForm: true
        };
    },

    /**
     * Get WhatsApp response
     * @returns {Object} Response object
     */
    getWhatsAppResponse() {
        const whatsappUrl = `https://wa.me/${CHATBOT_CONFIG.whatsappNumber}`;
        return {
            message: `💬 <strong>Chat with us on WhatsApp</strong><br><br>Click the button below to start a conversation with our team.<br><br><a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-btn-chat" style="display: inline-block; background: #25D366; color: white; padding: 10px 20px; border-radius: 25px; text-decoration: none; font-weight: 600;">💬 Chat on WhatsApp</a>`,
            quickReplies: null
        };
    },

    /**
     * Get greeting response
     * @returns {Object} Response object
     */
    getGreetingResponse() {
        return {
            message: '👋 Hello! Welcome to Boimanda Modern Construction. How can I assist you today?',
            quickReplies: CHATBOT_CONFIG.responses.greeting.quickReplies
        };
    },

    /**
     * Get default response
     * @returns {Object} Response object
     */
    getDefaultResponse() {
        return {
            message: CHATBOT_CONFIG.responses.default.message,
            quickReplies: CHATBOT_CONFIG.responses.greeting.quickReplies
        };
    },

    /**
     * Get error response
     * @returns {Object} Response object
     */
    getErrorResponse() {
        return {
            message: CHATBOT_CONFIG.responses.error.message,
            quickReplies: null
        };
    },

    /**
     * Get quick reply response by ID
     * @param {string} id - Quick reply ID
     * @returns {Object} Response object
     */
    getQuickReplyResponse(id) {
        switch (id) {
            case 'about':
                return this.getAboutResponse();
            case 'services':
                return this.getServicesResponse();
            case 'projects':
                return this.getProjectsResponse();
            case 'quote':
                return this.getQuoteResponse();
            case 'contact':
                return this.getContactResponse();
            case 'location':
                return this.getLocationResponse();
            case 'whatsapp':
                return this.getWhatsAppResponse();
            default:
                return this.getDefaultResponse();
        }
    }
};

// ============================================
// 6. QUOTE FORM HANDLING
// ============================================

/**
 * Quote Form Handler - Manages the quote request form within chat
 */
const QuoteFormHandler = {
    /**
     * Create quote form HTML
     * @returns {string} Form HTML
     */
    createForm() {
        return `
            <form class="chatbot-quote-form" id="chatbotQuoteForm" novalidate>
                <div class="form-group">
                    <label for="quoteName">Full Name <span class="text-danger">*</span></label>
                    <input type="text" class="form-control" id="quoteName" placeholder="Your full name" required>
                </div>
                <div class="form-group">
                    <label for="quotePhone">Phone Number <span class="text-danger">*</span></label>
                    <input type="tel" class="form-control" id="quotePhone" placeholder="Your phone number" required>
                </div>
                <div class="form-group">
                    <label for="quoteEmail">Email Address</label>
                    <input type="email" class="form-control" id="quoteEmail" placeholder="Your email address">
                </div>
                <div class="form-group">
                    <label for="quoteService">Service Needed <span class="text-danger">*</span></label>
                    <select class="form-control" id="quoteService" required>
                        <option value="">Select a service</option>
                        <option value="building">Building Construction</option>
                        <option value="civil">Civil Engineering</option>
                        <option value="renovation">Renovation & Remodeling</option>
                        <option value="road">Road Construction</option>
                        <option value="management">Project Management</option>
                        <option value="design">Architectural Design</option>
                        <option value="steel">Steel Structures</option>
                        <option value="maintenance">Property Maintenance</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="quoteDescription">Project Description <span class="text-danger">*</span></label>
                    <textarea class="form-control" id="quoteDescription" rows="3" placeholder="Describe your project requirements" required></textarea>
                </div>
                <button type="submit" class="btn btn-primary w-100">
                    <i class="bi bi-send"></i> Submit Request
                </button>
            </form>
        `;
    },

    /**
     * Show quote form in chat
     * @param {Object} chatUI - ChatUI instance
     * @param {Object} chatbot - Chatbot instance
     */
    showForm(chatUI, chatbot) {
        const formHTML = this.createForm();
        chatUI.addMessage(formHTML, 'bot');

        // Set up form submission
        const form = document.getElementById('chatbotQuoteForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.validateForm(form)) {
                    this.submitForm(form, chatUI, chatbot);
                }
            });

            // Real-time validation feedback
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach((input) => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                input.addEventListener('input', () => {
                    if (input.classList.contains('is-invalid')) {
                        this.validateField(input);
                    }
                });
            });
        }
    },

    /**
     * Validate a single form field
     * @param {Element} field - Form field
     * @returns {boolean} True if valid
     */
    validateField(field) {
        const isValid = field.checkValidity();
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
            return true;
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            return false;
        }
    },

    /**
     * Validate entire form
     * @param {Element} form - Form element
     * @returns {boolean} True if valid
     */
    validateForm(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        let isValid = true;
        inputs.forEach((input) => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        return isValid;
    },

    /**
     * Submit form data
     * @param {Element} form - Form element
     * @param {Object} chatUI - ChatUI instance
     * @param {Object} chatbot - Chatbot instance
     */
    submitForm(form, chatUI, chatbot) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Disable button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...';

        // Simulate submission
        setTimeout(() => {
            // Show success
            chatUI.removeTyping();
            chatUI.addMessage(CHATBOT_CONFIG.responses.quoteSuccess.message, 'bot');

            // Reset form
            form.reset();
            form.querySelectorAll('.is-valid').forEach((field) => {
                field.classList.remove('is-valid');
            });

            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            // Remove form after delay
            setTimeout(() => {
                const formMessages = chatUI.body.querySelectorAll('.chatbot-message-wrapper.bot:last-child');
                // Keep success message, remove form
                const formElement = document.getElementById('chatbotQuoteForm');
                if (formElement) {
                    const wrapper = formElement.closest('.chatbot-message-wrapper');
                    if (wrapper) {
                        // Remove just the form, keep the wrapper
                        const content = wrapper.querySelector('.chatbot-message-content');
                        if (content) {
                            content.innerHTML = '✅ <strong>Quote Request Submitted</strong><br><br>Thank you! Our team will contact you shortly.';
                            const timestamp = content.querySelector('.chatbot-message-time');
                            if (timestamp) {
                                timestamp.textContent = getTimestamp();
                            }
                        }
                    }
                }
            }, 500);
        }, 1500);
    }
};

// ============================================
// 7. CHATBOT STATE MANAGEMENT
// ============================================

/**
 * Chatbot - Main chatbot class
 */
class Chatbot {
    /**
     * Initialize chatbot
     * @param {Object} chatUI - ChatUI instance
     */
    constructor(chatUI) {
        this.chatUI = chatUI;
        this.chatUI.chatbot = this;
        this.isProcessing = false;
        this.messageHistory = [];
        this.quoteFormShown = false;
    }

    /**
     * Show greeting message
     */
    showGreeting() {
        const greeting = CHATBOT_CONFIG.responses.greeting;
        this.chatUI.addMessage(greeting.message, 'bot', greeting.quickReplies);
        this.messageHistory.push({
            type: 'bot',
            content: greeting.message,
            timestamp: getTimestamp()
        });
    }

    /**
     * Handle user input
     * @param {string} input - User input
     */
    handleUserInput(input) {
        if (this.isProcessing) return;
        this.isProcessing = true;

        // Add user message to history
        this.messageHistory.push({
            type: 'user',
            content: input,
            timestamp: getTimestamp()
        });

        // Show typing indicator
        this.chatUI.showTyping();

        // Simulate processing delay
        setTimeout(() => {
            this.chatUI.removeTyping();

            // Get response
            let response;
            try {
                response = ResponseSystem.getResponse(input);
            } catch (error) {
                console.error('Error generating response:', error);
                response = ResponseSystem.getErrorResponse();
            }

            // Add bot response
            this.chatUI.addMessage(response.message, 'bot', response.quickReplies);

            // Add to history
            this.messageHistory.push({
                type: 'bot',
                content: response.message,
                timestamp: getTimestamp()
            });

            // Show quote form if requested
            if (response.showQuoteForm && !this.quoteFormShown) {
                this.quoteFormShown = true;
                setTimeout(() => {
                    QuoteFormHandler.showForm(this.chatUI, this);
                }, 500);
            }

            this.isProcessing = false;
        }, 500 + Math.random() * 500); // Random delay for natural feel
    }

    /**
     * Handle quick reply click
     * @param {string} id - Quick reply ID
     * @param {string} label - Quick reply label
     */
    handleQuickReply(id, label) {
        if (this.isProcessing) return;

        // Add user message
        this.chatUI.addMessage(label, 'user');
        this.messageHistory.push({
            type: 'user',
            content: label,
            timestamp: getTimestamp()
        });

        // Get response
        this.isProcessing = true;
        this.chatUI.showTyping();

        setTimeout(() => {
            this.chatUI.removeTyping();

            let response;
            try {
                response = ResponseSystem.getQuickReplyResponse(id);
            } catch (error) {
                console.error('Error generating response:', error);
                response = ResponseSystem.getErrorResponse();
            }

            this.chatUI.addMessage(response.message, 'bot', response.quickReplies);
            this.messageHistory.push({
                type: 'bot',
                content: response.message,
                timestamp: getTimestamp()
            });

            // Show quote form if requested
            if (response.showQuoteForm && !this.quoteFormShown) {
                this.quoteFormShown = true;
                setTimeout(() => {
                    QuoteFormHandler.showForm(this.chatUI, this);
                }, 500);
            }

            this.isProcessing = false;
        }, 400 + Math.random() * 400);
    }

    /**
     * Reset chat state
     */
    reset() {
        this.messageHistory = [];
        this.quoteFormShown = false;
        this.chatUI.reset();
    }
}

// ============================================
// 8. EVENT HANDLERS
// ============================================

/**
 * Additional event handlers for chat
 */
const setupChatEventHandlers = () => {
    // Handle window resize for responsive adjustments
    const handleResize = debounce(() => {
        const chatContainer = document.getElementById('chatbotContainer');
        if (chatContainer) {
            // Adjust position for mobile
            const isMobile = window.innerWidth < 576;
            chatContainer.style.bottom = isMobile ? '10px' : '20px';
            chatContainer.style.right = isMobile ? '10px' : '20px';
        }
    }, 250);

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call
};

// ============================================
// 9. INITIALIZATION
// ============================================

/**
 * Initialize chatbot
 */
const initChatbot = () => {
    // Check if chatbot already exists
    if (document.getElementById('chatbotContainer')) {
        return;
    }

    try {
        // Create UI
        const chatUI = Object.create(ChatUI);
        chatUI.init();

        // Create chatbot instance
        const chatbot = new Chatbot(chatUI);

        // Set up additional event handlers
        setupChatEventHandlers();

        // Log initialization
        console.log('💬 Chatbot initialized successfully');

        // Expose chatbot to window for debugging
        window.__chatbot = chatbot;

        return chatbot;
    } catch (error) {
        console.error('Failed to initialize chatbot:', error);
        // Display error but don't break the site
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
} else {
    initChatbot();
}

// ============================================
// EXPOSE PUBLIC API
// ============================================

// Expose chatbot API for external use
window.BoimandaChatbot = {
    config: CHATBOT_CONFIG,
    ResponseSystem,
    Chatbot,
    ChatUI,
    QuoteFormHandler,
    init: initChatbot,
    version: '1.0.0'
};

// ============================================
// ERROR HANDLING
// ============================================

// Catch and log any unhandled errors in chatbot context
window.addEventListener('error', (e) => {
    if (e.filename && e.filename.includes('chatbot')) {
        console.error('Chatbot Error:', e.message, e);
    }
});

// ============================================
// END OF chatbot.js
// ============================================