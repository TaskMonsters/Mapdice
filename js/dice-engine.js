/**
 * Dice Engine Module
 * Each die represents a different terrain category
 */

const DiceEngine = (() => {
  // Category keys - same for all genres
  const diceCategories = [
    'settlements',
    'agriculture',
    'terrain',
    'peaks',
    'water',
    'forests'
  ];

  // Override for sci-fi and horror which have different category names
  const getCategoryKeysForGenre = (genreId) => {
    if (genreId === 'scifi') {
      return ['settlements', 'technology', 'terrain', 'infrastructure', 'water', 'wasteland'];
    } else if (genreId === 'horror') {
      return ['settlements', 'undead', 'terrain', 'structures', 'water', 'corruption'];
    } else if (genreId === 'thriller') {
      return ['settlements', 'infrastructure', 'terrain', 'danger', 'surveillance', 'hideouts'];
    }
    // Fantasy
    return diceCategories;
  };

  let selectedDice = [true, true, true, true, true, true]; // All selected by default
  let lastRoll = null;

  /**
   * Get all dice with their assigned categories
   */
  const getAllDice = () => {
    const genreId = GameState.getCurrentGenre();
    const genreData = CustomData.getGenreData(genreId);
    const categoryKeys = Object.keys(genreData).slice(0, 6);

    return categoryKeys.map((categoryKey, index) => ({
      index,
      categoryKey,
      category: genreData[categoryKey],
      isSelected: selectedDice[index]
    }));
  };

  /**
   * Toggle a die selection
   */
  const toggleDie = (index) => {
    if (index >= 0 && index < 6) {
      selectedDice[index] = !selectedDice[index];
    }
  };

  /**
   * Get selected dice
   */
  const getSelectedDice = () => {
    return [...selectedDice];
  };

  /**
   * Get number of selected dice
   */
  const getSelectedCount = () => {
    return selectedDice.filter(Boolean).length;
  };

  /**
   * Get a cryptographically secure random number
   */
  const getSecureRandom = (max) => {
    if (!window.crypto || !window.crypto.getRandomValues) {
      return Math.floor(Math.random() * max);
    }
    
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  };

  /**
   * Perform a roll
   */
  const performRoll = () => {
    const results = [];
    const genreId = GameState.getCurrentGenre();
    const genreData = CustomData.getGenreData(genreId);
    const categoryKeys = Object.keys(genreData).slice(0, 6);
    
    // Add timestamp nonce to force state change
    const rollNonce = Date.now() + Math.random();

    selectedDice.forEach((isSelected, index) => {
      if (isSelected) {
        const categoryKey = categoryKeys[index];
        const category = genreData[categoryKey];
        const availableValues = category.values.length;
        
        // Generate fresh random index every time
        const randomIndex = getSecureRandom(availableValues);
        const value = category.values[randomIndex];
        
        results.push({
          dieIndex: index,
          categoryKey: categoryKey,
          categoryName: category.name,
          categoryIcon: category.icon,
          categoryColor: category.color,
          emoji: value.emoji,
          text: value.text
        });
      }
    });

    // Create new roll object with nonce to prevent state reuse
    lastRoll = {
      results: results,
      timestamp: Date.now(),
      rollNonce: rollNonce
    };

    return lastRoll;
  };

  /**
   * Get last roll
   */
  const getLastRoll = () => {
    return lastRoll;
  };

  /**
   * Get category for a specific die
   */
  const getCategoryForDie = (dieIndex) => {
    const genreId = GameState.getCurrentGenre();
    const genreData = CustomData.getGenreData(genreId);
    const categoryKeys = Object.keys(genreData).slice(0, 6);
    const categoryKey = categoryKeys[dieIndex];
    return genreData[categoryKey];
  };

  return {
    getAllDice,
    toggleDie,
    getSelectedDice,
    getSelectedCount,
    performRoll,
    getLastRoll,
    getCategoryForDie
  };
})();
