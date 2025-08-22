document.getElementById("signupBtn").addEventListener("click", signup);

function signup() {
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document.getElementById("confirm_password").value.trim();

  if (!email || !password || !confirmPassword) 
    return showToast("Fill all fields !", "error");

  if (password !== confirmPassword) 
    return showToast("Passwords do not match!", "error");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) 
    return showToast("User already exists!", "warning");  

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  showToast("Registered successfully!", "success"); 

  setTimeout(() => {
    window.location.href = "login.html"; 
  }, 1500);
}


function showToast(msg, type) {
  let toast = document.getElementById("toast");
  toast.innerText = msg;
  if (type === "error") toast.style.background = "#b65968ff";
  if (type === "warning") toast.style.background = "#bda470ff";
  if (type === "success") toast.style.background = "#4d5b8aff";
  toast.classList.add("show");
  setTimeout(() => { toast.classList.remove("show"); }, 3000);
}


