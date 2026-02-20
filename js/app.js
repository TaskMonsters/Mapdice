/**
 * Map Dice - Main Application Entry Point
 * Progressive Web App for generating map sections with dice rolls
 */

// Register service worker for offline support
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(registration => {
    console.log('Service Worker registered:', registration);
  }).catch(error => {
    console.error('Service Worker registration failed:', error);
  });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Set default theme
  if (!document.documentElement.getAttribute('data-theme')) {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  // Render the main UI
  UI.render();

  // Handle app installation prompt
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install button (you can add this to UI if desired)
    console.log('App can be installed');
  });

  // Handle app installed event
  window.addEventListener('appinstalled', () => {
    console.log('App was installed');
    deferredPrompt = null;
  });

  // Handle visibility change to pause/resume animations
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      Dice3D.stop();
    } else {
      // Resume animations when page becomes visible
    }
  });

  // Prevent zoom on double tap
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
});

// Handle keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Space bar to roll
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    const rollButton = document.getElementById('roll-button');
    if (rollButton && !rollButton.disabled) {
      rollButton.click();
    }
  }

  // R to reset view
  if (e.code === 'KeyR') {
    const resetButton = document.getElementById('reset-button');
    if (resetButton && resetButton.style.display !== 'none') {
      resetButton.click();
    }
  }
});

// Handle online/offline status
window.addEventListener('online', () => {
  console.log('App is online');
});

window.addEventListener('offline', () => {
  console.log('App is offline');
});

// Log app info
console.log('Map Dice PWA v1.0.0');
console.log('Ready to generate maps!');
