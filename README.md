# Professional Email Converter 📧

A standalone desktop application to convert casual text into professional emails with AI. Run it locally on your computer and access it through your browser.

## Features ✨

- 🎯 **5 Email Tones**: Professional, Friendly, Persuasive, Concise, Formal
- 📊 **Real-time Stats**: Word count and change percentage
- 💨 **Fast Processing**: Powered by Claude AI
- 🎨 **Beautiful UI**: Modern, responsive design
- 📋 **One-click Copy**: Easily copy your converted email
- 🖥️ **Offline Ready**: Runs entirely on your local machine

## Prerequisites

You need to have **Node.js** installed on your computer.

### Check if Node.js is installed:
Open Command Prompt and run:
```bash
node --version
npm --version
```

If these commands show versions, you're good to go!

### If Node.js is not installed:
1. Download Node.js from: https://nodejs.org/
2. Install the **LTS (Long Term Support)** version
3. Restart your Command Prompt after installation

## Setup Instructions 🚀

### Step 1: Extract the Application
Extract the `email-converter` folder to a location on your computer (e.g., Desktop or Documents)

### Step 2: Get Your API Key
1. Go to https://console.anthropic.com/account/keys
2. Sign up or log in to your Anthropic account
3. Click "Create Key" 
4. Copy your API key (keep it secret!)

### Step 3: Configure Your API Key
1. Open the `email-converter` folder
2. Find the file `.env.example`
3. Rename it to `.env` (remove the `.example` part)
4. Open `.env` in a text editor (Notepad, VS Code, etc.)
5. Replace `your_api_key_here` with your actual API key
6. Save the file

Example `.env` file:
```
ANTHROPIC_API_KEY=sk-ant-v0-abc123xyz...
PORT=3000
```

### Step 4: Install Dependencies
1. Open Command Prompt
2. Navigate to the email-converter folder:
```bash
cd path\to\email-converter
```

For example:
```bash
cd Desktop\email-converter
```

3. Install required packages:
```bash
npm install
```

This will download and install all necessary dependencies (only needed once)

### Step 5: Start the Application
In the same Command Prompt window, run:
```bash
npm start
```

You should see:
```
✅ Email Converter App running!
📱 Open your browser and go to: http://localhost:3000

💡 Press Ctrl+C to stop the server
```

### Step 6: Open in Chrome
1. Open Google Chrome (or any browser)
2. Go to: **http://localhost:3000**
3. The app is ready to use!

## How to Use 💡

1. **Paste your draft** in the left text area
2. **Select the email tone** you want (Professional, Friendly, etc.)
3. **Click "✨ Convert to Email"** button
4. **Review the converted email** on the right
5. **Click "Copy"** to copy it to your clipboard
6. **Paste into your email client**

## Stopping the Application 🛑

To stop the application:
1. Go to the Command Prompt where it's running
2. Press **Ctrl + C**
3. Type **Y** and press Enter when asked

## Troubleshooting 🔧

### Port Already in Use
If you get "Port 3000 is already in use", change it in `.env`:
```
PORT=3001
```
Then open: `http://localhost:3001`

### "Cannot find module" error
Run this again:
```bash
npm install
```

### API Key Error
- Check that your `.env` file exists and is named `.env` (not `.env.example`)
- Verify your API key is correct
- Make sure there are no extra spaces or quotes around the key

### "Cannot GET /" error in browser
- Make sure the server is running (you should see the green checkmark message)
- Check that you're going to `http://localhost:3000` (not `https://`)

## Common Questions ❓

**Q: Is my API key safe?**
A: Yes! Your API key only exists in the `.env` file on your computer and is never shared.

**Q: Can I change the port?**
A: Yes, edit the `PORT` value in your `.env` file

**Q: Do I need internet?**
A: Yes, the app needs internet to connect to Anthropic's API

**Q: Can I use this on mobile?**
A: Not directly, but if you're on the same WiFi network, you can use your computer's IP address instead of localhost

**Q: What if I forget my API key?**
A: Go back to https://console.anthropic.com/account/keys and generate a new one

## Project Structure 📁

```
email-converter/
├── server.js           # Express backend server
├── package.json        # Dependencies list
├── .env               # Your API key (create from .env.example)
├── .env.example       # Template for .env
├── public/
│   └── index.html     # The web application
└── README.md          # This file
```

## System Requirements 💻

- **OS**: Windows, macOS, or Linux
- **Node.js**: Version 14 or higher
- **RAM**: 256MB minimum
- **Internet**: Required for API calls
- **Browser**: Chrome, Firefox, Safari, Edge (any modern browser)

## Tips for Better Results 📝

1. **Be specific** - Clearer drafts make better emails
2. **Include context** - Mention the purpose or recipient
3. **Try different tones** - See which one works best for you
4. **Edit the output** - The AI is powerful but not perfect, fine-tune as needed

## Support 🆘

If you encounter issues:
1. Check this README's Troubleshooting section
2. Verify your API key is valid at https://console.anthropic.com
3. Make sure Node.js is properly installed
4. Try stopping and restarting the application

---

Enjoy converting your emails! 🚀
