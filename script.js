
// REMOTE PC
// Made by python.sys

const AUTH_CODE = "3221";

// Elements
const loginScreen = document.getElementById("loginScreen");
const dashboard = document.getElementById("dashboard");

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const error = document.getElementById("error");

const connectButton = document.getElementById("connect");
const disconnectButton = document.getElementById("disconnect");

const status = document.getElementById("status");
const screenTitle = document.getElementById("screenTitle");
const screenDescription = document.getElementById("screenDescription");

// Password visibility
togglePassword.addEventListener("click", () => {
    const visible = passwordInput.type === "text";

    passwordInput.type = visible ? "password" : "text";
    togglePassword.textContent = visible ? "Show" : "Hide";
});

// Login
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (passwordInput.value !== AUTH_CODE) {
        error.textContent = "Incorrect authentication code.";
        passwordInput.value = "";
        return;
    }

    error.textContent = "";
    loginScreen.classList.add("hidden");
    dashboard.classList.remove("hidden");
});

// Logout
document.getElementById("logout").addEventListener("click", () => {
    dashboard.classList.add("hidden");
    loginScreen.classList.remove("hidden");

    passwordInput.value = "";
    passwordInput.type = "password";
    togglePassword.textContent = "Show";
});

// Connect
connectButton.addEventListener("click", () => {
    status.textContent = "OFFLINE";

    screenTitle.textContent = "Agent Not Connected";
    screenDescription.textContent =
        "Your Windows remote agent is not connected yet.";

    disconnectButton.disabled = true;
});

// Disconnect
disconnectButton.addEventListener("click", () => {
    status.textContent = "OFFLINE";

    screenTitle.textContent = "PC Disconnected";
    screenDescription.textContent =
        "Start the Windows agent to connect.";

    disconnectButton.disabled = true;
});

// Initial state
status.textContent = "OFFLINE";
