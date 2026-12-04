// EDIT CONTACT DETAILS HERE. Use international format without spaces for phone numbers.
const CONTACT = {
  phone: "+27638266433",       // Example South Africa: +27821234567
  whatsapp: "27638266433",     // Country code + number, digits only (no +)
  email: "jardanicapital@outlook.com"
};

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("callLink").href = `tel:${CONTACT.phone}`;
document.getElementById("messageLink").href = `https://wa.me/${CONTACT.whatsapp}`;
document.getElementById("emailLink").href = `mailto:${CONTACT.email}`;

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

document.getElementById("copyEmail").addEventListener("click", async () => {
  const toast = document.getElementById("toast");
  try {
    await navigator.clipboard.writeText(CONTACT.email);
    toast.textContent = "Email address copied";
  } catch {
    toast.textContent = `Email: ${CONTACT.email}`;
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});
