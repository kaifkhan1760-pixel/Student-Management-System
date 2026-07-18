// ===============================
// Select Elements
// ===============================

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const toggleForm = document.getElementById("toggleForm");
const toggleText = document.getElementById("toggleText");
const formTitle = document.getElementById("formTitle");
const remember = document.getElementById("remember");

// ===============================
// Remember Username
// ===============================

window.onload = function () {

    const savedUsername = localStorage.getItem("rememberUsername");

    if (savedUsername) {

        document.getElementById("loginUsername").value = savedUsername;
        remember.checked = true;

    }

};

// ===============================
// Toggle Login/Register
// ===============================

let isLogin = true;

toggleForm.addEventListener("click", function (event) {

    event.preventDefault();

    if (isLogin) {

        loginForm.style.display = "none";
        registerForm.style.display = "block";

        formTitle.textContent = "Student Registration";

        toggleText.innerHTML =
            'Already have an account? <a href="#" id="toggleForm">Login</a>';

    } else {

        registerForm.style.display = "none";
        loginForm.style.display = "block";

        formTitle.textContent = "Student Login";

        toggleText.innerHTML =
            'Don\'t have an account? <a href="#" id="toggleForm">Register</a>';

    }

    isLogin = !isLogin;

    location.reload();

});

// ===============================
// Registration
// ===============================

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const user = {

        fullName: document.getElementById("fullName").value.trim(),

        username: document.getElementById("registerUsername").value.trim(),

        email: document.getElementById("registerEmail").value.trim(),

        password: document.getElementById("registerPassword").value.trim()

    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    registerForm.reset();

    location.reload();

});

// ===============================
// Login
// ===============================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();

    const password = document.getElementById("loginPassword").value.trim();

    const user = JSON.parse(localStorage.getItem("user"));

    if (
        user &&
        username === user.username &&
        password === user.password
    ) {

        if (remember.checked) {

            localStorage.setItem("rememberUsername", username);

        } else {

            localStorage.removeItem("rememberUsername");

        }

        localStorage.setItem("isLoggedIn", "true");

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Username or Password");

    }

});

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e) {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        e.preventDefault();
        alert("Passwords do not match!");
    }
});