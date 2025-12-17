// Horizon Trailer Factory Call Agent
class CallAgent {
    constructor() {
        this.conversationHistory = [];
        this.callStartTime = new Date();
        this.customerIntents = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStatus('ready');
    }

    setupEventListeners() {
        const sendButton = document.getElementById('sendButton');
        const customerInput = document.getElementById('customerInput');
        const clearChat = document.getElementById('clearChat');
        const voiceButton = document.getElementById('voiceButton');
        const speakButton = document.getElementById('speakButton');
        const exportLog = document.getElementById('exportLog');
        const quickActions = document.querySelectorAll('.quick-action');

        sendButton.addEventListener('click', () => this.handleSendMessage());
        customerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });

        clearChat.addEventListener('click', () => this.clearChat());
        voiceButton.addEventListener('click', () => this.startVoiceInput());
        speakButton.addEventListener('click', () => this.speakLastResponse());
        exportLog.addEventListener('click', () => this.exportCallLog());

        quickActions.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const query = e.target.dataset.query;
                customerInput.value = query;
                this.handleSendMessage();
            });
        });
    }

    handleSendMessage() {
        const input = document.getElementById('customerInput');
        const message = input.value.trim();

        if (!message) return;

        this.addMessage('customer', message);
        input.value = '';

        this.updateStatus('processing');

        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage('agent', response);
            this.updateStatus('ready');
            this.updateCallSummary();
        }, 1000);
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Extract intent
        const intent = this.detectIntent(lowerMessage);
        this.customerIntents.push(intent);

        // Knowledge base responses
        const knowledgeBase = this.getKnowledgeBase();

        // Product inquiries
        if (lowerMessage.includes('model') || lowerMessage.includes('what do you have') || lowerMessage.includes('types of trailer')) {
            return knowledgeBase.products;
        }

        // Pricing
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
            if (lowerMessage.includes('cargo master') || lowerMessage.includes('6x12')) {
                return "The Cargo Master 6x12 is our most popular entry-level trailer, priced at $3,299. It features a 3,000 lb GVWR, rear ramp door, side door, and LED lights. Would you like to know about any upgrades or additional features?";
            }
            if (lowerMessage.includes('utility pro') || lowerMessage.includes('7x14')) {
                return "The Utility Pro 7x14 is priced at $4,599. It includes 5,000 lb GVWR, heavy-duty ramp, interior tie-downs, and weather-sealed doors. This is excellent for contractors and small businesses. Would you like to discuss financing options?";
            }
            return knowledgeBase.pricing;
        }

        // Quote requests
        if (lowerMessage.includes('quote') || lowerMessage.includes('custom')) {
            return knowledgeBase.quote;
        }

        // Warranty
        if (lowerMessage.includes('warrant') || lowerMessage.includes('guarantee')) {
            return knowledgeBase.warranty;
        }

        // Financing
        if (lowerMessage.includes('financ') || lowerMessage.includes('payment plan') || lowerMessage.includes('monthly payment')) {
            return knowledgeBase.financing;
        }

        // Specifications
        if (lowerMessage.includes('spec') || lowerMessage.includes('dimension') || lowerMessage.includes('weight') || lowerMessage.includes('capacity')) {
            return knowledgeBase.specifications;
        }

        // Delivery
        if (lowerMessage.includes('deliver') || lowerMessage.includes('ship')) {
            return knowledgeBase.delivery;
        }

        // Parts and service
        if (lowerMessage.includes('part') || lowerMessage.includes('repair') || lowerMessage.includes('service') || lowerMessage.includes('maintenance')) {
            return knowledgeBase.service;
        }

        // Appointment
        if (lowerMessage.includes('appointment') || lowerMessage.includes('schedule') || lowerMessage.includes('visit') || lowerMessage.includes('come in')) {
            return knowledgeBase.appointment;
        }

        // Hours
        if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('close') || lowerMessage.includes('when')) {
            return "We're open Monday through Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 4:00 PM. We're closed on Sundays. Would you like to schedule an appointment during these hours?";
        }

        // Contact
        if (lowerMessage.includes('call') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('contact')) {
            return "You can reach us at (555) 123-4567 or email us at info@horizontrailers.com. Our address is 123 Industrial Park Dr, Your City, ST 12345. We're also happy to help you right here! What can I assist you with?";
        }

        // Positive responses
        if (lowerMessage.includes('yes') || lowerMessage.includes('sure') || lowerMessage.includes('okay') || lowerMessage.includes('sounds good')) {
            return "Great! I'll need a few details to better assist you. Could you tell me more about what you're looking for - what will you be using the trailer for, and what size are you considering?";
        }

        // Negative responses
        if (lowerMessage.includes('no') || lowerMessage.includes('not interested')) {
            return "No problem! Is there anything else I can help you with today? I'm here to answer any questions about our trailers, services, or company.";
        }

        // Thank you
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return "You're very welcome! Is there anything else I can help you with regarding our trailers or services? I'm here to ensure you find exactly what you need.";
        }

        // Goodbye
        if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('that\'s all')) {
            return "Thank you for contacting Horizon Trailer Factory! If you have any other questions, feel free to call us at (555) 123-4567. Have a great day!";
        }

        // Default response
        return "I'd be happy to help you with that! At Horizon Trailer Factory, we specialize in quality cargo, utility, equipment, and custom trailers. Could you tell me more specifically what you're looking for? Are you interested in pricing, specifications, or would you like to schedule a visit to see our trailers in person?";
    }

    detectIntent(message) {
        if (message.includes('price') || message.includes('cost')) return 'pricing';
        if (message.includes('quote')) return 'quote_request';
        if (message.includes('spec')) return 'specifications';
        if (message.includes('warrant')) return 'warranty';
        if (message.includes('financ')) return 'financing';
        if (message.includes('deliver')) return 'delivery';
        if (message.includes('appointment') || message.includes('schedule')) return 'appointment';
        if (message.includes('part') || message.includes('service')) return 'service';
        return 'general_inquiry';
    }

    getKnowledgeBase() {
        return {
            products: "We offer a complete range of trailers:\n\n" +
                "🚚 CARGO TRAILERS:\n" +
                "- Cargo Master 6x12 ($3,299) - Perfect for small moves and storage\n" +
                "- Cargo Pro 7x14 ($4,899) - Mid-size with extra headroom\n" +
                "- Cargo Elite 8.5x20 ($7,999) - Commercial grade\n\n" +
                "🛠 UTILITY TRAILERS:\n" +
                "- Utility Pro 7x14 ($4,599) - Contractor favorite\n" +
                "- Equipment Hauler 8x20 ($6,899) - Heavy equipment rated\n\n" +
                "🚗 SPECIALTY TRAILERS:\n" +
                "- Flatbed 8.5x24 ($7,499) - Open deck design\n" +
                "- Enclosed Car 8.5x24 ($9,999) - Vehicle transport\n\n" +
                "All trailers come with LED lighting, DOT compliance, and our 2-year warranty. Which type interests you?",

            pricing: "Our trailer prices range from $3,299 to $9,999 for standard models. Pricing includes:\n" +
                "✓ Full LED lighting package\n" +
                "✓ DOT safety compliance\n" +
                "✓ 2-year structural warranty\n" +
                "✓ Lifetime technical support\n\n" +
                "We offer:\n" +
                "- Cash discounts (5%)\n" +
                "- Financing from $89/month (OAC)\n" +
                "- Fleet discounts for 3+ trailers\n" +
                "- Trade-in evaluations\n\n" +
                "Which specific model would you like pricing on?",

            quote: "I'd be happy to prepare a custom quote for you! To provide an accurate quote, I'll need:\n\n" +
                "1. Trailer type (cargo, utility, flatbed, etc.)\n" +
                "2. Size requirements (length x width)\n" +
                "3. Weight capacity needed (GVWR)\n" +
                "4. Special features (ramps, shelving, windows, etc.)\n" +
                "5. Intended use\n\n" +
                "You can provide these details now, or I can schedule a call with our sales team at (555) 123-4567. They typically follow up within 24 hours with detailed quotes. What works best for you?",

            warranty: "All Horizon trailers include our comprehensive warranty:\n\n" +
                "🛡 2-YEAR STRUCTURAL WARRANTY:\n" +
                "- Frame and chassis\n" +
                "- Axles and suspension\n" +
                "- Welds and construction\n\n" +
                "📋 1-YEAR COMPONENT WARRANTY:\n" +
                "- Doors and latches\n" +
                "- Lighting system\n" +
                "- Electrical components\n\n" +
                "🔧 LIFETIME SUPPORT:\n" +
                "- Technical assistance\n" +
                "- Parts availability\n" +
                "- Service referrals\n\n" +
                "Extended warranties available up to 5 years. Normal wear items and accidents not covered. Would you like details on extended coverage?",

            financing: "We make trailer ownership affordable with flexible financing:\n\n" +
                "💳 FINANCING OPTIONS:\n" +
                "- Rates from 6.99% APR (OAC)\n" +
                "- Terms: 12-84 months\n" +
                "- Minimum down: 10%\n" +
                "- Same-day approval available\n\n" +
                "📊 EXAMPLE PAYMENTS:\n" +
                "- $3,299 trailer: $89/month (36 mo)\n" +
                "- $4,599 trailer: $124/month (36 mo)\n" +
                "- $6,899 trailer: $186/month (36 mo)\n\n" +
                "Pre-qualification takes just 5 minutes with no impact to your credit score. Would you like to start an application?",

            specifications: "I can provide detailed specifications for any model. Our trailers feature:\n\n" +
                "🔧 CONSTRUCTION:\n" +
                "- 16 gauge steel tube frame\n" +
                "- 3/4\" plywood decking\n" +
                "- Seamless aluminum or steel skin\n" +
                "- Reinforced corners and joints\n\n" +
                "⚙️ STANDARD FEATURES:\n" +
                "- LED lighting (DOT approved)\n" +
                "- Electric brakes (on applicable models)\n" +
                "- Radial tires with spare\n" +
                "- Stone guard front\n" +
                "- Multiple tie-down points\n\n" +
                "Which specific model would you like detailed specs for?",

            delivery: "We offer convenient delivery options:\n\n" +
                "🚚 DELIVERY SERVICE:\n" +
                "- Local delivery: $150-$300 (within 50 miles)\n" +
                "- Regional delivery: $2-$3 per mile\n" +
                "- National delivery: Custom quote\n" +
                "- Free delivery on orders over $10,000 (local)\n\n" +
                "🏪 PICKUP OPTIONS:\n" +
                "- Free pickup at our facility\n" +
                "- We'll help with hitch setup\n" +
                "- Complete orientation included\n\n" +
                "Typical delivery time is 1-3 business days for in-stock models. Where are you located?",

            service: "We provide comprehensive parts and service support:\n\n" +
                "🔧 SERVICE CENTER:\n" +
                "- Factory-trained technicians\n" +
                "- Warranty and non-warranty repairs\n" +
                "- Annual maintenance packages\n" +
                "- Mobile service available\n\n" +
                "🛠 PARTS DEPARTMENT:\n" +
                "- OEM and aftermarket parts\n" +
                "- Same-day shipping available\n" +
                "- Lifetime parts availability guarantee\n" +
                "- Installation services\n\n" +
                "Common parts always in stock: lights, hinges, latches, tires, brakes, and axles. What do you need help with?",

            appointment: "I'd be happy to schedule an appointment for you!\n\n" +
                "📅 AVAILABLE SERVICES:\n" +
                "- Showroom tour and consultation\n" +
                "- Test tow (bring your vehicle)\n" +
                "- Custom design meeting\n" +
                "- Service appointment\n" +
                "- Trade-in evaluation\n\n" +
                "⏰ AVAILABILITY:\n" +
                "- Monday-Friday: 8 AM - 6 PM\n" +
                "- Saturday: 9 AM - 4 PM\n\n" +
                "What day and time works best for you? You can also call us directly at (555) 123-4567 to schedule."
        };
    }

    addMessage(sender, text) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const timestamp = new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit'
        });

        messageDiv.innerHTML = `
            <div class="message-content">
                <strong>${sender === 'customer' ? 'Customer' : 'Agent'}:</strong> ${text.replace(/\n/g, '<br>')}
            </div>
            <div class="message-time">${timestamp}</div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        this.conversationHistory.push({
            sender,
            text,
            timestamp: new Date()
        });
    }

    updateStatus(status) {
        const statusIndicator = document.getElementById('statusIndicator');
        const statusText = document.getElementById('statusText');

        statusIndicator.className = 'status-indicator';

        switch(status) {
            case 'ready':
                statusIndicator.classList.add('status-ready');
                statusText.textContent = 'Ready';
                break;
            case 'processing':
                statusIndicator.classList.add('status-processing');
                statusText.textContent = 'Processing...';
                break;
            case 'speaking':
                statusIndicator.classList.add('status-speaking');
                statusText.textContent = 'Speaking';
                break;
        }
    }

    updateCallSummary() {
        const summaryDiv = document.getElementById('callSummary');
        const duration = Math.floor((new Date() - this.callStartTime) / 1000);
        const minutes = Math.floor(duration / 60);
        const seconds = duration % 60;

        const intentCounts = {};
        this.customerIntents.forEach(intent => {
            intentCounts[intent] = (intentCounts[intent] || 0) + 1;
        });

        const topIntents = Object.entries(intentCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([intent]) => intent.replace('_', ' '));

        summaryDiv.innerHTML = `
            <p><strong>Call Duration:</strong> ${minutes}m ${seconds}s</p>
            <p><strong>Messages:</strong> ${this.conversationHistory.length}</p>
            <p><strong>Topics Discussed:</strong></p>
            <ul>
                ${topIntents.map(intent => `<li>${intent}</li>`).join('')}
            </ul>
        `;
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            document.getElementById('chatMessages').innerHTML = `
                <div class="message agent-message">
                    <div class="message-content">
                        <strong>Agent:</strong> Hello! Thank you for calling Horizon Trailer Factory. I'm your AI assistant. How can I help you today?
                    </div>
                </div>
            `;
            this.conversationHistory = [];
            this.customerIntents = [];
            this.callStartTime = new Date();
            this.updateCallSummary();
        }
    }

    startVoiceInput() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Voice input is not supported in your browser. Please use Chrome, Edge, or Safari.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
            this.updateStatus('processing');
            document.getElementById('voiceButton').textContent = '🎤 Listening...';
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('customerInput').value = transcript;
            this.handleSendMessage();
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            alert('Voice input error: ' + event.error);
            this.updateStatus('ready');
        };

        recognition.onend = () => {
            document.getElementById('voiceButton').textContent = '🎤 Voice Input';
            this.updateStatus('ready');
        };

        recognition.start();
    }

    speakLastResponse() {
        if (!('speechSynthesis' in window)) {
            alert('Text-to-speech is not supported in your browser.');
            return;
        }

        const lastAgentMessage = this.conversationHistory
            .slice()
            .reverse()
            .find(msg => msg.sender === 'agent');

        if (!lastAgentMessage) {
            alert('No agent response to speak.');
            return;
        }

        // Clean up text for speaking
        const textToSpeak = lastAgentMessage.text
            .replace(/[🚚🛠🚗💳📊🔧⚙️🏪🛠📅⏰🛡📋🔧✓]/g, '')
            .replace(/\n\n/g, '. ')
            .replace(/\n/g, '. ');

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = 0.9;
        utterance.pitch = 1;

        utterance.onstart = () => this.updateStatus('speaking');
        utterance.onend = () => this.updateStatus('ready');

        speechSynthesis.speak(utterance);
    }

    exportCallLog() {
        const log = {
            callStart: this.callStartTime,
            callEnd: new Date(),
            duration: Math.floor((new Date() - this.callStartTime) / 1000),
            messages: this.conversationHistory,
            intents: this.customerIntents
        };

        const blob = new Blob([JSON.stringify(log, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `call-log-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize the call agent
document.addEventListener('DOMContentLoaded', () => {
    new CallAgent();
});
