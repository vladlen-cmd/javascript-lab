let automaticMode = false;
let currentCycle = 'stopped';
let cycleCount = 0;
let startTime = null;
let currentInterval = null;
let countdownInterval = null;
let pedestrianSignalCount = 0;

let signalTimings = {
    red: 10,
    yellow: 3,
    green: 15
};

let signalStates = {
    northSouth: 'red',
    eastWest: 'green'
};

window.onload = function() {
    initializeSystem();
    updateTimingsFromInputs();
    addLogEntry('Traffic Signal System initialized');
};

function initializeSystem() {
    document.getElementById('ns-red').classList.add('active');
    document.getElementById('ew-green').classList.add('active');
    
    document.getElementById('ns-status').textContent = 'STOP - Red Light';
    document.getElementById('ew-status').textContent = 'GO - Green Light';
    document.getElementById('systemMode').textContent = 'Manual';
    document.getElementById('currentCycle').textContent = 'Stopped';
    document.getElementById('cyclesCompleted').textContent = '0';
    document.getElementById('totalRuntime').textContent = '00:00:00';
    
    // Update timing inputs
    document.getElementById('redTime').addEventListener('input', updateTimingsFromInputs);
    document.getElementById('yellowTime').addEventListener('input', updateTimingsFromInputs);
    document.getElementById('greenTime').addEventListener('input', updateTimingsFromInputs);
}

function clearAllLights() {
    document.querySelector('#ns-red').classList.remove('active');
    document.querySelector('#ns-yellow').classList.remove('active');
    document.querySelector('#ns-green').classList.remove('active');
    
    document.querySelector('#ew-red').classList.remove('active');
    document.querySelector('#ew-yellow').classList.remove('active');
    document.querySelector('#ew-green').classList.remove('active');
}

function addLogEntry(message, type = 'info') {
    const logContainer = document.getElementById('logContainer');
    
    const noActivity = logContainer.querySelector('.no-activity');
    if (noActivity) {
        noActivity.remove();
    }
    
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    
    const timestamp = document.createElement('span');
    timestamp.className = 'log-timestamp';
    timestamp.textContent = new Date().toLocaleTimeString() + ' - ';
    
    const messageText = document.createElement('span');
    messageText.textContent = message;
    
    logEntry.appendChild(timestamp);
    logEntry.appendChild(messageText);
    
    logContainer.insertBefore(logEntry, logContainer.firstChild);
    
    const entries = logContainer.querySelectorAll('.log-entry');
    if (entries.length > 20) {
        entries[entries.length - 1].remove();
    }
}


