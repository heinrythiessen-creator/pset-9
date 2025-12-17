// Horizon Trailers AI Call Agent
class HorizonCallAgent {
    constructor() {
        this.conversationContainer = document.getElementById('conversationContainer');
        this.textInput = document.getElementById('textInput');
        this.voiceButton = document.getElementById('voiceButton');
        this.sendButton = document.getElementById('sendButton');
        this.voiceStatus = document.getElementById('voiceStatus');
        this.agentStatus = document.querySelector('.agent-status');
        
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        
        this.initializeSpeechRecognition();
        this.attachEventListeners();
        this.loadKnowledgeBase();
    }

    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isListening = true;
                this.voiceButton.classList.add('listening');
                this.voiceStatus.textContent = '🎤 Listening...';
                this.voiceStatus.classList.add('listening');
                this.agentStatus.textContent = 'Listening to you...';
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.textInput.value = transcript;
                this.handleUserInput(transcript);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.voiceStatus.textContent = `Error: ${event.error}`;
                this.stopListening();
            };

            this.recognition.onend = () => {
                this.stopListening();
            };
        } else {
            this.voiceButton.disabled = true;
            this.voiceButton.title = 'Speech recognition not supported in this browser';
            console.warn('Speech recognition not supported');
        }
    }

    attachEventListeners() {
        this.sendButton.addEventListener('click', () => {
            const message = this.textInput.value.trim();
            if (message) {
                this.handleUserInput(message);
            }
        });

        this.textInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const message = this.textInput.value.trim();
                if (message) {
                    this.handleUserInput(message);
                }
            }
        });

        this.voiceButton.addEventListener('click', () => {
            if (this.isListening) {
                this.recognition.stop();
            } else {
                this.startListening();
            }
        });

        // Quick action buttons
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const query = btn.getAttribute('data-query');
                this.handleUserInput(query);
            });
        });
    }

    startListening() {
        if (this.recognition) {
            try {
                this.recognition.start();
            } catch (error) {
                console.error('Error starting recognition:', error);
            }
        }
    }

    stopListening() {
        this.isListening = false;
        this.voiceButton.classList.remove('listening');
        this.voiceStatus.textContent = '';
        this.voiceStatus.classList.remove('listening');
        this.agentStatus.textContent = 'Ready to help you';
    }

    handleUserInput(message) {
        this.addMessage(message, 'user');
        this.textInput.value = '';
        
        this.showTypingIndicator();
        
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.removeTypingIndicator();
            this.addMessage(response, 'agent');
            this.speak(response);
        }, 1000 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const textP = document.createElement('p');
        textP.textContent = text;
        contentDiv.appendChild(textP);
        
        messageDiv.appendChild(contentDiv);
        this.conversationContainer.appendChild(messageDiv);
        
        this.conversationContainer.scrollTop = this.conversationContainer.scrollHeight;
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message agent-message';
        typingDiv.id = 'typingIndicator';
        
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        
        typingDiv.appendChild(indicator);
        this.conversationContainer.appendChild(typingDiv);
        this.conversationContainer.scrollTop = this.conversationContainer.scrollHeight;
        
        this.agentStatus.textContent = 'Thinking...';
    }

    removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
        this.agentStatus.textContent = 'Ready to help you';
    }

    speak(text) {
        if (this.synthesis) {
            this.synthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            
            utterance.onstart = () => {
                this.agentStatus.textContent = 'Speaking...';
            };
            
            utterance.onend = () => {
                this.agentStatus.textContent = 'Ready to help you';
            };
            
            this.synthesis.speak(utterance);
        }
    }

    loadKnowledgeBase() {
        this.knowledgeBase = {
            trailerTypes: {
                keywords: ['type', 'types', 'kind', 'kinds', 'what trailers', 'available', 'have', 'offer'],
                response: "We offer a wide variety of trailers including: Enclosed Cargo Trailers (6x10 to 8.5x24), Open Utility Trailers (5x8 to 7x16), Flatbed Trailers (16ft to 24ft), Car Haulers (18ft to 24ft), Dump Trailers (6x10 to 7x14), and Equipment Trailers. Each type comes in various sizes to meet your specific needs. What type of trailer are you interested in?"
            },
            rental: {
                keywords: ['rent', 'rental', 'lease', 'hire', 'borrow', 'daily', 'weekly', 'monthly'],
                response: "Our rental rates are very competitive! Daily rentals start at $45 for utility trailers and $75 for enclosed trailers. We offer weekly rates (7 days for the price of 5) and monthly rates with even better discounts. All rentals include basic insurance coverage. Would you like to know about a specific trailer type?"
            },
            purchase: {
                keywords: ['buy', 'purchase', 'sale', 'price', 'cost', 'own', 'financing'],
                response: "We have excellent options for purchasing trailers! Prices range from $1,500 for basic utility trailers up to $8,500 for premium enclosed cargo trailers. We offer financing options with approved credit, and we can also help with custom orders. Are you looking for a specific size or type of trailer?"
            },
            hours: {
                keywords: ['hours', 'open', 'close', 'when', 'time', 'schedule', 'available'],
                response: "We're open Monday through Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 5:00 PM. We're closed on Sundays. You can also reach us by phone at (555) 123-4567 during business hours, or email us anytime at info@horizontrailers.com."
            },
            appointment: {
                keywords: ['appointment', 'visit', 'schedule', 'come in', 'see', 'look at', 'inspect'],
                response: "I'd be happy to help you schedule a visit! You can come by during our business hours, or I can help you set up a specific appointment. We're located at 123 Trailer Way, Commerce City, CO 80022. Would you like to schedule a specific time, or would you prefer to call us at (555) 123-4567 to arrange your visit?"
            },
            delivery: {
                keywords: ['deliver', 'delivery', 'bring', 'drop off', 'transport'],
                response: "Yes, we offer delivery services! Delivery is available within a 50-mile radius for a flat fee of $75, and we can arrange longer distance deliveries for an additional charge. For rentals, we can deliver and pick up at your convenience. Would you like to know more about delivery options for a specific trailer?"
            },
            specifications: {
                keywords: ['spec', 'specifications', 'dimensions', 'size', 'weight', 'capacity', 'features'],
                response: "Our trailers come with various specifications depending on the type. Common features include: LED lighting, electric brakes, treated wood floors, ramp doors, and tie-down points. Weight capacities range from 2,000 lbs for small utility trailers up to 14,000 lbs for heavy-duty equipment trailers. Which specific trailer type would you like detailed specifications for?"
            },
            maintenance: {
                keywords: ['repair', 'maintenance', 'service', 'fix', 'broken', 'problem'],
                response: "We offer full maintenance and repair services for all trailer types! Our certified technicians can handle everything from routine maintenance like bearing packs and brake adjustments to major repairs. We also service trailers purchased elsewhere. Would you like to schedule a service appointment or get a quote for specific repairs?"
            },
            contact: {
                keywords: ['contact', 'phone', 'email', 'call', 'reach', 'address', 'location'],
                response: "You can reach us at: Phone: (555) 123-4567, Email: info@horizontrailers.com, Address: 123 Trailer Way, Commerce City, CO 80022. We're also happy to continue helping you right here! What else would you like to know?"
            },
            greeting: {
                keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
                response: "Hello! Welcome to Horizon Trailers. I'm here to help you with all your trailer needs. Whether you're looking to rent, purchase, or just have questions about our trailers, I'm happy to assist. What can I help you with today?"
            },
            thanks: {
                keywords: ['thank', 'thanks', 'appreciate', 'grateful'],
                response: "You're very welcome! I'm glad I could help. If you have any other questions about our trailers or services, feel free to ask. We're here to make your trailer experience as smooth as possible!"
            },
            goodbye: {
                keywords: ['bye', 'goodbye', 'see you', 'later', 'have a good'],
                response: "Thank you for contacting Horizon Trailers! If you need anything else, don't hesitate to reach out. Have a great day, and we hope to serve you soon!"
            }
        };
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check each category in knowledge base
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            for (const keyword of data.keywords) {
                if (lowerMessage.includes(keyword)) {
                    return data.response;
                }
            }
        }
        
        // Default response if no match found
        return "That's a great question! While I can help with information about our trailer types, rentals, purchases, pricing, scheduling visits, and general inquiries, I'd recommend calling us at (555) 123-4567 for more specific questions. Our team would be happy to provide detailed assistance. Is there anything else I can help you with regarding our trailers?";
    }
}

// Initialize the call agent when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const agent = new HorizonCallAgent();
    console.log('Horizon Trailers Call Agent initialized');
});
