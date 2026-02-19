const signUpButton = document.getElementById("sign-up-but");
const errorMessage = document.getElementById("error");
const errorMessag = document.getElementById("erro");
const signUpToLogin = document.getElementById("to-login");
const loginToSignUp = document.getElementById("to-register");
const loginButton = document.getElementById("log-in");
const loginPage = document.getElementById("page-1");
const signInPage = document.getElementById("page-2");
const showText = document.getElementById("eye-2");

const clearErrorMessage = () => {
  setTimeout(() => {
    errorMessage.style.display = "none";
    errorMessag.style.display = "none";
  }, 2000);
};

signUpButton.addEventListener("click", (e) => {
  e.preventDefault();
  const nameElement = document.getElementById("name-input").value.trim();
  const emailElement = document.getElementById("email-input").value.trim();
  const passElement = document.getElementById("password-input").value.trim();
  const confirmPassElement = document
    .getElementById("confirm-pass-input")
    .value.trim();

  if (
    nameElement === "" ||
    emailElement === "" ||
    passElement === "" ||
    confirmPassElement === ""
  ) {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Please enter your information";
    clearErrorMessage();
  } else if (passElement !== confirmPassElement) {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Password does not match";
    clearErrorMessage();
  } else {
    errorMessage.textContent = "";
    return;
  }
});

const visibilityElement = document.querySelectorAll("#eye");

visibilityElement.forEach((eye) => {
  eye.addEventListener("click", () => {
    // const targetInput = eye.getAttribute('data-target');
    const targetInput = eye.dataset.target;
    const exactInput = document.getElementById(targetInput);
    if (exactInput.type === "password") {
      exactInput.setAttribute("type", "text");
      eye.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      exactInput.setAttribute("type", "password");
      eye.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
});

signUpToLogin.addEventListener("click", () => {
  loginPage.style.display = "none";
  signInPage.style.display = "flex";
});

loginButton.addEventListener("click", (e) => {
  e.preventDefault();
  const mailInput = document.getElementById("mail-input").value.trim();

  const passwordElement = document.getElementById("pass-input").value.trim();

  if (mailInput === "" || passwordElement === "") {
    errorMessag.style.display = "block";
    errorMessag.textContent = "Enter email and password";
    clearErrorMessage();
  }
});

loginToSignUp.addEventListener("click", () => {
  signInPage.style.display = "none";
  loginPage.style.display = "flex";
});

showText.addEventListener("click", () => {
  const passwordElement = document.getElementById("pass-input");

  if (passwordElement.type === "password") {
    passwordElement.setAttribute("type", "text");
    showText.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    passwordElement.setAttribute("type", "password");
    showText.classList.replace("fa-eye-slash", "fa-eye");
  }
});
