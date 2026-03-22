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

// ===== Scroll to Last Featured Image on Load =====
window.addEventListener('load', () => {
  const featuredImages = document.querySelectorAll('.featured-img-wrapper');
  if (featuredImages.length > 0) {
    const lastImage = featuredImages[featuredImages.length - 1];
    // Small delay to ensure styles and layouts are fully processed before scrolling
    setTimeout(() => {
      lastImage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500); 
  }
});
