function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const savedUser = JSON.parse(localStorage.getItem('user'));

  // Check for default demo user OR registered user
  if ((username === "student" && password === "1234") ||
      (savedUser && savedUser.username === username && savedUser.password === password)) {

    // Store session info
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('activeUser', username);

    // Show success message
    alert("✅ Login Successful!");

    // Redirect to home page
    window.location.href = "home.html";

  } else {
    // Invalid login
    alert("❌ Invalid credentials! Please try again.");
  }
}

function signup() {
  const username = document.getElementById('newUsername').value.trim();
  const email = document.getElementById('newEmail').value.trim();
  const password = document.getElementById('newPassword').value.trim();

  if (username && email && password) {
    localStorage.setItem('user', JSON.stringify({ username, email, password }));
    alert("✅ Signup successful! You can now log in.");
    window.location.href = "index.html";
  } else {
    alert("⚠️ Please fill all fields!");
  }
}

function logout() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('activeUser');
  window.location.href = "index.html";
}

function checkLogin() {
  if (localStorage.getItem('loggedIn') !== 'true') {
    window.location.href = "index.html";
  } else {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) {
      document.getElementById('profileName')?.innerText = savedUser.username;
      document.getElementById('profileEmail')?.innerText = savedUser.email;
    } else {
      document.getElementById('profileName')?.innerText = "Pusuluru Manoj Naidu";
      document.getElementById('profileEmail')?.innerText = "student@example.com";
    }
  }
}
