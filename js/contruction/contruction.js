function toggleMenu() {
  const navMenu = document.querySelector('.nav-menu');
  const overlay = document.querySelector('.overlay');
  navMenu.classList.toggle('active');
  overlay.classList.toggle('active');
}