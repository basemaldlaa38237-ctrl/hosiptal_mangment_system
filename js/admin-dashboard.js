const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (!currentUser || currentUser.type !== 'admin') {
    alert('⚠️ يجب تسجيل الدخول كمدير!');
    window.location.href = 'auth.html';
}

// جلب البيانات من localStorage أو تهيئة جديدة
let dashboardData = JSON.parse(localStorage.getItem('dashboardData')) || {
    departments: [],
    services: [],
    users: []
};

// دالة لحفظ البيانات
function saveData() {
    localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
}

// إعداد الأقسام والخدمات والمستخدمين
function setupSection(sectionId, addBtnId, dataKey) {
    const list = document.getElementById(sectionId);
    const addBtn = document.getElementById(addBtnId);

    // عرض العناصر المخزنة عند التحميل
    dashboardData[dataKey].forEach(name => {
        addItem(list, name, dataKey);
    });

    addBtn.addEventListener('click', () => {
        const name = prompt('أدخل الاسم الجديد:');
        if (name) {
            addItem(list, name, dataKey);
            dashboardData[dataKey].push(name);
            saveData();
        }
    });
}

function addItem(list, name, dataKey) {
    const div = document.createElement('div');
    div.className = 'item-card';
    div.innerHTML = `
        <h3>${name}</h3>
        <button class="edit">تعديل</button>
        <button class="delete">حذف</button>
    `;
    list.appendChild(div);

    attachItemEvents(div, dataKey);
}

function attachItemEvents(card, dataKey) {
    const editBtn = card.querySelector('.edit');
    const deleteBtn = card.querySelector('.delete');

    editBtn.addEventListener('click', () => {
        const oldName = card.querySelector('h3').innerText;
        const newName = prompt('تعديل الاسم:', oldName);
        if (newName) {
            card.querySelector('h3').innerText = newName;
            // تحديث في localStorage
            const index = dashboardData[dataKey].indexOf(oldName);
            if (index !== -1) {
                dashboardData[dataKey][index] = newName;
                saveData();
            }
        }
    });

    deleteBtn.addEventListener('click', () => {
        if (confirm('هل تريد الحذف؟')) {
            const name = card.querySelector('h3').innerText;
            card.remove();
            // حذف من localStorage
            dashboardData[dataKey] = dashboardData[dataKey].filter(item => item !== name);
            saveData();
        }
    });
}

// استدعاء الأقسام والخدمات والمستخدمين
setupSection('departmentsList', 'addDepartment', 'departments');
setupSection('servicesList', 'addService', 'services');
setupSection('usersList', 'addUser', 'users');
