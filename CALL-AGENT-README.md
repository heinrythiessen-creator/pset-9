# Horizon Trailer Factory - AI Call Agent

A comprehensive AI-powered call center agent system designed for Horizon Trailer Factory. This intelligent system handles customer inquiries about trailers, pricing, specifications, warranties, financing, and more.

## Features

### Core Capabilities
- **Intelligent Response System**: Automatically detects customer intent and provides relevant information
- **Comprehensive Knowledge Base**: Extensive information about products, pricing, specifications, warranties, and services
- **Real-time Chat Interface**: Clean, professional interface for agent-customer interactions
- **Voice Input Support**: Speech-to-text for hands-free customer inquiry entry
- **Text-to-Speech**: Read agent responses aloud for accessibility
- **Call Summary**: Automatic tracking of call duration, topics discussed, and customer intents
- **Export Functionality**: Save complete call logs for record-keeping

### Product Information
The agent has detailed knowledge about:
- **Cargo Trailers**: 6x12 to 8.5x20 models ($3,299 - $7,999)
- **Utility Trailers**: 7x14 to 8x20 models ($4,599 - $6,899)
- **Specialty Trailers**: Flatbeds and enclosed car trailers ($7,499 - $9,999)
- Full specifications, features, and warranty information

### Customer Service Topics
- Product inquiries and comparisons
- Pricing and quotes (standard and custom)
- Financing options and payment plans
- Warranty coverage details
- Delivery and shipping information
- Parts and service support
- Appointment scheduling
- Business hours and contact information

## Getting Started

### Installation
No installation required! This is a pure HTML/CSS/JavaScript application that runs in any modern web browser.

### Usage

1. **Open the Application**
   ```bash
   # Simply open call-agent.html in your browser
   open call-agent.html
   # Or for Linux
   xdg-open call-agent.html
   ```

2. **Using the Interface**
   - Type customer inquiries in the text area at the bottom
   - Click "Send" or press Enter to submit
   - Use voice input button for speech-to-text
   - Click "Read Response" to hear the agent's reply
   - Use quick action buttons for common queries

3. **Quick Actions**
   - View Models: See all available trailer models
   - Get Quote: Start a custom quote process
   - Warranty Info: Learn about warranty coverage
   - Financing: Explore financing options

## File Structure

```
├── call-agent.html          # Main application interface
├── js/
│   └── call-agent.js        # AI agent logic and knowledge base
└── css/
    └── call-agent.css       # Professional styling
```

## Key Features Explained

### Intent Detection
The system automatically identifies customer intent from their message:
- Pricing inquiries
- Quote requests
- Specification questions
- Warranty information
- Financing options
- Delivery details
- Service/repair needs
- Appointment scheduling

### Knowledge Base
Comprehensive information including:
- 7 trailer categories with full details
- Pricing from $3,299 to $9,999
- 2-year structural warranty
- Financing from 6.99% APR
- Delivery options and costs
- Parts and service center information

### Call Summary Tracking
Automatically tracks:
- Call duration
- Total message count
- Top 3 topics discussed
- Customer intent patterns

### Export Capability
Export complete call logs including:
- Full conversation transcript
- Timestamps for each message
- Detected customer intents
- Call duration and metadata

## Browser Compatibility

### Fully Supported
- Google Chrome (latest)
- Microsoft Edge (latest)
- Safari (latest)
- Firefox (latest)

### Voice Features
Voice input and text-to-speech require:
- Chrome/Edge: Full support
- Safari: Full support
- Firefox: Text-to-speech only (no voice input)

## Customization

### Adding New Products
Edit the `getKnowledgeBase()` function in `js/call-agent.js`:

```javascript
products: "Add your new product information here..."
```

### Modifying Business Hours
Update the sidebar in `call-agent.html`:

```html
<div class="info-section">
    <h4>Business Hours</h4>
    <p>Your hours here</p>
</div>
```

### Changing Pricing
Update prices in the knowledge base within `js/call-agent.js`

### Styling
Modify colors and appearance in `css/call-agent.css`:

```css
:root {
    --primary-color: #2c5f8d;    /* Change primary color */
    --accent-color: #ff6b35;     /* Change accent color */
}
```

## Use Cases

### Sales Team
- Quick access to product information
- Consistent pricing and quote generation
- Professional responses to common questions
- Call tracking and documentation

### Customer Service
- 24/7 information availability
- Consistent warranty and service information
- Appointment scheduling assistance
- Parts and repair guidance

### Training
- Train new employees on product knowledge
- Practice customer interaction scenarios
- Reference guide for specifications
- Standard response templates

## Advanced Features

### Voice Input
Click the microphone button and speak your query. The system will:
1. Convert speech to text
2. Automatically process the inquiry
3. Generate and display a response

### Text-to-Speech
Click "Read Response" to hear the last agent message spoken aloud. Great for:
- Accessibility
- Multitasking
- Verifying pronunciation
- Training purposes

### Call Log Export
Export complete call logs as JSON files for:
- Record keeping
- Quality assurance
- Training materials
- CRM integration

## Tips for Best Results

1. **Be Specific**: The more specific the customer inquiry, the better the response
2. **Use Keywords**: System recognizes keywords like "price", "warranty", "financing", etc.
3. **Follow Up**: Ask follow-up questions to narrow down customer needs
4. **Use Quick Actions**: Pre-defined queries for common scenarios
5. **Review Summaries**: Check call summary for topic coverage

## Support and Contact

For questions about Horizon Trailer Factory:
- Phone: (555) 123-4567
- Email: info@horizontrailers.com
- Address: 123 Industrial Park Dr, Your City, ST 12345

## Future Enhancements

Potential additions:
- Integration with CRM systems
- Real-time inventory checking
- Automated email quote generation
- Multi-language support
- Live chat transfer capability
- Analytics dashboard
- Custom trailer configuration tool

## Technical Notes

- No external dependencies required
- Pure vanilla JavaScript
- Responsive design (mobile-friendly)
- Accessible (WCAG compliant)
- Cross-browser compatible
- No server required (runs locally)

## License

Created for Horizon Trailer Factory internal use.

---

**Version**: 1.0
**Last Updated**: December 2025
**Created By**: AI Call Agent Development Team
