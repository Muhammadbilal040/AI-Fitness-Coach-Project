/* auth.js — registration and login */

function afcSwitchTab(which) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabLoginBtn");
  const tabRegister = document.getElementById("tabRegisterBtn");

  if (which === "login") {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Bring accounts created with the original prototype into the new account model.
  AFC.migrateLegacyAccount();

  if (AFC.currentUser()) {
    window.location.href = "dashboard.html";
    return;
  }

  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const registerError = document.getElementById("registerError");
  const loginError = document.getElementById("loginError");

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const users = AFC.getUsers();

    if (users.some(u => u.email === email)) {
      if (registerError) {
        registerError.textContent = "An account with this email already exists. Please login.";
        registerError.style.display = "block";
      }
      return;
    }

    const user = { id: AFC.createId(), name, email, password };
    users.push(user);
    AFC.setUsers(users);
    localStorage.setItem(AFC_KEYS.USER, JSON.stringify(user));
    window.location.href = "dashboard.html";
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = AFC.getUsers();
    const saved = users.find(u => u.email === email);

    // Login is no longer account creation. Registration is required first.
    if (!saved || saved.password !== password) {
      if (loginError) {
        loginError.textContent = "Invalid email or password. Please register first if you don't have an account.";
        loginError.style.display = "block";
      }
      return;
    }

    if (loginError) loginError.style.display = "none";
    localStorage.setItem(AFC_KEYS.USER, JSON.stringify(saved));
    window.location.href = "dashboard.html";
  });
});
