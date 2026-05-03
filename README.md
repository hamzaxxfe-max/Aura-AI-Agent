# Aura AI Agent - High-End PWA

A powerful, progressive web app AI assistant with elite coding capabilities, voice-to-voice interaction, and mega-file analysis. Built with React, Tailwind CSS, and integrated with Gemini and Groq AI APIs.

## Features

- **Elite Coder**: Professional code generation with syntax highlighting and copy-to-clipboard
- **Auto-Humanizer**: All AI outputs are naturally human-like to bypass AI detectors automatically
- **Instant Voice-to-Voice**: Real-time speech recognition and synthesis with auto-language detection
- **Mega-File Analyst**: Analyze files up to 1GB using Gemini's 1M context window
- **Smart Routing**: Automatically uses Groq (Llama 3) for quick chats and Gemini for complex tasks
- **Family Mode**: One-click access to all features, no complex menus
- **PWA Ready**: Install on Windows, iOS, and Android devices

## Design

- **Theme**: Deep Charcoal (#101214) with Royal Violet (#7C3AED) glassmorphism
- **Style**: Minimalist, futuristic with glowing Aura Pulse button
- **Responsive**: Optimized for mobile, tablet, and desktop

## Prerequisites

- Node.js 16+ and npm/yarn
- Modern browser (Chrome, Safari, Edge, Firefox)

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd Aura
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The built files will be in the `build/` directory. You can deploy this folder to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## PWA Installation

### On Desktop (Chrome/Edge)
1. Open the app in Chrome or Edge
2. Click the install icon in the address bar
3. Follow the prompts to install

### On iOS (Safari)
1. Open the app in Safari
2. Tap the Share button
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

### On Android (Chrome)
1. Open the app in Chrome
2. Tap the menu (three dots)
3. Tap "Add to Home Screen" or "Install App"
4. Follow the prompts

## API Configuration

API keys are already hard-coded in `src/services/aiService.js` for immediate family use:

- **Gemini API Key**: Integrated for file analysis and complex tasks
- **Groq API Key**: Integrated for quick responses using Llama 3

To change API keys, edit `src/services/aiService.js`:

```javascript
const GEMINI_API_KEY = 'your-gemini-key';
const GROQ_API_KEY = 'your-groq-key';
```

## Usage

### Chat Mode
- Type messages in the input field
- Press Enter or click Send
- Use voice button for speech input
- Copy responses with one click

### Voice Mode
- Tap the glowing Aura Pulse button
- Speak your command
- Auto-detects language
- Results appear in chat

### Elite Coder
- Select programming language
- Describe the code you need
- Click "Generate Code"
- Copy generated code with syntax highlighting

### File Analyst
- Drag and drop or click to upload files
- Supports: text, code, PDFs, Office docs (up to 1GB)
- Add custom analysis prompt
- Click "Analyze File"
- View and copy results

## Project Structure

```
Aura/
├── public/
│   ├── index.html          # HTML entry point
│   ├── manifest.json       # PWA manifest
│   ├── sw.js              # Service worker
│   ├── icon-192.svg       # 192x192 icon
│   └── icon-512.svg       # 512x512 icon
├── src/
│   ├── components/
│   │   ├── ChatInterface.js    # Chat UI
│   │   ├── EliteCoder.js       # Code generation
│   │   ├── FileAnalyst.js      # File analysis
│   │   └── VoiceButton.js      # Voice interaction
│   ├── services/
│   │   └── aiService.js        # AI integration (Gemini + Groq)
│   ├── App.js              # Main app component
│   ├── index.css           # Tailwind + custom styles
│   ├── index.js            # Entry point
│   └── serviceWorkerRegistration.js
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Smart Routing Logic

The app automatically routes requests to the best AI:

- **Groq (Llama 3)**: Quick chats, simple queries, fast responses
- **Gemini 1.5 Pro**: File analysis, code generation, complex research

## Auto-Humanizer

All AI responses include a system prompt that:
- Varies sentence length naturally
- Avoids AI clichés
- Uses contractions naturally
- Writes like a genuine human conversation
- Bypasses AI detection tools

## Browser Support

- **Best**: Chrome, Edge, Safari (latest versions)
- **Voice Features**: Chrome, Safari, Edge (Web Speech API)
- **PWA Installation**: Chrome, Edge, Safari (iOS), Chrome (Android)

## Troubleshooting

### Voice not working
- Ensure you're using Chrome, Safari, or Edge
- Check microphone permissions
- Try HTTPS (required for voice features in production)

### PWA not installing
- Ensure you're on HTTPS or localhost
- Check browser supports PWA installation
- Clear cache and try again

### File analysis failing
- Check file size (max 1GB)
- Ensure file format is supported
- Check API key in aiService.js

## Deployment

### Netlify
1. Run `npm run build`
2. Drag the `build` folder to Netlify
3. Deploy

### Vercel
1. Run `npm run build`
2. Deploy the `build` folder
3. Or connect Git repository

### GitHub Pages
1. Run `npm run build`
2. Push to GitHub
3. Enable GitHub Pages in repository settings
4. Select `build` folder as source

## License

This project is for personal family use. API keys are provided for immediate use.

## Support

For issues or questions, check the troubleshooting section or ensure all dependencies are properly installed.
