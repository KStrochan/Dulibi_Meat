const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const revealItems = document.querySelectorAll(".reveal");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");
const magneticItems = document.querySelectorAll(".magnetic");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const galleryTriggers = document.querySelectorAll("[data-full]");
const testimonials = [...document.querySelectorAll(".testimonial")];
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
const counters = document.querySelectorAll("[data-count]");

let testimonialIndex = 0;
let countersStarted = false;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 28);
}

function closeNavigation() {
  nav.classList.remove("open");
  navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
        counterObserver.disconnect();
      }
    });
  },
  { threshold: 0.45 }
);

const statsSection = document.querySelector(".stats-section");
if (statsSection) counterObserver.observe(statsSection);

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const duration = target > 500 ? 1600 : 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target).toLocaleString("uk-UA");

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target.toLocaleString("uk-UA");
      }
    }

    requestAnimationFrame(tick);
  });
}

function updateParallax() {
  if (prefersReducedMotion) return;

  const viewportHeight = window.innerHeight;
  parallaxItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const speed = Number(item.dataset.speed || 0.12);
    const offset = (rect.top - viewportHeight / 2) * speed;
    item.style.transform = `translate3d(0, ${offset}px, 0) scale(${item.classList.contains("hero-bg") ? 1.04 : 1})`;
  });
}

function updateActiveNav() {
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let current = null;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < 180) current = section;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
  });
}

function openLightbox(source, caption) {
  lightbox.classList.remove("missing");
  lightboxImage.style.display = "";
  lightboxImage.onerror = () => {
    lightbox.classList.add("missing");
    lightboxCaption.textContent = caption
      ? `${caption}: додайте реальне фото за вказаним шляхом.`
      : "Додайте реальне фото за вказаним шляхом.";
  };
  lightboxImage.src = source;
  lightboxImage.alt = caption || "Фото РАНЧО Smoked BBQ Stryi";
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.classList.remove("missing");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
  setTimeout(() => {
    lightboxImage.src = "";
  }, 250);
}

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.dataset.full;
    const caption =
      trigger.querySelector("span")?.textContent ||
      trigger.querySelector("img")?.alt ||
      "РАНЧО Smoked BBQ Stryi";
    openLightbox(image, caption);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeNavigation();
  }
});

function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((item, itemIndex) => {
    item.classList.toggle("active", itemIndex === testimonialIndex);
  });
}

prevButton.addEventListener("click", () => showTestimonial(testimonialIndex - 1));
nextButton.addEventListener("click", () => showTestimonial(testimonialIndex + 1));

setInterval(() => {
  if (!document.hidden) showTestimonial(testimonialIndex + 1);
}, 6200);

if (!prefersReducedMotion && cursor && cursorDot) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.16;
    cursorY += (mouseY - cursorY) * 0.16;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  }

  renderCursor();

  document.querySelectorAll("a, button, .product-card, .reason-card").forEach((item) => {
    item.addEventListener("mouseenter", () => cursor.classList.add("hovered"));
    item.addEventListener("mouseleave", () => cursor.classList.remove("hovered"));
  });

  magneticItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "";
    });
  });
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeader();
    updateParallax();
    updateActiveNav();
    ticking = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateParallax);

updateHeader();
updateParallax();
updateActiveNav();
