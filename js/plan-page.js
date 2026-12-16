// PAGE 3 - Plan your trip: validated form, live cost estimate, saved checklist
(function () {
  const form = document.getElementById('tripForm');
  const f = {
    destination: document.getElementById('destination'),
    days: document.getElementById('days'),
    people: document.getElementById('people'),
    budget: document.getElementById('budget')
  };
  const out = {
    dest: document.getElementById('sumDest'), days: document.getElementById('sumDays'),
    people: document.getElementById('sumPeople'), daily: document.getElementById('sumDaily'),
    total: document.getElementById('sumTotal')
  };
  const budgetMsg = document.getElementById('budgetMsg');
  let showErrors = false;

  DESTINATIONS.forEach(d => {
    const o = document.createElement('option');
    o.value = d.id;
    o.textContent = `${d.name} ($${d.price}/day)`;
    f.destination.appendChild(o);
  });
  const saved = Trip.get();
  f.destination.value = saved.length ? saved[saved.length - 1] : 'tokeh'; // last place added on the Places page

  function check() {
    const d = DESTINATIONS.find(x => x.id === f.destination.value);
    const days = Number(f.days.value), people = Number(f.people.value), budget = Number(f.budget.value);
    const err = {};
    if (!d) err.destination = 'Choose a destination.';
    if (!Number.isInteger(days) || days < 1 || days > 30) err.days = 'Enter a whole number of days from 1 to 30.';
    if (!Number.isInteger(people) || people < 1 || people > 20) err.people = 'Enter a whole number of people from 1 to 20.';
    if (!(budget > 0) || budget > 10000) err.budget = 'Enter a daily budget above $0.';
    Object.keys(f).forEach(k => {
      const msg = showErrors ? (err[k] || '') : '';
      document.getElementById(k + 'Error').textContent = msg;
      f[k].setAttribute('aria-invalid', msg ? 'true' : 'false');
    });
    return { ok: !Object.keys(err).length, d, days, people, budget };
  }

  function update() {
    const r = check();
    if (!r.ok) return false;
    out.dest.textContent = r.d.name;
    out.days.textContent = r.days;
    out.people.textContent = r.people;
    out.daily.textContent = '$' + r.d.price;
    out.total.textContent = '$' + (r.d.price * r.days * r.people).toLocaleString();
    const diff = r.budget - r.d.price;
    budgetMsg.textContent = diff >= 0
      ? `Within budget: $${diff} left per person each day.`
      : `Over budget by $${-diff} per person each day.`;
    return true;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    showErrors = true;
    if (update()) showToast('Trip estimate updated');
    else { const bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); }
  });
  form.addEventListener('input', update);
  update();

  // Checklist (remembers ticks)
  const boxes = document.querySelectorAll('.checklist input');
  const progress = document.getElementById('progress');
  let done = [];
  try { done = JSON.parse(localStorage.getItem('saloneChecklist')) || []; } catch (e) {}
  function showProgress() { progress.textContent = `${document.querySelectorAll('.checklist input:checked').length} of ${boxes.length} done`; }
  boxes.forEach(b => {
    b.checked = done.includes(b.id);
    b.addEventListener('change', () => {
      const ticked = [...boxes].filter(x => x.checked).map(x => x.id);
      try { localStorage.setItem('saloneChecklist', JSON.stringify(ticked)); } catch (e) {}
      showProgress();
    });
  });
  showProgress();
})();
