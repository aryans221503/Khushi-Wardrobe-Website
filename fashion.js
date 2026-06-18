// ===== Mobile Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
}

// ===== Navbar background on scroll =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== Step Carousel =====
(function() {
  const slides = document.querySelectorAll('.step-slide');
  const dots = document.querySelectorAll('.step-dot');
  const prevBtn = document.getElementById('stepPrev');
  const nextBtn = document.getElementById('stepNext');
  let currentStep = 0;
  const totalSteps = slides.length;

  function goToStep(index) {
    if (index < 0 || index >= totalSteps) return;

    // Determine direction
    const direction = index > currentStep ? 'slide-next' : 'slide-prev';

    // Remove active from current slide & dot
    slides[currentStep].classList.remove('active');
    dots[currentStep].classList.remove('active');

    // Clean old animation classes from all slides
    slides.forEach(slide => {
      const content = slide.querySelector('.step-slide-content');
      content.classList.remove('slide-next', 'slide-prev');
    });

    // Set new step
    currentStep = index;

    // Add direction class to new slide's content
    const newContent = slides[currentStep].querySelector('.step-slide-content');
    newContent.classList.add(direction);

    // Add active to new slide & dot
    slides[currentStep].classList.add('active');
    dots[currentStep].classList.add('active');

    // Update arrow states
    updateArrows();
  }

  function updateArrows() {
    // Left arrow: disabled on first step
    if (currentStep === 0) {
      prevBtn.classList.add('disabled');
    } else {
      prevBtn.classList.remove('disabled');
    }

    // Right arrow: disabled on last step
    if (currentStep === totalSteps - 1) {
      nextBtn.classList.add('disabled');
    } else {
      nextBtn.classList.remove('disabled');
    }
  }

  // Arrow click handlers
  prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
      goToStep(currentStep - 1);
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps - 1) {
      goToStep(currentStep + 1);
    }
  });

  // Dot click handlers
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const stepIndex = parseInt(dot.getAttribute('data-step'), 10);
      goToStep(stepIndex);
    });
  });

  // Initialize arrow states
  updateArrows();
})();

// ===== Product Filter Toggle =====
(function() {
  // Rent / Sale toggle
  const toggleBtns = document.querySelectorAll('.filter-toggle-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // All / Outfits tabs
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();

// ===== Timeline Line Height =====
(function() {
  function setTimelineHeight() {
    const container = document.querySelector('.rental-timeline-container');
    const line = document.querySelector('.timeline-line');
    const dots = document.querySelectorAll('.timeline-dot');
    if (!container || !line || dots.length === 0) return;

    const lastDot = dots[dots.length - 1];
    const containerTop = container.getBoundingClientRect().top;
    const dotTop = lastDot.getBoundingClientRect().top;
    const dotHeight = lastDot.offsetHeight;

    // Line ends at the center of the last dot
    line.style.height = (dotTop - containerTop + dotHeight / 2) + 'px';
  }

  window.addEventListener('load', setTimelineHeight);
  window.addEventListener('resize', setTimelineHeight);
})();
