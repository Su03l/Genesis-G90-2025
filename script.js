// Hamburger menu toggle
const hamburger = document.getElementById("hamburger-menu");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// اجعل كل span داخل الهامبرغر قابل للنقر
const spans = hamburger.querySelectorAll("span");
spans.forEach((span) => {
  span.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
});

// Close menu automatically when a link is clicked (mobile)
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    // Optional: smooth scroll to section
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    
    // Close the nav menu if open
    if (navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
    }
  });
});

// Contact form handling with custom alert
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const customAlert = document.getElementById("custom-alert");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // يمنع إرسال الفورم

      // Show custom alert if exists
      if (customAlert) {
        customAlert.classList.add("show");
        setTimeout(() => {
          customAlert.classList.remove("show");
        }, 3000);
      }

      // Scroll to home
      window.location.href = "#home";

      // بعد نصف ثانية، انتقل إلى specifications
      setTimeout(function () {
        window.location.href = "#specifications";
      }, 500);
    });
  }
});
