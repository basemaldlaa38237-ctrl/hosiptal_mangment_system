// التحقق من صلاحية المستخدم
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser || currentUser.type !== 'doctor') {
    alert('يجب تسجيل الدخول كطبيب!');
    window.location.href = 'auth.html';
}

// ================== قسم المهام ==================
const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');

// جلب المهام من localStorage
let doctorTasks = JSON.parse(localStorage.getItem('doctorTasks')) || [];

// عرض المهام عند تحميل الصفحة
function renderTasks() {
    tasksList.innerHTML = "";
    doctorTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;

        // زر حذف
        const delBtn = document.createElement('button');
        delBtn.textContent = "❌";
        delBtn.style.marginLeft = "10px";
        delBtn.addEventListener('click', () => {
            doctorTasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(delBtn);
        tasksList.appendChild(li);
    });
}

// حفظ المهام
function saveTasks() {
    localStorage.setItem('doctorTasks', JSON.stringify(doctorTasks));
}

if (taskForm) {
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTaskInput = document.getElementById('newTask');
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            doctorTasks.push(taskText);
            saveTasks();
            renderTasks();
            newTaskInput.value = '';
        }
    });
}

renderTasks(); // عند تحميل الصفحة

// ================== قسم المرضى ==================
const patientsTable = document.getElementById('patientsTable');
const patientDetails = document.getElementById('patientDetails');
const patientName = document.getElementById('patientName');
const patientEmail = document.getElementById('patientEmail');
const patientPhone = document.getElementById('patientPhone');
const patientNotes = document.getElementById('patientNotes');
const closeDetails = document.getElementById('closeDetails');

// بيانات المرضى (مبدئية) - ممكن نخزنها لاحقًا من admin
let patientsData = JSON.parse(localStorage.getItem('patientsData')) || [
    { name: "محمد أحمد", email: "mohamed@mail.com", phone: "777777777", notes: "مريض سكري" },
    { name: "سارة علي", email: "sara@mail.com", phone: "733333333", notes: "ضغط دم مرتفع" }
];

// عرض المرضى في الجدول
function renderPatients() {
    patientsTable.querySelector("tbody").innerHTML = "";
    patientsData.forEach((p, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${p.name}</td>
            <td>${p.email}</td>
            <td>${p.phone}</td>
            <td><button class="view" data-index="${index}">عرض</button></td>
        `;
        patientsTable.querySelector("tbody").appendChild(row);
    });

    // زر العرض
    patientsTable.querySelectorAll('.view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const i = e.target.dataset.index;
            const patient = patientsData[i];
            patientName.textContent = "الاسم: " + patient.name;
            patientEmail.textContent = "البريد: " + patient.email;
            patientPhone.textContent = "الهاتف: " + patient.phone;
            patientNotes.textContent = "ملاحظات: " + (patient.notes || "لا توجد");
            patientDetails.style.display = "block";
        });
    });
}

if (closeDetails) {
    closeDetails.addEventListener('click', () => {
        patientDetails.style.display = "none";
    });
}

renderPatients();
