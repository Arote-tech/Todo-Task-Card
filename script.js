const dateElement = document.querySelector('[data-testid="date"]');
const taskInput = document.querySelector('[data-testid="test-todo-description"]');
const addTaskBtn = document.querySelector('[data-testid="test-todo-add-button"]');          
const todosList = document.querySelector('[data-testid="test-todo-task-list"]');
const priorityElement = document.querySelector('[data-testid="test-todo-priority-label"]'); // This might be wrong, priority is spans
const timeElement = document.querySelector('[data-testid="test-todo-time"]');
const dueDateElement = document.querySelector('[data-testid="test-todo-end-date"]'); // Assuming end date is due date
const startDateElement = document.querySelector('[data-testid="test-todo-start-date"]');
const todoTags = document.querySelector('[data-testid="test-todo-tags"]');
const todoStatus = document.querySelector('[data-testid="test-todo-status"]');
const taskListElement = document.querySelector('[data-testid="test-todo-task-list"]');
const filters = document.querySelectorAll(".filter");

let todos = [];
let currentFilter = "all";

// Priority selection - need to handle clicks on priority spans
const prioritySpans = document.querySelectorAll('[data-testid="test-todo-priority-low-label"], [data-testid="test-todo-priority-medium-label"], [data-testid="test-todo-priority-high-label"]');
let selectedPriority = "medium";

// Add event listeners for priority
prioritySpans.forEach(span => {
    span.addEventListener('click', () => {
        prioritySpans.forEach(s => s.classList.remove('active'));
        span.classList.add('active');
        selectedPriority = span.textContent.trim().toLowerCase();
    });
});

// Set default priority
document.querySelector('[data-testid="test-todo-priority-medium-label"]').classList.add('active');

addTaskBtn.addEventListener("click", () => {
    addTodo(taskInput.value);
});

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo(taskInput.value);
    }
});

// Add filter event listeners
filters.forEach(filter => {
    filter.addEventListener('click', () => {
        filters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        currentFilter = filter.getAttribute('data-filter');
        renderTodos();
    });
});

function addTodo(description) {
    if (!description.trim()) return; 
    const newTodo = {
        id: Date.now(),
        description,    
        priority: selectedPriority,
        startDate: startDateElement.value,
        dueDate: dueDateElement.value,
        tags: Array.from(todoTags.querySelectorAll(".filter.active")).map(tag => tag.textContent.trim()),
        status: "pending", // Start as pending
        completed: false
    };
    const normalizedTags = newTodo.tags.map(tag => tag.toLowerCase());
    if (normalizedTags.includes("work")) {
        newTodo.priority = "high";
    } else if (normalizedTags.includes("personal")) {
        newTodo.priority = "low";
    } else if (normalizedTags.includes("urgent")) {
        newTodo.priority = "medium";
    }
    todos.push(newTodo);
    renderTodos();
    taskInput.value = "";
    startDateElement.value = "";
    dueDateElement.value = "";
    // Reset priority to medium
    prioritySpans.forEach(s => s.classList.remove('active'));
    document.querySelector('[data-testid="test-todo-priority-medium-label"]').classList.add('active');
    selectedPriority = "medium";
    // Reset tags
    todoTags.querySelectorAll(".filter").forEach(tag => tag.classList.remove("active"));
    document.querySelector('[data-testid="test-todo-all"]').classList.add("active");
}

