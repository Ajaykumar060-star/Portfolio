// Ajay Kumar — Portfolio Scripts

// Mobile nav toggle
const nav = document.querySelector(".nav");
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Close mobile menu on link click
primaryNav?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    if (nav.classList.contains("open")) {
      nav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

// Scrollspy: highlight active nav link
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      if (!id) return;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link?.classList.add("active");
      }
    });
  },
  { rootMargin: "-50% 0px -40% 0px", threshold: 0.01 },
);
sections.forEach((sec) => spy.observe(sec));

// Contact form with EmailJS
const form = document.getElementById("contactForm");
const toast = document.getElementById("toast");
const contactFormFallback = document.getElementById("contactFormFallback");

// Initialize EmailJS
(function () {
  if (window.emailjs && typeof window.emailjs.init === "function") {
    window.emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
  }
})();

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function setError(id, message = "") {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

function showContactFallback() {
  if (!contactFormFallback) return;
  contactFormFallback.classList.add("show");
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  let ok = true;

  if (!name.value.trim()) {
    setError("nameError", "Please enter your name");
    ok = false;
  } else setError("nameError");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    setError("emailError", "Enter a valid email");
    ok = false;
  } else setError("emailError");
  if (!message.value.trim()) {
    setError("messageError", "Please write a message");
    ok = false;
  } else setError("messageError");

  if (!ok) return;

  showContactFallback();
});

// AOS animations
window.addEventListener("load", () => {
  if (window.AOS) {
    window.AOS.init({
      duration: 700,
      once: true,
      offset: 80,
      easing: "ease-out",
    });
  }
});

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Job Simulations Slider
const jobSimulationsSlider = {
  track: null,
  cards: [],
  currentIndex: 0,
  cardWidth: 345, // 320px + 25px gap
  visibleCards: 3,

  init() {
    this.track = document.querySelector(".simulations-track");
    this.cards = document.querySelectorAll(".simulation-card");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if (!this.track || this.cards.length === 0) return;

    // Update visible cards based on screen width
    this.updateVisibleCards();

    // Add event listeners
    prevBtn?.addEventListener("click", () => this.slide("prev"));
    nextBtn?.addEventListener("click", () => this.slide("next"));

    // Handle window resize
    window.addEventListener("resize", () => {
      this.updateVisibleCards();
      this.updateSliderPosition();
    });

    // Initialize slider position
    this.updateSliderPosition();
  },

  updateVisibleCards() {
    const containerWidth = this.track.parentElement.offsetWidth;
    if (containerWidth < 600) {
      this.visibleCards = 1;
      this.cardWidth = 280; // Mobile card width
    } else if (containerWidth < 900) {
      this.visibleCards = 2;
      this.cardWidth = 300; // Tablet card width
    } else {
      this.visibleCards = 3;
      this.cardWidth = 345; // Desktop card width
    }
  },

  slide(direction) {
    const maxIndex = Math.max(0, this.cards.length - this.visibleCards);

    if (direction === "prev") {
      this.currentIndex = Math.max(0, this.currentIndex - 1);
    } else {
      this.currentIndex = Math.min(maxIndex, this.currentIndex + 1);
    }

    this.updateSliderPosition();
  },

  updateSliderPosition() {
    const offset = this.currentIndex * this.cardWidth;
    this.track.style.transform = `translateX(-${offset}px)`;

    // Update button states
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const maxIndex = Math.max(0, this.cards.length - this.visibleCards);

    if (prevBtn) {
      prevBtn.style.opacity = this.currentIndex === 0 ? "0.5" : "1";
      prevBtn.style.cursor =
        this.currentIndex === 0 ? "not-allowed" : "pointer";
    }

    if (nextBtn) {
      nextBtn.style.opacity = this.currentIndex === maxIndex ? "0.5" : "1";
      nextBtn.style.cursor =
        this.currentIndex === maxIndex ? "not-allowed" : "pointer";
    }
  },
};

// Initialize job simulations slider
document.addEventListener("DOMContentLoaded", () => {
  jobSimulationsSlider.init();
});

// Floating certification cards mouse effect
const certCards = document.querySelectorAll(".cert-card");

certCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
  });
});

// Skills Tab Navigation
const skillsTabNavigation = {
  tabs: null,
  categories: null,
  activeTab: null,
  activeCategory: null,

  init() {
    this.tabs = document.querySelectorAll(".skill-tab");
    this.categories = document.querySelectorAll(".skill-category");

    if (this.tabs.length === 0 || this.categories.length === 0) return;

    // Set initial active states
    this.activeTab = document.querySelector(".skill-tab.active");
    this.activeCategory = document.querySelector(".skill-category.active");

    // Add click event listeners to tabs
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", () => this.switchTab(tab));
    });

    // Initialize progress bars for the active category
    this.animateProgressBars(this.activeCategory);
  },

  switchTab(clickedTab) {
    // Don't do anything if clicking the already active tab
    if (clickedTab === this.activeTab) return;

    // Remove active class from current tab and category
    this.activeTab?.classList.remove("active");
    this.activeCategory?.classList.remove("active");

    // Add active class to clicked tab
    clickedTab.classList.add("active");
    this.activeTab = clickedTab;

    // Get the target category from data-category attribute
    const targetCategory = clickedTab.getAttribute("data-category");
    const targetElement = document.getElementById(targetCategory);

    if (targetElement) {
      targetElement.classList.add("active");
      this.activeCategory = targetElement;

      // Animate progress bars in the new category
      this.animateProgressBars(targetElement);
    }
  },

  animateProgressBars(category) {
    if (!category) return;

    const progressBars = category.querySelectorAll(".progress-bar");

    progressBars.forEach((bar, index) => {
      // Reset the progress bar
      bar.style.width = "0%";

      // Get the target progress from data attribute
      const targetProgress = bar.getAttribute("data-progress");

      if (targetProgress) {
        // Set the CSS custom property for the animation
        bar.style.setProperty("--progress", `${targetProgress}%`);

        // Use a small delay to ensure the animation starts
        setTimeout(
          () => {
            bar.style.width = `${targetProgress}%`;
          },
          100 + index * 100,
        );
      }
    });
  },
};

// Initialize skills navigation when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  jobSimulationsSlider.init();
  skillsTabNavigation.init();
});

// Re-animate progress bars when skills section comes into view
const skillsSection = document.getElementById("skills");
if (skillsSection) {
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeCategory = document.querySelector(
            ".skill-category.active",
          );
          if (activeCategory) {
            skillsTabNavigation.animateProgressBars(activeCategory);
          }
        }
      });
    },
    { threshold: 0.3 },
  );

  skillsObserver.observe(skillsSection);
}
