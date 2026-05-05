# 🎓 Flashcard

A beautiful browser extension for learning German grammar through interactive flashcards.

## ✨ Features

- 📚 **Interactive Flashcards** - Learn German grammar with spaced repetition
- 🎨 **Beautiful UI** - Modern, responsive design with smooth animations
- 💡 **Detailed Explanations** - Grammar explanations with keyword analysis
- 📝 **Practice Exercises** - Create your own sentences using grammar patterns
- 📊 **Progress Tracking** - Monitor your learning accuracy and completion rate
- 🌐 **Offline Support** - Works without internet connection
- 🇩🇪 **Language Focus** - German grammar and vocabulary learning

## 📂 Project Structure

```
flashcard/
├── README.md                 # This file
├── popup.html               # Main UI and app structure
├── styles.css              # Styling and animations
├── script.js               # Core functionality and logic
├── flashcard_data.json     # Grammar card data
└── manifest.json           # Extension configuration (if applicable)
```

## 🚀 Installation

### As a Chrome/Brave Extension:

1. Clone or download this repository
2. Open Chrome/Brave and go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked" and select this folder
5. The extension will appear in your extensions menu

### As a Standalone Web App:

1. Simply open `popup.html` in your browser
2. Or serve locally with: `python -m http.server 8000`

## 📖 Usage

1. **View Cards** - Navigate through flashcards using Previous/Next buttons
2. **Read Explanations** - Each card shows grammar explanations
3. **Expand Keywords** - Click on keyword cards to see meanings and synonyms
4. **Practice** - Write example sentences in the practice section
5. **Track Progress** - Monitor your completion rate in the header

### Card Structure

Each flashcard contains:
- **Sentence** - Example German sentence
- **Context** - Where the sentence comes from
- **Grammar Explanation** - Detailed grammar notes
- **Keywords** - Vocabulary with definitions and synonyms
- **Practice Section** - Write your own sentences
- **Reference Examples** - Example sentences and translations

## 📋 Data Format

Cards are stored in `flashcard_data.json`. Each card should follow this structure:

```json
{
  "cards": [
    {
      "id": 1,
      "sentence": "German sentence example",
      "context": "Context or source",
      "explanation": {
        "grammar": "Grammar explanation",
        "keyWords": {
          "word": {
            "meaning": "Definition",
            "usage": "Usage notes",
            "synonym": {
              "synonymWord": "Synonym explanation"
            }
          }
        }
      },
      "exampleUserSentences": [
        {
          "sentence": "Example sentence",
          "translation": "English translation",
          "explanation": "Why this example"
        }
      ]
    }
  ]
}
```

## 🎨 Customization

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary: #8b5cf6;      /* Purple */
    --secondary: #ec4899;    /* Pink */
    --accent: #f59e0b;       /* Orange */
    --success: #10b981;      /* Green */
    --danger: #ef4444;       /* Red */
    --dark: #1f2937;         /* Dark Gray */
    --light: #f9fafb;        /* Light Gray */
    --border: #e5e7eb;       /* Border */
}
```

### Title and Language

Edit `popup.html` to change:
- `<title>` tag for extension name
- `<h1>` in header for app title
- Replace Chinese text with your preferred language

## 🛠️ Development

### Adding New Cards

1. Edit `flashcard_data.json`
2. Add new card objects following the structure above
3. The app automatically loads and displays all cards

### Local Testing

```bash
# Serve locally
python -m http.server 8000

# Visit
http://localhost:8000/popup.html
```

### Browser Console

Debug in browser DevTools:
```javascript
console.log(cardsData);        // View all cards
console.log(userAnswers);      // View saved answers
console.log(currentCardIndex); // View current position
```

## 🔧 File Descriptions

### `popup.html`
Main HTML structure with:
- Header with progress indicators
- Card display container
- Navigation buttons

### `styles.css`
Complete styling including:
- Color variables and theming
- Responsive design for mobile/desktop
- Smooth animations and transitions
- Custom scrollbar styling

### `script.js`
Core functionality:
- Load and render cards
- Navigation between cards
- Save user responses
- Track progress and accuracy

### `flashcard_data.json`
Data storage with card definitions and examples

## 📱 Responsive Design

The app is fully responsive:
- **Desktop** - Full 700px width with optimized layout
- **Tablet** - Adapts to screen size with flexible grid
- **Mobile** - Single column, full width buttons

## 🎯 Features in Detail

### Smart Progress Tracking
- Shows current card number and total
- Displays overall accuracy percentage
- Marks cards as "Completed" or "Incomplete"

### Interactive Keyword Cards
- Click to expand and collapse
- Shows meanings, usage, and synonyms
- Visual feedback on hover

### Practice Section
- Real-time status feedback
- Quality assessment (Too Short, Filled, etc.)
- Persistent storage of your answers

## ⚡ Performance

- Lightweight with minimal dependencies
- Smooth animations using CSS transforms
- Efficient DOM updates
- Local storage for answers

## 📝 License

[Add your license here]

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues or feature requests, please open a GitHub issue.

---

**Happy Learning! 🚀 Viel Erfolg beim Deutschlernen!**
