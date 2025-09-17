// قسم المهام
const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');

let staffTasks = JSON.parse(localStorage.getItem(`tasks_${currentUser.email}`)) || [];

function renderTasks() {
    tasksList.innerHTML = "";
    staffTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;

        // زر الحذف
        const delBtn = document.createElement('button');
        delBtn.textContent = "❌";
        delBtn.style.marginRight = "10px";
        delBtn.addEventListener('click', () => {
            staffTasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(delBtn);
        tasksList.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem(`tasks_${currentUser.email}`, JSON.stringify(staffTasks));
}

if (taskForm) {
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTaskInput = document.getElementById('newTask');
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            staffTasks.push(taskText);
            saveTasks();
            renderTasks();
            newTaskInput.value = '';
        }
    });
}

// عرض المهام عند تحميل الصفحة
renderTasks();
