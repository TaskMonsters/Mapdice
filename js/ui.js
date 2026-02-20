/**
 * UI Module
 * Each die represents a different terrain category
 */

const UI = (() => {
  let isRolling = false;
  let dice3DContainer = null;
  let resetTimer = null;
  let diceRollAudio = null;
  
  const audioContext = (() => {
    try {
      return new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  })();
  
  // Initialize dice roll sound
  const initDiceRollSound = () => {
    if (!diceRollAudio) {
      diceRollAudio = new Audio('sounds/dice-roll.mp3');
      diceRollAudio.volume = 0.6;
    }
  };
  
  const playDiceRollSound = () => {
    if (!GameState.isSoundEnabled()) return;
    initDiceRollSound();
    try {
      diceRollAudio.currentTime = 0;
      diceRollAudio.play().catch(e => console.error('Audio play failed:', e));
    } catch (e) {}
  };
  
  const stopDiceRollSound = () => {
    if (diceRollAudio) {
      try {
        diceRollAudio.pause();
        diceRollAudio.currentTime = 0;
      } catch (e) {}
    }
  };

  const playSound = (frequency = 800, duration = 100) => {
    if (!GameState.isSoundEnabled() || !audioContext) return;
    try {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (e) {}
  };

  const triggerHaptic = (pattern = 'light') => {
    if (!GameState.isHapticEnabled() || !navigator.vibrate) return;
    const patterns = { light: [10], medium: [20], heavy: [50], success: [50, 100, 50] };
    navigator.vibrate(patterns[pattern] || patterns.light);
  };

  /**
   * Setup 3D dice display
   */
  const setup3DDiceDisplay = () => {
    const allDice = DiceEngine.getAllDice();
    const lastRoll = DiceEngine.getLastRoll();
    
    const diceConfigs = [];
    
    allDice.forEach((die, index) => {
      if (die.isSelected) {
        let targetValue = null;
        
        if (lastRoll && lastRoll.results) {
          const result = lastRoll.results.find(r => r.dieIndex === index);
          if (result) {
            targetValue = { emoji: result.emoji, text: result.text };
          }
        }
        
        diceConfigs.push({
          dieIndex: index,
          values: die.category.values,
          targetValue: targetValue
        });
      }
    });
    
    if (diceConfigs.length > 0 && dice3DContainer) {
      Dice3D.addDice(diceConfigs);
    }
  };

  /**
   * Render the main app
   */
  const render = () => {
    const app = document.getElementById('app');
    const allDice = DiceEngine.getAllDice();
    const selectedCount = DiceEngine.getSelectedCount();
    const currentGenre = GameState.getCurrentGenre();
    const genres = CustomData.getAllGenres();
    const lastRoll = DiceEngine.getLastRoll();

    app.innerHTML = `
      <div class="app-container">
        <!-- Header -->
        <header class="app-header">
          <div class="logo">
            <span class="logo-icon">🗺️</span>
            <h1>Map Dice</h1>
          </div>
          <div class="header-buttons">
            <button class="icon-button" id="theme-toggle" aria-label="Toggle theme">
              🌙
            </button>
            <button class="icon-button" id="sound-toggle" aria-label="Toggle sound">
              ${GameState.isSoundEnabled() ? '🔊' : '🔇'}
            </button>
          </div>
        </header>

        <!-- Genre Selector -->
        <div class="genre-selector card">
          <h2 class="section-title">Choose Your Genre</h2>
          <p class="section-description">Select a map style to customize your terrain</p>
          <div class="genre-buttons">
            ${genres.map(genre => `
              <button 
                class="genre-button ${genre.id === currentGenre ? 'active' : ''}" 
                data-genre="${genre.id}"
                aria-label="Select ${genre.name} genre"
              >
                <span class="genre-icon">${genre.icon}</span>
                <span class="genre-name">${genre.name}</span>
                ${genre.isCustom ? '<span class="genre-badge">Custom</span>' : ''}
              </button>
            `).join('')}
            <button class="genre-button genre-button-add" onclick="Editor.showNewGenreDialog()" aria-label="Add new genre">
              <span class="genre-icon">➕</span>
              <span class="genre-name">New Genre</span>
            </button>
          </div>
          <div class="genre-actions">
            <button class="genre-edit-btn" onclick="Editor.showEditor('${currentGenre}')" aria-label="Edit current genre">
              ✏️ Edit Genre
            </button>
            ${CustomData.isGenreCustom(currentGenre) ? `
              <button class="genre-delete-btn" onclick="Editor.deleteGenre('${currentGenre}')" aria-label="Delete custom genre">
                🗑️ Delete
              </button>
            ` : ''}
          </div>
        </div>

        <!-- 3D Dice Display -->
        <div class="dice-display-3d" id="dice-display-3d" role="img" aria-label="3D dice display area">
          <!-- Three.js canvas will be inserted here -->
        </div>
        
        <!-- 2D Results Display (shown after roll) -->
        <div class="dice-results-2d" id="dice-results-2d" style="display: none;" role="region" aria-label="Map results" aria-live="polite">
          <!-- Map visualization will be inserted here -->
        </div>

        <!-- Roll Button -->
        <div class="roll-section">
          <button class="roll-button" id="roll-button" ${selectedCount === 0 ? 'disabled' : ''} aria-label="${selectedCount === 0 ? 'Select terrain types to roll' : 'Roll the dice'}">
            <span class="roll-icon">🎲</span>
            <span class="roll-text">${selectedCount === 0 ? 'Select Terrain' : 'Roll the Dice'}</span>
          </button>
          <button class="reset-button" id="reset-button" style="display: none;" aria-label="Reset view to show 3D dice">
            <span class="reset-icon">🔄</span>
            <span class="reset-text">Reset View</span>
          </button>
        </div>

        <!-- Dice Selector with Categories -->
        <div class="dice-selector card">
          <div class="dice-selector-header">
            <div>
              <h2 class="section-title">Select Terrain Types</h2>
              <p class="section-description">Choose which terrain types to include in your map</p>
            </div>
          </div>
          <div class="dice-category-grid">
            ${allDice.map((die, index) => `
              <button 
                class="dice-category-button ${die.isSelected ? 'selected' : ''}" 
                data-index="${index}"
                style="--category-color: ${die.category.color}"
                aria-label="${die.category.name} - ${die.isSelected ? 'Selected' : 'Not selected'}"
                aria-pressed="${die.isSelected}"
              >
                <div class="dice-number">${index + 1}</div>
                <div class="category-icon">${die.category.icon}</div>
                <div class="category-label">${die.category.name}</div>
                ${die.isSelected ? '<div class="checkmark">✓</div>' : ''}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    setupEventListeners();

    // Initialize 3D dice
    dice3DContainer = document.getElementById('dice-display-3d');
    if (dice3DContainer) {
      Dice3D.initScene(dice3DContainer);
      if (!isRolling) {
        setup3DDiceDisplay();
      }
    }
  };

  /**
   * Setup event listeners
   */
  const setupEventListeners = () => {
    // Roll button
    const rollButton = document.getElementById('roll-button');
    if (rollButton) {
      rollButton.addEventListener('click', performRoll);
    }

    // Reset button
    const resetButton = document.getElementById('reset-button');
    if (resetButton) {
      resetButton.addEventListener('click', () => {
        switchTo3D();
        playSound(600, 50);
        triggerHaptic('light');
      });
    }

    // Dice category buttons
    const diceButtons = document.querySelectorAll('.dice-category-button');
    diceButtons.forEach(button => {
      button.addEventListener('click', () => {
        const index = parseInt(button.dataset.index);
        DiceEngine.toggleDie(index);
        playSound(700, 50);
        triggerHaptic('light');
        render();
      });
    });

    // Genre buttons
    document.querySelectorAll('.genre-button').forEach(button => {
      button.addEventListener('click', (e) => {
        const genreId = e.currentTarget.dataset.genre;
        GameState.setCurrentGenre(genreId);
        playSound(700, 50);
        triggerHaptic('light');
        render();
      });
    });

    // Sound toggle
    document.getElementById('sound-toggle')?.addEventListener('click', () => {
      GameState.toggleSound();
      playSound(700, 50);
      triggerHaptic('light');
      render();
    });

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      playSound(700, 50);
      triggerHaptic('light');
    });
  };

  /**
   * Show 2D results after roll completes
   */
  const show2DResults = () => {
    const dice3D = document.getElementById('dice-display-3d');
    const dice2D = document.getElementById('dice-results-2d');
    const lastRoll = DiceEngine.getLastRoll();
    
    if (!lastRoll || !dice2D) return;
    
    // Hide 3D, show 2D
    if (dice3D) dice3D.style.display = 'none';
    dice2D.style.display = 'block';
    
    // Show reset button
    const resetButton = document.getElementById('reset-button');
    if (resetButton) resetButton.style.display = 'flex';
    
    // Build 2D result squares
    dice2D.innerHTML = `
      <div class="results-section">
        <h2 class="results-title">Your Map Terrain</h2>
        <div class="result-squares">
          ${lastRoll.results.map(result => `
            <div class="result-square" style="background: linear-gradient(135deg, ${result.categoryColor} 0%, ${result.categoryColor}dd 100%)">
              <div class="result-emoji">${result.emoji}</div>
              <div class="result-text">${result.text}</div>
              <div class="result-category">${result.categoryName}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  /**
   * Switch to 3D view
   */
  const switchTo3D = () => {
    const dice3D = document.getElementById('dice-display-3d');
    const dice2D = document.getElementById('dice-results-2d');
    const resetButton = document.getElementById('reset-button');
    
    if (dice3D) dice3D.style.display = 'block';
    if (dice2D) dice2D.style.display = 'none';
    if (resetButton) resetButton.style.display = 'none';
    
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
    
    setup3DDiceDisplay();
  };

  /**
   * Perform dice roll with animation
   */
  const performRoll = async () => {
    if (isRolling || DiceEngine.getSelectedCount() === 0) return;

    // Switch back to 3D before starting new roll
    switchTo3D();
    
    isRolling = true;
    render();

    // Play dice rolling sound
    playDiceRollSound();
    playSound(400, 100);
    triggerHaptic('medium');

    // Generate NEW random values BEFORE animation
    const rollResult = DiceEngine.performRoll();
    GameState.setLastRoll(rollResult);

    // Update 3D dice with NEW values BEFORE animation starts
    setup3DDiceDisplay();

    // Give the scene time to update textures (500ms delay)
    await new Promise(resolve => setTimeout(resolve, 500));

    // Now animate with the correct values
    if (Dice3D.isInitialized()) {
      await Dice3D.rollDice();
    }

    // Stop dice rolling sound when 2D results display
    stopDiceRollSound();
    playSound(800, 150);
    triggerHaptic('success');

    isRolling = false;
    
    // Switch to 2D results display immediately
    show2DResults();

    // Scroll to results
    setTimeout(() => {
      const resultsSection = document.querySelector('.results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);
  };

  const refreshGenreSelector = () => {
    render();
  };

  return {
    render,
    performRoll,
    show2DResults,
    switchTo3D,
    refreshGenreSelector
  };
})();
