/* =========================
   NAVBAR / HAMBURGER
========================= */
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".nav-menu");
const openIcon = document.querySelector(".open-icon");
const closeIcon = document.querySelector(".close-icon");
const dropdown = document.querySelector(".dropdown");
const dropBtn = document.querySelector(".drop-btn");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");

  if (menu.classList.contains("active")) {
    openIcon.style.display = "none";
    closeIcon.style.display = "block";
  } else {
    openIcon.style.display = "block";
    closeIcon.style.display = "none";
  }
});

/* Mobile dropdown */
dropBtn.addEventListener("click", (e) => {
  if (window.innerWidth <= 900) {
    e.preventDefault();
    dropdown.classList.toggle("active");
  }
});


/* =========================
   BANNER SLIDER
========================= */
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");
const prev = document.querySelector(".banner-arrow.left");
const next = document.querySelector(".banner-arrow.right");

let bannerIndex = 0;
let bannerInterval;

/* Create dots */
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);

  dot.addEventListener("click", () => {
    bannerIndex = i;
    showBannerSlide();
    resetBannerAuto();
  });
});

const dots = document.querySelectorAll(".dots span");

/* Show banner slide */
function showBannerSlide() {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[bannerIndex].classList.add("active");
  dots[bannerIndex].classList.add("active");
}

/* Banner next / prev */
next.addEventListener("click", () => {
  bannerIndex = (bannerIndex + 1) % slides.length;
  showBannerSlide();
  resetBannerAuto();
});

prev.addEventListener("click", () => {
  bannerIndex = (bannerIndex - 1 + slides.length) % slides.length;
  showBannerSlide();
  resetBannerAuto();
});

/* Banner auto slide */
function bannerAutoSlide() {
  bannerInterval = setInterval(() => {
    bannerIndex = (bannerIndex + 1) % slides.length;
    showBannerSlide();
  }, 3000);
}

function resetBannerAuto() {
  clearInterval(bannerInterval);
  bannerAutoSlide();
}

bannerAutoSlide();

/* =========================
   INFINITE TESTIMONIAL SLIDER
========================= */

const testimonialTrack = document.querySelector(".testimonial-track");
let testimonialCards = document.querySelectorAll(".testimonial-card");

const gap = 30;
let index = 0;
let cardWidth;

/* ---- CLONE CARDS FOR INFINITE LOOP ---- */
testimonialCards.forEach(card => {
  const clone = card.cloneNode(true);
  testimonialTrack.appendChild(clone);
});

/* Update card list after cloning */
testimonialCards = document.querySelectorAll(".testimonial-card");

/* Calculate card width */
function updateCardWidth(){
  cardWidth = testimonialCards[0].offsetWidth + gap;
}
updateCardWidth();
window.addEventListener("resize", updateCardWidth);

/* ---- AUTO SLIDE FUNCTION ---- */
function slideTestimonials(){
  index++;
  testimonialTrack.style.transition = "transform 0.6s ease";
  testimonialTrack.style.transform =
    `translateX(-${index * cardWidth}px)`;

  /* Reset seamlessly */
  if(index === testimonialCards.length / 2){
    setTimeout(() => {
      testimonialTrack.style.transition = "none";
      index = 0;
      testimonialTrack.style.transform = "translateX(0)";
    }, 600);
  }
}

/* Auto scroll */
setInterval(slideTestimonials, 3500);


// /* ================ 
// About  Page Section 
// ==================== */
  const aboutImg = document.querySelector(".about-image img");

  window.addEventListener("scroll", () => {
    const pos = aboutImg.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if(pos < screenHeight - 100){
      aboutImg.style.transform = "scale(1)";
      aboutImg.style.opacity = "1";
    }
  });

  // Mission & Vision Section 
  const sections = document.querySelectorAll(".mv-container");

  window.addEventListener("scroll", () => {
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if(top < window.innerHeight - 120){
        sec.style.opacity = "1";
        sec.style.transform = "translateY(0)";
      }
    });
  });

  sections.forEach(sec=>{
    sec.style.opacity = "0";
    sec.style.transform = "translateY(60px)";
    sec.style.transition = "1s ease";
  });

  // <!--===== PRIVACY&POLICY SECTION ===== -->
const privacySection = document.querySelector(".privacy-wrapper");

window.addEventListener("scroll",()=>{
  const top = privacySection.getBoundingClientRect().top;
  if(top < window.innerHeight - 100){
    privacySection.style.opacity="1";
    privacySection.style.transform="translateY(0)";
  }
});

privacySection.style.opacity="0";
privacySection.style.transform="translateY(60px)";
privacySection.style.transition="1.2s ease";

// <!-- ===== RETURN & EXCHANGE POLICY SECTION ===== -->
const cards = document.querySelectorAll(".re-card");

window.addEventListener("scroll",()=>{
  cards.forEach(card=>{
    const top = card.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      card.style.opacity="1";
      card.style.transform="translateY(0)";
    }
  });
});

cards.forEach(card=>{
  card.style.opacity="0";
  card.style.transform="translateY(50px)";
  card.style.transition="1s ease";
});

// /*==================== GALLERY PAGE SECTION ====================*/
  // Scroll Animation
const items = document.querySelectorAll('.gallery-item');

const reveal = () => {
  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      item.classList.add('show');
    }
  });
};

window.addEventListener('scroll', reveal);
reveal();

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('.gallery-item img').forEach(img => {
  img.onclick = () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  };
});

document.querySelector('.close').onclick = () => {
  lightbox.style.display = 'none';
};

lightbox.onclick = e => {
  if (e.target !== lightboxImg) lightbox.style.display = 'none';
};

// /* DRESS PAGE SECTION  */

