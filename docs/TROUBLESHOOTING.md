# 🔧 Quick Troubleshooting Guide - Chatbot Issues

## Issue: "I'm having trouble connecting right now"

This message appears when the chatbot is running in **offline fallback mode** instead of using Gemini AI.

### ✅ Solution: Enable Gemini AI

**Step 1: Get Your Gemini API Key**
1. Visit: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Click "Create API key in new project"
5. **Copy the entire API key** (it looks like: AIzaSyA...)

**Step 2: Add API Key to Your App**
1. Open Equipment Failure Tracker
2. Click **"⚙️ Settings"** button (top right)
3. Scroll down to **"Gemini API Configuration"** section
4. Paste your API key in the text field
5. Click **"Save API Key"**
6. You should see: "API key saved successfully!"

**Step 3: Restart the Application**
1. Close the Equipment Failure Tracker completely
2. Reopen the application
3. This ensures Gemini client initializes properly

**Step 4: Test the Chatbot**
1. Click **"💬 AI Assistant"**
2. Ask: "What are my most critical failures?"
3. If working correctly, you'll get detailed AI responses
4. If still showing fallback, check the steps below

---

## Common Issues & Solutions

### 1. "API key saved successfully" but still showing fallback

**Cause:** App needs restart to initialize Gemini client

**Solution:**
```
1. Close the app completely
2. Wait 5 seconds
3. Reopen the app
4. Try chatbot again
```

---

### 2. Invalid API Key Error

**Cause:** API key copied incorrectly or expired

**Solution:**
```
1. Go back to https://aistudio.google.com/app/apikey
2. Delete the old key
3. Create a NEW API key
4. Copy the ENTIRE key (starts with AIzaSy...)
5. Paste carefully (no extra spaces)
6. Save and restart app
```

---

### 3. API Quota Exceeded

**Cause:** You've used your free tier limit

**What you'll see:**
- Chatbot still works but uses fallback mode
- Error in console: "quota exceeded"

**Solution:**
```
FREE TIER LIMITS:
- 60 requests per minute
- 1,500 requests per day
- 1 million tokens per month

OPTIONS:
1. Wait 24 hours for quota to reset
2. Upgrade to paid tier (rare for normal use)
3. Continue using enhanced offline mode
```

---

### 4. Network Connection Error

**Cause:** No internet or firewall blocking Gemini API

**Solution:**
```
1. Check your internet connection
2. Try accessing: https://generativelanguage.googleapis.com
3. Check firewall settings
4. Try on a different network
```

---

### 5. Chatbot gives good responses but no "Gemini" indication

**This is NORMAL!** If you're getting detailed, context-aware responses, Gemini IS working.

**How to verify Gemini is active:**
- Responses are longer and more detailed
- Answers reference specific data points
- Recommendations are comprehensive
- No "trouble connecting" message

---

## ✨ Enhanced Offline Mode (Current Version)

Even without Gemini API, your chatbot now has **intelligent fallback responses**!

### What Works in Offline Mode:

✅ **Critical Failure Analysis**
- Ask: "What are my critical failures?"
- Get: Detailed breakdown with counts

✅ **Cost Analysis in INR**
- Ask: "How much is this costing?"
- Get: Complete cost breakdown in Indian Rupees

✅ **Maintenance Recommendations**
- Ask: "Give me maintenance tips"
- Get: Specific recommendations for your data

✅ **Downtime Statistics**
- Ask: "How much downtime do I have?"
- Get: Detailed downtime analysis

✅ **Location & Equipment Analysis**
- Ask: "Which locations have issues?"
- Get: Breakdown by location or equipment type

✅ **Top Issues Identification**
- Ask: "What fails most often?"
- Get: Ranked list of failure types

### Offline Mode Features:
- ✅ Instant responses (no API delay)
- ✅ Complete privacy (no data sent externally)
- ✅ INR currency calculations
- ✅ Smart pattern matching
- ✅ Context-aware based on keywords

