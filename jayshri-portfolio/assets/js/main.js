const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");

const setHeader = () => header.classList.toggle("scrolled", window.scrollY > 12);
setHeader();
window.addEventListener("scroll", setHeader, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  document.body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const countEl = document.querySelector("[data-count]");
if (countEl) {
  let started = false;
  const countObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || started) return;
    started = true;
    const target = Number(countEl.dataset.count);
    const start = performance.now();
    const tick = (time) => {
      const progress = Math.min((time - start) / 1100, 1);
      countEl.textContent = `${Math.floor(progress * target)}+`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.disconnect();
  });
  countObserver.observe(countEl);
}

const tilt = document.querySelector("[data-tilt]");
tilt?.addEventListener("mousemove", (event) => {
  const rect = tilt.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  tilt.querySelector(".dashboard-card").style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
});
tilt?.addEventListener("mouseleave", () => {
  tilt.querySelector(".dashboard-card").style.transform = "rotateY(0deg) rotateX(0deg)";
});

const testimonials = [...document.querySelectorAll(".testimonial")];
let testimonialIndex = 0;
const showTestimonial = (index) => {
  testimonials.forEach((item, itemIndex) => item.classList.toggle("active", itemIndex === index));
};
document.querySelector("[data-next]")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
});
document.querySelector("[data-prev]")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(testimonialIndex);
});
setInterval(() => {
  if (!testimonials.length) return;
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}, 5200);

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const message = encodeURIComponent(
    `Hi Jayshri, I want to discuss a project.%0AName: ${formData.get("name")}%0APhone: ${formData.get("phone")}%0AEmail: ${formData.get("email")}%0ABusiness Type: ${formData.get("business")}%0AMessage: ${formData.get("message")}`
  );
  window.open(`https://wa.me/918400098826?text=${message}`, "_blank", "noopener,noreferrer");
});
