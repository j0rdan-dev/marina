document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const mobileLayout = window.matchMedia('(max-width: 700px)');

function closeMenu(returnFocus = false) {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  if (event.key === 'Tab' && mobileLayout.matches && menuButton.getAttribute('aria-expanded') === 'true') {
    const lastLink = navigation.querySelector('a:last-child');
    if (event.shiftKey && document.activeElement === menuButton) {
      event.preventDefault();
      lastLink.focus();
    } else if (!event.shiftKey && document.activeElement === lastLink) {
      event.preventDefault();
      menuButton.focus();
    }
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});

mobileLayout.addEventListener('change', () => closeMenu());

const sections = [...document.querySelectorAll('main > section[id]')];
const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];
let scrollUpdatePending = false;

function updateActiveSection() {
  const currentSection = sections.find((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= window.innerHeight * 0.4 && bounds.bottom > window.innerHeight * 0.4;
  });
  navigationLinks.forEach((link) => {
    if (currentSection && link.hash === `#${currentSection.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollUpdatePending = false;
}

window.addEventListener('scroll', () => {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  requestAnimationFrame(updateActiveSection);
}, { passive: true });
window.addEventListener('resize', updateActiveSection);
window.addEventListener('load', updateActiveSection);
updateActiveSection();

document.getElementById('year').textContent = String(new Date().getFullYear());
