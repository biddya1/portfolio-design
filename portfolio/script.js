
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });
}

// Scroll reveal animation
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// Scroll progress bar
const progress = document.getElementById("progress");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  if (progress) {
    progress.style.width = percentage + "%";
  }
});

// Active navigation link
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, { rootMargin: "-25% 0px -65% 0px" });

sections.forEach(section => activeObserver.observe(section));

// Current year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// =========================================
// FIELD VISIT SEE MORE / SHOW LESS
// =========================================

document.querySelectorAll("#field-visits .visit-toggle")
  .forEach((button) => {

    button.addEventListener("click", () => {

      const card = button.closest(".field-visit-card");
      const details = card.querySelector(".visit-details");

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      details.hidden = isExpanded;

      button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      button.innerHTML = isExpanded
        ? 'See More <span>↓</span>'
        : 'Show Less <span>↓</span>';

    });

  });

/* =========================================
   HONORS & AWARDS - SEE MORE / LESS
========================================= */

document.querySelectorAll("#honors .honor-toggle")
  .forEach((button) => {

    button.addEventListener("click", () => {

      const card = button.closest(".honor-card");
      const details = card.querySelector(".honor-details");

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      details.hidden = isExpanded;

      button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      button.innerHTML = isExpanded
        ? 'See More <span>↓</span>'
        : 'Show Less <span>↓</span>';

    });

  });

document.querySelectorAll("#presentations .presentation-toggle")
  .forEach((button) => {

    button.addEventListener("click", () => {

      const card = button.closest(".presentation-card");
      const details = card.querySelector(".presentation-details");

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      details.hidden = isExpanded;

      button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      button.innerHTML = isExpanded
        ? 'See More <span>↓</span>'
        : 'Show Less <span>↓</span>';

    });

  });


/* =========================================
   ACADEMIC PROJECTS - SEE MORE / LESS
========================================= */

document.querySelectorAll("#projects .project-toggle")
  .forEach((button) => {

    button.addEventListener("click", () => {

      const card = button.closest(".project-card");
      const details = card.querySelector(".project-details");

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      details.hidden = isExpanded;

      button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      button.innerHTML = isExpanded
        ? 'See More <span>↓</span>'
        : 'Show Less <span>↓</span>';

    });

  });





