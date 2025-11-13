const scheduleData = {
    monday: [
        {
            time: "09:00",
            endTime: "10:30",
            subject: "Data Structures & Algorithms",
            instructor: "Dr. Rajesh Kumar",
            room: "CS-101",
            duration: "1h 30m"
        },
        {
            time: "11:00",
            endTime: "12:30",
            subject: "Database Management Systems",
            instructor: "Prof. Meera Singh",
            room: "CS-102",
            duration: "1h 30m"
        },
        {
            time: "14:00",
            endTime: "16:00",
            subject: "Web Development Lab",
            instructor: "Dr. Amit Sharma",
            room: "IT-201",
            duration: "2h"
        },
        {
            time: "16:30",
            endTime: "18:00",
            subject: "Software Engineering",
            instructor: "Prof. Kavita Agarwal",
            room: "CS-105",
            duration: "1h 30m"
        }
    ],
    tuesday: [
        {
            time: "09:00",
            endTime: "10:30",
            subject: "Operating Systems",
            instructor: "Prof. Sunita Patel",
            room: "CS-103",
            duration: "1h 30m"
        },
        {
            time: "11:00",
            endTime: "12:30",
            subject: "Computer Networks",
            instructor: "Dr. Vikram Joshi",
            room: "CS-104",
            duration: "1h 30m"
        },
        {
            time: "14:00",
            endTime: "16:00",
            subject: "Machine Learning",
            instructor: "Dr. Ravi Verma",
            room: "CS-106",
            duration: "2h"
        }
    ],
    wednesday: [
        {
            time: "10:00",
            endTime: "11:30",
            subject: "Mobile App Development",
            instructor: "Prof. Neha Gupta",
            room: "IT-202",
            duration: "1h 30m"
        },
        {
            time: "12:00",
            endTime: "13:30",
            subject: "Artificial Intelligence",
            instructor: "Dr. Arjun Mehta",
            room: "CS-107",
            duration: "1h 30m"
        },
        {
            time: "15:00",
            endTime: "17:00",
            subject: "Project Work",
            instructor: "Prof. Sanjay Gupta",
            room: "CS-108",
            duration: "2h"
        }
    ],
    thursday: [
        {
            time: "09:30",
            endTime: "11:00",
            subject: "Cloud Computing",
            instructor: "Dr. Priya Sharma",
            room: "IT-203",
            duration: "1h 30m"
        },
        {
            time: "11:30",
            endTime: "13:00",
            subject: "Cybersecurity",
            instructor: "Prof. Rohit Singh",
            room: "CS-109",
            duration: "1h 30m"
        },
        {
            time: "14:30",
            endTime: "16:30",
            subject: "IoT Lab",
            instructor: "Dr. Anjali Verma",
            room: "IT-204",
            duration: "2h"
        }
    ],
    friday: [
        {
            time: "09:00",
            endTime: "10:30",
            subject: "Blockchain Technology",
            instructor: "Prof. Karan Patel",
            room: "CS-110",
            duration: "1h 30m"
        },
        {
            time: "11:00",
            endTime: "12:30",
            subject: "DevOps Practices",
            instructor: "Dr. Sneha Reddy",
            room: "IT-205",
            duration: "1h 30m"
        },
        {
            time: "15:00",
            endTime: "17:00",
            subject: "Presentation & Viva",
            instructor: "All Faculty",
            room: "Auditorium",
            duration: "2h"
        }
    ]
};

let schedulerInterval;
let countdownInterval;
let isSchedulerRunning = false;
let currentDay = 'monday';
let alerts = [];
let nextClassTimeout;
let snoozedAlerts = new Set();

window.onload = function() {
    updateCurrentTime();
    updateCurrentDate();
    loadSchedule();
    startTimeUpdateInterval();
};

function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('currentTime').textContent = timeString;
}

function updateCurrentDate() {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('currentDate').textContent = dateString;
}

function startTimeUpdateInterval() {
    setInterval(() => {
        updateCurrentTime();
        if (isSchedulerRunning) {
            checkCurrentClass();
            updateNextClassCountdown();
        }
    }, 1000);
}

function toggleScheduler() {
    const toggleBtn = document.getElementById('toggleBtn');
    const statusElement = document.getElementById('schedulerStatus');
    
    if (!isSchedulerRunning) {
        startScheduler();
        toggleBtn.textContent = 'Stop Scheduler';
        toggleBtn.classList.add('active');
        statusElement.textContent = 'Running';
        statusElement.classList.add('running');
    } else {
        stopScheduler();
        toggleBtn.textContent = 'Start Scheduler';
        toggleBtn.classList.remove('active');
        statusElement.textContent = 'Stopped';
        statusElement.classList.remove('running');
    }
}

function startScheduler() {
    isSchedulerRunning = true;
    checkCurrentClass();
    updateNextClassCountdown();
    scheduleNextClassAlert();
    addAlert('Scheduler started successfully', 'info');
}

