const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser || currentUser.type !== 'patient') {
    alert('يجب تسجيل الدخول كمريض!');
    window.location.href = 'auth.html';
}

const form = document.getElementById('appointmentForm');
const appointmentsList = document.getElementById('appointments');

// جلب المواعيد الخاصة بالمريض الحالي
let patientAppointments = JSON.parse(localStorage.getItem(`appointments_${currentUser.email}`)) || [];

// عرض المواعيد
function renderAppointments() {
    appointmentsList.innerHTML = "";
    patientAppointments.forEach((a, index) => {
        const li = document.createElement('li');
        li.textContent = `الطبيب: ${a.doctor}, التاريخ: ${a.date}, الوقت: ${a.time}`;

        // زر إلغاء الموعد
        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = "❌ إلغاء";
        cancelBtn.style.marginRight = "10px";
        cancelBtn.addEventListener('click', () => {
            if (confirm("هل تريد إلغاء الموعد؟")) {
                patientAppointments.splice(index, 1);
                saveAppointments();
                renderAppointments();
            }
        });

        li.appendChild(cancelBtn);
        appointmentsList.appendChild(li);
    });
}

// حفظ المواعيد
function saveAppointments() {
    localStorage.setItem(`appointments_${currentUser.email}`, JSON.stringify(patientAppointments));
}

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const doctor = document.getElementById('doctor').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;

        if (!doctor || !date || !time) {
            alert("الرجاء إدخال جميع الحقول!");
            return;
        }

        const newAppointment = { doctor, date, time };
        patientAppointments.push(newAppointment);
        saveAppointments();
        renderAppointments();

        form.reset();
        alert('تم حجز الموعد بنجاح!');
    });
}

// أول ما يفتح المريض الصفحة → عرض مواعيده
renderAppointments();
