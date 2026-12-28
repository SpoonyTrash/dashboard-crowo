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

const sidebar = document.querySelector('#sidebar');
const menu = document.querySelector('.menu-button');
const overlay = document.querySelector('.overlay');
function toggleMenu(open) {
  sidebar.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  overlay.hidden = !open;
}
menu.addEventListener('click', () => toggleMenu(!sidebar.classList.contains('open')));
overlay.addEventListener('click', () => { toggleMenu(false); menu.focus(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) {
    toggleMenu(false); menu.focus();
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', e => {
  if (e.matches) toggleMenu(false);
});
document.querySelector('.nav-link.active').addEventListener('click', () => toggleMenu(false));
const dialog = document.querySelector('#module-dialog');
document.querySelectorAll('[data-section]').forEach(button => {
  button.addEventListener('click', () => {
    toggleMenu(false);
    document.querySelector('#module-title').textContent = button.dataset.section;
    dialog.showModal();
  });
});
renderDashboard(period.value);
