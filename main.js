document.addEventListener("DOMContentLoaded", () => {
  // 1. Accessible Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open");
    });

    // Close mobile menu on Escape key for keyboard accessibility
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Accessible Contact Form Validation (WCAG Error Identification)
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const fullName = document.getElementById("full-name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const formStatus = document.getElementById("form-status");

    const setFieldError = (field, errorId, msg) => {
      const errorEl = document.getElementById(errorId);
      if (msg) {
        field.setAttribute("aria-invalid", "true");
        errorEl.textContent = msg;
      } else {
        field.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    };

    const validateForm = () => {
      let firstInvalid = null;

      // Name validation
      if (fullName.value.trim().length < 2) {
        setFieldError(fullName, "name-error", "Please enter your full name (at least 2 characters).");
        firstInvalid = firstInvalid || fullName;
      } else {
        setFieldError(fullName, "name-error", "");
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        setFieldError(email, "email-error", "Please enter a valid email address (e.g., name@domain.com).");
        firstInvalid = firstInvalid || email;
      } else {
        setFieldError(email, "email-error", "");
      }

      // Subject validation
      if (!subject.value) {
        setFieldError(subject, "subject-error", "Please select an inquiry topic from the list.");
        firstInvalid = firstInvalid || subject;
      } else {
        setFieldError(subject, "subject-error", "");
      }

      // Message validation
      if (message.value.trim().length < 15) {
        setFieldError(message, "message-error", "Please enter a message of at least 15 characters.");
        firstInvalid = firstInvalid || message;
      } else {
        setFieldError(message, "message-error", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }
      return true;
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";

      if (validateForm()) {
        formStatus.textContent = `Thank you, ${fullName.value.trim()}! Your message has been validated and recorded.`;
        contactForm.reset();
      }
    });
  }
});
