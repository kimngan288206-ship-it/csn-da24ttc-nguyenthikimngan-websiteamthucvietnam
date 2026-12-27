
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const formTitle = document.getElementById("form-title");
const switchText = document.getElementById("switch-text");
const message = document.getElementById("auth-message");

let isRegister = false;

// Tài khoản Admin mặc định
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

// Chuyển đổi đăng nhập và đăng ký
switchText.addEventListener("click", function(event) {
    if (event.target.id !== "switch-form") return;

    event.preventDefault();

    isRegister = !isRegister;
    message.textContent = "";

    loginForm.style.display = isRegister ? "none" : "block";
    registerForm.style.display = isRegister ? "block" : "none";
    formTitle.textContent = isRegister ? "Đăng ký" : "Đăng nhập";

    switchText.innerHTML = isRegister
        ? 'Đã có tài khoản? <a href="#" id="switch-form">Đăng nhập ngay</a>'
        : 'Chưa có tài khoản? <a href="#" id="switch-form">Đăng ký ngay</a>';
});

// Đăng ký tài khoản người dùng
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (username.toLowerCase() === ADMIN_USERNAME) {
        message.textContent = "Tên đăng nhập này không được phép sử dụng!";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Mật khẩu nhập lại không khớp!";
        message.style.color = "red";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(user => user.username === username)) {
        message.textContent = "Tên đăng nhập đã tồn tại!";
        message.style.color = "red";
        return;
    }

    // Tài khoản đăng ký luôn có quyền user
    users.push({
        username: username,
        password: password,
        role: "user"
    });

    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "Đăng ký thành công! Bạn hãy đăng nhập.";
    message.style.color = "green";

    registerForm.reset();
});

// Đăng nhập
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    // Kiểm tra tài khoản Admin
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        const currentUser = {
            username: ADMIN_USERNAME,
            role: "admin"
        };

        sessionStorage.setItem("currentUser", JSON.stringify(currentUser));

        message.textContent = "Đăng nhập Admin thành công!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "quan-ly.html";
        }, 1000);

        return;
    }

    // Kiểm tra tài khoản người dùng
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const account = users.find(user =>
        user.username === username && user.password === password
    );

    if (account) {
        const currentUser = {
            username: account.username,
            role: "user"
        };

        sessionStorage.setItem("currentUser", JSON.stringify(currentUser));

        message.textContent = "Đăng nhập thành công!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        message.textContent = "Tên đăng nhập hoặc mật khẩu không đúng!";
        message.style.color = "red";
    }
});