function startAutomatic() {
    if (automaticMode) return;
    
    automaticMode = true;
    startTime = new Date();
    cycleCount = 0;
    
    document.getElementById('systemMode').textContent = 'Automatic';
    document.getElementById('startBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    
    addLogEntry('Automatic mode started');
    runAutomaticCycle();
}

function stopAutomatic() {
    automaticMode = false;
    clearInterval(currentInterval);
    clearInterval(countdownInterval);
    
    document.getElementById('systemMode').textContent = 'Manual';
    document.getElementById('currentCycle').textContent = 'Stopped';
    document.getElementById('startBtn').disabled = false;
    document.getElementById('stopBtn').disabled = true;
    
    document.getElementById('ns-countdown').textContent = '--';
    document.getElementById('ew-countdown').textContent = '--';
    
    addLogEntry('Automatic mode stopped');
}

function resetSignals() {
    stopAutomatic();
    clearAllLights();
    
    document.getElementById('ns-red').classList.add('active');
    document.getElementById('ew-green').classList.add('active');
    
    signalStates.northSouth = 'red';
    signalStates.eastWest = 'green';
    
    document.getElementById('ns-status').textContent = 'STOP - Red Light';
    document.getElementById('ew-status').textContent = 'GO - Green Light';
    document.getElementById('cyclesCompleted').textContent = '0';
    document.getElementById('totalRuntime').textContent = '00:00:00';
    
    addLogEntry('All signals reset to initial state');
}

function runAutomaticCycle() {
    if (!automaticMode) return;
    
    cycleCount++;
    document.getElementById('cyclesCompleted').textContent = cycleCount;
    updateRuntime();
    
    setPhase('ns-red', 'ew-green', 'North-South STOP, East-West GO', signalTimings.green);
    
    setTimeout(() => {
        if (!automaticMode) return;
        
        setPhase('ns-red', 'ew-yellow', 'North-South STOP, East-West CAUTION', signalTimings.yellow);
        
        setTimeout(() => {
            if (!automaticMode) return;
            
            setPhase('ns-green', 'ew-red', 'North-South GO, East-West STOP', signalTimings.green);
            
            setTimeout(() => {
                if (!automaticMode) return;
                
                setPhase('ns-yellow', 'ew-red', 'North-South CAUTION, East-West STOP', signalTimings.yellow);
                
                setTimeout(() => {
                    if (!automaticMode) return;
                    runAutomaticCycle();
                }, signalTimings.yellow * 1000);
                
            }, signalTimings.green * 1000);
            
        }, signalTimings.yellow * 1000);
        
    }, signalTimings.green * 1000);
}

function setPhase(nsLight, ewLight, statusText, duration) {
    clearAllLights();
    
    document.querySelector(`#${nsLight}`).classList.add('active');
    document.querySelector(`#${ewLight}`).classList.add('active');
    
    document.getElementById('currentCycle').textContent = statusText;
    
    const nsStatus = nsLight.includes('red') ? 'STOP - Red Light' : 
                    nsLight.includes('yellow') ? 'CAUTION - Yellow Light' : 'GO - Green Light';
    const ewStatus = ewLight.includes('red') ? 'STOP - Red Light' : 
                    ewLight.includes('yellow') ? 'CAUTION - Yellow Light' : 'GO - Green Light';
    
    document.getElementById('ns-status').textContent = nsStatus;
    document.getElementById('ew-status').textContent = ewStatus;
    
    startCountdown(duration);
    
    addLogEntry(`Phase change: ${statusText} (${duration}s)`);
}

function startCountdown(duration) {
    let timeLeft = duration;
    
    clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
        document.getElementById('ns-countdown').textContent = timeLeft;
        document.getElementById('ew-countdown').textContent = timeLeft;
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(countdownInterval);
            document.getElementById('ns-countdown').textContent = '--';
            document.getElementById('ew-countdown').textContent = '--';
        }
    }, 1000);
}

function setRedLight() {
    if (automaticMode) return;
    
    clearAllLights();
    document.querySelector('#ns-red').classList.add('active');
    document.querySelector('#ew-red').classList.add('active');
    
    document.getElementById('ns-status').textContent = 'STOP - Red Light';
    document.getElementById('ew-status').textContent = 'STOP - Red Light';
    document.getElementById('currentCycle').textContent = 'Manual Red - All Stop';
    
    addLogEntry('Manual control: All directions RED');
}

function setYellowLight() {
    if (automaticMode) return;
    
    clearAllLights();
    document.querySelector('#ns-yellow').classList.add('active');
    document.querySelector('#ew-yellow').classList.add('active');
    
    document.getElementById('ns-status').textContent = 'CAUTION - Yellow Light';
    document.getElementById('ew-status').textContent = 'CAUTION - Yellow Light';
    document.getElementById('currentCycle').textContent = 'Manual Yellow - All Caution';
    
    addLogEntry('Manual control: All directions YELLOW');
}

function setGreenLight() {
    if (automaticMode) return;
    
    clearAllLights();
    document.querySelector('#ns-green').classList.add('active');
    document.querySelector('#ew-green').classList.add('active');
    
    document.getElementById('ns-status').textContent = 'GO - Green Light';
    document.getElementById('ew-status').textContent = 'GO - Green Light';
    document.getElementById('currentCycle').textContent = 'Manual Green - All Go';
    
    addLogEntry('Manual control: All directions GREEN');
}

