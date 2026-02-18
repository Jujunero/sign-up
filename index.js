let usernameInput = document.getElementById("username-input");
let passwordInput = document.getElementById("password-input");
let submitButton = document.getElementById("submit");

submitButton.addEventListener("click", function() {
    if (usernameInput.value === "") {
        document.getElementById("username-error").textContent = "Please enter a username.";
        return;
    }
    else{
        document.getElementById("username-error").textContent = "";
    }
    if (passwordInput.value === "") {
        document.getElementById("password-error").textContent = "Please enter a password.";
        return;
    }
    else {
        document.getElementById("password-error").textContent = "";
    }
    });

    
    