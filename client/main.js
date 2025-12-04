
// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (toggleButton && mobileMenu) {
    toggleButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});

// Scroll Effect for Header
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('bg-white/95', 'backdrop-blur-md', 'border-border', 'py-4', 'shadow-sm');
    header?.classList.remove('bg-transparent', 'py-6');
  } else {
    header?.classList.remove('bg-white/95', 'backdrop-blur-md', 'border-border', 'py-4', 'shadow-sm');
    header?.classList.add('bg-transparent', 'py-6');
  }
});

// Import CSS
import "./src/index.css";