function addPedestrianSignal() {
    pedestrianSignalCount++;
    const pedestrianSignals = document.getElementById('pedestrianSignals');
    
    const signalContainer = document.createElement('div');
    signalContainer.className = 'pedestrian-signal';
    signalContainer.id = `pedestrian-${pedestrianSignalCount}`;
    
    const title = document.createElement('h4');
    title.textContent = `Crossing ${pedestrianSignalCount}`;
    
    const stopLight = document.createElement('div');
    stopLight.className = 'pedestrian-light stop active';
    stopLight.id = `ped-stop-${pedestrianSignalCount}`;
    
    const walkLight = document.createElement('div');
    walkLight.className = 'pedestrian-light walk';
    walkLight.id = `ped-walk-${pedestrianSignalCount}`;
    
    const stopLabel = document.createElement('div');
    stopLabel.textContent = 'DON\'T WALK';
    const walkLabel = document.createElement('div');
    walkLabel.textContent = 'WALK';
    
    signalContainer.appendChild(title);
    signalContainer.appendChild(stopLight);
    signalContainer.appendChild(stopLabel);
    signalContainer.appendChild(walkLight);
    signalContainer.appendChild(walkLabel);
    
    pedestrianSignals.appendChild(signalContainer);
    
    addLogEntry(`Pedestrian crossing ${pedestrianSignalCount} added`);
}

function emergencyStop() {
    stopAutomatic();
    clearAllLights();
    
    document.querySelectorAll('#ns-red, #ew-red').forEach(light => {
        light.classList.add('active');
    });
    
    document.getElementById('currentCycle').textContent = '🚨 EMERGENCY STOP';
    document.getElementById('ns-status').textContent = '🚨 EMERGENCY';
    document.getElementById('ew-status').textContent = '🚨 EMERGENCY';
    
    addLogEntry('🚨 EMERGENCY STOP ACTIVATED', 'emergency');
}

function emergencyFlashing() {
    stopAutomatic();
    clearAllLights();
    
    document.querySelector('#ns-yellow').classList.add('active', 'flashing');
    document.querySelector('#ew-yellow').classList.add('active', 'flashing');
    
    document.getElementById('currentCycle').textContent = '⚠️ EMERGENCY FLASHING';
    document.getElementById('ns-status').textContent = '⚠️ FLASHING';
    document.getElementById('ew-status').textContent = '⚠️ FLASHING';
    
    addLogEntry('⚠️ Emergency flashing mode activated', 'emergency');
}

function maintenanceMode() {
    stopAutomatic();
    clearAllLights();
    
    document.getElementById('currentCycle').textContent = '🔧 MAINTENANCE MODE';
    document.getElementById('ns-status').textContent = '🔧 OUT OF ORDER';
    document.getElementById('ew-status').textContent = '🔧 OUT OF ORDER';
    
    addLogEntry('🔧 Maintenance mode activated', 'maintenance');
}

function updateTimingsFromInputs() {
    signalTimings.red = parseInt(document.getElementById('redTime').value) || 10;
    signalTimings.yellow = parseInt(document.getElementById('yellowTime').value) || 3;
    signalTimings.green = parseInt(document.getElementById('greenTime').value) || 15;
    
    addLogEntry(`Timing updated: Red=${signalTimings.red}s, Yellow=${signalTimings.yellow}s, Green=${signalTimings.green}s`);
}

function updateRuntime() {
    if (!startTime) return;
    
    const now = new Date();
    const runtime = now - startTime;
    const hours = Math.floor(runtime / 3600000);
    const minutes = Math.floor((runtime % 3600000) / 60000);
    const seconds = Math.floor((runtime % 60000) / 1000);
    
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('totalRuntime').textContent = timeString;
}

function clearLog() {
    const logContainer = document.getElementById('logContainer');
    logContainer.innerHTML = '<p class="no-activity">No activity yet</p>';
    addLogEntry('Activity log cleared');
}

setInterval(updateRuntime, 1000);

setTimeout(() => {
    addPedestrianSignal();
    addPedestrianSignal();
}, 1000);