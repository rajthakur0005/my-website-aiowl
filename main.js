const hamburger = document.querySelector(".hamburger");
const header = document.querySelector(".header");

hamburger.addEventListener("click", () => {
  header.classList.toggle("active");
});

/* Close menu on link click */
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    header.classList.remove("active");
  });
});

// ================= MODAL HANDLING =================
const demoBtns = document.querySelectorAll(".open-demo-btn");
const videoBtns = document.querySelectorAll(".open-video-btn");
const demoModal = document.getElementById("getDemoModal");
const videoModal = document.getElementById("videoModal");
const closeBtns = document.querySelectorAll(".close-video");

demoBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    demoModal.classList.add("active");
  });
});

videoBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    videoModal.classList.add("active");
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    demoModal.classList.remove("active");
    videoModal.classList.remove("active");

    // stop video
    const iframe = videoModal.querySelector("iframe");
    iframe.src = iframe.src;
  });
});







// ACTIVE MENU ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});







// CLOSE ON OUTSIDE CLICK
window.addEventListener("click", e => {
  if (e.target === demoModal || e.target === videoModal) {
    demoModal.classList.remove("active");
    videoModal.classList.remove("active");
  }
});

// ================= SCROLL REVEAL =================
const revealElements = document.querySelectorAll(
  ".service-card, .card, .hero-content, .hero-visual"
);

const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();








// ===== BRAND FOCUS EFFECT =====
const brandItems = document.querySelectorAll('.marquee-track span');

brandItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    brandItems.forEach(el => {
      if (el !== item) el.classList.add('dim');
    });
  });

  item.addEventListener('mouseleave', () => {
    brandItems.forEach(el => el.classList.remove('dim'));
  });
});

// ===== SCROLL SPEED CONTROL =====
let scrollTimeout;

window.addEventListener('scroll', () => {
  document.documentElement.style.setProperty('--marquee-speed', '10s');

  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    document.documentElement.style.setProperty('--marquee-speed', '28s');
  }, 300);
});


// ===== 3D PARALLAX HERO =====
const hero = document.querySelector(".hero-wow");

if (hero) {
  hero.addEventListener("mousemove", e => {
    const x = (window.innerWidth / 2 - e.clientX) / 30;
    const y = (window.innerHeight / 2 - e.clientY) / 30;

    hero.querySelector(".hero-content").style.transform =
      `translate(${x}px, ${y}px)`;

    hero.querySelector(".hero-visual").style.transform =
      `translate(${-x}px, ${-y}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    hero.querySelector(".hero-content").style.transform = "translate(0)";
    hero.querySelector(".hero-visual").style.transform = "translate(0)";
  });
}


// ================= CUSTOM CURSOR WORKING =================
document.addEventListener("DOMContentLoaded", () => {

  const dot = document.querySelector(".cursor-dot");
  const outline = document.querySelector(".cursor-outline");

  if (!dot || !outline) {
    console.error("Cursor elements not found");
    return;
  }

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  window.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animate() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.left = outlineX + "px";
    outline.style.top = outlineY + "px";

    requestAnimationFrame(animate);
  }
  animate();

  // hover effect
  document.querySelectorAll("a, button").forEach(el => {
    el.addEventListener("mouseenter", () => {
      outline.style.width = "60px";
      outline.style.height = "60px";
    });
    el.addEventListener("mouseleave", () => {
      outline.style.width = "36px";
      outline.style.height = "36px";
    });
  });

});





// Select all tilt cards service
const tiltCards = document.querySelectorAll('[data-tilt]');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10; // max 10 deg
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${ -rotateX }deg) rotateY(${ rotateY }deg) translateZ(0)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
  });
});



// Scroll reveal animation for content
const content = document.querySelector('.why-choose-us .content');

window.addEventListener('scroll', () => {
  const top = content.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  if(top < windowHeight - 100) {
    content.classList.add('visible');
  }
});



document.addEventListener("DOMContentLoaded", () => {

  const track = document.querySelector(".aiowl-track");
  const cards = document.querySelectorAll(".aiowl-solution-card");
  const prevBtn = document.querySelector(".aiowl-nav.prev");
  const nextBtn = document.querySelector(".aiowl-nav.next");
  const viewport = document.querySelector(".aiowl-viewport");

  if (!track || !cards.length || !prevBtn || !nextBtn) {
    console.error("AIOWL Slider: elements not found");
    return;
  }

  let currentIndex = 0;

  function getCardWidth() {
    const gap = parseInt(getComputedStyle(track).gap) || 30;
    return cards[0].offsetWidth + gap;
  }

  function getVisibleCards() {
    return Math.floor(viewport.offsetWidth / getCardWidth()) || 1;
  }

  function updateSlider() {
    const translateX = currentIndex * getCardWidth();
    track.style.transform = `translateX(-${translateX}px)`;
  }

  nextBtn.addEventListener("click", () => {
    const maxIndex = cards.length - getVisibleCards();
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  window.addEventListener("resize", () => {
    currentIndex = 0;
    updateSlider();
  });

  updateSlider();
});




// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    item.classList.toggle('active');

    // Close other items
    faqItems.forEach(other => {
      if (other !== item) {
        other.classList.remove('active');
      }
    });
  });
});









/* VISUAL INTELLIGENCE LOGIC */

const visualCards = document.querySelectorAll(".visual-card");

/* Scroll reveal */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.25 });

visualCards.forEach(card => observer.observe(card));

/* Auto AI activity loop */
let current = 0;

setInterval(() => {
  visualCards.forEach(card => card.classList.remove("active"));
  visualCards[current].classList.add("active");

  current = (current + 1) % visualCards.length;
}, 3500);


/* video modal */
const videoBtn = document.querySelector(".video-btn");
const modal = document.querySelector(".video-modal");
const closeBtn = document.querySelector(".close-video");
const iframe = document.querySelector(".video-modal iframe");

videoBtn.addEventListener("click", () => {
  modal.classList.add("active");
  iframe.src = "https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1";
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
  iframe.src = "";
});