function stopScheduler() {
    isSchedulerRunning = false;
    clearTimeout(nextClassTimeout);
    document.getElementById('activeClass').textContent = 'No active class';
    document.getElementById('countdownDisplay').textContent = '--:--:--';
    document.getElementById('nextClassInfo').textContent = 'Scheduler stopped';
}

function selectDay(day) {
    currentDay = day;
    
    document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    document.getElementById('selectedDay').textContent = day.charAt(0).toUpperCase() + day.slice(1);
    loadSchedule();
    
    if (isSchedulerRunning) {
        checkCurrentClass();
        updateNextClassCountdown();
        scheduleNextClassAlert();
    }
}

function changeDay() {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const currentIndex = days.indexOf(currentDay);
    const nextIndex = (currentIndex + 1) % days.length;
    const nextDay = days[nextIndex];
    
    document.querySelector(`[onclick="selectDay('${nextDay}')"]`).click();
}

function loadSchedule() {
    const scheduleGrid = document.getElementById('scheduleGrid');
    const daySchedule = scheduleData[currentDay] || [];
    
    if (daySchedule.length === 0) {
        scheduleGrid.innerHTML = '<p class="no-classes">No classes scheduled for this day</p>';
        return;
    }
    
    scheduleGrid.innerHTML = daySchedule.map(classItem => `
        <div class="class-item" data-start="${classItem.time}" data-end="${classItem.endTime}">
            <div class="class-header">
                <span class="class-time">${classItem.time} - ${classItem.endTime}</span>
                <span class="class-duration">${classItem.duration}</span>
            </div>
            <div class="class-subject">${classItem.subject}</div>
            <div class="class-details">
                <div class="class-instructor">
                    👨‍🏫 ${classItem.instructor}
                </div>
                <div class="class-room">
                    📍 ${classItem.room}
                </div>
            </div>
        </div>
    `).join('');
    
    if (isSchedulerRunning) {
        checkCurrentClass();
    }
}

function checkCurrentClass() {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const daySchedule = scheduleData[currentDay] || [];
    
    let activeClass = null;
    let upcomingClass = null;
    
    document.querySelectorAll('.class-item').forEach(item => {
        item.classList.remove('active', 'upcoming', 'past');
    });
    
    daySchedule.forEach((classItem, index) => {
        const classElement = document.querySelectorAll('.class-item')[index];
        const startTime = classItem.time;
        const endTime = classItem.endTime;
        
        if (isTimeInRange(currentTime, startTime, endTime)) {
            activeClass = classItem;
            classElement.classList.add('active');
        } else if (currentTime < startTime) {
            if (!upcomingClass) {
                upcomingClass = classItem;
                classElement.classList.add('upcoming');
            }
        } else {
            classElement.classList.add('past');
        }
    });
    
    const activeClassElement = document.getElementById('activeClass');
    if (activeClass) {
        activeClassElement.textContent = `Active: ${activeClass.subject}`;
        activeClassElement.style.background = '#28a745';
    } else {
        activeClassElement.textContent = 'No active class';
        activeClassElement.style.background = '#17a2b8';
    }
    
    updateNextClassInfo(upcomingClass || getNextDayFirstClass());
}

function isTimeInRange(current, start, end) {
    const currentMinutes = timeToMinutes(current);
    const startMinutes = timeToMinutes(start);
    const endMinutes = timeToMinutes(end);
    
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
}

function timeToMinutes(timeString) {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
}

function updateNextClassCountdown() {
    const nextClass = getNextClass();
    if (!nextClass) {
        document.getElementById('countdownDisplay').textContent = '--:--:--';
        document.getElementById('nextClassInfo').textContent = 'No upcoming classes today';
        return;
    }
    
    const now = new Date();
    const nextClassTime = new Date();
    const [hours, minutes] = nextClass.time.split(':').map(Number);
    nextClassTime.setHours(hours, minutes, 0, 0);
    
    if (nextClassTime <= now) {
        nextClassTime.setDate(nextClassTime.getDate() + 1);
    }
    
    const timeDiff = nextClassTime - now;
    
    if (timeDiff <= 0) {
        document.getElementById('countdownDisplay').textContent = '00:00:00';
        return;
    }
    
    const hours_remaining = Math.floor(timeDiff / (1000 * 60 * 60));
    const minutes_remaining = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds_remaining = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    const countdown = `${hours_remaining.toString().padStart(2, '0')}:${minutes_remaining.toString().padStart(2, '0')}:${seconds_remaining.toString().padStart(2, '0')}`;
    document.getElementById('countdownDisplay').textContent = countdown;
}

function getNextClass() {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const daySchedule = scheduleData[currentDay] || [];
    
    return daySchedule.find(classItem => currentTime < classItem.time);
}

