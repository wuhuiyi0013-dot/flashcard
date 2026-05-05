# 🎓 German Grammar Flashcards

A beautiful, interactive web application for learning German grammar. Study German cases, tenses, verbs, and more with an intuitive flashcard interface.

## ✨ Features

- 🎯 **Interactive Flashcards** - Click to flip and reveal answers
- 📊 **Progress Tracking** - Track correct and incorrect answers
- 💾 **Local Storage** - Your progress is saved automatically
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- ⚡ **Fast & Lightweight** - Pure HTML, CSS, and JavaScript
- 🌐 **No Backend Needed** - Runs 100% in your browser

## 🚀 Live Demo

Your app is deployed and live at: **https://wuhuiyi0013-dot.github.io/**

Visit it now and start learning German! 🇩🇪

## 📥 Installation

### Option 1: Use Online (No Installation Needed)
Just visit: https://wuhuiyi0013-dot.github.io/

### Option 2: Run Locally
```bash
# Clone the repository
git clone https://github.com/wuhuiyi0013-dot/wuhuiyi0013-dot.github.io.git
cd wuhuiyi0013-dot.github.io

# Start a local server
python -m http.server 8000
# or with Python 3
python3 -m http.server 8000

# Open http://localhost:8000 in your browser
```

### Option 3: Use as Browser Extension
You can also use this as a browser extension by loading it in Chrome/Firefox with a `manifest.json`.

## 📖 How to Use

1. **View a Card** - Read the German text and question
2. **Flip the Card** - Click on the card to reveal the English translation
3. **Mark Your Answer** - Click "✓ Got it" if you knew it, "✗ Missed it" if you didn't
4. **Track Progress** - See your stats at the top (Correct/Incorrect/Progress)
5. **Reset** - Start over with the "Reset Progress" button

## 📋 Data Format

The flashcards are stored in `flashcard_data.json`. Each card object has:

```json
{
  "question": "Topic/Hint",
  "german": "German text",
  "english": "English translation",
  "category": "Category name"
}
```

### Example:
```json
[
  {
    "question": "Nominative Case",
    "german": "Der Mann sitzt.",
    "english": "The man is sitting.",
    "category": "Cases"
  },
  {
    "question": "Present Tense",
    "german": "Ich lerne Deutsch.",
    "english": "I learn German.",
    "category": "Tenses"
  }
]
```

## 🎨 Customize

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary: #4f46e5;      /* Main color - currently indigo */
    --secondary: #ec4899;    /* Accent color - currently pink */
    --success: #10b981;      /* Correct color - currently green */
    --danger: #ef4444;       /* Incorrect color - currently red */
    --background: #f3f4f6;   /* Background color */
    --card-bg: #ffffff;      /* Card background */
}
```

### Add More Cards
Edit `flashcard_data.json` and add new objects to the array:
```json
{
  "question": "Your Question",
  "german": "German example",
  "english": "English translation",
  "category": "Your Category"
}
```

### Change App Title
Edit `index.html`:
```html
<title>Your App Title</title>
<h1>🎓 Your Title Here</h1>
```

## 🛠️ Development

### Project Structure
```
├── index.html              # Main HTML file
├── styles.css             # All styling
├── script.js              # All JavaScript logic
├── flashcard_data.json    # Your flashcard data
└── README.md              # This file
```

### Add More Features
You can easily extend the app by modifying:
- `index.html` - Add new UI elements
- `styles.css` - Add new animations and styles
- `script.js` - Add new functionality

### Local Testing
```bash
# Serve locally
python -m http.server 8000

# Open in browser
http://localhost:8000
```

## 🔄 Deploy Updates

To update your live app:

```bash
# Make changes to your files
# Then commit and push to GitHub

git add .
git commit -m "Update flashcards and styling"
git push origin main

# Your changes will be live in seconds!
```

## 🌐 Deploy to Other Platforms

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir .
```

### GitHub Pages (Already Set Up!)
Your site is automatically deployed to: `https://wuhuiyi0013-dot.github.io/`

## 💡 Pro Tips

### Add Categories Filter
Modify `script.js` to filter cards by category:
```javascript
const category = 'Cases';
const filteredCards = cards.filter(card => card.category === category);
```

### Export Progress
Save your statistics:
```javascript
const stats = {
  correct: correctCount,
  incorrect: incorrectCount,
  accuracy: (correctCount / (correctCount + incorrectCount) * 100).toFixed(1)
};
```

### Connect to Backend
Replace the `fetch('flashcard_data.json')` call with an API endpoint:
```javascript
fetch('https://your-api.com/flashcards')
  .then(response => response.json())
  .then(data => loadCards(data));
```

## 📱 Responsive Design

The app is fully responsive:
- **Desktop** - Full width with optimized layout
- **Tablet** - Adapts to screen size
- **Mobile** - Single column, touch-friendly buttons

## 🎓 Sample Cards Included

The app comes with sample German grammar cards:
- Nominative, Accusative, Dative, Genitive cases
- Present & Past tense examples
- Separable & Reflexive verbs

## 📝 License

MIT License - feel free to use and modify this project!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Fork this project
- Submit pull requests
- Report issues
- Suggest improvements

## 📧 Support

For issues or questions, create an issue on GitHub: 
https://github.com/wuhuiyi0013-dot/wuhuiyi0013-dot.github.io/issues

---

**Happy Learning! 🎓 Viel Erfolg beim Deutschlernen!**

Built with ❤️ | Deployed on GitHub Pages | [Visit Live App →](https://wuhuiyi0013-dot.github.io/)
