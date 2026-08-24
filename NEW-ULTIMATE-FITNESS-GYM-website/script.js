const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-plan]").forEach(button => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;
    const select = document.getElementById("plan");
    const option = [...select.options].find(o => o.textContent.startsWith(plan));
    if (option) select.value = option.value;
  });
});

/*
  IMPORTANT:
  Replace this with the real WhatsApp number in international format.
  Example: 919876543210 (no +, spaces or dashes)
*/
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

document.getElementById("joinForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name");
  const phone = data.get("phone");
  const email = data.get("email") || "Not provided";
  const plan = data.get("plan");
  const message = data.get("message") || "No message";

  const text =
`NEW ULTIMATE FITNESS GYM - NEW ENQUIRY

Name: ${name}
Phone: ${phone}
Email: ${email}
Membership: ${plan}
Message: ${message}`;

  const status = document.querySelector(".form-status");

  if (WHATSAPP_NUMBER.includes("X")) {
    status.textContent = "Form is ready. Add your real WhatsApp number in script.js to send enquiries directly to WhatsApp.";
    status.style.color = "#e10600";
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  status.textContent = "Opening WhatsApp...";
  status.style.color = "#168a45";
});
