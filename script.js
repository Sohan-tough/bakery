const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

const contactForm = document.querySelector("[data-contact-form]");
const notice = document.querySelector("[data-form-notice]");

if (contactForm && notice) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.reset();
    notice.classList.add("show");

    window.setTimeout(() => {
      notice.classList.remove("show");
    }, 3200);
  });
}