function getNextDayFirstClass() {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const currentIndex = days.indexOf(currentDay);
    
    for (let i = 1; i < days.length; i++) {
        const nextDayIndex = (currentIndex + i) % days.length;
        const nextDay = days[nextDayIndex];
        const nextDaySchedule = scheduleData[nextDay];
        
        if (nextDaySchedule && nextDaySchedule.length > 0) {
            return { ...nextDaySchedule[0], day: nextDay };
        }
    }
    
    return null;
}

function updateNextClassInfo(nextClass) {
    const nextClassInfo = document.getElementById('nextClassInfo');
    const nextClassHeader = document.getElementById('nextClass');
    
    if (nextClass) {
        const dayText = nextClass.day ? ` (${nextClass.day.charAt(0).toUpperCase() + nextClass.day.slice(1)})` : '';
        nextClassInfo.textContent = `${nextClass.subject} at ${nextClass.time}${dayText}`;
        nextClassHeader.textContent = `Next: ${nextClass.subject} at ${nextClass.time}${dayText}`;
    } else {
        nextClassInfo.textContent = 'No upcoming classes';
        nextClassHeader.textContent = 'No upcoming classes';
    }
}

function scheduleNextClassAlert() {
    clearTimeout(nextClassTimeout);
    
    const nextClass = getNextClass();
    if (!nextClass) return;
    
    const now = new Date();
    const alertTime = new Date();
    const [hours, minutes] = nextClass.time.split(':').map(Number);
    alertTime.setHours(hours, minutes - 5, 0, 0); 
    
    const timeUntilAlert = alertTime - now;
    
    if (timeUntilAlert > 0 && timeUntilAlert < 24 * 60 * 60 * 1000) { 
        nextClassTimeout = setTimeout(() => {
            if (!snoozedAlerts.has(nextClass.subject + nextClass.time)) {
                showClassAlert(nextClass);
            }
            scheduleNextClassAlert();
        }, timeUntilAlert);
    }
}

function showClassAlert(classItem) {
    const modal = document.getElementById('alertModal');
    const message = document.getElementById('alertMessage');
    
    message.innerHTML = `
        <strong>${classItem.subject}</strong><br>
        Starting in 5 minutes<br>
        <em>Time: ${classItem.time} - ${classItem.endTime}</em><br>
        <em>Room: ${classItem.room}</em><br>
        <em>Instructor: ${classItem.instructor}</em>
    `;
    
    modal.style.display = 'block';
    
    addAlert(`Class Alert: ${classItem.subject} starting in 5 minutes`, 'alert');
    
    try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmYYBDuHz+y7bB8GM4zN8teHNAcZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmYYBDuHz+y7bB8GM4zN8teHNAcZaLvt559NEAxQp+PwtmMcBjuP2O7CdCEFMInO8+OyaykFLYHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmYYBDuHz+y7bB8GM4zN8teHNAcZaLvt559NEAxQp+PwtmMcB');
        audio.play();
    } catch (error) {
        console.log('Audio not supported');
    }
}

function closeAlert() {
    document.getElementById('alertModal').style.display = 'none';
}

function snoozeAlert() {
    const modal = document.getElementById('alertModal');
    modal.style.display = 'none';
    
    const nextClass = getNextClass();
    if (nextClass) {
        snoozedAlerts.add(nextClass.subject + nextClass.time);
        setTimeout(() => {
            snoozedAlerts.delete(nextClass.subject + nextClass.time);
            showClassAlert(nextClass);
        }, 5 * 60 * 1000); 
        
        addAlert('Alert snoozed for 5 minutes', 'info');
    }
}

function addAlert(message, type = 'info') {
    const alertsList = document.getElementById('alertsList');
    const now = new Date().toLocaleTimeString();
    
    const alertItem = document.createElement('div');
    alertItem.className = 'alert-item';
    alertItem.innerHTML = `
        <div class="alert-time">${now}</div>
        <div class="alert-message">${message}</div>
    `;
    
    const noAlerts = alertsList.querySelector('.no-alerts');
    if (noAlerts) {
        noAlerts.remove();
    }
    
    alertsList.insertBefore(alertItem, alertsList.firstChild);
    
    const allAlerts = alertsList.querySelectorAll('.alert-item');
    if (allAlerts.length > 10) {
        allAlerts[allAlerts.length - 1].remove();
    }
    
    alerts.push({ message, time: now, type });
}

function resetAlerts() {
    document.getElementById('alertsList').innerHTML = '<p class="no-alerts">No alerts yet</p>';
    alerts = [];
    snoozedAlerts.clear();
    addAlert('All alerts cleared', 'info');
}

window.onclick = function(event) {
    const modal = document.getElementById('alertModal');
    if (event.target === modal) {
        closeAlert();
    }
};
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().getDay();
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const currentDayName = dayNames[today];
    
    if (scheduleData[currentDayName]) {
        selectDay(currentDayName);
    }
});