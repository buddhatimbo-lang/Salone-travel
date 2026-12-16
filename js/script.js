// Salone Travel Planner - shared script

// Hamburger menu (phones)
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Filter chips on the Home page
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const type = chip.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle('hidden', type !== 'all' && card.dataset.type !== type);
    });
  });
});

// "Add to trip" buttons (saved in the browser for the Plan page)
function getTrip() {
  try { return JSON.parse(localStorage.getItem('trip')) || []; }
  catch (e) { return []; }
}

function saveTrip(trip) {
  try { localStorage.setItem('trip', JSON.stringify(trip)); } catch (e) { }
}

document.querySelectorAll('[data-add]').forEach((btn) => {
  const name = btn.dataset.add;
  const refresh = () => {
    const inTrip = getTrip().includes(name);
    btn.textContent = inTrip ? 'Added' : 'Add to trip';
    btn.classList.toggle('added', inTrip);
  };
  refresh();
  btn.addEventListener('click', () => {
    let trip = getTrip();
    trip = trip.includes(name) ? trip.filter((n) => n !== name) : [...trip, name];
    saveTrip(trip);
    refresh();
  });
  const chips = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");
});


