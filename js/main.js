const slides = [
  { src: "img/JPEG/reef_View02.jpg", alt: "تصميم صالة معاصرة من أعمال حلول آزار" },
  { src: "img/JPEG/max set_View02.jpg", alt: "مجلس عربي بتفاصيل مستوحاة من التراث" },
  { src: "img/JPEG/islamic_View03.jpg", alt: "تصميم مجلس عربي بلمسات زيتونية" }
];

window.addEventListener("load", () => {
  slides.slice(1).forEach((slide) => {
    const image = new Image();
    image.src = slide.src;
  });
}, { once: true });

const heroPhoto = document.querySelector(".hero-photo");
const slideDots = [...document.querySelectorAll(".slider-dot")];
const slideCaption = document.querySelector(".photo-caption span:last-child");
let activeSlide = 0;
let slideTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  heroPhoto.classList.add("is-changing");
  window.setTimeout(() => {
    heroPhoto.src = slides[activeSlide].src;
    heroPhoto.alt = slides[activeSlide].alt;
    heroPhoto.classList.remove("is-changing");
  }, 220);
  slideDots.forEach((dot, dotIndex) => {
    const selected = dotIndex === activeSlide;
    dot.classList.toggle("is-active", selected);
    if (selected) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  slideCaption.textContent = `0${activeSlide + 1} / 03`;
  restartSlider();
}

function restartSlider() {
  window.clearInterval(slideTimer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 5600);
  }
}

document.querySelector(".slider-prev").addEventListener("click", () => showSlide(activeSlide - 1));
document.querySelector(".slider-next").addEventListener("click", () => showSlide(activeSlide + 1));
slideDots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
restartSlider();

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "فتح القائمة" : "إغلاق القائمة");
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "فتح القائمة");
  mainNav.classList.remove("is-open");
}));

document.querySelector("#current-year").textContent = new Date().getFullYear();
