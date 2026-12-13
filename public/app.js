const form = document.querySelector("#register-form");
const submitButton = document.querySelector("#submit-button");
const formMessage = document.querySelector("#form-message");
const directoryMessage = document.querySelector("#directory-message");
const userList = document.querySelector("#user-list");
const memberCount = document.querySelector("#member-count");

function showMessage(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

async function loadUsers() {
  showMessage(directoryMessage, "");
  try {
    const response = await fetch("/api/users");
    if (!response.ok) {
      throw new Error("Could not load the member list.");
    }

    const users = await response.json();
    userList.replaceChildren();
    memberCount.textContent = users.length;

    if (users.length === 0) {
      const emptyState = document.createElement("li");
      emptyState.className = "empty-state";
      emptyState.textContent = "No members yet. You can be the first!";
      userList.append(emptyState);
      return;
    }

    for (const user of users) {
      const item = document.createElement("li");
      item.className = "user-item";

      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = user.name.trim().charAt(0).toUpperCase();

      const details = document.createElement("span");
      details.className = "user-details";
      const name = document.createElement("span");
      name.className = "user-name";
      name.textContent = user.name;
      const email = document.createElement("span");
      email.className = "user-email";
      email.textContent = user.email;

      details.append(name, email);
      item.append(avatar, details);
      userList.append(item);
    }
  } catch (error) {
    showMessage(directoryMessage, error.message, true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage(formMessage, "");
  submitButton.disabled = true;
  submitButton.textContent = "Creating account...";

  const formData = new FormData(form);
  try {
    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Could not create your account.");
    }

    form.reset();
    showMessage(formMessage, "Your account has been created.");
    await loadUsers();
  } catch (error) {
    showMessage(formMessage, error.message, true);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Create account <span aria-hidden="true">→</span>';
  }
});

loadUsers();
