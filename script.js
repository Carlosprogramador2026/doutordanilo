const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const testimonials = [...document.querySelectorAll(".testimonial")];
const counters = [...document.querySelectorAll(".counter")];
let testimonialIndex = 0;

if (window.lucide) {
  window.lucide.createIcons();
}

if (window.AOS) {
  AOS.init({
    duration: 850,
    once: true,
    offset: 80,
    easing: "ease-out-cubic"
  });
}

const syncHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) window.lucide.createIcons();
});

navLinks?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) {
      menuButton.innerHTML = '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    }
  }
});

const showTestimonial = (nextIndex) => {
  testimonials[testimonialIndex]?.classList.remove("active");
  testimonialIndex = (nextIndex + testimonials.length) % testimonials.length;
  testimonials[testimonialIndex]?.classList.add("active");
};

document.querySelector(".next")?.addEventListener("click", () => showTestimonial(testimonialIndex + 1));
document.querySelector(".prev")?.addEventListener("click", () => showTestimonial(testimonialIndex - 1));

if (testimonials.length) {
  setInterval(() => showTestimonial(testimonialIndex + 1), 5200);
}

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target || 0);
  const duration = 1600;
  const startTime = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.floor(eased * target).toLocaleString("pt-BR");

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = target.toLocaleString("pt-BR");
    }
  };

  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.55 });

counters.forEach((counter) => counterObserver.observe(counter));

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".hero-bg", {
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.utils.toArray(".timeline div").forEach((item, index) => {
    gsap.from(item, {
      x: index % 2 === 0 ? -28 : 28,
      opacity: 0,
      duration: 0.65,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 82%"
      }
    });
  });
}
