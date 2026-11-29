document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter both your email/phone number and password.");
    return;
  }

  alert("Form validation passed! Ready to submit.");
});

document.querySelector(".signup").addEventListener("click", function () {
  alert("Redirecting to account creation...");
});
