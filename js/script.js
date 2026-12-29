"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const backToTopButton = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function closeNavigation() {
  if (!menuToggle || !primaryNavigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNavigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeNavigation();
      window.setTimeout(() => menuToggle.focus(), 0);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeNavigation();
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js-enabled");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    });
  });
});

function updateBackToTop() {
  if (backToTopButton) backToTopButton.classList.toggle("is-visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTopButton?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "auto" }));

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

const fields = {
  name: { element: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter at least 2 characters for your name." },
  email: { element: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  phone: { element: document.querySelector("#phone"), error: document.querySelector("#phone-error"), message: "Please enter a valid phone number or leave this optional field blank." },
  message: { element: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please share at least 10 characters about your project." }
};

function getFieldError(fieldName, value) {
  const trimmedValue = value.trim();
  if (fieldName === "name" && trimmedValue.length < 2) return fields.name.message;
  if (fieldName === "email" && (!trimmedValue || !fields.email.element.validity.valid)) return fields.email.message;
  if (fieldName === "phone" && trimmedValue && !/^[+()\d.\-\s]{7,20}$/.test(trimmedValue)) return fields.phone.message;
  if (fieldName === "message" && trimmedValue.length < 10) return fields.message.message;
  return "";
}

function validateField(fieldName) {
  const field = fields[fieldName];
  if (!field || !field.element || !field.error) return true;
  const errorMessage = getFieldError(fieldName, field.element.value);
  field.error.textContent = errorMessage;
  field.element.setAttribute("aria-invalid", String(Boolean(errorMessage)));
  return !errorMessage;
}

Object.keys(fields).forEach((fieldName) => {
  const field = fields[fieldName].element;
  if (!field) return;
  field.addEventListener("blur", () => validateField(fieldName));
  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) validateField(fieldName);
  });
});

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("is-error");

    const valid = Object.keys(fields).map(validateField).every(Boolean);
    if (!valid) {
      formStatus.textContent = "Please correct the highlighted fields before continuing.";
      formStatus.classList.add("is-error");
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    formStatus.textContent = "Your details look good. This demo does not send or save messages; connect a form service to receive enquiries.";
  });
}
