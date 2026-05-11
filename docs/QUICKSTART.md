# ⚡ QUICK START - Get Running in 5 Minutes

## 🎯 What You Need

1. **Node.js 16+** - [Download here](https://nodejs.org)
2. **That's it!**

---

## 🚀 3-Step Setup

### Step 1: Install Dependencies
```bash
npm install
```
Wait 1-2 minutes for installation.

### Step 2: Run the App
```bash
npm start
```
The app window will open automatically!

### Step 3: Start Using
1. Click **➕ Add Failure** to add your first record
2. Fill in the form and save
3. View analytics in **📊 Dashboard**

**Done!** 🎉

---

## 🤖 Enable AI Analysis (Optional)

### Get OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Sign up (free trial available)
3. Create new key
4. Copy the key (starts with `sk-...`)

### Add to App
1. In the app, click **⚙️ Settings**
2. Paste your API key
3. Click **Save API Key**
4. Now you can use **🤖 Get AI Analysis**!

---

## 📥 Creating an Executable

Want to distribute without requiring Node.js?

```bash
# For your current platform
npm run build

# For Windows specifically
npm run build:win

# For macOS specifically
npm run build:mac

# For Linux specifically
npm run build:linux
```

Find your executable in `dist/` folder!

**See BUILD_GUIDE.md for detailed build instructions.**

---

## 🎨 Customize Fields

Want custom equipment types or brands?

1. Click **⚙️ Settings**
2. Scroll to "Customize Dropdown Options"
3. Add your custom:
   - Equipment Types
   - Brands
   - Failure Types
   - Actions Taken
4. They'll appear in dropdowns when adding failures!

---

## 📊 Export Your Data

1. Click **📥 Export CSV**
2. Choose if you want AI analysis included
3. Select where to save
4. Open in Excel or any spreadsheet app!

---

## 🐛 Troubleshooting

### App won't start?
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Need help?
Check **README_DESKTOP.md** for full documentation!

---

## 📁 Project Files

```
equipment-tracker/
├── main.js              # Electron main process
├── preload.js           # IPC bridge
├── index.html           # UI
├── app.js               # Application logic
├── package.json         # Dependencies
├── README_DESKTOP.md    # Full documentation
├── BUILD_GUIDE.md       # Build executables
└── assets/
    └── icon.png         # App icon
```

---

## 💡 Quick Tips

### Daily Use
- **Add Failure**: ➕ Add Failure button
- **View Stats**: 📊 Dashboard tab
- **Get Insights**: 🤖 Get AI Analysis
- **Export**: 📥 Export CSV

### Customization
- **Custom Fields**: ⚙️ Settings → Add custom options
- **API Key**: ⚙️ Settings → OpenAI API Key
- **Edit Record**: Click Edit in failures table

### Keyboard Shortcuts
- `Ctrl/Cmd + R` - Reload app (development)
- `Ctrl/Cmd + Q` - Quit app

---

## 🎓 Next Steps

1. **Add your data** - Start tracking failures
2. **Customize** - Add your equipment types and brands
3. **Get AI insights** - Configure API key for analysis
4. **Export** - Generate reports
5. **Build executable** - Distribute to your team

---

## 📚 Learning More

- **README_DESKTOP.md** - Complete documentation
- **BUILD_GUIDE.md** - How to create executables
- **Troubleshooting** - In README_DESKTOP.md

---

## ⚡ Common Tasks

| What | How |
|------|-----|
| Add failure | ➕ Add Failure |
| View analytics | 📊 Dashboard |
| Get AI analysis | Dashboard → 🤖 Get AI Analysis |
| Export data | 📥 Export CSV |
| Custom fields | ⚙️ Settings → Add options |
| Configure AI | ⚙️ Settings → API Key |
| Edit record | Click Edit in table |
| Delete record | Click Delete in table |

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] App starts (`npm start`)
- [ ] Added first failure record
- [ ] Viewed dashboard
- [ ] (Optional) Configured API key
- [ ] (Optional) Got AI analysis
- [ ] (Optional) Exported CSV

All checked? You're ready to go! 🎉

---

## 🔗 Quick Links

- **OpenAI API Keys**: https://platform.openai.com/api-keys
- **Node.js Download**: https://nodejs.org
- **Report Issues**: Check README for support

---

**Questions?** Check the full **README_DESKTOP.md** for detailed help!

**Happy Tracking! 🏥✨**
