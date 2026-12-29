/* Mobile Menu Toggle */

const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');

menuToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
});
