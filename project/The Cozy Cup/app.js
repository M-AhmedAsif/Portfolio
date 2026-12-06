// app.js
// Demo forms only. Real accounts and orders need a secure server.

const form = document.querySelector("form[data-kind]");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const message = form.querySelector(".form-message");
    const formType = form.dataset.kind;

    if (formType === "signup") {
      if (data.get("password") !== data.get("confirmPassword")) {
        message.textContent = "Passwords do not match.";
        return;
      }

      const account = {
        name: data.get("name"),
        email: data.get("email"),
        password: data.get("password")
      };

      localStorage.setItem("cozyCupDemoAccount", JSON.stringify(account));
      message.textContent = "Demo account created. You can now log in.";
      form.reset();
    } else if (formType === "login") {
      const account = JSON.parse(
        localStorage.getItem("cozyCupDemoAccount") || "null"
      );

      if (
        account &&
        account.email === data.get("email") &&
        account.password === data.get("password")
      ) {
        message.textContent = "Login successful. Welcome, " + account.name + "!";
      } else {
        message.textContent = "No matching demo account. Please sign up first.";
      }
    } else if (formType === "order") {
      message.textContent = "Your demo order request has been received.";
      form.reset();
    } else if (formType === "contact") {
      message.textContent = "Your demo message has been received.";
      form.reset();
    }
  });
}