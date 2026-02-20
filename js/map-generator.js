/**
 * Map Generator Module
 * Generates visual map sections based on dice rolls
 */

const MapGenerator = (() => {
  const TERRAIN_STYLES = {
    cities: {
      background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
      pattern: '🏰',
      description: 'Urban settlement with buildings and fortifications'
    },
    farms: {
      background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
      pattern: '🌾',
      description: 'Agricultural lands with crops and pastures'
    },
    hills: {
      background: 'linear-gradient(135deg, #a16207 0%, #7c2d12 100%)',
      pattern: '⛰️',
      description: 'Elevated terrain with rolling hills'
    },
    mountains: {
      background: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
      pattern: '🏔️',
      description: 'High peaks and alpine terrain'
    },
    water: {
      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
      pattern: '🌊',
      description: 'Rivers, lakes, and water bodies'
    },
    forests: {
      background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
      pattern: '🌲',
      description: 'Dense vegetation and woodland areas'
    }
  };

  /**
   * Generate a single map tile based on terrain type
   */
  const generateMapTile = (terrainKey, size = 120) => {
    const terrain = TERRAIN_STYLES[terrainKey];
    if (!terrain) return null;

    const tile = document.createElement('div');
    tile.className = 'map-tile';
    tile.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${terrain.background};
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${size * 0.5}px;
      color: rgba(255, 255, 255, 0.8);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      position: relative;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
    `;

    // Add pattern overlay
    const pattern = document.createElement('div');
    pattern.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${size * 0.5}px;
      opacity: 0.9;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    `;
    pattern.textContent = terrain.pattern;

    tile.appendChild(pattern);

    // Add hover effect
    tile.addEventListener('mouseenter', () => {
      tile.style.transform = 'scale(1.05)';
      tile.style.boxShadow = '0 8px 12px rgba(0, 0, 0, 0.2)';
    });

    tile.addEventListener('mouseleave', () => {
      tile.style.transform = 'scale(1)';
      tile.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });

    return tile;
  };

  /**
   * Generate a map grid from roll results
   */
  const generateMapGrid = (results, gridSize = 4) => {
    const container = document.createElement('div');
    container.className = 'map-grid';
    container.style.cssText = `
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 12px;
      padding: 16px;
      background: rgba(0, 0, 0, 0.02);
      border-radius: 12px;
      max-width: 600px;
      margin: 0 auto;
    `;

    // Create tiles from results
    const tileSize = 120;
    results.forEach((result, index) => {
      const tile = generateMapTile(result.categoryKey, tileSize);
      if (tile) {
        container.appendChild(tile);
      }
    });

    // Fill remaining grid with random terrain
    const remainingTiles = Math.max(0, gridSize - results.length);
    const terrainKeys = Object.keys(TERRAIN_STYLES);
    
    for (let i = 0; i < remainingTiles; i++) {
      const randomTerrain = terrainKeys[Math.floor(Math.random() * terrainKeys.length)];
      const tile = generateMapTile(randomTerrain, tileSize);
      if (tile) {
        container.appendChild(tile);
      }
    }

    return container;
  };

  /**
   * Generate a detailed map visualization
   */
  const generateMapVisualization = (results) => {
    const container = document.createElement('div');
    container.className = 'map-visualization';
    container.style.cssText = `
      background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
      border-radius: 12px;
      padding: 24px;
      margin: 16px 0;
    `;

    // Map title
    const title = document.createElement('h3');
    title.textContent = '🗺️ Generated Map Section';
    title.style.cssText = `
      margin: 0 0 16px 0;
      color: #1f2937;
      font-size: 18px;
      font-weight: 600;
    `;
    container.appendChild(title);

    // Map grid
    const gridSize = GameState.getMapGridSize();
    const grid = generateMapGrid(results, gridSize);
    container.appendChild(grid);

    // Map description
    const description = document.createElement('div');
    description.className = 'map-description';
    description.style.cssText = `
      margin-top: 16px;
      padding: 12px;
      background: white;
      border-radius: 8px;
      font-size: 14px;
      color: #4b5563;
      line-height: 1.6;
    `;

    const descriptionText = results
      .map(r => `<strong>${r.categoryIcon} ${r.categoryName}:</strong> ${r.text}`)
      .join('<br/>');
    
    description.innerHTML = descriptionText;
    container.appendChild(description);

    return container;
  };

  /**
   * Export map as image (simple version)
   */
  const exportMapAsImage = async (results) => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      const tileSize = 120;
      const padding = 20;
      const cols = 4;
      const rows = Math.ceil(results.length / cols);
      
      canvas.width = cols * tileSize + padding * 2;
      canvas.height = rows * tileSize + padding * 2;
      
      // Draw background
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw tiles
      results.forEach((result, index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        const x = padding + col * tileSize;
        const y = padding + row * tileSize;
        
        // Draw tile background
        const terrain = TERRAIN_STYLES[result.categoryKey];
        ctx.fillStyle = result.categoryColor;
        ctx.fillRect(x, y, tileSize, tileSize);
        
        // Draw border
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, tileSize, tileSize);
        
        // Draw emoji
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(result.emoji, x + tileSize / 2, y + tileSize / 2);
      });
      
      return canvas.toDataURL('image/png');
    } catch (e) {
      console.error('Error exporting map:', e);
      return null;
    }
  };

  return {
    generateMapTile,
    generateMapGrid,
    generateMapVisualization,
    exportMapAsImage,
    TERRAIN_STYLES
  };
})();
