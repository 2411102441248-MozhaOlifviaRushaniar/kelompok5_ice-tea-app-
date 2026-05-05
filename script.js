function goRegister() {
  window.location.href = "register.html";
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let savedEmail = localStorage.getItem("email");
  let savedPass = localStorage.getItem("password");

  if (email === savedEmail && password === savedPass) {
    alert("Login berhasil!");
    window.location.href = "home.html";
  } else {
    alert("Email atau password salah!");
  }
}