/**
 * Customizer UI & Theming Logic
 */

const THEME_PREFS_KEY = 'sprachgo_theme_prefs';

const defaultPrefs = {
    primaryColor: '#4cc9f0', // default dark mode color, but we'll apply what's in CSS if not set
    fontFamily: "'Inter', sans-serif",
    skin: 'glass',
    fluidLayout: true
};

let currentPrefs = { ...defaultPrefs };

function loadPrefs() {
    const saved = localStorage.getItem(THEME_PREFS_KEY);
    if (saved) {
        try {
            currentPrefs = { ...defaultPrefs, ...JSON.parse(saved) };
        } catch (e) {
            console.error("Could not parse theme preferences", e);
        }
    }
}

function savePrefs() {
    localStorage.setItem(THEME_PREFS_KEY, JSON.stringify(currentPrefs));
}

function applyTheme() {
    const root = document.documentElement;
    const body = document.body;
    const mainContainer = document.querySelector('main');
    
    // Apply Color
    if (currentPrefs.primaryColor) {
        // We override both light and dark mode variables to ensure consistency
        root.style.setProperty('--primary-color', currentPrefs.primaryColor);
        // Calculate a slightly darker hover state
        // For a simple approach, we'll just set hover to the same color but rely on opacity in CSS if needed, 
        // or just accept it's the same.
        root.style.setProperty('--primary-hover', currentPrefs.primaryColor); 
    } else {
        root.style.removeProperty('--primary-color');
        root.style.removeProperty('--primary-hover');
    }
    
    // Apply Font
    if (currentPrefs.fontFamily) {
        root.style.setProperty('--font-family', currentPrefs.fontFamily);
    } else {
        root.style.removeProperty('--font-family');
    }
    
    // Apply Skin
    if (currentPrefs.skin === 'solid') {
        body.classList.add('skin-solid');
    } else {
        body.classList.remove('skin-solid');
    }
    
    // Apply Layout
    if (mainContainer) {
        if (currentPrefs.fluidLayout) {
            mainContainer.classList.remove('container');
            mainContainer.classList.add('container-fluid');
            mainContainer.classList.remove('px-4'); // Remove extra padding if returning to fluid
        } else {
            mainContainer.classList.remove('container-fluid');
            mainContainer.classList.add('container');
            // Give it some padding so it doesn't touch the edges on smaller screens
            mainContainer.classList.add('px-4'); 
        }
    }
}

function initCustomizerUI() {
    // 1. Color Picker
    const colorBtns = document.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        // Highlight active color on load
        if (btn.dataset.color === currentPrefs.primaryColor || 
           (btn.dataset.color === '#4361ee' && currentPrefs.primaryColor === '#4cc9f0')) { 
            // Note: #4361ee is default light, #4cc9f0 is default dark. If they pick blue, we handle it simply.
            colorBtns.forEach(b => b.classList.remove('active-color'));
            btn.classList.add('active-color');
            btn.style.boxShadow = `0 0 0 2px ${btn.dataset.color}`;
        }
        
        btn.addEventListener('click', (e) => {
            const color = e.target.dataset.color;
            currentPrefs.primaryColor = color;
            
            // Update UI
            colorBtns.forEach(b => {
                b.classList.remove('active-color');
                b.style.boxShadow = 'none';
            });
            e.target.classList.add('active-color');
            e.target.style.boxShadow = `0 0 0 2px ${color}`;
            
            savePrefs();
            applyTheme();
        });
    });
    
    // 2. Typography
    const fontSelector = document.getElementById('fontSelector');
    if (fontSelector) {
        fontSelector.value = currentPrefs.fontFamily;
        fontSelector.addEventListener('change', (e) => {
            currentPrefs.fontFamily = e.target.value;
            savePrefs();
            applyTheme();
        });
    }
    
    // 3. UI Skin
    const skinGlass = document.getElementById('skinGlass');
    const skinSolid = document.getElementById('skinSolid');
    if (skinGlass && skinSolid) {
        if (currentPrefs.skin === 'solid') {
            skinSolid.checked = true;
        } else {
            skinGlass.checked = true;
        }
        
        document.querySelectorAll('input[name="skinToggle"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                currentPrefs.skin = e.target.value;
                savePrefs();
                applyTheme();
            });
        });
    }
    
    // 4. Layout
    const layoutToggle = document.getElementById('layoutFluidToggle');
    if (layoutToggle) {
        layoutToggle.checked = currentPrefs.fluidLayout;
        layoutToggle.addEventListener('change', (e) => {
            currentPrefs.fluidLayout = e.target.checked;
            savePrefs();
            applyTheme();
            
            // Force table resize if vocab app is loaded (since container width changed)
            if (window.vocabApp && typeof window.vocabApp.handleResize === 'function') {
                setTimeout(() => window.vocabApp.handleResize(), 100); // Wait for CSS transition
            }
        });
    }
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadPrefs();
    applyTheme();
    initCustomizerUI();
});
