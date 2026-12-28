// Valores iniciales de demostración. El almacenamiento es local al navegador.
const defaults = {
  7: [48, 46, 15, 18, 134],
  30: [200, 196, 58, 18, 134],
  90: [600, 576, 178, 18, 134]
};
const storageKey = 'crowo.dashboard.metrics.v1';
function validCounts(values) {
  return Array.isArray(values) && values.length === 3 &&
    values.every(value => Number.isSafeInteger(value) && value >= 0) &&
    values[2] <= values[1] && values[1] <= values[0];
}

function validValues(values) {
  return Array.isArray(values) && values.length === 5 &&
    validCounts(values.slice(0, 3)) &&
    values.slice(3).every(value => Number.isSafeInteger(value) && value >= 0);
}

function loadData() {
  const result = Object.fromEntries(Object.entries(defaults).map(([key, values]) => [key, [...values]]));
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const key of Object.keys(result)) {
      const values = saved?.[key];
      if (validValues(values)) result[key] = values;
      // Conserva los tres indicadores de las versiones anteriores.
      else if (validCounts(values)) result[key] = [...values, ...result[key].slice(3)];
    }
  } catch {
    // Si el almacenamiento no está disponible, se usan los valores iniciales.
  }
  return result;
}

const data = loadData();
const period = document.querySelector('#period');
const metrics = ['#leads', '#contacted', '#appointments'];
const rows = [...document.querySelectorAll('.funnel-row')];

function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  const parts = [];
  if (hours) parts.push(hours + ' h');
  if (minutes) parts.push(minutes + ' min');
  if (remainder || parts.length === 0) parts.push(remainder + ' s');
  return parts.join(' ');
}
function renderDashboard(days) {
  const values = data[days] || data[30];
  values.slice(0, 3).forEach((count, i) => {
    const percentage = values[0] > 0 ? Math.round(count / values[0] * 100) : 0;
    document.querySelector(metrics[i]).textContent = count;
    rows[i].querySelector('.bar').style.setProperty('--percent', percentage + '%');
    rows[i].querySelector('.bar').setAttribute('aria-valuenow', percentage);
    rows[i].querySelector('.funnel-value').textContent = count + ' (' + percentage + '%)';
  });
  document.querySelector('#response-time').textContent = formatDuration(values[3]);
  document.querySelector('#schedule-time').textContent = formatDuration(values[4]);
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
function onViewportChange() {
  mobileOpen = false;
  syncMenu();
}
if (typeof mobile.addEventListener === 'function') {
  mobile.addEventListener('change', onViewportChange);
} else if (typeof mobile.addListener === 'function') {
  mobile.addListener(onViewportChange);
}
syncMenu();
const dialog = document.querySelector('#module-dialog');
document.querySelectorAll('[data-section]').forEach(button => {
  button.addEventListener('click', () => {
    if (mobile.matches) toggleMenu(false);
    document.querySelector('#module-title').textContent = button.dataset.section;
    dialog.showModal();
  });
});
const dashboardLink = document.querySelector('#dashboard-link');
const editLink = document.querySelector('#edit-data-link');
const dashboardPeriod = document.querySelector('#dashboard-period');
const viewTitle = document.querySelector('#view-title');
const editPeriod = document.querySelector('#edit-period');
const form = document.querySelector('#data-form');
const editInputs = ['#edit-leads', '#edit-contacted', '#edit-appointments', '#edit-response-time', '#edit-schedule-time'].map(selector => document.querySelector(selector));
const feedback = document.querySelector('#editor-feedback');

function setFeedback(message = '', type = 'success') {
  feedback.textContent = message;
  feedback.dataset.type = type;
}

function fillEditor() {
  const values = data[editPeriod.value] || data[30];
  editInputs.forEach((input, index) => { input.value = values[index]; });
  setFeedback();
}

let currentView;
function syncRoute(focusHeading = false) {
  const view = window.location.hash === '#editor-content' ? 'editor' : 'dashboard';
  const editing = view === 'editor';
  dashboardPeriod.hidden = editing;
  dashboardLink.classList.toggle('active', !editing);
  editLink.classList.toggle('active', editing);
  dashboardLink.removeAttribute('aria-current');
  editLink.removeAttribute('aria-current');
  (editing ? editLink : dashboardLink).setAttribute('aria-current', 'page');
  viewTitle.textContent = editing ? 'Editar datos' : 'Dashboard';
  if (editing && currentView !== view) {
    editPeriod.value = period.value;
    fillEditor();
  } else if (!editing) {
    renderDashboard(period.value);
  }
  currentView = view;
  if (focusHeading) {
    if (mobile.matches) toggleMenu(false);
    viewTitle.focus({ preventScroll: true });
  }
}

// La navegación usa href y :target. El script sincroniza el estado,
// las cifras y el título, incluso al entrar por enlace directo o volver atrás.
window.addEventListener('hashchange', () => syncRoute(true));
[dashboardLink, editLink].forEach(link => {
  link.addEventListener('click', () => {
    if (mobile.matches) toggleMenu(false);
  });
});
syncRoute();
editPeriod.addEventListener('change', fillEditor);
form.addEventListener('input', () => setFeedback());
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = editInputs.map(input => input.valueAsNumber);
  if (!validValues(values)) {
    setFeedback('Introduce números enteros no negativos, incluidos los tiempos en segundos, y respeta el orden del embudo.', 'error');
    return;
  }
  data[editPeriod.value] = values;
  period.value = editPeriod.value;
  renderDashboard(period.value);
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    setFeedback('Cambios guardados correctamente.');
  } catch {
    setFeedback('Dashboard actualizado, pero no fue posible guardar los datos para futuras visitas.', 'warning');
  }
});
