// Cute Dream Diary: demo-only front-end authentication.
// Demo credentials: gopika / dreams123. Never use real passwords here.
const DEMO_USERNAME = "gopika";
const DEMO_PASSWORD = "dreams123";

function requireLogin() {
  if (sessionStorage.getItem("dreamDiaryLoggedIn") !== "yes") {
    window.location.replace("index.html");
  }
}
function login(event) {
  event.preventDefault();
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");
  if (user === DEMO_USERNAME && pass === DEMO_PASSWORD) {
    sessionStorage.setItem("dreamDiaryLoggedIn", "yes");
    window.location.href = "home.html";
  } else {
    message.textContent = "Not quite, sweetie! Check your login and try again ♡";
  }
}
function logout() {
  sessionStorage.removeItem("dreamDiaryLoggedIn");
  window.location.href = "index.html";
}
function togglePassword() {
  const field = document.getElementById("password");
  const button = document.getElementById("togglePassword");
  field.type = field.type === "password" ? "text" : "password";
  button.textContent = field.type === "password" ? "👁️" : "🙈";
}
function setupDiary() {
  const date = document.getElementById("entryDate");
  const area = document.getElementById("entryText");
  const output = document.getElementById("savedText");
  const status = document.getElementById("saveStatus");
  if (!date || !area) return;
  if (!date.value) date.value = new Date().toISOString().slice(0,10);
  const key = d => "dream-diary-entry-" + d;
  function load() {
    area.value = localStorage.getItem(key(date.value)) || "";
    output.textContent = area.value || "Your lovely little memory will appear here. 🌷";
  }
  date.addEventListener("change", load);
  document.getElementById("saveEntry").addEventListener("click", () => {
    if (!area.value.trim()) { status.textContent = "Write a little memory first ♡"; return; }
    localStorage.setItem(key(date.value), area.value.trim());
    output.textContent = area.value.trim();
    status.textContent = "Your memory is saved on this device! ✨";
  });
  load();
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-protected]").forEach(() => requireLogin());
  document.querySelectorAll("[data-logout]").forEach(btn => btn.addEventListener("click", logout));
  const form = document.getElementById("loginForm");
  if (form) form.addEventListener("submit", login);
  const eye = document.getElementById("togglePassword");
  if (eye) eye.addEventListener("click", togglePassword);
  setupDiary();
  const today = document.getElementById("todayDate");
  if (today) today.textContent = new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});
});
