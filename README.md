# 📑 Tab Saver Pro

A lightweight Chrome extension to save and restore your browser tabs with ease. Never lose your important tabs again!

[![Chrome Web Store](https://img.shields.io/badge/Chrome-Web%20Store-blue)](https://chrome.google.com/webstore)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 📖 Overview

Tab Saver Pro helps you organize your browsing sessions by saving groups of tabs into collections. Perfect for research, work projects, or managing multiple contexts.

## ✨ Features

- 💾 **Save unlimited tab collections** with custom names
- 🔄 **One-click restore** all tabs from any collection
- 📊 **Tab count display** for each collection
- 🕐 **Timestamp** on every saved collection
- 🗑️ **Easy deletion** of individual collections or all at once
- 🎨 **Beautiful gradient UI** with modern design
- ⚡ **Fast & lightweight** - no performance impact
- 🔒 **Privacy-focused** - all data stored locally on your device
- 🌐 **Works offline** - no internet connection required

## 📁 Project Structure

```
Tab Saver Extension/
├── manifest.json       # Extension configuration
├── popup.html         # Main user interface
├── popup.js           # Core functionality
├── style.css          # Styling
├── icons/             # Extension icons
└── README.md          # Documentation
```

## 🚀 Installation

### For Users

1. Download from Chrome Web Store (coming soon)
2. Click "Add to Chrome"
3. Start saving your tabs!

### For Developers

#### Prerequisites

Before loading the extension, you need to add icons in the `icons/` folder:

**Required icon sizes:**
- `icon16.png` (16×16 pixels)
- `icon48.png` (48×48 pixels)  
- `icon128.png` (128×128 pixels)

#### Loading the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `Tab Saver Extension` folder
5. The extension icon will appear in your browser toolbar

## 📖 Usage Guide

### Saving Tabs

1. Click the Tab Saver Pro icon in your browser toolbar
2. Enter a name for your collection (e.g., "Work Project", "Research")
3. Click **Save All Tabs**
4. All currently open tabs are now saved!

### Restoring Tabs

1. Click the extension icon to open the popup
2. Browse your saved collections
3. Click **Restore Tabs** on any collection
4. All tabs from that collection will open in new tabs

### Managing Collections

- **Delete a collection**: Click the "Delete" button next to any collection
- **Clear all**: Use the "Clear All Collections" button to remove everything

## 🧪 Testing

Before publishing, test the following scenarios:

- [ ] Open 5-10 tabs in your browser
- [ ] Save them as a collection with a custom name
- [ ] Close all tabs
- [ ] Open the extension and restore the collection
- [ ] Verify all tabs opened correctly
- [ ] Save multiple collections
- [ ] Delete individual collections
- [ ] Test "Clear All Collections" functionality

## 🛠️ Development

### Tech Stack

- **HTML/CSS/JavaScript** - Core technologies
- **Chrome Extension API** - For tab management
- **Local Storage** - For data persistence

### Building

No build process required. The extension runs directly from source files.

### Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🗺️ Roadmap

### Version 2.0
- [ ] Search functionality for collections
- [ ] Tags and categories
- [ ] Export/Import collections (JSON format)
- [ ] Keyboard shortcuts
- [ ] Dark mode toggle
- [ ] Usage statistics

### Version 3.0
- [ ] Cloud sync across devices
- [ ] Share collections with others
- [ ] Scheduled auto-save
- [ ] Browser history integration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

If you find this extension helpful, consider:
- ⭐ Starring this repository
- 🐛 Reporting bugs or suggesting features via [Issues](../../issues)
- 📢 Sharing with others who might benefit

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

Thanks to all contributors and users who provide feedback to make this extension better!

---

**Made with 💜 for productivity enthusiasts**
