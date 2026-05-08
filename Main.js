// ========== timer.js - Real-time Countdown Timer + Form Validation + Sample Cards ==========
(function() {
    // ---------- 1. مؤقت الكتب المستعارة ----------
    let timerInterval = null;

    function getRemainingTimeDetailed(dueDateStr) {
        const now = new Date();
        const due = new Date(dueDateStr);
        const diff = due - now;
        if (diff <= 0) return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        return { expired: false, days, hours, minutes, seconds };
    }

    function formatTime(timeObj, lang) {
        if (timeObj.expired) return lang === 'ar' ? '⚠️ متأخر!' : '⚠️ Overdue!';
        let h = timeObj.hours;
        let m = timeObj.minutes;
        let s = timeObj.seconds;
        h = h < 10 ? `0${h}` : h;
        m = m < 10 ? `0${m}` : m;
        s = s < 10 ? `0${s}` : s;
        if (timeObj.days > 0) {
            return `${timeObj.days}d ${h}:${m}:${s}`;
        } else {
            return `${h}:${m}:${s}`;
        }
    }

    function updateAllCountdowns() {
        const countdownEls = document.querySelectorAll('.borrowed-countdown');
        const lang = document.body.classList.contains('rtl') ? 'ar' : 'en';
        countdownEls.forEach(el => {
            const dueDate = el.getAttribute('data-due');
            if (!dueDate) return;
            const timeObj = getRemainingTimeDetailed(dueDate);
            el.innerHTML = formatTime(timeObj, lang);
            el.classList.remove('countdown-expired', 'countdown-warning', 'countdown-soon');
            if (timeObj.expired) el.classList.add('countdown-expired');
            else if (timeObj.days < 1) el.classList.add('countdown-warning');
            else if (timeObj.days <= 2) el.classList.add('countdown-soon');
        });
    }

    function startTimer() {
        stopTimer();
        updateAllCountdowns();
        timerInterval = setInterval(updateAllCountdowns, 1000);
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    // ---------- 2. نظام التحقق من النماذج (Form Validation) ----------
    function initFormValidation() {
        const loginForm = document.querySelector("#loginForm");
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var emailOrMembership = document.getElementById("loginId").value;
                var password = document.getElementById("loginPassword").value;
                var error = document.getElementById("authError");
                var text = "";

                if (!emailOrMembership || !password) {
                    text = "Please fill in all fields.";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }

                if (emailOrMembership.indexOf("@") === -1 && !emailOrMembership.startsWith("MEM")) {
                    text = "Please enter a valid email or membership number.";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }

                if (password.length < 6) {
                    text = "Password must be at least 6 characters.";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }

                error.style.display = 'none';
                if (window.processLogin) {
                    window.processLogin(emailOrMembership, password);
                }
                return false;
            });
        }

        const registerForm = document.querySelector("#registerForm");
        if (registerForm) {
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var userName = document.getElementById("regName").value;
                var email = document.getElementById("regEmail").value;
                var pass = document.getElementById("regPassword").value;
                var error = document.getElementById("authError");
                var text = "";

                if (userName.trim().length < 7) {
                    text = "Please enter your valid name (at least 7 characters).";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }
                else if (email.indexOf("@") === -1) {
                    text = "Please enter your valid email.";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }
                else if (pass.length < 6) {
                    text = "Password must be at least 6 characters.";
                    error.innerHTML = text;
                    error.style.display = 'block';
                    return false;
                }

                error.style.display = 'none';
                if (window.processRegister) {
                    window.processRegister(userName, email, pass);
                }
                return false;
            });
        }
    }

    // ---------- 3. توليد البطاقات الملوّنة (Sample Cards Loop) ----------
    function generateSampleCards() {
        const container = document.getElementById("sampleCardsGrid");
        if (!container) {
            console.error('❌ sampleCardsGrid not found');
            return;
        }
        let cartona = "";
        // نفس هيكل المثال الذي أرسلته: حلقة for و if i%2==0
        for (let i = 0; i < 100; i++) {
            if (i % 2 === 0) {
                cartona += `<div class="sample-card red-style">Sinai ${i+1}</div>`;
            } else {
                cartona += `<div class="sample-card green-style">Sinai ${i+1}</div>`;
            }
        }
        container.innerHTML = cartona;
        console.log("✅ Sample cards generated (red/green)");
    }

    // إعداد زر الفوتر عند تحميل الصفحة
    function setupSampleCardsButton() {
        const btn = document.getElementById('showSampleCardsBtn');
        if (btn) {
            btn.addEventListener('click', function() {
                // نعتمد على وجود دالة showView في MainScript.js
                const sampleView = document.getElementById('sampleCardsView');
                if (sampleView && typeof window.showView === 'function') {
                    window.showView(sampleView);
                } else if (sampleView) {
                    // fallback بسيط لو showView غير متاحة
                    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
                    sampleView.classList.add('active');
                }
                generateSampleCards();
            });
            console.log('✅ Sample cards button ready');
        } else {
            console.warn('⚠️ Button #showSampleCardsBtn not found');
        }
    }

    // ---------- بدء التشغيل ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initFormValidation();
            setupSampleCardsButton();
        });
    } else {
        initFormValidation();
        setupSampleCardsButton();
    }

    // تعريض الدوال العامة
    window.borrowedTimer = {
        start: startTimer,
        stop: stopTimer,
        update: updateAllCountdowns,
        getRemainingTimeDetailed: getRemainingTimeDetailed,
        formatTime: formatTime
    };

    console.log('✅ Timer, Validation & Sample Cards ready.');
})();