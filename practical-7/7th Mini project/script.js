let tasks = [];
let taskId = 0;
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    loadTasksFromStorage();
    renderTasks();
    updateStats();
    
    document.getElementById('taskInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    const newTask = {
        id: ++taskId,
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    taskInput.value = '';
    
    saveTasksToStorage();
    renderTasks();
    updateStats();
}

function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function editTask(id) {
    const taskItem = document.querySelector(`[data-id="${id}"]`);
    const taskText = taskItem.querySelector('.task-text');
    const taskActions = taskItem.querySelector('.task-actions');
    const currentText = tasks.find(task => task.id === id).text;
    
    taskText.innerHTML = `<input type="text" class="edit-input" value="${currentText}" maxlength="100">`;
    
    taskActions.innerHTML = `
        <div class="edit-actions">
            <button class="save-btn" onclick="saveEdit(${id})">Save</button>
            <button class="cancel-btn" onclick="cancelEdit(${id})">Cancel</button>
        </div>
    `;
    
    const input = taskText.querySelector('.edit-input');
    input.focus();
    input.select();
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') {
            cancelEdit(id);
        }
    });
}

function saveEdit(id) {
    const taskItem = document.querySelector(`[data-id="${id}"]`);
    const input = taskItem.querySelector('.edit-input');
    const newText = input.value.trim();
    
    if (newText === '') {
        alert('Task cannot be empty!');
        return;
    }
    
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.text = newText;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function cancelEdit(id) {
    renderTasks();
}

function filterTasks(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderTasks();
}

function clearCompleted() {
    const completedTasks = tasks.filter(task => task.completed);
    if (completedTasks.length === 0) {
        alert('No completed tasks to clear!');
        return;
    }
    
    if (confirm(`Are you sure you want to delete ${completedTasks.length} completed task(s)?`)) {
        tasks = tasks.filter(task => !task.completed);
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function clearAll() {
    if (tasks.length === 0) {
        alert('No tasks to clear!');
        return;
    }
    
    if (confirm(`Are you sure you want to delete all ${tasks.length} task(s)?`)) {
        tasks = [];
        taskId = 0;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    const emptyState = document.getElementById('emptyState');
    
    let filteredTasks = tasks;
    
    switch (currentFilter) {
        case 'pending':
            filteredTasks = tasks.filter(task => !task.completed);
            break;
        case 'completed':
            filteredTasks = tasks.filter(task => task.completed);
            break;
        default:
            filteredTasks = tasks;
    }
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${escapeHtml(task.text)}</span>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${task.id})" ${task.completed ? 'disabled' : ''}>Edit</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        </li>
    `).join('');
}

function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    
    document.getElementById('totalTasks').textContent = `Total: ${totalTasks}`;
    document.getElementById('completedTasks').textContent = `Completed: ${completedTasks}`;
    document.getElementById('pendingTasks').textContent = `Pending: ${pendingTasks}`;
}

function saveTasksToStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
    localStorage.setItem('todoTaskId', taskId.toString());
}

function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('todoTasks');
    const storedTaskId = localStorage.getItem('todoTaskId');
    
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    
    if (storedTaskId) {
        taskId = parseInt(storedTaskId);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}