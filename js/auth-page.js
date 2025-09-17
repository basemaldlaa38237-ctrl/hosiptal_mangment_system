// تبديل بين تسجيل الدخول وإنشاء حساب
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

showRegister.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
});

showLogin.addEventListener('click', () => {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
});

// بيانات دخول افتراضية
const defaultUsers = [
    { type: 'admin', name: 'مدير', email: 'admin@hospital.com', password: 'admin123', dashboard: 'dashboard-admin.html' },
    { type: 'doctor', name: 'طبيب', email: 'doctor@hospital.com', password: 'doctor123', dashboard: 'dashboard-doctor.html' },
    { type: 'patient', name: 'مريض', email: 'patient@hospital.com', password: 'patient123', dashboard: 'dashboard-patient.html' },
    { type: 'staff', name: 'موظف', email: 'staff@hospital.com', password: 'staff123', dashboard: 'dashboard-staff.html' },
];

// جلب المستخدمين من localStorage أو تهيئة بالمستخدمين الافتراضيين
let users = JSON.parse(localStorage.getItem('users')) || defaultUsers;

// تحديث localStorage إذا كانت فارغة
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(users));
}

// تسجيل الدخول
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userType = document.getElementById('userType').value;
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (userType === '' || email === '' || password === '') {
        alert('⚠️ الرجاء ملء جميع الحقول');
        return;
    }

    const user = users.find(u => u.type === userType && u.email === email && u.password === password);

    if (user) {
        alert(`✅ تم تسجيل الدخول كـ ${user.type} (${user.name})`);
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = user.dashboard;
    } else {
        alert('❌ بيانات الدخول غير صحيحة');
    }
});

// إنشاء حساب جديد
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userType = document.getElementById('registerUserType').value;
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirmPassword = document.getElementById('registerConfirmPassword').value.trim();

    if (userType === '' || name === '' || email === '' || password === '' || confirmPassword === '') {
        alert('⚠️ الرجاء ملء جميع الحقول');
        return;
    }

    if (password !== confirmPassword) {
        alert('❌ كلمتا المرور غير متطابقتين');
        return;
    }

    // التحقق إذا البريد مستخدم بالفعل
    if (users.some(u => u.email === email)) {
        alert('⚠️ البريد الإلكتروني مستخدم بالفعل!');
        return;
    }

    const newUser = {
        type: userType,
        name: name,
        email: email,
        password: password,
        dashboard: `dashboard-${userType}.html`
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert(`✅ تم إنشاء الحساب بنجاح كـ ${userType}!`);

    registerForm.reset();
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
});
