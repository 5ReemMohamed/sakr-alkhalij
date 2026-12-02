document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const footerYear = document.getElementById("footer-year");

  // Mobile menu
  function setMenuOpen(isOpen) {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "إغلاق القائمة" : "فتح القائمة"
    );
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    // Close menu and mark the clicked link active
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.querySelectorAll("a").forEach(function (item) {
          item.classList.remove("active");
        });

        link.classList.add("active");
        setMenuOpen(false);
      });
    });

    // Close menu with Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  // Navbar style on scroll
  if (navbar) {
    function updateNavbar() {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();
  }

  // Reveal About section and service cards when they enter the viewport
  const aboutSection = document.querySelector(".about-section");
  const animatedItems = [];

  if (aboutSection) {
    aboutSection
      .querySelectorAll(".about-content, .about-images")
      .forEach(function (item) {
        animatedItems.push(item);
      });
  }

  document.querySelectorAll(".service-card").forEach(function (card) {
    animatedItems.push(card);
  });

  if ("IntersectionObserver" in window && animatedItems.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, observerInstance) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("service-visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    animatedItems.forEach(function (item, index) {
      item.style.opacity = "0";
      item.style.transform = "translateY(25px)";
      item.style.transition =
        `opacity 0.7s ease ${index * 0.08}s, transform 0.7s ease ${index * 0.08}s`;

      observer.observe(item);
    });

    // Add animation styles
    const style = document.createElement("style");
    style.textContent = `
      .service-visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    `;
    document.head.appendChild(style);
  } else {
    // Show content if IntersectionObserver isn't supported
    animatedItems.forEach(function (item) {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    });
  }

  // Current year in footer
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});
