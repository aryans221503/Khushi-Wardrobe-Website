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

// ===== Testimonial Slider =====
document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.querySelector('.nav-arrow-prev');
  const nextBtn = document.querySelector('.nav-arrow-next');
  
  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const slidesCount = track.children.length;
    
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex > 0) ? currentIndex - 1 : slidesCount - 1;
      updateSlider();
    });
    
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex < slidesCount - 1) ? currentIndex + 1 : 0;
      updateSlider();
    });
    
    function updateSlider() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }
});
