const form = document.getElementById("signupForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const cpassword = document.getElementById("cpassword");
const dob = document.getElementById("dob");
const gender = document.getElementsByName("gender");
const terms = document.getElementById("terms");
const formMsg = document.getElementById("formMsg");

function showMsg(id, text, ok = false) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = ok ? "msg success" : "msg error";
}

function validateUsername() {
  const val = username.value.trim();
  const regex = /^[a-zA-Z0-9]{4,}$/;
  if (!regex.test(val)) {
    showMsg("usernameMsg", "Username must be 4+ letters/numbers.");
    return false;
  }
  showMsg("usernameMsg", "Valid username", true);
  return true;
}

function validateEmail() {
  const val = email.value.trim();
  const regex = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  if (!regex.test(val)) {
    showMsg("emailMsg", "Enter a valid email (e.g. name@email.com)");
    return false;
  }
  showMsg("emailMsg", "Valid email", true);
  return true;
}

function validatePassword() {
  const val = password.value.trim();
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!regex.test(val)) {
    showMsg("passwordMsg", "Password must be 8+ chars with upper, lower, number, symbol.");
    return false;
  }
  showMsg("passwordMsg", "Strong password", true);
  return true;
}

function validateCPassword() {
  if (cpassword.value.trim() !== password.value.trim()) {
    showMsg("cpasswordMsg", "Passwords do not match.");
    return false;
  }
  showMsg("cpasswordMsg", "Passwords match", true);
  return true;
}

function validateDOB() {
  const birthDate = new Date(dob.value);
  if (isNaN(birthDate)) {
    showMsg("dobMsg", "Please select a date.");
    return false;
  }
  let today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  let m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  if (age < 18) {
    showMsg("dobMsg", "You must be at least 18 years old.");
    return false;
  }
  showMsg("dobMsg", "", true);
  return true;
}

function validateGender() {
  let chosen = false;
  gender.forEach(g => { if (g.checked) chosen = true; });
  if (!chosen) {
    showMsg("genderMsg", "Please select your gender.");
    return false;
  }
  showMsg("genderMsg", "", true);
  return true;
}

function validateTerms() {
  if (!terms.checked) {
    showMsg("termsMsg", "You must accept the terms.");
    return false;
  }
  showMsg("termsMsg", "", true);
  return true;
}

username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);
cpassword.addEventListener("input", validateCPassword);
dob.addEventListener("change", validateDOB);
gender.forEach(g => g.addEventListener("change", validateGender));
terms.addEventListener("change", validateTerms);

form.addEventListener("submit", e => {
  e.preventDefault();
  const valid =
    validateUsername() &&
    validateEmail() &&
    validatePassword() &&
    validateCPassword() &&
    validateDOB() &&
    validateGender() &&
    validateTerms();

  if (!valid) {
    formMsg.textContent = "Please fill the all details.";
    formMsg.className = "gms error";
    return;
  }

  const userData = {
    username: username.value.trim(),
    email: email.value.trim(),
    dob: dob.value,
    gender: [...gender].find(g => g.checked)?.value
  };
  
  localStorage.setItem("user", JSON.stringify(userData));

  window.location.href = "welcome.html";
  form.reset();
});