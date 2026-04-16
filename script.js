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

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = "all";

// Priority selection - need to handle clicks on priority spans
const prioritySpans = document.querySelectorAll('[data-testid="test-todo-priority-low-label"], [data-testid="test-todo-priority-medium-label"], [data-testid="test-todo-priority-high-label"]');
let selectedPriority = "urgent";

// Add event listeners for priority - also update tags
prioritySpans.forEach(span => {
    span.addEventListener('click', () => {
        prioritySpans.forEach(s => s.classList.remove('active'));
        span.classList.add('active');
        selectedPriority = span.textContent.trim().toLowerCase();
        
        // Update tags based on selected priority
        const allFilters = document.querySelectorAll('[data-testid="test-todo-tags"] .filter');
        allFilters.forEach(f => f.classList.remove('active'));
        
        // Set All as default, then add priority-specific tag
        document.querySelector('[data-testid="test-todo-all"]').classList.add('active');
        
        if (selectedPriority === 'work') {
            document.querySelector('[data-testid="test-todo-work"]').classList.add('active');
        } else if (selectedPriority === 'urgent') {
            document.querySelector('[data-testid="test-todo-urgent"]').classList.add('active');
        } else if (selectedPriority === 'personal') {
            document.querySelector('[data-testid="test-todo-personal"]').classList.add('active');
        }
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
        priority: selectedPriority === 'personal' ? 'low' : selectedPriority === 'urgent' ? 'medium' : 'high',
        startDate: startDateElement.value,
        dueDate: dueDateElement.value,
        tags: Array.from(todoTags.querySelectorAll(".filter.active")).map(tag => tag.textContent.trim().toLowerCase()),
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
    saveTodos();
    renderTodos();
    taskInput.value = "";
    startDateElement.value = "";
    dueDateElement.value = "";
    // Reset priority to urgent
    prioritySpans.forEach(s => s.classList.remove('active'));
    document.querySelector('[data-testid="test-todo-priority-medium-label"]').classList.add('active');
    selectedPriority = "urgent";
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
        todoItem.setAttribute('data-todo-id', todo.id);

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
        priorityIndicator.classList.add(`priority-${todo.priority}`);
        priorityIndicator.setAttribute('data-testid', 'test-todo-priority-indicator');
        priorityIndicator.textContent = '★';

        const taskText = document.createElement('span');
        taskText.setAttribute('data-testid', 'test-todo-task-text');
        taskText.className = 'task-text-content';
        
        const maxLength = 50;
        const isLong = todo.description.length > maxLength;
        
        const textDisplay = document.createElement('span');
        textDisplay.className = 'text-display';
        if (isLong) {
            textDisplay.textContent = todo.description.substring(0, maxLength) + '...';
            textDisplay.title = todo.description;
        } else {
            textDisplay.textContent = todo.description;
        }
        
        taskText.appendChild(textDisplay);
        
        // Add expand button if text is too long
        if (isLong) {
            const expandBtn = document.createElement('button');
            expandBtn.className = 'expand-btn';
            expandBtn.textContent = 'expand';
            expandBtn.setAttribute('data-testid', 'test-todo-expand-btn');
            expandBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (textDisplay.classList.contains('expanded')) {
                    textDisplay.textContent = todo.description.substring(0, maxLength) + '...';
                    textDisplay.classList.remove('expanded');
                    expandBtn.textContent = 'expand';
                } else {
                    textDisplay.textContent = todo.description;
                    textDisplay.classList.add('expanded');
                    expandBtn.textContent = 'collapse';
                }
            });
            expandBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    expandBtn.click();
                }
            });
            taskText.appendChild(expandBtn);
        }
        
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

        // Status button - clickable to toggle status
        const statusBtn = document.createElement('button');
        statusBtn.className = 'status-btn';
        statusBtn.setAttribute('data-testid', 'test-todo-status-button');
        statusBtn.setAttribute('aria-label', 'Toggle task status');
        
        const updateStatusDisplay = () => {
            if (todo.completed) {
                statusBtn.textContent = 'Done';
                statusBtn.classList.remove('status-pending', 'status-inprogress');
                statusBtn.classList.add('status-done');
            } else if (todo.status === 'inprogress') {
                statusBtn.textContent = 'In Progress';
                statusBtn.classList.remove('status-pending', 'status-done');
                statusBtn.classList.add('status-inprogress');
            } else {
                statusBtn.textContent = 'Pending';
                statusBtn.classList.remove('status-inprogress', 'status-done');
                statusBtn.classList.add('status-pending');
            }
        };
        
        updateStatusDisplay();
        
        statusBtn.addEventListener('click', () => {
            if (todo.completed) {
                todo.completed = false;
                todo.status = 'pending';
            } else if (todo.status === 'pending') {
                todo.status = 'inprogress';
            } else if (todo.status === 'inprogress') {
                todo.completed = true;
                todo.status = 'completed';
            }
            updateStatusDisplay();
            saveTodos();
            renderTodos();
        });

        statusBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                statusBtn.click();
            }
        });

        // Due date and days remaining
        const dueInfo = document.createElement('span');
        dueInfo.className = 'due-info';
        dueInfo.setAttribute('data-testid', 'test-todo-due-info');
        dueInfo.setAttribute('aria-live', 'polite');
        if (todo.dueDate) {
            const dueDateString = formatDueDate(todo.dueDate);
            if (todo.completed) {
                dueInfo.textContent = `${dueDateString} • Completed`;
            } else {
                const remaining = calculateTimeRemaining(todo.dueDate);
                dueInfo.textContent = `${dueDateString} • ${remaining}`;
                // Check if overdue
                const now = new Date();
                const due = new Date(todo.dueDate);
                if (due < now) {
                    todoItem.classList.add('overdue');
                } else {
                    todoItem.classList.remove('overdue');
                }
            }
        } else {
            dueInfo.textContent = 'No due date';
        }

        todoItem.appendChild(checkboxLabel);
        todoItem.appendChild(taskTextWrapper);
        todoItem.appendChild(editBtn);
        todoItem.appendChild(deleteBtn);
        todoItem.appendChild(statusBtn);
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
        saveTodos();
        renderTodos();
    }
}

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        enterEditMode(todo);
    }
}

