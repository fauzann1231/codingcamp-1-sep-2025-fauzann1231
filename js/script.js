document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const todoList = document.getElementById('todoList');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const taskError = document.getElementById('taskError');
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';
    
    function init() {
        renderTasks();
        setupEventListeners();
    }
    
    function setupEventListeners() {
        addTaskBtn.addEventListener('click', addTask);
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.getAttribute('data-filter');
                renderTasks();
            });
        });
    }
    
    function validateInput() {
        if (taskInput.value.trim() === '' || dateInput.value === '') {
            taskError.style.display = 'block';
            return false;
        }
        taskError.style.display = 'none';
        return true;
    }
    
    function addTask() {
        if (!validateInput()) return;
        
        const newTask = {
            id: Date.now(),
            text: taskInput.value.trim(),
            date: dateInput.value,
            completed: false
        };
        
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        
        taskInput.value = '';
        dateInput.value = '';
    }
    
    function toggleTask(id) {
        tasks = tasks.map(task => {
            if (task.id === id) {
                return {...task, completed: !task.completed};
            }
            return task;
        });
        saveTasks();
        renderTasks();
    }
    
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }
    
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    function renderTasks() {
        let filteredTasks = tasks;
        
        if (currentFilter === 'active') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }
        
        if (filteredTasks.length === 0) {
            todoList.innerHTML = '<li class="empty-state">Tidak ada tugas ditemukan</li>';
            return;
        }
        
        todoList.innerHTML = '';
        
        filteredTasks.forEach(task => {
            const listItem = document.createElement('li');
            listItem.className = 'todo-item';
            if (task.completed) {
                listItem.classList.add('completed');
            }
            
            const formattedDate = new Date(task.date).toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            listItem.innerHTML = `
                <div class="task-info">
                    <span class="task-text">${task.text}</span>
                    <span class="task-date">${formattedDate}</span>
                </div>
                <div class="task-actions">
                    <button class="complete-btn">${task.completed ? 'Batal' : 'Selesai'}</button>
                    <button class="delete-btn">Hapus</button>
                </div>
            `;
            
            const completeBtn = listItem.querySelector('.complete-btn');
            const deleteBtn = listItem.querySelector('.delete-btn');
            
            completeBtn.addEventListener('click', () => toggleTask(task.id));
            deleteBtn.addEventListener('click', () => deleteTask(task.id));
            
            todoList.appendChild(listItem);
        });
    }
    
    init();
});