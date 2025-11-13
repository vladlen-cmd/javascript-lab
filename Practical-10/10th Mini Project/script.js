const studentsData = {
    "students": [
        {
            "id": "ST001",
            "name": "Aarav Sharma",
            "email": "aarav.sharma@student.edu",
            "course": "Computer Science",
            "year": 3,
            "grade": "A",
            "status": "Active"
        },
        {
            "id": "ST002",
            "name": "Diya Patel",
            "email": "diya.patel@student.edu",
            "course": "Information Technology",
            "year": 2,
            "grade": "B+",
            "status": "Active"
        },
        {
            "id": "ST003",
            "name": "Arjun Singh",
            "email": "arjun.singh@student.edu",
            "course": "Electronics",
            "year": 4,
            "grade": "A-",
            "status": "Active"
        },
        {
            "id": "ST004",
            "name": "Priya Gupta",
            "email": "priya.gupta@student.edu",
            "course": "Computer Science",
            "year": 1,
            "grade": "B",
            "status": "Active"
        },
        {
            "id": "ST005",
            "name": "Rohit Kumar",
            "email": "rohit.kumar@student.edu",
            "course": "Mechanical Engineering",
            "year": 3,
            "grade": "C+",
            "status": "Inactive"
        },
        {
            "id": "ST006",
            "name": "Sneha Reddy",
            "email": "sneha.reddy@student.edu",
            "course": "Information Technology",
            "year": 2,
            "grade": "A",
            "status": "Active"
        }
    ]
};

const scheduleData = {
    "classes": [
        {
            "time": "09:00 AM",
            "subject": "Data Structures & Algorithms",
            "instructor": "Dr. Rajesh Kumar",
            "room": "CS-101",
            "day": "Monday",
            "duration": "2 hours"
        },
        {
            "time": "11:15 AM",
            "subject": "Database Management Systems",
            "instructor": "Prof. Meera Singh",
            "room": "CS-102",
            "day": "Monday",
            "duration": "1.5 hours"
        },
        {
            "time": "02:00 PM",
            "subject": "Web Development",
            "instructor": "Dr. Amit Sharma",
            "room": "IT-201",
            "day": "Monday",
            "duration": "2 hours"
        },
        {
            "time": "09:00 AM",
            "subject": "Operating Systems",
            "instructor": "Prof. Sunita Patel",
            "room": "CS-103",
            "day": "Tuesday",
            "duration": "2 hours"
        },
        {
            "time": "11:15 AM",
            "subject": "Computer Networks",
            "instructor": "Dr. Vikram Joshi",
            "room": "CS-104",
            "day": "Tuesday",
            "duration": "1.5 hours"
        },
        {
            "time": "02:00 PM",
            "subject": "Software Engineering",
            "instructor": "Prof. Kavita Agarwal",
            "room": "CS-105",
            "day": "Tuesday",
            "duration": "2 hours"
        },
        {
            "time": "09:00 AM",
            "subject": "Machine Learning",
            "instructor": "Dr. Ravi Verma",
            "room": "CS-106",
            "day": "Wednesday",
            "duration": "2 hours"
        },
        {
            "time": "11:15 AM",
            "subject": "Mobile App Development",
            "instructor": "Prof. Neha Gupta",
            "room": "IT-202",
            "day": "Wednesday",
            "duration": "1.5 hours"
        }
    ]
};

let currentStudents = [];
let currentSchedule = [];

window.onload = function() {
    showTab('students');
    updateCurrentDay();
    loadStudentRecords();
    loadClassSchedule();
};

function showTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName + '-section').classList.add('active');
}

function loadStudentRecords() {
    const loadingElement = document.getElementById('students-loading');
    const errorElement = document.getElementById('students-error');
    const tableBody = document.getElementById('students-tbody');
    
    loadingElement.classList.remove('hidden');
    errorElement.classList.add('hidden');
    tableBody.innerHTML = '';
    
    setTimeout(() => {
        try {
            const data = studentsData;
            currentStudents = data.students;
            
            loadingElement.classList.add('hidden');
            
            displayStudentData(currentStudents);
            updateStudentStats();
            
            console.log('Student records loaded successfully');
        } catch (error) {
            loadingElement.classList.add('hidden');
            errorElement.classList.remove('hidden');
            errorElement.textContent = 'Error loading student records: ' + error.message;
            console.error('Error loading student records:', error);
        }
    }, 1500);
}

