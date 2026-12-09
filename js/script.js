// Krishnendu KP portfolio — beginner-friendly vanilla JavaScript

// Mobile navigation: open and close the menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing effect in the hero heading.
const typedRole = document.getElementById("typedRole");
const roles = ["BCA 1st-Year Student", "Curious Learner", "Future Developer"];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }
  typedRole.textContent = currentRole.slice(0, characterIndex);

  let delay = deleting ? 45 : 85;
  if (!deleting && characterIndex === currentRole.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }
  window.setTimeout(typeRole, delay);
}
window.setTimeout(typeRole, 1600);

// Reveal elements as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Highlight the navigation item for the section currently in view.
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
pageSections.forEach((section) => sectionObserver.observe(section));

// Light/dark theme toggle. The selected theme is remembered in this browser.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
  themeToggle.setAttribute("aria-label", "Switch to dark mode");
}
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

// Back-to-top button appears after scrolling.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Certificate preview dialog.
const certificateDialog = document.getElementById("certificateDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDetails = document.getElementById("dialogDetails");
document.querySelectorAll(".certificate-preview").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.title;
    dialogDetails.textContent = button.dataset.details;
    certificateDialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => certificateDialog.close());
certificateDialog.addEventListener("click", (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

// Prevent placeholder links from jumping to the top of the page.
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Replace this placeholder with your real profile, repository, certificate, or resume link.");
  });
});

// Contact form: validate locally. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));
  let isValid = true;

  fields.forEach((field) => {
    const isEmpty = field.value.trim() === "";
    field.classList.toggle("invalid", isEmpty);
    if (isEmpty) isValid = false;
  });

  const emailField = document.getElementById("email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("invalid");
    isValid = false;
  }

  if (!isValid) {
    formStatus.textContent = "Please complete every field and enter a valid email address.";
    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent = "Your details look valid. This demo has not sent your message; connect a backend or form service to receive submissions.";
  formStatus.className = "form-status success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Set the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();