---

## 🎯 How to Know Which Mode You're In

### Gemini AI Mode (Preferred):
- ✅ Natural, conversational responses
- ✅ Understands complex questions
- ✅ References multiple data points
- ✅ Provides nuanced recommendations
- ✅ No "trouble connecting" message

### Enhanced Offline Mode:
- ℹ️ Shows tip about adding API key (first message)
- ℹ️ Structured, data-driven responses
- ℹ️ Keyword-based understanding
- ℹ️ Still very helpful and accurate!

---

## 📝 Testing Checklist

Use this to verify your setup:

**Gemini API Setup:**
- [ ] Created API key at https://aistudio.google.com/app/apikey
- [ ] Copied entire key (starts with AIzaSy...)
- [ ] Pasted in Settings → Gemini API Configuration
- [ ] Clicked "Save API Key"
- [ ] Saw success message
- [ ] Restarted application
- [ ] Opened chatbot
- [ ] Asked a question
- [ ] Received detailed response

**Fallback Mode (if Gemini not working):**
- [ ] Chatbot still responds
- [ ] Responses include data from your failures
- [ ] Cost calculations in INR
- [ ] Specific recommendations based on your issues
- [ ] Can ask multiple types of questions

---

## 💡 Pro Tips

### Get Better Responses (Both Modes):

**Be Specific:**
- ❌ "Help"
- ✅ "What are my most critical failures?"
- ✅ "How much is downtime costing me?"

**Use Natural Language:**
- ✅ "Why does my ventilator keep failing?"
- ✅ "Show me maintenance tips for ICU equipment"
- ✅ "Which location has the most problems?"

**Try Quick Questions:**
- Click the suggested buttons
- Great conversation starters
- Most common queries

### Smart Questions for Offline Mode:

Ask about:
- "critical" → Critical failure analysis
- "cost" or "money" → Cost breakdown in INR
- "most" or "common" → Top issues
- "tips" or "recommend" → Maintenance advice
- "downtime" → Downtime statistics
- "location" → Location-based issues
- "summary" → Complete overview

---

## 🆘 Still Having Issues?

### Check Developer Console:
1. Open the app
2. Press `Ctrl+Shift+I` (or `Cmd+Option+I` on Mac)
3. Click "Console" tab
4. Look for error messages
5. Share errors with support

### Common Console Errors:

**"API key not configured"**
→ Go to Settings and add API key

**"Invalid API key"**
→ Generate new key at Google AI Studio

**"Network error"**
→ Check internet connection

**"Quota exceeded"**
→ Wait 24 hours or upgrade plan

---

## ✅ What You Should Know

1. **Offline mode is NOT broken!** It's a smart fallback that still provides excellent insights

2. **Your chatbot is working!** The responses you see are based on your actual failure data

3. **Gemini adds enhancement** but isn't required for basic functionality

4. **Both modes use INR** for all cost calculations

5. **Your data stays private** in offline mode (nothing sent to external servers)

---

## 🚀 Quick Start for Gemini AI

**60-Second Setup:**

1. Open: https://aistudio.google.com/app/apikey
2. Click: "Create API Key"
3. Copy: The entire key
4. Open: Equipment Failure Tracker
5. Click: Settings (⚙️)
6. Paste: API key in Gemini section
7. Click: "Save API Key"
8. Close: The app completely
9. Reopen: The app
10. Test: Ask chatbot a question

Done! You should now have Gemini AI active! 🎉

---

## 📞 Need More Help?

**Gemini API Documentation:**
https://ai.google.dev/docs

**Google AI Studio:**
https://aistudio.google.com

**Check Your API Usage:**
https://aistudio.google.com/app/apikey (view quota)

---

**Remember:** Even in offline mode, your chatbot provides intelligent, data-driven insights! But for the best experience, configure Gemini AI. 🤖✨
