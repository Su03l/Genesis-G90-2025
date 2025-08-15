// Hamburger menu toggle
const hamburger = document.getElementById("hamburger-menu");
const navMenu = document.querySelector(".nav-menu");
const dropdowns = document.querySelectorAll(".dropdown");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Make each dropdown link full width and proper height
  dropdowns.forEach((dropdown) => {
    const menu = dropdown.querySelector(".dropdown-menu");
    if (menu) {
      if (navMenu.classList.contains("active")) {
        menu.style.display = "flex";
        menu.style.width = "100%";
      } else {
        menu.style.display = "";
      }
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
