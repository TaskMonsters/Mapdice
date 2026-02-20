# Map Dice - Progressive Web App

A beautiful, interactive Progressive Web App for generating unique map sections using dice rolls. Perfect for cartographers, fantasy writers, worldbuilders, and tabletop RPG players.

## Features

✨ **Core Features:**
- 🎲 Roll 6 terrain dice to generate map sections
- 🗺️ Beautiful 3D dice visualization using Three.js
- 🏰 Multiple genres: Fantasy, Sci-Fi, Horror, Thriller, and custom genres
- ✏️ **NEW:** Edit dice label names and category names
- ➕ **NEW:** Create custom genres with personalized dice values
- 🎨 Colorful, interactive map tile generation
- 📱 Fully responsive design for mobile and desktop
- 🌙 Dark/Light theme support
- 🔊 Sound effects and haptic feedback
- 💾 **NEW:** All customizations saved to localStorage

🚀 **PWA Features:**
- ✅ Installable on mobile and desktop
- ✅ Works offline with Service Worker
- ✅ Fast loading with aggressive caching
- ✅ Add to home screen support
- ✅ Standalone app mode

## Product Details

- **Includes:** 6 terrain dice
- **Size:** Virtual 16mm dice
- **Material:** Digital (no physical product)
- **Perfect for:** Cartographers, fantasy writers, D&D players, tabletop RPG enthusiasts

## How to Use

### Basic Usage

1. **Choose a Genre:** Select from Fantasy, Sci-Fi, Horror, Thriller, or your custom genres
2. **Select Terrain Types:** Choose which terrain types to include in your map (all 6 are selected by default)
3. **Roll the Dice:** Click the "Roll the Dice" button to generate a map section
4. **View Your Map:** See the generated map tiles with terrain types
5. **Reset View:** Click "Reset View" to return to the 3D dice display

### Customization Features (NEW!)

#### Editing an Existing Genre
1. Select the genre you want to customize
2. Click the **"✏️ Edit Genre"** button
3. Modify category names, icons, colors, and dice values
4. Scroll through all 6 categories to make your changes
5. Click **"Save Changes"** to apply your edits

#### Creating a Custom Genre
1. Click the **"➕ New Genre"** button
2. Enter a genre icon (emoji) and name
3. Click **"Create Genre"**
4. The editor will open with default categories
5. Customize all categories and dice values to your liking
6. Click **"Save Changes"** to finalize your custom genre

All customizations are automatically saved and will persist across browser sessions!

For detailed instructions, see [FEATURES.md](FEATURES.md).

### Keyboard Shortcuts
- **Space:** Roll the dice
- **R:** Reset view to show 3D dice

## Installation

### As a Web App
1. Open `index.html` in a modern web browser
2. On mobile: Look for "Add to Home Screen" option in your browser menu
3. On desktop: Look for "Install" option in the address bar

### Local Development
Simply open `index.html` in any modern browser. No build process required!

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure

```
map-dice-pwa/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── css/
│   └── app.css            # Main stylesheet
├── js/
│   ├── app.js             # Entry point
│   ├── terrain-data.js    # Terrain definitions
│   ├── state.js           # State management
│   ├── dice-engine.js     # Dice rolling logic
│   ├── dice-3d.js         # 3D visualization
│   ├── map-generator.js   # Map generation
│   ├── ui.js              # UI rendering
│   ├── custom-data.js     # Custom genre data management (NEW)
│   └── editor.js          # Genre editor UI (NEW)
├── icons/
│   ├── icon-192.png       # App icon (192x192)
│   ├── icon-512.png       # App icon (512x512)
│   ├── icon.svg           # Maskable icon
│   └── favicon.png        # Favicon
└── README.md              # This file
```

## Terrain Types

| Terrain | Icon | Description |
|---------|------|-------------|
| Cities & Castles | 🏰 | Urban settlements with buildings and fortifications |
| Farms & Plains | 🌾 | Agricultural lands with crops and pastures |
| Hills & Mesas | ⛰️ | Elevated terrain with rolling hills |
| Mountains | 🏔️ | High peaks and alpine terrain |
| Water | 🌊 | Rivers, lakes, and water bodies |
| Forests | 🌲 | Dense vegetation and woodland areas |

## Technologies Used

- **Three.js:** 3D dice visualization
- **Service Workers:** Offline support
- **LocalStorage:** State persistence
- **Web Audio API:** Sound effects
- **Vibration API:** Haptic feedback
- **Responsive CSS:** Mobile-first design

## Performance

- ⚡ Instant loading (all assets cached)
- 📦 Minimal bundle size (~200KB)
- 🎯 60 FPS animations
- 🔋 Optimized for battery life

## Accessibility

- ♿ Keyboard navigation support
- 🎯 Focus indicators
- 📢 ARIA labels
- 🔤 Readable font sizes
- 🎨 High contrast theme option

## Offline Support

The app works completely offline thanks to Service Worker caching. All assets are cached on first visit, allowing you to:
- Roll dice without internet
- View map history
- Access all features offline

## Data Privacy

- 📍 No location tracking
- 🔒 No external API calls
- 💾 All data stored locally
- 🚫 No analytics or tracking

## Tips for Map Generation

1. **Custom Themes:** Try selecting specific terrain types for themed maps
2. **Multiple Rolls:** Generate several maps and combine them for larger worlds
3. **Export:** Take screenshots of your generated maps
4. **Offline Play:** Install the app for offline D&D sessions

## Troubleshooting

**3D dice not showing?**
- Ensure WebGL is enabled in your browser
- Try a different browser
- Check browser console for errors

**Sound not working?**
- Check browser audio permissions
- Ensure sound is enabled in app settings
- Try toggling sound off and on

**Offline mode not working?**
- Ensure Service Worker is registered
- Check browser's offline storage permissions
- Try refreshing the page

## Recent Enhancements (v2.0)

- ✅ **Edit dice label names** - Customize text and emojis for each dice face
- ✅ **Edit category names** - Rename and customize the 6 dice categories
- ✅ **Create custom genres** - Build entirely new genres from scratch
- ✅ **localStorage persistence** - All customizations saved automatically
- ✅ **Genre editor UI** - Beautiful, scrollable editor interface
- ✅ **Custom badges** - Visual indicators for user-created genres

## Future Enhancements

- 🎨 Export/import custom genres as JSON
- 📊 Map statistics and analysis
- 🎯 Share custom genres via URL
- 🌍 Preset genre templates
- 💾 Map export (PNG, SVG)
- 🔗 Share maps with friends
- 🗑️ Delete or duplicate genres

## License

MIT License - Feel free to use and modify!

## Credits

Created with ❤️ for mapmakers, worldbuilders, and adventure seekers.

Inspired by the joy of tabletop gaming and creative worldbuilding.

---

**Happy Mapping! 🗺️🎲**
