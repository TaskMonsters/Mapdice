# MAP Dice PWA - Enhanced Features

## New Customization Capabilities

This enhanced version of the MAP Dice PWA now includes powerful customization features that allow users to personalize their map generation experience.

### Feature Overview

The application now supports three major customization capabilities:

1. **Edit Dice Label Names** - Customize the text and emoji for each dice face value
2. **Edit Dice Category Names** - Rename and customize the 6 dice categories with custom icons and colors
3. **Add New Genres** - Create entirely new genres with custom categories and dice values

All customizations are automatically saved to browser localStorage and persist across sessions.

---

## How to Use the New Features

### Editing an Existing Genre

To customize an existing genre (Fantasy, Sci-Fi, Horror, or Thriller):

1. Select the genre you want to edit from the genre selector at the top of the page
2. Click the **"✏️ Edit Genre"** button below the genre selector
3. The editor modal will open, displaying all 6 categories with their respective dice values
4. Make your desired changes:
   - **Category Icon**: Change the emoji that represents the category
   - **Category Name**: Rename the category (e.g., change "Settlements" to "Cities")
   - **Category Color**: Click the color picker to change the category's theme color
   - **Dice Values**: For each of the 6 dice faces, you can:
     - Change the emoji that appears on the dice
     - Change the label text that describes that dice value
5. Scroll through the editor to see all 6 categories
6. Click **"Save Changes"** to apply your edits, or **"Cancel"** to discard them

Your changes will be saved immediately and will persist even after closing the browser.

### Creating a New Custom Genre

To create an entirely new genre from scratch:

1. Click the **"➕ New Genre"** button in the genre selector
2. A dialog will appear asking for:
   - **Genre Icon**: Enter an emoji to represent your genre (e.g., ⚙️ for Steampunk)
   - **Genre Name**: Enter a name for your genre (e.g., "Steampunk", "Post-Apocalyptic", "Cyberpunk")
3. Click **"Create Genre"**
4. The editor will automatically open with your new genre, pre-populated with default categories and values
5. Customize all 6 categories and their dice values as described in the "Editing an Existing Genre" section
6. Click **"Save Changes"** when you're done

Your custom genre will appear in the genre selector with a **"Custom"** badge and can be used just like the built-in genres.

---

## Technical Implementation

### New Modules Added

**`js/custom-data.js`** - Custom data management module that handles:
- Loading and saving custom genre data to localStorage
- Merging custom data with default terrain data
- Managing genre creation and updates
- Providing data access methods for other modules

**`js/editor.js`** - Editor UI module that provides:
- Genre editor modal with scrollable interface
- Category and dice value editing forms
- New genre creation dialog
- Save/cancel functionality with data validation

### Modified Modules

**`js/ui.js`** - Updated to:
- Integrate custom data loading on initialization
- Display custom genres in the genre selector
- Show "Custom" badges for user-created genres
- Add "Edit Genre" button to the interface

**`js/dice-engine.js`** - Updated to:
- Use custom data when available
- Fall back to default data for built-in genres

**`index.html`** - Updated to:
- Include the new custom-data.js and editor.js modules
- Ensure proper loading order for dependencies

**`css/app.css`** - Enhanced with:
- Editor modal styling with responsive design
- Form input styling for category and dice value editors
- Color picker integration
- Custom badge styling
- Scrollable container styling for long forms

### Data Storage

All custom data is stored in browser localStorage under the key `mapDiceCustomData`. The data structure includes:

```javascript
{
  customGenres: {
    "genreName": {
      icon: "emoji",
      categories: [
        {
          icon: "emoji",
          name: "Category Name",
          color: "#hexcolor",
          values: [
            { emoji: "emoji", text: "Label Text" },
            // ... 6 values per category
          ]
        },
        // ... 6 categories per genre
      ]
    }
  },
  genreOverrides: {
    "builtInGenreName": {
      // Same structure as customGenres
    }
  }
}
```

---

## User Experience Improvements

### Visual Feedback

- **Custom Badge**: User-created genres display a blue "Custom" badge in the genre selector
- **Scrollable Editor**: The editor modal supports scrolling for easy access to all categories
- **Color Coding**: Each category maintains its color theme throughout the interface
- **Toast Notifications**: Success messages appear when changes are saved

### Data Persistence

- All customizations are automatically saved to localStorage
- Changes persist across browser sessions
- No server or account required
- Data is stored locally on the user's device

### Responsive Design

- Editor modal adapts to different screen sizes
- Touch-friendly interface for mobile devices
- Scrollable containers for long content
- Accessible form controls

---

## Example Use Cases

### Customizing Fantasy Genre

A user might want to make the Fantasy genre more specific to their campaign world:

- Rename "Settlements" to "Dwarven Strongholds"
- Change dice values to include specific location names
- Adjust colors to match their world's aesthetic
- Add custom emojis that represent their unique setting

### Creating a Steampunk Genre

A user creating a Steampunk genre might include:

- **Machinery**: Clockwork Tower, Steam Engine, Airship Dock, etc.
- **Industrial Areas**: Factory, Coal Mine, Foundry, etc.
- **Victorian Elements**: Manor House, Gentleman's Club, Opera House, etc.
- **Technology**: Telegraph Station, Rail Yard, Zeppelin Port, etc.

### Creating a Post-Apocalyptic Genre

Categories might include:

- **Ruins**: Collapsed Building, Abandoned Mall, Crumbling Highway, etc.
- **Resources**: Water Source, Food Cache, Fuel Depot, etc.
- **Dangers**: Radiation Zone, Raider Camp, Toxic Waste, etc.
- **Survivors**: Safe Haven, Trading Post, Fortified Settlement, etc.

---

## Browser Compatibility

The enhanced features work in all modern browsers that support:

- localStorage API
- ES6 JavaScript
- CSS Grid and Flexbox
- HTML5 form controls

Tested and confirmed working in:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Future Enhancement Possibilities

Potential features for future versions:

- Export/import custom genres as JSON files
- Share custom genres with other users via URL
- Delete or duplicate existing genres
- Reorder categories within a genre
- Add more than 6 categories per genre
- Custom dice face counts (d4, d8, d10, d12, d20)
- Image uploads for category icons instead of emojis
- Preset genre templates for quick customization

---

## Support

For questions, issues, or feature requests, please refer to the main README.md file or contact the development team.

Enjoy creating your custom map dice genres!
