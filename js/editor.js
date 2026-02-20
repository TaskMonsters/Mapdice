/**
 * Editor Module
 * Provides UI for editing genres, categories, and dice values
 */

const Editor = (() => {
  let currentEditingGenre = null;
  let currentEditingData = null;

  /**
   * Show the editor modal for a genre
   */
  const showEditor = (genreId) => {
    currentEditingGenre = genreId;
    currentEditingData = JSON.parse(JSON.stringify(CustomData.getGenreData(genreId)));
    
    const modal = document.createElement('div');
    modal.className = 'editor-modal';
    modal.innerHTML = `
      <div class="editor-container">
        <div class="editor-header">
          <h2>Edit ${getGenreName(genreId)}</h2>
          <button class="editor-close" onclick="Editor.closeEditor()">✕</button>
        </div>
        <div class="editor-content">
          <div class="editor-categories" id="editorCategories"></div>
        </div>
        <div class="editor-footer">
          ${CustomData.isGenreEdited(genreId) ? '<button class="editor-btn editor-btn-reset" onclick="Editor.resetToDefault()">Reset to Default</button>' : ''}
          <button class="editor-btn editor-btn-cancel" onclick="Editor.closeEditor()">Cancel</button>
          <button class="editor-btn editor-btn-save" onclick="Editor.saveChanges()">Save Changes</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    renderCategories();
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  };

  /**
   * Close the editor modal
   */
  const closeEditor = () => {
    const modal = document.querySelector('.editor-modal');
    if (modal) {
      modal.remove();
    }
    currentEditingGenre = null;
    currentEditingData = null;
    document.body.style.overflow = '';
  };

  /**
   * Render all categories in the editor
   */
  const renderCategories = () => {
    const container = document.getElementById('editorCategories');
    if (!container || !currentEditingData) return;
    
    container.innerHTML = '';
    
    Object.keys(currentEditingData).forEach((categoryKey, index) => {
      const category = currentEditingData[categoryKey];
      const categoryDiv = document.createElement('div');
      categoryDiv.className = 'editor-category';
      categoryDiv.innerHTML = `
        <div class="editor-category-header" style="background-color: ${category.color}20; border-left: 4px solid ${category.color}">
          <div class="editor-category-title">
            <input type="text" 
                   class="editor-input editor-category-name" 
                   value="${category.icon}" 
                   maxlength="2"
                   onchange="Editor.updateCategoryIcon('${categoryKey}', this.value)"
                   placeholder="Icon">
            <input type="text" 
                   class="editor-input editor-category-name" 
                   value="${category.name}" 
                   onchange="Editor.updateCategoryName('${categoryKey}', this.value)"
                   placeholder="Category Name">
          </div>
          <input type="color" 
                 class="editor-color-picker" 
                 value="${category.color}" 
                 onchange="Editor.updateCategoryColor('${categoryKey}', this.value)">
        </div>
        <div class="editor-values">
          ${category.values.map((value, valueIndex) => `
            <div class="editor-value-row">
              <span class="editor-value-number">${valueIndex + 1}</span>
              <input type="text" 
                     class="editor-input editor-emoji" 
                     value="${value.emoji}" 
                     maxlength="2"
                     onchange="Editor.updateValueEmoji('${categoryKey}', ${valueIndex}, this.value)"
                     placeholder="Emoji">
              <input type="text" 
                     class="editor-input editor-text" 
                     value="${value.text}" 
                     onchange="Editor.updateValueText('${categoryKey}', ${valueIndex}, this.value)"
                     placeholder="Label Text">
            </div>
          `).join('')}
        </div>
      `;
      
      container.appendChild(categoryDiv);
    });
  };

  /**
   * Update category name
   */
  const updateCategoryName = (categoryKey, newName) => {
    if (currentEditingData && currentEditingData[categoryKey]) {
      currentEditingData[categoryKey].name = newName;
    }
  };

  /**
   * Update category icon
   */
  const updateCategoryIcon = (categoryKey, newIcon) => {
    if (currentEditingData && currentEditingData[categoryKey]) {
      currentEditingData[categoryKey].icon = newIcon;
    }
  };

  /**
   * Update category color
   */
  const updateCategoryColor = (categoryKey, newColor) => {
    if (currentEditingData && currentEditingData[categoryKey]) {
      currentEditingData[categoryKey].color = newColor;
      renderCategories();
    }
  };

  /**
   * Update value emoji
   */
  const updateValueEmoji = (categoryKey, valueIndex, newEmoji) => {
    if (currentEditingData && currentEditingData[categoryKey] && currentEditingData[categoryKey].values[valueIndex]) {
      currentEditingData[categoryKey].values[valueIndex].emoji = newEmoji;
    }
  };

  /**
   * Update value text
   */
  const updateValueText = (categoryKey, valueIndex, newText) => {
    if (currentEditingData && currentEditingData[categoryKey] && currentEditingData[categoryKey].values[valueIndex]) {
      currentEditingData[categoryKey].values[valueIndex].text = newText;
    }
  };

  /**
   * Save changes to the genre
   */
  const saveChanges = () => {
    if (currentEditingGenre && currentEditingData) {
      CustomData.saveEditedGenre(currentEditingGenre, currentEditingData);
      closeEditor();
      // Refresh the UI
      if (window.UI && window.UI.refreshGenreSelector) {
        window.UI.refreshGenreSelector();
      }
      // Show success message
      showToast('Changes saved successfully!');
    }
  };

  /**
   * Reset genre to default
   */
  const resetToDefault = () => {
    if (confirm('Are you sure you want to reset this genre to default? All custom changes will be lost.')) {
      CustomData.resetGenreToDefault(currentEditingGenre);
      closeEditor();
      if (window.UI && window.UI.refreshGenreSelector) {
        window.UI.refreshGenreSelector();
      }
      showToast('Genre reset to default');
    }
  };

  /**
   * Show new genre dialog
   */
  const showNewGenreDialog = () => {
    const modal = document.createElement('div');
    modal.className = 'editor-modal';
    modal.innerHTML = `
      <div class="editor-container editor-container-small">
        <div class="editor-header">
          <h2>Create New Genre</h2>
          <button class="editor-close" onclick="Editor.closeNewGenreDialog()">✕</button>
        </div>
        <div class="editor-content">
          <div class="new-genre-form">
            <label class="editor-label">
              Genre Icon (emoji)
              <input type="text" id="newGenreIcon" class="editor-input" maxlength="2" placeholder="🎲" value="🎲">
            </label>
            <label class="editor-label">
              Genre Name
              <input type="text" id="newGenreName" class="editor-input" placeholder="My Custom Genre">
            </label>
          </div>
        </div>
        <div class="editor-footer">
          <button class="editor-btn editor-btn-cancel" onclick="Editor.closeNewGenreDialog()">Cancel</button>
          <button class="editor-btn editor-btn-save" onclick="Editor.createNewGenre()">Create Genre</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Focus on name input
    setTimeout(() => {
      document.getElementById('newGenreName').focus();
    }, 100);
  };

  /**
   * Close new genre dialog
   */
  const closeNewGenreDialog = () => {
    const modal = document.querySelector('.editor-modal');
    if (modal) {
      modal.remove();
    }
    document.body.style.overflow = '';
  };

  /**
   * Create a new genre
   */
  const createNewGenre = () => {
    const name = document.getElementById('newGenreName').value.trim();
    const icon = document.getElementById('newGenreIcon').value.trim() || '🎲';
    
    if (!name) {
      alert('Please enter a genre name');
      return;
    }
    
    const newGenreId = CustomData.createCustomGenre(name, icon);
    closeNewGenreDialog();
    
    if (window.UI && window.UI.refreshGenreSelector) {
      window.UI.refreshGenreSelector();
    }
    
    showToast('New genre created!');
    
    // Open editor for the new genre
    setTimeout(() => {
      showEditor(newGenreId);
    }, 300);
  };

  /**
   * Delete a custom genre
   */
  const deleteGenre = (genreId) => {
    if (!CustomData.isGenreCustom(genreId)) {
      alert('Cannot delete built-in genres. You can only reset them to default.');
      return;
    }
    
    if (confirm('Are you sure you want to delete this custom genre? This cannot be undone.')) {
      CustomData.deleteCustomGenre(genreId);
      
      if (window.UI && window.UI.refreshGenreSelector) {
        window.UI.refreshGenreSelector();
      }
      
      showToast('Genre deleted');
    }
  };

  /**
   * Get genre name by ID
   */
  const getGenreName = (genreId) => {
    const allGenres = CustomData.getAllGenres();
    const genre = allGenres.find(g => g.id === genreId);
    return genre ? genre.name : 'Unknown';
  };

  /**
   * Show a toast notification
   */
  const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'editor-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('editor-toast-show');
    }, 10);
    
    setTimeout(() => {
      toast.classList.remove('editor-toast-show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 2000);
  };

  return {
    showEditor,
    closeEditor,
    updateCategoryName,
    updateCategoryIcon,
    updateCategoryColor,
    updateValueEmoji,
    updateValueText,
    saveChanges,
    resetToDefault,
    showNewGenreDialog,
    closeNewGenreDialog,
    createNewGenre,
    deleteGenre
  };
})();
