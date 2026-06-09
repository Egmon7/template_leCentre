const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
const navLinks = siteNav.querySelectorAll(".site-nav__link");
const navCloseTargets = siteNav.querySelectorAll("[data-nav-close]");

function openNav() {
  siteNav.hidden = false;
  requestAnimationFrame(() => {
    siteNav.classList.add("is-open");
  });
  navToggle.classList.add("is-open");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Fermer le menu");
  document.body.classList.add("nav-open");
}

function closeNav() {
  siteNav.classList.remove("is-open");
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Ouvrir le menu");
  document.body.classList.remove("nav-open");

  window.setTimeout(() => {
    if (!siteNav.classList.contains("is-open")) {
      siteNav.hidden = true;
    }
  }, 280);
}

navToggle.addEventListener("click", () => {
  if (siteNav.classList.contains("is-open")) {
    closeNav();
  } else {
    openNav();
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

navCloseTargets.forEach((target) => {
  target.addEventListener("click", closeNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    closeNav();
  }
});
