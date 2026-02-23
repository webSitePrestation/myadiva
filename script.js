/* ═══════════════════════════════════════
   divaMyaa — script.js
   ═══════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
  /* ─── CUSTOM CURSOR ─── */
  const cursor = document.getElementById("cursor");

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  document
    .querySelectorAll("a, button, input, select, textarea, .galerie-item")
    .forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("big"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });

  /* ─── NAV SCROLL ─── */
  const nav = document.getElementById("nav");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });

  /* ─── HAMBURGER / MOBILE MENU ─── */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("open");
  });

  document.querySelectorAll(".mob-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      mobileMenu.classList.remove("open");
    });
  });

  /* ─── REVEAL ON SCROLL ─── */
  const reveals = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 60);
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  reveals.forEach((el) => revealObs.observe(el));

  /* ─── CONTACT FORM ─── */
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = "✓ Message envoyé !";
    btn.style.background = "#1a7a1a";
    btn.style.borderColor = "#1a7a1a";

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "";
      btn.style.borderColor = "";
    }, 4000);
  });
});
