let  signButton = document.getElementById("submit");
let passwordInput = document.getElementById("password-input");
let confirmPasswordInput = document.getElementById("confirm-password-input");
let emailInput = document.getElementById("email-input");

signButton.addEventListener("click", function() {
    if (emailInput.value === "") {
        document.getElementById("email-error").textContent = "Please enter an email address.";
        return;
    }
    else if (!emailInput.value.includes("@")) {
        document.getElementById("email-error").textContent = "Please enter a valid email (must contain @).";
        return;
    }
    else{
        document.getElementById("email-error").textContent = "";
    }
    if (passwordInput.value === "") {
        document.getElementById("password-error").textContent = "Please enter a password.";
        return;
    }
    else{
        document.getElementById("password-error").textContent = "";
    }
    if (confirmPasswordInput.value === "") {
        document.getElementById("confirm-password-error").textContent = "Please enter your password.";
        return;
    }
    else {
        document.getElementById("confirm-password-error").textContent = "";
    }
    });