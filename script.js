// Script para navegación, tema y galería de imágenes.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.getElementById('themeToggle');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
const galleryItems = document.querySelectorAll('.gallery-item');

// Menú responsivo.
menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Cambio de tema claro/oscuro.
const savedTheme = localStorage.getItem('greg-theme');
if (savedTheme === 'light') {
  document.documentElement.classList.add('light');
  themeToggle.textContent = '☀️ Modo claro';
}

themeToggle?.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  const isLight = document.documentElement.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️ Modo claro' : '🌙 Modo oscuro';
  localStorage.setItem('greg-theme', isLight ? 'light' : 'dark');
});

// Animaciones al desplazarse.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

// Lightbox para ampliar imágenes.
galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

closeLightbox?.addEventListener('click', closeModal);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
