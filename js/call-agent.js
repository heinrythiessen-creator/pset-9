// Call Agent JavaScript
class CallAgent {
    constructor() {
        this.isOnCall = false;
        this.isOnHold = false;
        this.callStartTime = null;
        this.timerInterval = null;
        this.currentCustomer = null;
        this.callHistory = this.loadCallHistory();
        this.totalCallsToday = 0;
        this.totalDurationToday = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCallHistory();
        this.updateStatistics();
        this.loadScripts();
    }

    setupEventListeners() {
        // Call control buttons
        document.getElementById('answerBtn').addEventListener('click', () => this.answerCall());
        document.getElementById('endBtn').addEventListener('click', () => this.endCall());
        document.getElementById('holdBtn').addEventListener('click', () => this.toggleHold());
        document.getElementById('transferBtn').addEventListener('click', () => this.transferCall());
        document.getElementById('simulateBtn').addEventListener('click', () => this.simulateIncomingCall());

        // Notes buttons
        document.getElementById('saveNotesBtn').addEventListener('click', () => this.saveNotes());
        document.getElementById('clearNotesBtn').addEventListener('click', () => this.clearNotes());

        // Agent status
        document.getElementById('agentStatus').addEventListener('change', (e) => this.updateAgentStatus(e.target.value));

        // Quick actions
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAction(e.target.dataset.action));
        });

        // Script tabs
        document.querySelectorAll('.script-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchScript(e.target.dataset.script));
        });

        // Search history
        document.getElementById('searchHistory').addEventListener('input', (e) => this.searchHistory(e.target.value));
    }

    simulateIncomingCall() {
        if (this.isOnCall) {
            alert('Already on a call!');
            return;
        }

        // Generate random customer
        const customers = [
            {
                name: 'John Anderson',
                phone: '(555) 123-4567',
                email: 'john.anderson@email.com',
                company: 'Anderson Construction',
                inquiry: 'Interested in 7x14 enclosed trailer',
                previousCalls: 2,
                lastContact: '2 weeks ago'
            },
            {
                name: 'Sarah Mitchell',
                phone: '(555) 234-5678',
                email: 'sarah.m@email.com',
                company: 'Mitchell Landscaping',
                inquiry: 'Need pricing for utility trailer',
                previousCalls: 0,
                lastContact: 'First time caller'
            },
            {
                name: 'Mike Thompson',
                phone: '(555) 345-6789',
                email: 'mike.thompson@email.com',
                company: 'Thompson Auto Transport',
                inquiry: 'Car hauler delivery status',
                previousCalls: 5,
                lastContact: '3 days ago'
            },
            {
                name: 'Lisa Rodriguez',
                phone: '(555) 456-7890',
                email: 'lisa.r@email.com',
                company: 'Rodriguez Equipment Rental',
                inquiry: 'Custom dump trailer specifications',
                previousCalls: 1,
                lastContact: '1 month ago'
            },
            {
                name: 'David Chen',
                phone: '(555) 567-8901',
                email: 'david.chen@email.com',
                company: 'Chen Hauling Services',
                inquiry: 'Warranty information for equipment trailer',
                previousCalls: 3,
                lastContact: '1 week ago'
            }
        ];

        this.currentCustomer = customers[Math.floor(Math.random() * customers.length)];
        
        // Update UI for incoming call
        const callStatus = document.getElementById('callStatus');
        callStatus.innerHTML = `
            <div class="status-indicator ringing"></div>
            <span>📞 Incoming call from ${this.currentCustomer.name}...</span>
        `;

        // Play ringing sound (simulated)
        this.playRingingSound();

        // Enable answer button
        document.getElementById('answerBtn').disabled = false;
        document.getElementById('simulateBtn').disabled = true;
    }

    playRingingSound() {
        // Simulate ringing with beeps
        let beepCount = 0;
        const beepInterval = setInterval(() => {
            console.log('Ring...');
            beepCount++;
            if (beepCount >= 10 || this.isOnCall) {
                clearInterval(beepInterval);
            }
        }, 1000);
    }

    answerCall() {
        if (!this.currentCustomer) return;

        this.isOnCall = true;
        this.callStartTime = Date.now();
        
        // Update UI
        const callStatus = document.getElementById('callStatus');
        callStatus.innerHTML = `
            <div class="status-indicator active"></div>
            <span>🔴 On call with ${this.currentCustomer.name}</span>
        `;

        // Display customer information
        this.displayCustomerInfo();

        // Start timer
        this.startTimer();

        // Update buttons
        document.getElementById('answerBtn').disabled = true;
        document.getElementById('endBtn').disabled = false;
        document.getElementById('holdBtn').disabled = false;
        document.getElementById('transferBtn').disabled = false;
        document.getElementById('saveNotesBtn').disabled = false;

        // Update agent status
        document.getElementById('agentStatus').value = 'on-call';
    }

    displayCustomerInfo() {
        const customerInfo = document.getElementById('customerInfo');
        customerInfo.innerHTML = `
            <div class="customer-field">
                <div class="field-label">Customer Name</div>
                <div class="field-value">${this.currentCustomer.name}</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Phone Number</div>
                <div class="field-value">${this.currentCustomer.phone}</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Email</div>
                <div class="field-value">${this.currentCustomer.email}</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Company</div>
                <div class="field-value">${this.currentCustomer.company}</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Inquiry</div>
                <div class="field-value">${this.currentCustomer.inquiry}</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Previous Calls</div>
                <div class="field-value">${this.currentCustomer.previousCalls} calls</div>
            </div>
            <div class="customer-field">
                <div class="field-label">Last Contact</div>
                <div class="field-value">${this.currentCustomer.lastContact}</div>
            </div>
        `;
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            const elapsed = Date.now() - this.callStartTime;
            const hours = Math.floor(elapsed / 3600000);
            const minutes = Math.floor((elapsed % 3600000) / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            
            document.getElementById('callTimer').textContent = 
                `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }, 1000);
    }

    toggleHold() {
        this.isOnHold = !this.isOnHold;
        const callStatus = document.getElementById('callStatus');
        const holdBtn = document.getElementById('holdBtn');

        if (this.isOnHold) {
            callStatus.innerHTML = `
                <div class="status-indicator hold"></div>
                <span>⏸️ Call on hold</span>
            `;
            holdBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
        } else {
            callStatus.innerHTML = `
                <div class="status-indicator active"></div>
                <span>🔴 On call with ${this.currentCustomer.name}</span>
            `;
            holdBtn.innerHTML = '<span class="btn-icon">⏸️</span> Hold';
        }
    }

    transferCall() {
        const departments = ['Sales', 'Service', 'Parts', 'Management', 'Billing'];
        const dept = departments[Math.floor(Math.random() * departments.length)];
        
        if (confirm(`Transfer call to ${dept} department?`)) {
            alert(`Call transferred to ${dept}`);
            this.endCall();
        }
    }

    endCall() {
        if (!this.isOnCall) return;

        // Calculate call duration
        const duration = Date.now() - this.callStartTime;
        const minutes = Math.floor(duration / 60000);
        const seconds = Math.floor((duration % 60000) / 1000);
        const durationStr = `${minutes}:${String(seconds).padStart(2, '0')}`;

        // Save to history
        const callRecord = {
            id: Date.now(),
            customer: this.currentCustomer,
            duration: durationStr,
            durationMs: duration,
            timestamp: new Date().toISOString(),
            notes: document.getElementById('callNotes').value,
            date: new Date().toLocaleString()
        };

        this.callHistory.unshift(callRecord);
        this.saveCallHistory();

        // Update statistics
        this.totalCallsToday++;
        this.totalDurationToday += duration;
        this.updateStatistics();

        // Reset UI
        this.isOnCall = false;
        this.isOnHold = false;
        this.currentCustomer = null;
        
        clearInterval(this.timerInterval);
        document.getElementById('callTimer').textContent = '00:00:00';

        const callStatus = document.getElementById('callStatus');
        callStatus.innerHTML = `
            <div class="status-indicator idle"></div>
            <span>Ready for calls</span>
        `;

        document.getElementById('customerInfo').innerHTML = '<p class="no-call-message">No active call</p>';
        document.getElementById('callNotes').value = '';

        // Update buttons
        document.getElementById('answerBtn').disabled = true;
        document.getElementById('endBtn').disabled = true;
        document.getElementById('holdBtn').disabled = true;
        document.getElementById('transferBtn').disabled = true;
        document.getElementById('saveNotesBtn').disabled = true;
        document.getElementById('simulateBtn').disabled = false;

        // Update agent status
        document.getElementById('agentStatus').value = 'available';

        // Update call history display
        this.updateCallHistory();
    }

    saveNotes() {
        const notes = document.getElementById('callNotes').value;
        if (notes.trim()) {
            alert('Notes saved successfully!');
        }
    }

    clearNotes() {
        if (confirm('Clear all notes?')) {
            document.getElementById('callNotes').value = '';
        }
    }

    updateAgentStatus(status) {
        console.log('Agent status changed to:', status);
        // In a real application, this would update the server
    }

    handleQuickAction(action) {
        const actions = {
            pricing: 'Pricing Information:\n\n• Utility Trailers: $2,500 - $4,500\n• Enclosed Trailers: $4,000 - $12,000\n• Car Haulers: $5,500 - $9,500\n• Dump Trailers: $6,000 - $10,000\n• Equipment Trailers: $7,000 - $15,000\n\nPrices vary based on size and features.',
            inventory: 'Current Inventory:\n\n✓ 12 Utility Trailers in stock\n✓ 8 Enclosed Trailers available\n✓ 5 Car Haulers ready\n✓ 6 Dump Trailers in stock\n✓ 4 Equipment Trailers available\n\nCustom orders: 2-4 weeks delivery',
            delivery: 'Delivery Information:\n\n• Local delivery (50 miles): $150\n• Regional delivery (100 miles): $300\n• Long distance: Custom quote\n• Typical delivery time: 3-5 business days\n• Free pickup available',
            warranty: 'Warranty Coverage:\n\n• Frame: 5 years\n• Axles: 3 years\n• Electrical: 1 year\n• Paint/Finish: 1 year\n• Extended warranties available\n\nAll trailers include 30-day satisfaction guarantee',
            custom: 'Custom Order Process:\n\n1. Consultation with design team\n2. Detailed specifications review\n3. Quote provided within 24 hours\n4. 50% deposit required\n5. Build time: 2-4 weeks\n6. Final inspection & delivery\n\nCustomizations available for all models',
            parts: 'Parts & Service:\n\n• Full parts department\n• Same-day service available\n• Mobile repair services\n• Genuine OEM parts\n• Competitive pricing\n• Service hours: Mon-Fri 8am-5pm\n\nCall for service appointment'
        };

        const currentNotes = document.getElementById('callNotes').value;
        const newNotes = currentNotes + (currentNotes ? '\n\n' : '') + actions[action];
        document.getElementById('callNotes').value = newNotes;
    }

    switchScript(scriptType) {
        // Update active tab
        document.querySelectorAll('.script-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        event.target.classList.add('active');

        // Update script content
        const scripts = {
            greeting: `
                <p><strong>Greeting Script:</strong></p>
                <p>"Thank you for calling Horizon Trailer Factory! My name is [Agent Name]. How may I assist you today?"</p>
                <p><em>Listen actively and identify the customer's needs.</em></p>
            `,
            pricing: `
                <p><strong>Pricing Script:</strong></p>
                <p>"I'd be happy to provide pricing information. Our trailers range from $2,500 for basic utility models to $15,000 for premium equipment trailers."</p>
                <p>"The exact price depends on size, features, and customization options. What type of trailer are you interested in?"</p>
                <p><em>Use Quick Actions to insert detailed pricing.</em></p>
            `,
            specs: `
                <p><strong>Specifications Script:</strong></p>
                <p>"Let me provide you with the specifications for that model."</p>
                <p>"Our trailers feature heavy-duty steel construction, LED lighting, treated wood decking, and premium axles with a 5-year frame warranty."</p>
                <p>"Would you like me to email you the complete specification sheet?"</p>
            `,
            closing: `
                <p><strong>Closing Script:</strong></p>
                <p>"Is there anything else I can help you with today?"</p>
                <p>"Thank you for considering Horizon Trailer Factory. We look forward to serving your trailer needs."</p>
                <p>"Have a great day!"</p>
                <p><em>Ensure all questions are answered before ending the call.</em></p>
            `
        };

        document.getElementById('scriptContent').innerHTML = scripts[scriptType];
    }

    updateCallHistory() {
        const historyList = document.getElementById('callHistory');
        
        if (this.callHistory.length === 0) {
            historyList.innerHTML = '<p class="no-history">No call history yet</p>';
            return;
        }

        historyList.innerHTML = this.callHistory.map(call => `
            <div class="history-item" onclick="callAgent.viewCallDetails(${call.id})">
                <div class="history-header">
                    <span class="history-name">${call.customer.name}</span>
                    <span class="history-time">${this.formatTime(call.timestamp)}</span>
                </div>
                <div class="history-details">
                    ${call.customer.inquiry}
                    <span class="history-duration">${call.duration}</span>
                </div>
            </div>
        `).join('');
    }

    viewCallDetails(callId) {
        const call = this.callHistory.find(c => c.id === callId);
        if (call) {
            alert(`Call Details:\n\nCustomer: ${call.customer.name}\nCompany: ${call.customer.company}\nPhone: ${call.customer.phone}\nDuration: ${call.duration}\nDate: ${call.date}\n\nNotes:\n${call.notes || 'No notes recorded'}`);
        }
    }

    searchHistory(query) {
        const historyList = document.getElementById('callHistory');
        const filtered = this.callHistory.filter(call => 
            call.customer.name.toLowerCase().includes(query.toLowerCase()) ||
            call.customer.company.toLowerCase().includes(query.toLowerCase()) ||
            call.customer.inquiry.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
            historyList.innerHTML = '<p class="no-history">No matching calls found</p>';
            return;
        }

        historyList.innerHTML = filtered.map(call => `
            <div class="history-item" onclick="callAgent.viewCallDetails(${call.id})">
                <div class="history-header">
                    <span class="history-name">${call.customer.name}</span>
                    <span class="history-time">${this.formatTime(call.timestamp)}</span>
                </div>
                <div class="history-details">
                    ${call.customer.inquiry}
                    <span class="history-duration">${call.duration}</span>
                </div>
            </div>
        `).join('');
    }

    updateStatistics() {
        document.getElementById('totalCalls').textContent = this.totalCallsToday;
        
        if (this.totalCallsToday > 0) {
            const avgMs = this.totalDurationToday / this.totalCallsToday;
            const avgMin = Math.floor(avgMs / 60000);
            const avgSec = Math.floor((avgMs % 60000) / 1000);
            document.getElementById('avgDuration').textContent = `${avgMin}:${String(avgSec).padStart(2, '0')}`;
        } else {
            document.getElementById('avgDuration').textContent = '0:00';
        }
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    saveCallHistory() {
        try {
            localStorage.setItem('callHistory', JSON.stringify(this.callHistory.slice(0, 50))); // Keep last 50 calls
        } catch (e) {
            console.error('Failed to save call history:', e);
        }
    }

    loadCallHistory() {
        try {
            const history = localStorage.getItem('callHistory');
            return history ? JSON.parse(history) : [];
        } catch (e) {
            console.error('Failed to load call history:', e);
            return [];
        }
    }

    loadScripts() {
        // Scripts are loaded in the switchScript method
    }
}

// Initialize the call agent when the page loads
let callAgent;
document.addEventListener('DOMContentLoaded', () => {
    callAgent = new CallAgent();
});
