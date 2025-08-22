document.getElementById("logoutBtn").addEventListener("click", logout);

function logout() {
  localStorage.removeItem("loggedInUser");
  showToast("Logged out successfully !", "brown");
  setTimeout(() => window.location.href = "login.html", 1500);
}

function showToast(msg, color) {
  let toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.color = color;
}

document.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("loggedInUser");

  if (!user) {
    window.location.href = "login.html";
  }
});
