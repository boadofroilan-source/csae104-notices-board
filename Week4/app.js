// Get page elements
const splash = document.getElementById("splash");
const home = document.getElementById("home");
const login = document.getElementById("login");
const register = document.getElementById("register");

const screens = [splash, login, register];

// Show a selected screen
function showScreen(screenId) {
    screens.forEach((screen) => {
        screen.classList.toggle("hidden", screen.id !== screenId);
    });
    home.classList.add("hidden");
}

// Show the home page
function showHome() {
    screens.forEach((screen) => {
        screen.classList.add("hidden");
    });
    home.classList.remove("hidden");
}

// Splash Screen: show for 2 seconds, fade out, then go to Home
setTimeout(() => {
    // Only continue if the splash is still showing
    if (splash.classList.contains("hidden")) return;

    splash.classList.add("fade-out");

    setTimeout(() => {
        splash.classList.remove("fade-out");
        if (!splash.classList.contains("hidden")) {
            showHome();
        }
    }, 500);
}, 2000);

// Home Page Buttons
document.getElementById("homeLogin").addEventListener("click", () => {
    showScreen("login");
});

document.getElementById("homeRegister").addEventListener("click", () => {
    showScreen("register");
});

// Back to Home
document.getElementById("loginBack").addEventListener("click", (event) => {
    event.preventDefault();
    showHome();
});

document.getElementById("registerBack").addEventListener("click", (event) => {
    event.preventDefault();
    showHome();
});

// Switch Between Login and Register
document.getElementById("toRegister").addEventListener("click", (event) => {
    event.preventDefault();
    showScreen("register");
});

document.getElementById("toLogin").addEventListener("click", (event) => {
    event.preventDefault();
    showScreen("login");
});

// Get Registered Users
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("users")) || [];
    } catch (error) {
        return [];
    }
}

// Registration
const regForm = document.getElementById("regForm");
const regMsg = document.getElementById("regMsg");

regForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = regForm.elements.name.value.trim();
    const email = regForm.elements.email.value.trim().toLowerCase();
    const password = regForm.elements.password.value;
    const confirm = regForm.elements.confirm.value;

    regMsg.textContent = "";

    if (password.length < 8) {
        regMsg.textContent = "Password must be at least 8 characters.";
        return;
    }

    if (password !== confirm) {
        regMsg.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    if (users.find((user) => user.email === email)) {
        regMsg.textContent = "This email is already registered.";
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    regForm.reset();
    alert("Registration successful! You can now log in.");

    showScreen("login");
});

// Login
const logForm = document.getElementById("logForm");
const logMsg = document.getElementById("logMsg");

logForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = logForm.elements.email.value.trim().toLowerCase();
    const password = logForm.elements.password.value;

    const user = getUsers().find((savedUser) => savedUser.email === email);

    if (user && user.password === password) {
        document.getElementById("userGreeting").textContent =
            `Welcome, ${user.name}!`;

        document.getElementById("guestButtons").classList.add("hidden");
        document.getElementById("userButtons").classList.remove("hidden");

        logForm.reset();
        logMsg.textContent = "";

        showHome();
    } else {
        logMsg.textContent = "Incorrect email or password.";
    }
});

// Logout
document.getElementById("logout").addEventListener("click", () => {
    document.getElementById("userGreeting").textContent = "";

    document.getElementById("userButtons").classList.add("hidden");
    document.getElementById("guestButtons").classList.remove("hidden");

    showHome();
});

// Change the page background color
let selectedColor = null;
let pendingColor = null;
let resetToOriginal = false;
const colorWarningDialog = document.getElementById("colorWarningDialog");
const colorWarningMessage = document.getElementById("colorWarningMessage");

document.querySelectorAll(".color-button").forEach((button) => {
    button.addEventListener("click", () => {
        const color = button.dataset.color;

        resetToOriginal = selectedColor === color;
        pendingColor = resetToOriginal ? null : color;
        colorWarningMessage.textContent = resetToOriginal
            ? "Warning: returning to the original color."
            : `Warning: the color is changing to ${color}.`;
        colorWarningDialog.showModal();
    });
});

document.getElementById("confirmColorChange").addEventListener("click", () => {
    colorWarningDialog.close();

    if (resetToOriginal) {
        document.body.style.backgroundColor = "";
        document.body.style.backgroundImage = "";
        selectedColor = null;
    } else {
        document.body.style.backgroundColor = pendingColor;
        document.body.style.backgroundImage = "none";
        selectedColor = pendingColor;
    }
});

// Post a Notice
const noticeForm = document.getElementById("noticeForm");

noticeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = noticeForm.elements.title.value.trim();
    const category = noticeForm.elements.category.value;
    const message = noticeForm.elements.message.value.trim();

    if (!title || !message) {
        alert("Please enter a title and the notice details.");
        return;
    }

    const article = document.createElement("article");
    article.className = "notice";

    const tag = document.createElement("span");
    tag.className = "category";
    tag.textContent = category.charAt(0).toUpperCase() + category.slice(1);

    const heading = document.createElement("h3");
    heading.textContent = title;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const body = document.createElement("p");
    body.textContent = message;

    article.append(tag, heading, meta, body);
    document.querySelector(".notices").prepend(article);

    noticeForm.reset();
    document.getElementById("notices").scrollIntoView();
});

// Dark and Light Mode
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
    root.dataset.theme = theme;
    themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

setTheme(savedTheme || (systemDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

// Initial state: show splash screen
showScreen("splash");
