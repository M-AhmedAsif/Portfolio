const form = document.querySelector("form[data-kind]");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const notice = form.querySelector(".notice");
    const kind = form.dataset.kind;

    if (kind === "signup") {
      if (data.get("password") !== data.get("confirm")) {
        notice.textContent = "Passwords do not match.";
        return;
      }

      const user = {
        name: data.get("name"),
        email: data.get("email"),
        password: data.get("password"),
      };

      localStorage.setItem("demoUser", JSON.stringify(user));
      notice.textContent = "Sign up complete. You can now log in.";
      form.reset();
    }

    if (kind === "login") {
      const user = JSON.parse(localStorage.getItem("demoUser") || "null");

      if (
        user &&
        user.email === data.get("email") &&
        user.password === data.get("password")
      ) {
        notice.textContent = "Login successful. Welcome, " + user.name + "!";
      } else {
        notice.textContent = "Account not found. Please sign up first.";
      }
    }

    if (kind === "order") {
      notice.textContent = "Order submitted (demo only).";
      form.reset();
    }

    if (kind === "contact") {
      notice.textContent = "Message sent (demo only).";
      form.reset();
    }
  });
}
