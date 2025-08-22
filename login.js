document.getElementById("loginBtn").addEventListener("click", login);

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.password === password);

  if (!user) return showToast("Invalid credentials!", "error");

  localStorage.setItem("loggedInUser", JSON.stringify(user)); 
  showToast("Login successful!", "success");

  setTimeout(() => {
    window.location.href = "index.html"; 
  }, 1500);
}

function showToast(msg, type) {
  let toast = document.getElementById("toast");
  toast.innerText = msg;
  if (type === "error") toast.style.background = "#bd6b79ff";
  if (type === "warning") toast.style.background = "#bba26dff";
  if (type === "success") toast.style.background = "#475283ff";
  toast.classList.add("show");
  setTimeout(() => { toast.classList.remove("show"); }, 3000);
}






 