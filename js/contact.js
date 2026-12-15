const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

const fields = [
  { id: "name", error: "nameError", check: v => v.trim().length >= 2, msg: "Please enter your name." },
  { id: "email", error: "emailError", check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Please enter a valid email address." },
  { id: "message", error: "messageError", check: v => v.trim().length >= 10, msg: "Message must be at least 10 characters." }
];

function validateField(f) {
  const input = document.getElementById(f.id);
  const error = document.getElementById(f.error);
  const ok = f.check(input.value);
  error.textContent = ok ? "" : f.msg;
  input.classList.toggle("invalid", !ok);
  return ok;
}

fields.forEach(f => {
  document.getElementById(f.id).addEventListener("input", () => validateField(f));
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "";
  status.className = "form-status";

  const allValid = fields.map(validateField).every(Boolean);
  if (!allValid) return;

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (response.ok) {
      status.textContent = "Message sent! We will reply soon.";
      status.classList.add("success");
      form.reset();
    } else {
      throw new Error("Send failed");
    }
  } catch (err) {
    status.textContent = "Sorry, something went wrong. Please try again.";
    status.classList.add("fail");
  }
});