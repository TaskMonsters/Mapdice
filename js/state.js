/**
 * State Management Module
 * Handles persistence of game state to localStorage
 */

const GameState = (() => {
  const STORAGE_KEY = 'map-dice-state';
  const DEFAULT_STATE = {
    soundEnabled: true,
    hapticEnabled: true,
    rollHistory: [],
    lastRoll: null,
    mapGridSize: 4,
    currentGenre: 'fantasy'
  };

  // Initialize state from localStorage or use defaults
  let state = (() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_STATE, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Error loading state from localStorage:', e);
    }
    return { ...DEFAULT_STATE };
  })();

  /**
   * Save current state to localStorage
   */
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving state to localStorage:', e);
    }
  };

  /**
   * Get current state
   */
  const getState = () => ({ ...state });

  /**
   * Set last roll result
   */
  const setLastRoll = (rollData) => {
    state.lastRoll = rollData;
    state.rollHistory.push({
      ...rollData,
      timestamp: Date.now()
    });
    // Keep only last 50 rolls
    if (state.rollHistory.length > 50) {
      state.rollHistory = state.rollHistory.slice(-50);
    }
    save();
  };

  /**
   * Get last roll
   */
  const getLastRoll = () => state.lastRoll ? { ...state.lastRoll } : null;

  /**
   * Get roll history
   */
  const getRollHistory = () => [...state.rollHistory];

  /**
   * Toggle sound setting
   */
  const toggleSound = () => {
    state.soundEnabled = !state.soundEnabled;
    save();
  };

  /**
   * Get sound setting
   */
  const isSoundEnabled = () => state.soundEnabled;

  /**
   * Toggle haptic setting
   */
  const toggleHaptic = () => {
    state.hapticEnabled = !state.hapticEnabled;
    save();
  };

  /**
   * Get haptic setting
   */
  const isHapticEnabled = () => state.hapticEnabled;

  /**
   * Set map grid size
   */
  const setMapGridSize = (size) => {
    state.mapGridSize = size;
    save();
  };

  /**
   * Get map grid size
   */
  const getMapGridSize = () => state.mapGridSize;

  /**
   * Set current genre
   */
  const setCurrentGenre = (genreId) => {
    state.currentGenre = genreId;
    save();
  };

  /**
   * Get current genre
   */
  const getCurrentGenre = () => state.currentGenre;

  /**
   * Reset all state to defaults
   */
  const reset = () => {
    state = { ...DEFAULT_STATE };
    save();
  };

  /**
   * Clear roll history
   */
  const clearHistory = () => {
    state.rollHistory = [];
    save();
  };

  return {
    getState,
    setLastRoll,
    getLastRoll,
    getRollHistory,
    toggleSound,
    isSoundEnabled,
    toggleHaptic,
    isHapticEnabled,
    setMapGridSize,
    getMapGridSize,
    setCurrentGenre,
    getCurrentGenre,
    reset,
    clearHistory
  };
})();
