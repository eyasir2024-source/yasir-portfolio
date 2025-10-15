/*
// 1️⃣ Year auto-update
document.getElementById('year').textContent = new Date().getFullYear();

// 2️⃣ Contact form demo
function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById('status');
  status.textContent = '🚀 Sending…';
  setTimeout(() => {
    status.textContent = '✅ Thanks! Message sent successfully.';
    e.target.reset();
  }, 1000);
  return false;
}

// 3️⃣ Theme toggle
const btn = document.getElementById('themeToggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
  body.classList.add('light');
  btn.textContent = '🌞';
}

btn.addEventListener('click', () => {
  body.classList.toggle('light');
  const theme = body.classList.contains('light') ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  btn.textContent = body.classList.contains('light') ? '🌞' : '🌙';
  body.style.transition = "background 0.6s ease, color 0.6s ease";
});

// 4️⃣ Scroll header effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// 5️⃣ Fade-in animation on scroll
const revealElements = document.querySelectorAll('.card, .project, .hero');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));

// 6️⃣ Logo glow on hover
const logo = document.querySelector('.logo');
logo.addEventListener('mousemove', (e) => {
  const rect = logo.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  logo.style.boxShadow = `0 0 25px rgba(124,92,255,0.4),
                          inset ${x / 10}px ${y / 10}px 30px rgba(124,92,255,0.2)`;
});
logo.addEventListener('mouseleave', () => {
  logo.style.boxShadow = `0 0 15px rgba(124,92,255,0.3)`;
});

// 🎬 Cinematic Typewriter Effect with Sound + Fade
const roles = [
  "Frontend Developer",
  "UI/UX Designer",
  "Web App Builder",
  "Creative Coder"
];

const typewriterEl = document.getElementById("typewriter");
const cursor = document.querySelector(".cursor");
const typeSound = document.getElementById("typeSound");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function playTypeSound() {
  if (!typeSound.paused) return;
  typeSound.currentTime = 0;
  typeSound.volume = 0.2;
  typeSound.play().catch(() => {});
}

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typewriterEl.textContent = currentRole.substring(0, charIndex--);
  } else {
    typewriterEl.textContent = currentRole.substring(0, charIndex++);
    playTypeSound();
  }

  typewriterEl.classList.add("fade-in");

  if (!isDeleting && charIndex === currentRole.length) {
    setTimeout(() => (isDeleting = true), 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);
*/

// 🕒 1️⃣ Year auto-update
document.getElementById("year").textContent = new Date().getFullYear();

// 📩 2️⃣ Contact form demo
function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById("status");
  status.textContent = "🚀 Sending…";
  setTimeout(() => {
    status.textContent = "✅ Thanks! Message sent successfully.";
    e.target.reset();
  }, 1000);
  return false;
}

// 🌗 3️⃣ Theme toggle
const btn = document.getElementById("themeToggle");
const body = document.body;
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "light") {
  body.classList.add("light");
  btn.textContent = "🌞";
}

btn.addEventListener("click", () => {
  body.classList.toggle("light");
  const theme = body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  btn.textContent = body.classList.contains("light") ? "🌞" : "🌙";
  body.style.transition = "background 0.6s ease, color 0.6s ease";
});

// 🧭 4️⃣ Scroll header effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 🌈 5️⃣ Fade-in animation on scroll
const revealElements = document.querySelectorAll(".card, .project, .hero");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

// 💡 6️⃣ Logo glow on hover
const logo = document.querySelector(".logo");
logo.addEventListener("mousemove", (e) => {
  const rect = logo.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  logo.style.boxShadow = `0 0 25px rgba(124,92,255,0.4),
                          inset ${x / 10}px ${y / 10}px 30px rgba(124,92,255,0.2)`;
});
logo.addEventListener("mouseleave", () => {
  logo.style.boxShadow = `0 0 15px rgba(124,92,255,0.3)`;
});

// 🎬 7️⃣ Cinematic Typewriter Effect with Sound + Fade (fixed autoplay)
const roles = [
  "Frontend Developer",
  "UI/UX Designer",
  "Web App Builder",
  "Creative Coder"
];

const typewriterEl = document.getElementById("typewriter");
const cursor = document.querySelector(".cursor");
const typeSound = document.getElementById("typeSound");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingStarted = false;

function playTypeSound() {
  try {
    typeSound.currentTime = 0;
    typeSound.volume = 0.2;
    typeSound.play().catch(() => {});
  } catch (err) {
    console.warn("Sound error:", err);
  }
}

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typewriterEl.textContent = currentRole.substring(0, charIndex--);
  } else {
    typewriterEl.textContent = currentRole.substring(0, charIndex++);
    playTypeSound();
  }

  typewriterEl.classList.add("fade-in");

  if (!isDeleting && charIndex === currentRole.length) {
    setTimeout(() => (isDeleting = true), 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(typeEffect, speed);
}

// 🟢 Start typing only after user interaction (fix autoplay block)
function startTypingOnce() {
  if (typingStarted) return;
  typingStarted = true;
  document.removeEventListener("click", startTypingOnce);
  document.removeEventListener("keydown", startTypingOnce);
  typeEffect();
}

document.addEventListener("click", startTypingOnce);
document.addEventListener("keydown", startTypingOnce);

document.addEventListener("click", () => {
  typeSound.play().catch(() => {}); // ensures browser unlocks audio
});
// script.js (যেখানে অন্যান্য handlers আছে)
const bgToggle = document.getElementById('bgToggle');
bgToggle?.addEventListener('click', () => {
  const body = document.body;
  if (body.classList.contains('no-bg-anim')) {
    body.classList.remove('no-bg-anim');
    bgToggle.textContent = '✨';
  } else {
    body.classList.add('no-bg-anim');
    bgToggle.textContent = '⏸';
  }
});

// 🎨 Project Filter System
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Active button style
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.filter;

    projectCards.forEach(card => {
      if (category === "all" || card.dataset.category === category) {
        card.classList.remove("fade-out");
        card.classList.add("fade-in");
      } else {
        card.classList.remove("fade-in");
        card.classList.add("fade-out");
      }
    });
  });
});
// 📬 Contact Form Animation & Feedback
const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop actual submit

  // Fake sending delay
  formAlert.textContent = "⏳ Sending message...";
  formAlert.className = "form-alert show";
  formAlert.style.color = "#ffd966";

  setTimeout(() => {
    // Simulate successful send
    formAlert.textContent = "✅ Message sent successfully!";
    formAlert.className = "form-alert show success";

    // Reset form fields
    contactForm.reset();

    // Hide alert after few seconds
    setTimeout(() => {
      formAlert.classList.remove("show");
    }, 3000);
  }, 1500);
});
// 💡 Animate skill bars when About section visible
const skillBars = document.querySelectorAll(".progress");

function animateSkills() {
  const aboutSection = document.querySelector("#about");
  const position = aboutSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (position < windowHeight - 100) {
    document.querySelector(".progress.html").style.width = "90%";
    document.querySelector(".progress.css").style.width = "80%";
    document.querySelector(".progress.js").style.width = "70%";
  }
}

window.addEventListener("scroll", animateSkills);

