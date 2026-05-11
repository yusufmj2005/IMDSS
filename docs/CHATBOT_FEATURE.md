# 🤖 AI Chatbot Feature - Equipment Failure Tracker

## Overview
I've added an intelligent AI chatbot to your Equipment Failure Tracker that can answer questions about your equipment data, provide insights, and offer maintenance recommendations.

## New Features

### 💬 Interactive AI Assistant
- **Real-time Chat Interface**: Ask questions in natural language
- **Smart Context Awareness**: The chatbot knows all your failure data
- **Quick Questions**: Pre-built buttons for common queries
- **Persistent Conversations**: Maintains chat history during your session

### What the Chatbot Can Do

1. **Answer Data Questions**
   - "What are my most critical failures?"
   - "How much downtime have I had?"
   - "Which equipment fails the most?"
   - "What's my average repair time?"

2. **Cost Analysis**
   - "What is this costing me?"
   - "Show me the financial impact"
   - All costs automatically shown in INR (Indian Rupees)

3. **Provide Recommendations**
   - "Give me maintenance tips"
   - "What should I prioritize?"
   - "How can I reduce failures?"

4. **Equipment-Specific Insights**
   - "Tell me about ventilator failures"
   - "Which location has the most problems?"
   - "What brands are most reliable?"

## How to Use

### Opening the Chatbot
1. Click the **"💬 AI Assistant"** button in the header
2. Or use it from any tab in the application

### Asking Questions
1. **Type Your Question**: Use natural language
2. **Press Enter or Click Send**: ➤ button
3. **Get Instant Answers**: Powered by AI or smart fallbacks

### Quick Questions
Click any of the suggested question buttons:
- **Most Critical Failures** - See urgent issues
- **Maintenance Tips** - Get expert advice  
- **Cost Analysis** - Understand financial impact

## Features

### With Gemini API (Recommended)
If you've configured your Gemini API key in Settings:
- ✅ Advanced AI-powered responses
- ✅ Contextual understanding
- ✅ Detailed recommendations
- ✅ Natural conversations

### Without API (Fallback Mode)
Even without an API key, the chatbot works with:
- ✅ Smart pattern matching
- ✅ Data-driven insights
- ✅ Cost calculations in INR
- ✅ Common question answers

## Example Questions

**General Insights:**
- "Summarize my equipment failures"
- "What's the current situation?"
- "Give me an overview"

**Critical Issues:**
- "What needs immediate attention?"
- "Show me urgent failures"
- "Which equipment is critical?"

**Cost & Budget:**
- "How much is downtime costing?"
- "Calculate the financial impact"
- "What's the cost per failure?"

**Maintenance Planning:**
- "What maintenance should I prioritize?"
- "How can I prevent failures?"
- "Give me a preventive maintenance plan"

**Specific Equipment:**
- "Tell me about [equipment type]"
- "Why does [brand] fail so much?"
- "Problems at [location]?"

## Technical Details

### Currency
- All cost estimates use **Indian Rupees (INR)**
- Conversion rate: 1 USD = ₹83.5
- Format: "INR 2,50,500" for CSV compatibility

### Smart Fallbacks
The chatbot intelligently detects keywords:
- "critical/urgent" → Shows critical failures
- "cost/money" → Calculates cost impact
- "common/frequent" → Shows top issues
- "tip/advice" → Provides recommendations
- "downtime" → Reports downtime statistics

### Privacy & Data
- All data stays local in your application
- No data sent unless Gemini API is configured
- Chat history resets when you close the chatbot

## Benefits

1. **Instant Insights** - No need to navigate through tabs
2. **Natural Language** - Ask questions like talking to an expert
3. **Always Available** - Works with or without API
4. **Context-Aware** - Knows your exact failure data
5. **Action-Oriented** - Get practical recommendations
6. **Multi-Currency** - Automatic INR calculations

## Tips for Best Results

1. **Be Specific**: "What's causing ICU ventilator failures?" is better than "Problems?"
2. **Use Natural Language**: Ask like you're talking to a colleague
3. **Try Quick Questions**: Great starting points for insights
4. **Configure Gemini API**: For the best, most detailed responses

## Troubleshooting

**Chatbot not responding?**
- Check your internet connection (if using Gemini API)
- Verify Gemini API key in Settings
- The fallback mode will still work without API

**Responses seem generic?**
- Add more failure data for better insights
- Configure Gemini API for advanced responses
- Try being more specific in your questions

**Can't see chatbot?**
- Click the "💬 AI Assistant" button
- Check if it's hidden behind other windows

## Future Enhancements

Potential additions:
- Voice input for hands-free operation
- Export chat transcripts
- Scheduled maintenance reminders
- Predictive failure alerts

---

**Enjoy your new AI Assistant!** 🎉

Ask it anything about your equipment failures and get instant, actionable insights!