function enterEditMode(todo) {
    const todoItem = document.querySelector(`[data-todo-id="${todo.id}"]`);
    if (!todoItem) return;

    // Hide task display elements
    const taskText = todoItem.querySelector('[data-testid="test-todo-task-text"]');
    const dueInfo = todoItem.querySelector('[data-testid="test-todo-due-info"]');
    const statusBtn = todoItem.querySelector('[data-testid="test-todo-status-button"]');
    const editBtn = todoItem.querySelector('[data-testid="test-todo-edit-button"]');
    const deleteBtn = todoItem.querySelector('[data-testid="test-todo-delete-button"]');

    // Create edit inputs
    const editContainer = document.createElement('div');
    editContainer.className = 'edit-mode-container';

    const descInput = document.createElement('input');
    descInput.type = 'text';
    descInput.value = todo.description;
    descInput.className = 'edit-input';
    descInput.placeholder = 'Task description';

    const startDateInput = document.createElement('input');
    startDateInput.type = 'datetime-local';
    startDateInput.value = todo.startDate || '';
    startDateInput.className = 'edit-input';
    startDateInput.placeholder = 'Start date';

    const dueDateInput = document.createElement('input');
    dueDateInput.type = 'datetime-local';
    dueDateInput.value = todo.dueDate || '';
    dueDateInput.className = 'edit-input';
    dueDateInput.placeholder = 'Due date';

    // Create tag selection container
    const tagContainer = document.createElement('div');
    tagContainer.className = 'edit-tag-container';
    
    const tagLabel = document.createElement('label');
    tagLabel.textContent = 'Category: ';
    tagLabel.className = 'edit-tag-label';
    
    const workTag = document.createElement('input');
    workTag.type = 'radio';
    workTag.name = 'edit-category';
    workTag.value = 'work';
    workTag.checked = todo.tags.includes('work');
    workTag.className = 'edit-tag-radio';
    
    const workLabel = document.createElement('label');
    workLabel.className = 'edit-tag-option';
    workLabel.appendChild(workTag);
    workLabel.appendChild(document.createTextNode(' Work'));
    
    const personalTag = document.createElement('input');
    personalTag.type = 'radio';
    personalTag.name = 'edit-category';
    personalTag.value = 'personal';
    personalTag.checked = todo.tags.includes('personal');
    personalTag.className = 'edit-tag-radio';
    
    const personalLabel = document.createElement('label');
    personalLabel.className = 'edit-tag-option';
    personalLabel.appendChild(personalTag);
    personalLabel.appendChild(document.createTextNode(' Personal'));
    
    const urgentTag = document.createElement('input');
    urgentTag.type = 'radio';
    urgentTag.name = 'edit-category';
    urgentTag.value = 'urgent';
    urgentTag.checked = todo.tags.includes('urgent');
    urgentTag.className = 'edit-tag-radio';
    
    const urgentLabel = document.createElement('label');
    urgentLabel.className = 'edit-tag-option';
    urgentLabel.appendChild(urgentTag);
    urgentLabel.appendChild(document.createTextNode(' Urgent'));
    
    tagContainer.appendChild(tagLabel);
    tagContainer.appendChild(workLabel);
    tagContainer.appendChild(personalLabel);
    tagContainer.appendChild(urgentLabel);

    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'edit-buttons';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.className = 'save-btn';
    saveBtn.addEventListener('click', () => {
        const selectedTag = document.querySelector('input[name="edit-category"]:checked').value;
        saveEditMode(todo, descInput, startDateInput, dueDateInput, selectedTag, todoItem);
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.className = 'cancel-btn';
    cancelBtn.addEventListener('click', () => exitEditMode(todoItem));

    buttonGroup.appendChild(saveBtn);
    buttonGroup.appendChild(cancelBtn);

    editContainer.appendChild(descInput);
    editContainer.appendChild(startDateInput);
    editContainer.appendChild(dueDateInput);
    editContainer.appendChild(tagContainer);
    editContainer.appendChild(buttonGroup);

    // Hide display elements
    if (taskText) taskText.style.display = 'none';
    if (dueInfo) dueInfo.style.display = 'none';
    if (statusBtn) statusBtn.style.display = 'none';
    if (editBtn) editBtn.style.display = 'none';
    if (deleteBtn) deleteBtn.style.display = 'none';

    // Insert edit container
    todoItem.insertBefore(editContainer, editBtn);
    todoItem.classList.add('edit-mode');
}

function saveEditMode(todo, descInput, startDateInput, dueDateInput, selectedTag, todoItem) {
    todo.description = descInput.value.trim() || todo.description;
    todo.startDate = startDateInput.value;
    todo.dueDate = dueDateInput.value;
    
    // Update tags based on selected category
    todo.tags = ['All'];
    if (selectedTag === 'work') {
        todo.tags.push('Work');
    } else if (selectedTag === 'personal') {
        todo.tags.push('Personal');
    } else if (selectedTag === 'urgent') {
        todo.tags.push('Urgent');
    }
    
    saveTodos();
    exitEditMode(todoItem);
    renderTodos();
}

function exitEditMode(todoItem) {
    const editContainer = todoItem.querySelector('.edit-mode-container');
    if (editContainer) {
        editContainer.remove();
    }
    todoItem.classList.remove('edit-mode');
    const taskText = todoItem.querySelector('[data-testid="test-todo-task-text"]');
    const dueInfo = todoItem.querySelector('[data-testid="test-todo-due-info"]');
    const statusBtn = todoItem.querySelector('[data-testid="test-todo-status-button"]');
    const editBtn = todoItem.querySelector('[data-testid="test-todo-edit-button"]');
    const deleteBtn = todoItem.querySelector('[data-testid="test-todo-delete-button"]');

    if (taskText) taskText.style.display = '';
    if (dueInfo) dueInfo.style.display = '';
    if (statusBtn) statusBtn.style.display = '';
    if (editBtn) editBtn.style.display = '';
    if (deleteBtn) deleteBtn.style.display = '';
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function calculateTimeRemaining(dueDate) {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    if (diff < 0) {
        const absDiff = Math.abs(diff);
        const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
        if (days > 0) return `Overdue by ${days} days ${hours} hours`;
        if (hours > 0) return `Overdue by ${hours} hours`;
        return `Overdue by ${minutes} minutes`;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (days > 0) return `Due in ${days} days ${hours} hours`;
    if (hours > 0) return `Due in ${hours} hours`;
    return `Due in ${minutes} minutes`;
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

// Auto-update time remaining every 45 seconds
setInterval(() => {
    renderTodos();
}, 45000);

function formatDueDate(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return 'Invalid due date';
    return date.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}



