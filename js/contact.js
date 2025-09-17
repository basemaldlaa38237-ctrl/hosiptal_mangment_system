// الوصول إلى النموذج والعناصر
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

// عند إرسال النموذج
form.addEventListener('submit', function(e) {
  e.preventDefault(); // منع إعادة تحميل الصفحة

  // جمع البيانات
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // فتح بريد إلكتروني جديد مع البيانات
  const mailtoLink = `mailto:your-email@example.com?subject=رسالة من ${name}&body=${message}%0A%0Aمن: ${name} - البريد الإلكتروني: ${email}`;
  window.location.href = mailtoLink;

  // إظهار رسالة نجاح
  successMsg.style.display = 'block';

  // إعادة ضبط النموذج بعد 3 ثواني
  setTimeout(() => {
    form.reset();
    successMsg.style.display = 'none';
  }, 3000);
});
