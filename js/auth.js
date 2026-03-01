function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        // Login check
        if (existingUser.password !== password) {
            alert("Wrong password");
            return;
        }
    } else {
        // New user → Register automatically
        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
    }

    // Login success
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", email);

    window.location.href = "index.html";
}

function checkLogin() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}