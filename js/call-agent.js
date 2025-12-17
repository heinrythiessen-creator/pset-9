// Horizon Trailers Call Agent - AI Assistant
class HorizonCallAgent {
    constructor() {
        this.messageCount = 0;
        this.sessionStartTime = Date.now();
        this.isTyping = false;
        this.conversationHistory = [];

        this.initializeElements();
        this.attachEventListeners();
        this.startSessionTimer();
        this.loadKnowledgeBase();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        this.sendButton = document.getElementById('sendButton');
        this.voiceButton = document.getElementById('voiceButton');
        this.clearButton = document.getElementById('clearChat');
        this.messageCountEl = document.getElementById('messageCount');
        this.sessionTimeEl = document.getElementById('sessionTime');
    }

    attachEventListeners() {
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });

        this.clearButton.addEventListener('click', () => this.clearChat());
        this.voiceButton.addEventListener('click', () => this.handleVoiceInput());

        // Quick action buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const message = e.target.dataset.message;
                this.userInput.value = message;
                this.handleSendMessage();
            });
        });
    }

    loadKnowledgeBase() {
        this.knowledgeBase = {
            trailerModels: {
                enclosed: [
                    { name: "Cargo Pro 6x12", size: "6'x12'", price: "$4,995", features: ["V-nose design", "Ramp door", "LED lighting"] },
                    { name: "Cargo Pro 7x14", size: "7'x14'", price: "$6,495", features: ["Side door", "Aluminum construction", "Premium interior"] },
                    { name: "Cargo Pro 8x16", size: "8'x16'", price: "$8,995", features: ["Extra height", "Shelving system", "Climate ready"] }
                ],
                utility: [
                    { name: "Single Axle 5x10", size: "5'x10'", price: "$1,995", features: ["Treated wood floor", "Mesh sides", "Spring loaded gate"] },
                    { name: "Tandem Axle 6x12", size: "6'x12'", price: "$2,995", features: ["Heavy duty frame", "Removable sides", "Spare tire"] }
                ],
                dump: [
                    { name: "Dump Pro 6x10", size: "6'x10'", capacity: "5,000 lbs", price: "$5,995", features: ["Hydraulic lift", "Heavy gauge steel", "Tarp kit included"] },
                    { name: "Dump Pro 7x14", size: "7'x14'", capacity: "10,000 lbs", price: "$9,995", features: ["Dual ram system", "Scissor lift", "Commercial grade"] }
                ],
                equipment: [
                    { name: "Equipment Hauler 18'", size: "18'", capacity: "10,000 lbs", price: "$7,995", features: ["Dove tail", "5' ramps", "D-rings"] },
                    { name: "Equipment Hauler 20'", size: "20'", capacity: "14,000 lbs", price: "$10,995", features: ["Gooseneck option", "Toolboxes", "LED package"] }
                ],
                carHauler: [
                    { name: "Car Hauler 18'", size: "18'", capacity: "7,000 lbs", price: "$5,995", features: ["Dovetail", "Slide-out ramps", "Tire hold downs"] },
                    { name: "Car Hauler 20'", size: "20'", capacity: "10,000 lbs", price: "$7,995", features: ["Winch plate", "Cabinet package", "Beaver tail"] }
                ]
            },

            financing: {
                available: true,
                downPayment: "10-20%",
                terms: "Up to 60 months",
                apr: "Starting at 5.99% APR",
                providers: ["Wells Fargo", "Sheffield Financial", "Synchrony"],
                sameAsCache: "Available on select models"
            },

            warranty: {
                structural: "5 years",
                components: "1 year",
                paint: "1 year",
                coverage: "Comprehensive coverage on manufacturing defects",
                nationwide: true
            },

            customization: {
                available: true,
                options: [
                    "Custom paint colors",
                    "Upgraded flooring (aluminum, rubber)",
                    "Additional tie-downs and D-rings",
                    "Interior shelving and cabinets",
                    "Upgraded lighting (LED packages)",
                    "Windows and vents",
                    "Specialty doors (barn, RV)",
                    "Toolboxes and storage",
                    "Brake systems (electric, surge)",
                    "Custom graphics and lettering"
                ],
                leadTime: "2-4 weeks for custom orders"
            },

            delivery: {
                available: true,
                coverage: "Nationwide delivery available",
                cost: "Varies by distance (typically $1.50-$3.00 per mile)",
                localFree: "Free delivery within 50 miles"
            },

            maintenance: {
                tips: [
                    "Inspect tires and maintain proper pressure (50-65 PSI)",
                    "Grease wheel bearings every 6 months or 3,000 miles",
                    "Check and tighten lug nuts regularly",
                    "Inspect brake system before each trip",
                    "Keep trailer clean to prevent rust",
                    "Store with weight off suspension when possible",
                    "Inspect lights and wiring connections",
                    "Touch up paint chips to prevent rust"
                ],
                service: "Full service department available for repairs and maintenance"
            },

            contact: {
                phone: "1-800-HORIZON",
                email: "sales@horizontrailers.com",
                hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM, Sun: Closed",
                location: "Multiple locations nationwide"
            }
        };
    }

    handleSendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.userInput.value = '';

        // Simulate typing delay
        this.showTypingIndicator();
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'agent');
        }, 1000 + Math.random() * 1000);
    }

    addMessage(content, sender) {
        this.messageCount++;
        this.messageCountEl.textContent = this.messageCount;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        if (sender === 'agent') {
            contentDiv.innerHTML = `<strong>Horizon Assistant</strong><p>${content}</p>`;
        } else {
            contentDiv.innerHTML = `<strong>You</strong><p>${content}</p>`;
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(messageDiv);

        // Scroll to bottom
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;

        // Store in conversation history
        this.conversationHistory.push({ sender, content, timestamp: Date.now() });
    }

    showTypingIndicator() {
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message agent-message';
        typingDiv.id = 'typingIndicator';

        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;

        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Greeting
        if (lowerMessage.match(/\b(hi|hello|hey|good morning|good afternoon)\b/)) {
            return "Hello! Welcome to Horizon Trailers. I'm here to help you find the perfect trailer for your needs. Are you looking for a specific type of trailer, or would you like to hear about our most popular models?";
        }

        // Trailer models and specifications
        if (lowerMessage.match(/\b(trailer|model|type|kind|what do you have|show me)\b/)) {
            return this.getTrailerModelsResponse();
        }

        // Pricing
        if (lowerMessage.match(/\b(price|cost|how much|expensive|cheap|budget)\b/)) {
            return this.getPricingResponse();
        }

        // Financing
        if (lowerMessage.match(/\b(financ|payment|loan|credit|pay|monthly)\b/)) {
            return this.getFinancingResponse();
        }

        // Custom orders
        if (lowerMessage.match(/\b(custom|modify|upgrade|change|personalize|special)\b/)) {
            return this.getCustomizationResponse();
        }

        // Enclosed cargo trailers
        if (lowerMessage.match(/\b(enclosed|cargo)\b/)) {
            return this.getEnclosedTrailersResponse();
        }

        // Utility trailers
        if (lowerMessage.match(/\b(utility|open|landscape)\b/)) {
            return this.getUtilityTrailersResponse();
        }

        // Dump trailers
        if (lowerMessage.match(/\b(dump)\b/)) {
            return this.getDumpTrailersResponse();
        }

        // Equipment trailers
        if (lowerMessage.match(/\b(equipment|heavy|construction)\b/)) {
            return this.getEquipmentTrailersResponse();
        }

        // Car haulers
        if (lowerMessage.match(/\b(car|auto|vehicle|hauler)\b/)) {
            return this.getCarHaulerResponse();
        }

        // Warranty
        if (lowerMessage.match(/\b(warranty|guarantee|coverage|protect)\b/)) {
            return this.getWarrantyResponse();
        }

        // Delivery
        if (lowerMessage.match(/\b(deliver|shipping|ship|transport)\b/)) {
            return this.getDeliveryResponse();
        }

        // Maintenance
        if (lowerMessage.match(/\b(maintenance|service|repair|fix|maintain)\b/)) {
            return this.getMaintenanceResponse();
        }

        // Contact/Appointment
        if (lowerMessage.match(/\b(contact|call|phone|appointment|visit|schedule|meet)\b/)) {
            return this.getContactResponse();
        }

        // Hours/Location
        if (lowerMessage.match(/\b(hours|open|location|where|address|time)\b/)) {
            return this.getHoursResponse();
        }

        // Thank you
        if (lowerMessage.match(/\b(thank|thanks|appreciate)\b/)) {
            return "You're very welcome! Is there anything else I can help you with today? I'm here to answer any questions about our trailers, pricing, financing, or services.";
        }

        // Default response
        return "I'd be happy to help you with that! I can provide information about:<br><ul><li>Our trailer models and specifications</li><li>Pricing and availability</li><li>Financing options</li><li>Custom trailer orders</li><li>Warranty and service</li><li>Scheduling an appointment</li></ul>What specific information are you looking for?";
    }

    getTrailerModelsResponse() {
        return `We offer a wide range of trailer types:<br><br>
        <strong>🚛 Enclosed Cargo Trailers</strong> - Perfect for secure storage and transport<br>
        <strong>🛠️ Utility Trailers</strong> - Great for landscaping and general use<br>
        <strong>⚒️ Dump Trailers</strong> - Ideal for construction and material hauling<br>
        <strong>🏗️ Equipment Trailers</strong> - Heavy-duty hauling for machinery<br>
        <strong>🚗 Car Haulers</strong> - Safe vehicle transportation<br><br>
        Which category interests you? I can provide detailed specifications and pricing for any of these.`;
    }

    getPricingResponse() {
        return `Our trailer prices vary by model and size:<br><br>
        💰 <strong>Utility Trailers:</strong> Starting at $1,995<br>
        💰 <strong>Enclosed Cargo:</strong> Starting at $4,995<br>
        💰 <strong>Dump Trailers:</strong> Starting at $5,995<br>
        💰 <strong>Car Haulers:</strong> Starting at $5,995<br>
        💰 <strong>Equipment Haulers:</strong> Starting at $7,995<br><br>
        We offer competitive pricing and frequently run special promotions! We also have financing available with terms up to 60 months. Would you like to know more about a specific model or financing options?`;
    }

    getFinancingResponse() {
        const fin = this.knowledgeBase.financing;
        return `We make owning your trailer affordable! 💳<br><br>
        <strong>Financing Details:</strong><br>
        ✓ Down payment: ${fin.downPayment}<br>
        ✓ Terms available: ${fin.terms}<br>
        ✓ Rates: ${fin.apr}<br>
        ✓ Same-as-cash options available on select models<br><br>
        <strong>Partner Lenders:</strong><br>
        ${fin.providers.map(p => `• ${p}`).join('<br>')}<br><br>
        The approval process is quick and easy! Would you like to discuss a specific trailer model to see monthly payment options?`;
    }

    getCustomizationResponse() {
        return `Yes! We specialize in custom trailer fabrication! 🔧<br><br>
        <strong>Popular Customization Options:</strong><br>
        ${this.knowledgeBase.customization.options.slice(0, 8).map(opt => `✓ ${opt}`).join('<br>')}<br>
        ...and much more!<br><br>
        <strong>Lead Time:</strong> ${this.knowledgeBase.customization.leadTime}<br><br>
        Tell me what you're looking for, and we can design the perfect trailer for your needs! Do you have a specific application in mind?`;
    }

    getEnclosedTrailersResponse() {
        const models = this.knowledgeBase.trailerModels.enclosed;
        return `Our Enclosed Cargo Trailers are built for durability and security! 🚛<br><br>
        ${models.map(m => `
            <strong>${m.name}</strong> - ${m.size}<br>
            Price: ${m.price}<br>
            Features: ${m.features.join(', ')}<br>
        `).join('<br>')}<br>
        All enclosed trailers include our standard warranty and can be customized to your needs. Which size interests you most?`;
    }

    getUtilityTrailersResponse() {
        const models = this.knowledgeBase.trailerModels.utility;
        return `Our Utility Trailers are versatile and reliable! 🛠️<br><br>
        ${models.map(m => `
            <strong>${m.name}</strong> - ${m.size}<br>
            Price: ${m.price}<br>
            Features: ${m.features.join(', ')}<br>
        `).join('<br>')}<br>
        Perfect for landscaping, contractors, or general hauling. Would you like more details on a specific model?`;
    }

    getDumpTrailersResponse() {
        const models = this.knowledgeBase.trailerModels.dump;
        return `Our Dump Trailers make unloading a breeze! ⚒️<br><br>
        ${models.map(m => `
            <strong>${m.name}</strong> - ${m.size}, ${m.capacity}<br>
            Price: ${m.price}<br>
            Features: ${m.features.join(', ')}<br>
        `).join('<br>')}<br>
        Perfect for construction, landscaping, or material delivery. Interested in learning more?`;
    }

    getEquipmentTrailersResponse() {
        const models = this.knowledgeBase.trailerModels.equipment;
        return `Our Equipment Trailers are built heavy-duty! 🏗️<br><br>
        ${models.map(m => `
            <strong>${m.name}</strong> - ${m.size}, ${m.capacity}<br>
            Price: ${m.price}<br>
            Features: ${m.features.join(', ')}<br>
        `).join('<br>')}<br>
        Ideal for hauling tractors, excavators, and other heavy equipment. Need a custom configuration?`;
    }

    getCarHaulerResponse() {
        const models = this.knowledgeBase.trailerModels.carHauler;
        return `Our Car Haulers ensure safe vehicle transport! 🚗<br><br>
        ${models.map(m => `
            <strong>${m.name}</strong> - ${m.size}, ${m.capacity}<br>
            Price: ${m.price}<br>
            Features: ${m.features.join(', ')}<br>
        `).join('<br>')}<br>
        Perfect for car collectors, dealers, or racing teams. Would you like to discuss your specific needs?`;
    }

    getWarrantyResponse() {
        const warranty = this.knowledgeBase.warranty;
        return `We stand behind our trailers with comprehensive warranty coverage! 🛡️<br><br>
        <strong>Warranty Coverage:</strong><br>
        ✓ Structural warranty: ${warranty.structural}<br>
        ✓ Components: ${warranty.components}<br>
        ✓ Paint/finish: ${warranty.paint}<br>
        ✓ Nationwide service network<br><br>
        ${warranty.coverage}<br><br>
        Your satisfaction and peace of mind are our priorities!`;
    }

    getDeliveryResponse() {
        const delivery = this.knowledgeBase.delivery;
        return `We deliver trailers across the entire country! 🚚<br><br>
        <strong>Delivery Information:</strong><br>
        ✓ ${delivery.coverage}<br>
        ✓ ${delivery.localFree}<br>
        ✓ Long distance: ${delivery.cost}<br><br>
        We'll arrange professional delivery right to your location. What's your location, and I can provide an accurate delivery quote?`;
    }

    getMaintenanceResponse() {
        return `Proper maintenance keeps your trailer running smoothly! 🔧<br><br>
        <strong>Key Maintenance Tips:</strong><br>
        ${this.knowledgeBase.maintenance.tips.slice(0, 5).map(tip => `✓ ${tip}`).join('<br>')}<br><br>
        We have a full service department for repairs and maintenance. Need to schedule service?`;
    }

    getContactResponse() {
        const contact = this.knowledgeBase.contact;
        return `I'd be happy to connect you with our team! 📞<br><br>
        <strong>Contact Information:</strong><br>
        📞 Phone: ${contact.phone}<br>
        📧 Email: ${contact.email}<br>
        🕒 Hours: ${contact.hours}<br>
        📍 ${contact.location}<br><br>
        Would you like me to help you schedule an appointment, or do you have questions I can answer right now?`;
    }

    getHoursResponse() {
        const contact = this.knowledgeBase.contact;
        return `Our business hours are designed for your convenience! 🕒<br><br>
        <strong>Hours of Operation:</strong><br>
        ${contact.hours}<br><br>
        📍 ${contact.location}<br>
        📞 Call us at ${contact.phone}<br><br>
        Feel free to visit us during these hours, or we can arrange a special appointment if needed!`;
    }

    handleVoiceInput() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Voice recognition is not supported in your browser. Please try Chrome or Edge.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        this.voiceButton.classList.add('recording');

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.userInput.value = transcript;
            this.voiceButton.classList.remove('recording');
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.voiceButton.classList.remove('recording');
            alert('Voice recognition error. Please try again.');
        };

        recognition.onend = () => {
            this.voiceButton.classList.remove('recording');
        };

        recognition.start();
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            // Keep only the welcome message
            const welcomeMessage = this.chatMessages.querySelector('.message');
            this.chatMessages.innerHTML = '';
            this.chatMessages.appendChild(welcomeMessage);
            this.conversationHistory = [];
            this.messageCount = 1;
            this.messageCountEl.textContent = '1';
        }
    }

    startSessionTimer() {
        setInterval(() => {
            const elapsed = Date.now() - this.sessionStartTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            this.sessionTimeEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
}

// Initialize the call agent when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const agent = new HorizonCallAgent();
    console.log('Horizon Trailers Call Agent initialized successfully!');
});
