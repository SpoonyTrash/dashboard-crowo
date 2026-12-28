// Datos de demostración; no existe conexión a un CRM.
const demo = {
  7: [48, 46, 15],
  30: [200, 196, 58],
  90: [600, 576, 178]
};
const period = document.querySelector('#period');
const metrics = ['#leads', '#contacted', '#appointments'];
const rows = [...document.querySelectorAll('.funnel-row')];
function renderDashboard(days) {
  const values = demo[days] || demo[30];
  values.forEach((count, i) => {
    const percentage = Math.round(count / values[0] * 100);
    document.querySelector(metrics[i]).textContent = count;
    rows[i].querySelector('.bar').style.setProperty('--percent', percentage + '%');
    rows[i].querySelector('.bar').setAttribute('aria-valuenow', percentage);
    rows[i].querySelector('.funnel-value').textContent = count + ' (' + percentage + '%)';
  });
}
period.addEventListener('change', () => renderDashboard(period.value));

const app = document.querySelector('.app');
const sidebar = document.querySelector('#sidebar');
const menu = document.querySelector('.menu-button');
const closeButton = document.querySelector('.sidebar-close');
const overlay = document.querySelector('.overlay');
const mobile = window.matchMedia('(max-width: 800px)');
let desktopOpen = true;
let mobileOpen = false;

function isMenuOpen() {
  return mobile.matches ? mobileOpen : desktopOpen;
}

function syncMenu() {
  const open = isMenuOpen();
  app.classList.toggle('sidebar-collapsed', !open);
  sidebar.classList.toggle('open', mobile.matches && open);
  sidebar.inert = !open;
  menu.setAttribute('aria-expanded', String(open));
  const label = open ? 'Ocultar menú lateral' : 'Mostrar menú lateral';
  menu.setAttribute('aria-label', label);
  menu.title = label;
  overlay.hidden = !(mobile.matches && open);
}

function toggleMenu(open) {
  if (mobile.matches) mobileOpen = open;
  else desktopOpen = open;
  syncMenu();
  if (mobile.matches && open) closeButton.focus();
}

function closeMenu() {
  toggleMenu(false);
  menu.focus();
}

menu.addEventListener('click', () => toggleMenu(!isMenuOpen()));
closeButton.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobile.matches && mobileOpen) closeMenu();
});
mobile.addEventListener('change', () => {
  mobileOpen = false;
  syncMenu();
});
document.querySelector('.nav-link.active').addEventListener('click', () => {
  if (mobile.matches) closeMenu();
});
syncMenu();
const dialog = document.querySelector('#module-dialog');
document.querySelectorAll('[data-section]').forEach(button => {
  button.addEventListener('click', () => {
    if (mobile.matches) toggleMenu(false);
    document.querySelector('#module-title').textContent = button.dataset.section;
    dialog.showModal();
  });
});
renderDashboard(period.value);
