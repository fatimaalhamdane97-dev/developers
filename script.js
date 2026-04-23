// تسجيل الدخول مع نظام المحاولات والقفل
let attempts = Number(localStorage.getItem("attempts")) || 0;
const maxAttempts = 3;
const correctUsername = "fatima"; // اسم المستخدم الصحيح
const correctPassword = "12342002";   // كلمة المرور الصحيحة
const lockTime = 30000; // 30 ثانية
let timer;

function checkLogin() {
    let user = document.getElementById("username")?.value;
    let pass = document.getElementById("passwordField")?.value;
    let message = document.getElementById("message");

    let lockUntil = localStorage.getItem("lockUntil");
    if (lockUntil && Date.now() < lockUntil) {
        startCountdown(Number(lockUntil));
        return;
    }

    if (!user || !pass) {
        message.style.color = "orange";
        message.innerText = "املأ الحقول ❗";
        return;
    }

    if (user === correctUsername && pass === correctPassword) {
        attempts = 0;
        localStorage.setItem("attempts", attempts);
        localStorage.removeItem("lockUntil");
        localStorage.setItem("loggedIn", "true");

        message.style.color = "green";
        message.innerText = "تم الدخول بنجاح ✅";

        setTimeout(() => { window.location.href = "index.html"; }, 1000);
    } else {
        attempts++;
        localStorage.setItem("attempts", attempts);

        let remaining = maxAttempts - attempts;
        message.style.color = "red";

        if (attempts >= maxAttempts) {
            let lockUntil = Date.now() + lockTime;
            localStorage.setItem("lockUntil", lockUntil);
            startCountdown(lockUntil);
        } else {
            message.innerText = "خطأ ❌ باقي " + remaining + " محاولات";
        }
    }
}

function startCountdown(lockUntil) {
    let message = document.getElementById("message");
    clearInterval(timer);

    timer = setInterval(() => {
        let seconds = Math.ceil((lockUntil - Date.now()) / 1000);

        if (seconds <= 0) {
            clearInterval(timer);
            message.style.color = "green";
            message.innerText = "تقدر تحاول مرة ثانية ✅";
            localStorage.removeItem("lockUntil");
            localStorage.setItem("attempts", 0);
            return;
        }

        message.style.color = "red";
        message.innerText = "الحساب مقفول ⏳ باقي " + seconds + " ثانية";
    }, 1000);
}

let savedLock = localStorage.getItem("lockUntil");
if (savedLock && Date.now() < savedLock) {
    startCountdown(Number(savedLock));
}
// البحث عن المنتجات
const search = document.getElementById("search");
if (search) {
    search.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();
        document.querySelectorAll(".card").forEach(card => {
            let productName = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = productName.includes(value) ? "" : "none";
        });
    });
}