function loadClassSchedule() {
    const loadingElement = document.getElementById('schedule-loading');
    const errorElement = document.getElementById('schedule-error');
    const tableBody = document.getElementById('schedule-tbody');
    
    loadingElement.classList.remove('hidden');
    errorElement.classList.add('hidden');
    tableBody.innerHTML = '';
    
    setTimeout(() => {
        try {
            const data = scheduleData;
            currentSchedule = data.classes;
            
            loadingElement.classList.add('hidden');
            
            displayScheduleData(currentSchedule);
            updateScheduleStats();
            
            console.log('Class schedule loaded successfully');
        } catch (error) {
            loadingElement.classList.add('hidden');
            errorElement.classList.remove('hidden');
            errorElement.textContent = 'Error loading class schedule: ' + error.message;
            console.error('Error loading class schedule:', error);
        }
    }, 1200);
}

function displayStudentData(students) {
    const tableBody = document.getElementById('students-tbody');
    let html = '';
    
    students.forEach(student => {
        const statusClass = student.status.toLowerCase() === 'active' ? 'status-active' : 'status-inactive';
        const gradeClass = `grade-${student.grade.charAt(0).toLowerCase()}`;
        
        html += `
            <tr>
                <td>${student.id}</td>
                <td><strong>${student.name}</strong></td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>Year ${student.year}</td>
                <td><span class="${gradeClass}">${student.grade}</span></td>
                <td><span class="${statusClass}">${student.status}</span></td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = html;
}

function displayScheduleData(classes) {
    const tableBody = document.getElementById('schedule-tbody');
    let html = '';
    
    classes.forEach(classItem => {
        html += `
            <tr>
                <td><strong>${classItem.time}</strong></td>
                <td>${classItem.subject}</td>
                <td>${classItem.instructor}</td>
                <td>${classItem.room}</td>
                <td>${classItem.day}</td>
                <td>${classItem.duration}</td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = html;
}

function updateStudentStats() {
    const totalStudents = currentStudents.length;
    const activeStudents = currentStudents.filter(s => s.status.toLowerCase() === 'active').length;
    
    const gradePoints = {
        'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D': 1.0, 'F': 0.0
    };
    
    const totalGradePoints = currentStudents.reduce((sum, student) => {
        return sum + (gradePoints[student.grade] || 0);
    }, 0);
    
    const averageGPA = totalStudents > 0 ? (totalGradePoints / totalStudents).toFixed(2) : 0;
    
    document.getElementById('studentCount').textContent = `Total Students: ${totalStudents} (Active: ${activeStudents})`;
    document.getElementById('averageGrade').textContent = `Average GPA: ${averageGPA}`;
}
function updateScheduleStats() {
    const totalClasses = currentSchedule.length;
    document.getElementById('classCount').textContent = `Total Classes: ${totalClasses}`;
}

function updateCurrentDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];
    document.getElementById('currentDay').textContent = `Today: ${today}`;
}
function refreshAllData() {
    console.log('Refreshing all data...');
    loadStudentRecords();
    loadClassSchedule();
    updateSummaryStats();
}
function updateSummaryStats() {
    setTimeout(() => {
        const totalRecords = currentStudents.length + currentSchedule.length;
        const now = new Date().toLocaleString();
        
        document.getElementById('totalRecords').textContent = `Total Records: ${totalRecords}`;
        document.getElementById('lastUpdated').textContent = `Last Updated: ${now}`;
    }, 2000);
}
function filterStudentsByYear(year) {
    const filteredStudents = currentStudents.filter(student => student.year === year);
    displayStudentData(filteredStudents);
}

function filterScheduleByDay(day) {
    const filteredSchedule = currentSchedule.filter(classItem => 
        classItem.day.toLowerCase() === day.toLowerCase()
    );
    displayScheduleData(filteredSchedule);
}

function searchStudents(searchTerm) {
    const filteredStudents = currentStudents.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.course.toLowerCase().includes(searchTerm.toLowerCase())
    );
    displayStudentData(filteredStudents);
}
function exportStudentsToJSON() {
    const dataStr = JSON.stringify(currentStudents, null, 2);
    downloadJSON(dataStr, 'student-records.json');
}

function exportScheduleToJSON() {
    const dataStr = JSON.stringify(currentSchedule, null, 2);
    downloadJSON(dataStr, 'class-schedule.json');
}

function downloadJSON(dataStr, filename) {
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

setInterval(() => {
    console.log('Auto-refreshing data...');
    refreshAllData();
}, 300000); 