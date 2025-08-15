// Hamburger menu toggle
const hamburger = document.getElementById("hamburger-menu");
const navMenu = document.querySelector(".nav-menu");
const dropdowns = document.querySelectorAll(".dropdown");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Toggle each dropdown menu inside nav
  dropdowns.forEach((dropdown) => {
    const menu = dropdown.querySelector(".dropdown-menu");
    if (menu) {
      if (navMenu.classList.contains("active")) {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.width = "100%";
      } else {
        menu.style.display = "none";
      }
    }
  });
});

// Optional: toggle dropdowns individually on mobile
dropdowns.forEach((dropdown) => {
  const link = dropdown.querySelector("a");
  const menu = dropdown.querySelector(".dropdown-menu");
  if (link && menu) {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        // only for mobile
        e.preventDefault();
        menu.style.display = menu.style.display === "flex" ? "none" : "flex";
      }
    });
  }
});

// Contact form handling with custom alert
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const customAlert = document.getElementById("custom-alert");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // يمنع إرسال الفورم

      // Show custom alert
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
