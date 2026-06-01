const button = document.getElementById("trial");
const inputs = document.querySelectorAll(".form input");
const result = document.getElementById("result");

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

button.addEventListener("click", (e) => {
  e.preventDefault();

  let isFormValid = true; 

  inputs.forEach((input) => {
    const value = input.value.trim();
    
    if (value === "") {
      input.classList.add("error-input");
      isFormValid = false; 
      if (input.id === "email") {
        document.getElementById("email-error").innerText = "Email Address cannot be empty";
      }

    } else if (input.id === "email" && !validateEmail(value)) {
      input.classList.add("error-input");
      isFormValid = false; 
      document.getElementById("email-error").innerText = "Looks like this is not an email";

    } else {
      input.classList.remove("error-input");
    }
  });

  if (isFormValid) {
    result.innerHTML = "Success! Your free trial has been claimed.";
    result.style.color = "var(--color-primary-green-400)";  
  } else {
    result.innerHTML = ""; 
  }
});