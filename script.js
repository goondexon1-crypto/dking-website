// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

mobileMenuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('active');
});

// Search bar toggle
const searchBtn = document.getElementById('searchBtn');
const searchBar = document.getElementById('searchBar');
const searchClose = document.getElementById('searchClose');

searchBtn.addEventListener('click', () => {
  searchBar.classList.toggle('active');
  if (searchBar.classList.contains('active')) {
    searchBar.querySelector('.search-input').focus();
  }
});

searchClose.addEventListener('click', () => {
  searchBar.classList.remove('active');
});

// Hide header on scroll down, show on scroll up
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 80) {
    header.classList.add('hidden');
  } else {
    header.classList.remove('hidden');
  }

  lastScroll = currentScroll;
});
