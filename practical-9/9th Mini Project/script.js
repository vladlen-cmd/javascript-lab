const defaultPreferences = {
    theme: 'light',
    fontSize: 'medium',
    compactMode: false,
    animations: true,
    userName: '',
    language: ''
};

let preferences = { ...defaultPreferences };

window.onload = function() {
    loadPreferences();
    applyPreferences();
    updateUI();
    updateStatus('Settings loaded successfully');
};

function switchTheme(theme) {
    preferences.theme = theme;
    document.body.setAttribute('data-theme', theme);
    
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-theme="${theme}"]`).classList.add('active');
    
    savePreferences();
    updateStatus(`Theme changed to ${theme}`);
    updateCurrentTheme();
}

function changeFontSize(size) {
    preferences.fontSize = size;
    
    document.body.classList.remove('font-small', 'font-medium', 'font-large');
    document.body.classList.add(`font-${size}`);
    
    document.querySelectorAll('.font-controls button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    savePreferences();
    updateStatus(`Font size changed to ${size}`);
}

function toggleCompactMode() {
    const isCompact = document.getElementById('compactMode').checked;
    preferences.compactMode = isCompact;
    
    if (isCompact) {
        document.body.classList.add('compact');
    } else {
        document.body.classList.remove('compact');
    }
    
    savePreferences();
    updateStatus(`Compact mode ${isCompact ? 'enabled' : 'disabled'}`);
}

function toggleAnimations() {
    const animationsEnabled = document.getElementById('animations').checked;
    preferences.animations = animationsEnabled;
    
    if (!animationsEnabled) {
        document.body.classList.add('no-animations');
    } else {
        document.body.classList.remove('no-animations');
    }
    
    savePreferences();
    updateStatus(`Animations ${animationsEnabled ? 'enabled' : 'disabled'}`);
}

function saveUserName() {
    const userName = document.getElementById('userName').value;
    preferences.userName = userName;
    document.getElementById('displayName').textContent = userName || 'User';
    
    savePreferences();
    updateStatus('Name updated');
}

function saveLanguage() {
    const language = document.getElementById('language').value;
    preferences.language = language;
    
    savePreferences();
    updateStatus(`Language set to ${language || 'default'}`);
}

function resetPreferences() {
    if (confirm('Are you sure you want to reset all preferences to default?')) {
        localStorage.removeItem('userPreferences');
        preferences = { ...defaultPreferences };
        applyPreferences();
        updateUI();
        updateStatus('All preferences reset to default');
    }
}

function exportPreferences() {
    const dataStr = JSON.stringify(preferences, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'theme-preferences.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    updateStatus('Preferences exported successfully');
}

function savePreferences() {
    try {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
    } catch (error) {
        console.error('Error saving preferences:', error);
        updateStatus('Error saving preferences', 'error');
    }
}

function loadPreferences() {
    try {
        const saved = localStorage.getItem('userPreferences');
        if (saved) {
            const parsedPreferences = JSON.parse(saved);
            preferences = { ...defaultPreferences, ...parsedPreferences };
        }
    } catch (error) {
        console.error('Error loading preferences:', error);
        updateStatus('Error loading preferences, using defaults', 'error');
        preferences = { ...defaultPreferences };
    }
}

function applyPreferences() {
    document.body.setAttribute('data-theme', preferences.theme);
    
    document.body.classList.remove('font-small', 'font-medium', 'font-large');
    document.body.classList.add(`font-${preferences.fontSize}`);
    
    if (preferences.compactMode) {
        document.body.classList.add('compact');
    } else {
        document.body.classList.remove('compact');
    }
    
    if (!preferences.animations) {
        document.body.classList.add('no-animations');
    } else {
        document.body.classList.remove('no-animations');
    }
}

function updateUI() {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-theme="${preferences.theme}"]`).classList.add('active');
    
    document.querySelectorAll('.font-controls button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.font-controls button[onclick="changeFontSize('${preferences.fontSize}')"]`).classList.add('active');
    
    document.getElementById('compactMode').checked = preferences.compactMode;
    document.getElementById('animations').checked = preferences.animations;
    
    document.getElementById('userName').value = preferences.userName;
    document.getElementById('language').value = preferences.language;
    
    document.getElementById('displayName').textContent = preferences.userName || 'User';
    
    updateCurrentTheme();
}

function updateStatus(message, type = 'success') {
    const statusElement = document.getElementById('statusMessage');
    statusElement.textContent = message;
    statusElement.style.color = type === 'error' ? '#f44336' : 'var(--text-secondary)';
    
    setTimeout(() => {
        statusElement.textContent = 'Ready';
        statusElement.style.color = 'var(--text-secondary)';
    }, 3000);
}

function updateCurrentTheme() {
    const themeDisplay = document.getElementById('currentTheme');
    const themeName = preferences.theme.charAt(0).toUpperCase() + preferences.theme.slice(1);
    themeDisplay.textContent = `Theme: ${themeName}`;
}
window.addEventListener('beforeunload', function() {
    savePreferences();
});

window.addEventListener('storage', function(e) {
    if (e.key === 'userPreferences') {
        loadPreferences();
        applyPreferences();
        updateUI();
        updateStatus('Settings synced from another tab');
    }
});