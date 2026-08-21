// Toggle between Register and Login form
function toggleForm() {
  const regForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const title = document.getElementById("form-title");

  if (regForm.style.display === "none") {
    regForm.style.display = "block";
    loginForm.style.display = "none";
    title.innerText = "Register";
  } else {
    regForm.style.display = "none";
    loginForm.style.display = "block";
    title.innerText = "Login";
  }
}

// Register form submission
document.getElementById("register-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPass").value;
  const confirm = document.getElementById("regConfirm").value;

  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
    .then(res => {
      if (!res.ok) throw new Error("Registration failed");
      return res.text();
    })
    .then(msg => {
      alert(msg);
      toggleForm(); // Switch to login form after successful registration
    })
    .catch(err => alert("Error: " + err.message));
});

// Login form submission
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPass").value;

  fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => {
      if (!res.ok) throw new Error("Invalid credentials");
      return res.text(); // If backend returns plain text
    })
    .then(msg => {
      alert(msg); // Optional
      window.location.href = "Product.html"; // Redirect to product page
    })
    .catch(err => alert("Login failed: " + err.message));
});
