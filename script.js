const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "隠す";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "見る";
    }
});

const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

emailInput.addEventListener("blur", function() {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (pattern.test(emailInput.value)) {
        emailError.textContent = "";
    } else {
        emailError.textContent = "正しいメールアドレスの形式で入力してください。";
    }
});

const passwordStrength = document.getElementById("passwordStrength");

passwordInput.addEventListener("input", function() {
    const value = passwordInput.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[!-\/:-@\[-`{-~]/.test(value)) score++;

    if (value.length === 0) {
        passwordStrength.textContent = "";
    } else if (score <= 1) {
        passwordStrength.textContent = "強度: 弱い";
        passwordStrength.style.color = "#ff4d76";
    } else if (score <= 3) {
        passwordStrength.textContent = "強度: 普通";
        passwordStrength.style.color = "#ffa500"
    } else {
        passwordStrength.textContent = "強度: 強い";
        passwordStrength.style.color = "#4caf50"
    }
});

const form = document.querySelector("form");
const loginButton = document.querySelector('button[type="submit"]');

form.addEventListener("submit", function(event) {
    event.preventDefault();

    loginButton.textContent = "ログイン中...";
    loginButton.disabled = true;

    setTimeout(function() {
        loginButton.textContent = "ログイン";
        loginButton.disabled = false;
    }, 2000);
});