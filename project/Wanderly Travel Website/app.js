// app.js
const form = document.querySelector("form[data-kind]");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const message = form.querySelector(".form-message");
    const formType = form.dataset.kind;

    if (formType === "signup") {
      const password = formData.get("password");
      const confirmPassword = formData.get("confirmPassword");

      if (password !== confirmPassword) {
        message.textContent = "Your passwords do not match.";
        return;
      }

      const account = {
        name: formData.get("name"),
        email: formData.get("email"),
        password: password,
      };

      localStorage.setItem("wanderlyDemoAccount", JSON.stringify(account));
      message.textContent =
        "Account created in this browser. You can now log in.";
      form.reset();
    }

    if (formType === "login") {
      const account = JSON.parse(
        localStorage.getItem("wanderlyDemoAccount") || "null",
      );

      if (
        account &&
        account.email === formData.get("email") &&
        account.password === formData.get("password")
      ) {
        message.textContent =
          "Welcome back, " + account.name + "! You are logged in.";
      } else {
        message.textContent =
          "Account not found. Please sign up first in this browser.";
      }
    }

    if (formType === "contact") {
      message.textContent =
        "Thanks for your message! This is a website demo form.";
      form.reset();
    }
  });
}
