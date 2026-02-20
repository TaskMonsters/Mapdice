/**
 * Custom Data Management Module
 * Handles user-created and edited genres, categories, and dice values
 */

const CustomData = (() => {
  const STORAGE_KEY = 'map-dice-custom-data';
  
  // Load custom data from localStorage
  let customData = (() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading custom data from localStorage:', e);
    }
    return {
      customGenres: {},
      editedGenres: {}
    };
  })();

  /**
   * Save custom data to localStorage
   */
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customData));
    } catch (e) {
      console.error('Error saving custom data to localStorage:', e);
    }
  };

  /**
   * Get all genres (built-in + custom + edited)
   */
  const getAllGenres = () => {
    const builtInGenres = GENRES.map(g => ({ ...g, isCustom: false }));
    const customGenres = Object.keys(customData.customGenres).map(id => ({
      id,
      name: customData.customGenres[id].name,
      icon: customData.customGenres[id].icon,
      isCustom: true
    }));
    return [...builtInGenres, ...customGenres];
  };

  /**
   * Get terrain data for a genre (with custom edits applied)
   */
  const getGenreData = (genreId) => {
    // Check if it's a custom genre
    if (customData.customGenres[genreId]) {
      return customData.customGenres[genreId].data;
    }
    
    // Check if it's an edited built-in genre
    if (customData.editedGenres[genreId]) {
      return customData.editedGenres[genreId];
    }
    
    // Return original built-in data
    return TERRAIN_DATA[genreId] || TERRAIN_DATA.fantasy;
  };

  /**
   * Save edited genre data
   */
  const saveEditedGenre = (genreId, genreData) => {
    if (customData.customGenres[genreId]) {
      // Update custom genre
      customData.customGenres[genreId].data = genreData;
    } else {
      // Update edited built-in genre
      customData.editedGenres[genreId] = genreData;
    }
    save();
  };

  /**
   * Create a new custom genre
   */
  const createCustomGenre = (name, icon) => {
    const id = 'custom_' + Date.now();
    
    // Create default structure with 6 categories
    const defaultCategories = {
      category1: {
        name: "Category 1",
        color: "#dc2626",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      },
      category2: {
        name: "Category 2",
        color: "#eab308",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      },
      category3: {
        name: "Category 3",
        color: "#16a34a",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      },
      category4: {
        name: "Category 4",
        color: "#0ea5e9",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      },
      category5: {
        name: "Category 5",
        color: "#8b5cf6",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      },
      category6: {
        name: "Category 6",
        color: "#ec4899",
        icon: "🎲",
        values: [
          { emoji: "1️⃣", text: "Value 1" },
          { emoji: "2️⃣", text: "Value 2" },
          { emoji: "3️⃣", text: "Value 3" },
          { emoji: "4️⃣", text: "Value 4" },
          { emoji: "5️⃣", text: "Value 5" },
          { emoji: "6️⃣", text: "Value 6" }
        ]
      }
    };
    
    customData.customGenres[id] = {
      name,
      icon,
      data: defaultCategories
    };
    
    save();
    return id;
  };

  /**
   * Delete a custom genre
   */
  const deleteCustomGenre = (genreId) => {
    if (customData.customGenres[genreId]) {
      delete customData.customGenres[genreId];
      save();
      return true;
    }
    return false;
  };

  /**
   * Reset a built-in genre to defaults
   */
  const resetGenreToDefault = (genreId) => {
    if (customData.editedGenres[genreId]) {
      delete customData.editedGenres[genreId];
      save();
      return true;
    }
    return false;
  };

  /**
   * Check if a genre has been edited
   */
  const isGenreEdited = (genreId) => {
    return !!customData.editedGenres[genreId];
  };

  /**
   * Check if a genre is custom
   */
  const isGenreCustom = (genreId) => {
    return !!customData.customGenres[genreId];
  };

  /**
   * Export all custom data as JSON
   */
  const exportData = () => {
    return JSON.stringify(customData, null, 2);
  };

  /**
   * Import custom data from JSON
   */
  const importData = (jsonString) => {
    try {
      const imported = JSON.parse(jsonString);
      customData = imported;
      save();
      return true;
    } catch (e) {
      console.error('Error importing custom data:', e);
      return false;
    }
  };

  return {
    getAllGenres,
    getGenreData,
    saveEditedGenre,
    createCustomGenre,
    deleteCustomGenre,
    resetGenreToDefault,
    isGenreEdited,
    isGenreCustom,
    exportData,
    importData
  };
})();
