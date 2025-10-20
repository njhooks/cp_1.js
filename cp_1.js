const $ = (s) => document.querySelector(s);
const form = $("#feedback-form");
const msgs = $("#messages");
const display = $("#feedback-display");
const comments = $("#comments");
const count = $("#char-count");
const help = $("#help");
const tooltip = $("#tooltip");

comments.addEventListener("input", () => {
  count.textContent = comments.value.length + " / 200";
});

help.addEventListener("mouseover", () => (tooltip.style.display = "block"));
help.addEventListener("mouseout", () => (tooltip.style.display = "none"));

form.addEventListener("input", (e) => {
  if (e.target.matches("input, textarea")) msgs.textContent = "";
});

document.addEventListener("click", () => (msgs.textContent = ""));
form.addEventListener("click", (e) => e.stopPropagation());

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const text = comments.value.trim();

  const errors = [];
  if (!name) errors.push("Name is required.");
  if (!email || email.indexOf("@") === -1) errors.push("Enter a valid email.");
  if (!text) errors.push("Comments are required.");

  if (errors.length) {
    msgs.textContent = "";
    errors.forEach((m) => {
      const p = document.createElement("p");
      p.textContent = m;
      msgs.appendChild(p);
    });
    return;
  }

  const card = document.createElement("div");
  ["Name: " + name, "Email: " + email, "Comments: " + text].forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    card.appendChild(p);
  });
  display.appendChild(card);

  form.reset();
  count.textContent = "0 / 200";
  msgs.textContent = "";
});

// Note added for commit to be processed.
// Second note added for commit to be pushed to main.