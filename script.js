const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // تغيير نص الزر بناءً على الوضع
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'الوضع النهاري';
    } else {
        themeToggle.textContent = 'الوضع الليلي';
    }
});