function renderTodos() {
    todosList.innerHTML = "";
    const filteredTodos = currentFilter === "all" ? todos : todos.filter(todo => todo.tags.includes(currentFilter));    
    filteredTodos.forEach((todo, index) => {
        const todoItem = document.createElement("li");
        todoItem.className = "test-todo-task-item";
        todoItem.setAttribute('data-testid', 'test-todo-task-item');

        // Checkbox
        const checkboxLabel = document.createElement('label');
        checkboxLabel.className = 'checkbox-container';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.setAttribute('data-testid', 'test-todo-completetoggle');
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => toggleComplete(todo.id));
        const checkmark = document.createElement('span');
        checkmark.className = 'checkmark';
        checkboxLabel.appendChild(checkbox);
        checkboxLabel.appendChild(checkmark);

        // Task text with priority indicator
        const taskTextWrapper = document.createElement('div');
        taskTextWrapper.className = 'task-text-wrapper';

        const priorityIndicator = document.createElement('span');
        priorityIndicator.className = 'priority-indicator';
        priorityIndicator.classList.add(getAlternateStarClass(index));
        priorityIndicator.textContent = '*';

        const taskText = document.createElement('span');
        taskText.setAttribute('data-testid', 'test-todo-task-text');
        taskText.textContent = todo.description;
        taskTextWrapper.appendChild(priorityIndicator);
        taskTextWrapper.appendChild(taskText);

        // Edit button
        const editBtn = document.createElement('button');
        editBtn.setAttribute('data-testid', 'test-todo-edit-button');
        editBtn.innerHTML = '<i class="fas fa-edit"></i>';
        editBtn.addEventListener('click', () => editTodo(todo.id));

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.setAttribute('data-testid', 'test-todo-delete-button');
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        // Status text
        const statusText = document.createElement('span');
        statusText.className = 'status';
        if (todo.completed) {
            statusText.textContent = 'Done';
            todoItem.classList.add('Done');
        } else if (todo.status === 'inprogress') {
            statusText.textContent = 'In Progress';
            todoItem.classList.add('InProgress');
        } else {
            statusText.textContent = 'Pending';
            todoItem.classList.add('Pending');
        }

        // Due date and days remaining
        const dueInfo = document.createElement('span');
        dueInfo.className = 'due-info';
        dueInfo.setAttribute('data-testid', 'test-todo-due-info');
        if (todo.dueDate) {
            const dueDateString = formatDueDate(todo.dueDate);
            let remaining;
            if (todo.startDate) {
                remaining = calculateTimeBetween(todo.startDate, todo.dueDate);
            } else {
                remaining = calculateTimeRemaining(todo.dueDate);
            }
            dueInfo.textContent = `Due ${dueDateString} • ${remaining}`;
        } else {
            dueInfo.textContent = 'No due date';
        }

        todoItem.appendChild(checkboxLabel);
        todoItem.appendChild(taskTextWrapper);
        todoItem.appendChild(editBtn);
        todoItem.appendChild(deleteBtn);
        todoItem.appendChild(statusText);
        todoItem.appendChild(dueInfo);

        todosList.appendChild(todoItem);    
    });
}

function toggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        if (todo.completed) {
            todo.status = 'completed';
        } else {
            todo.status = 'pending';
        }
        renderTodos();
    }
}

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        const newDesc = prompt('Edit task:', todo.description);
        if (newDesc !== null && newDesc.trim()) {
            todo.description = newDesc.trim();
            renderTodos();
        }
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

function calculateTimeRemaining(dueDate) {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    if (diff < 0) return 'Overdue';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (days > 0) return `${days} days ${hours} hours`;
    if (hours > 0) return `${hours} hours`;
    return `${minutes} minutes`;
}

function calculateTimeBetween(startDate, dueDate) {
    const start = new Date(startDate);
    const due = new Date(dueDate);
    if (!startDate || Number.isNaN(start.getTime())) return 'Start date missing';
    if (!dueDate || Number.isNaN(due.getTime())) return 'Invalid due date';
    const diff = due - start;
    if (diff < 0) return 'Due before start';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (days > 0) return `${days} days ${hours} hours`;
    if (hours > 0) return `${hours} hours`;
    return `${minutes} minutes`;
}

function getAlternateStarClass(index) {
    const colors = ['priority-color-0', 'priority-color-1', 'priority-color-2'];
    return colors[index % colors.length];
}

function getPriorityStars(priority) {
    return '*';
}

function formatDueDate(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return 'Invalid due date';
    return date.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Initial render
renderTodos();



