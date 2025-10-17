document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileNavItems = document.querySelectorAll(".mobile-nav-item");

  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("show");
  });

  mobileNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      mobileMenu.classList.remove("show");
    });
  });

  const titles = [
    "Cisco-Certified",
    "IT Specialist",
    "Sys Admin",
    "Surveilance-System Admin",
    "Securty Analyst",
  ];
  const typingOutput = document.getElementById("typing-output");
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentTitle = titles[titleIndex % titles.length];

    if (isDeleting) {
      typingOutput.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingOutput.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex++;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 500);

  const contactForm = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;
    const submitButton = contactForm.querySelector('button[type="submit"]');

    formMessage.style.color = "var(--primary-color)";
    formMessage.textContent = "Sending message...";
    submitButton.disabled = true;

    setTimeout(() => {
      formMessage.style.color = "#10b981";
      formMessage.textContent = `Thank you, ${name}! Your message has been received. I'll get back to you shortly.`;

      contactForm.reset();
      submitButton.disabled = false;
    }, 1500);
  });
});
