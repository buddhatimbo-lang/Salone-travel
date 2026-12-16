// PAGE 2 - Destinations: category filter + add to trip
(function () {
  const grid = document.getElementById('cards');
  const chips = document.querySelectorAll('.chip');
  const bar = document.getElementById('tripBar');
  const labels = { beach: 'Beach', nature: 'Nature', culture: 'Culture' };
  let current = new URLSearchParams(location.search).get('filter') || 'beach';
  if (!['all', 'beach', 'nature', 'culture'].includes(current)) current = 'beach';

  function render() {
    grid.innerHTML = '';
    DESTINATIONS.filter(d => current === 'all' || d.category === current).forEach(d => {
      const added = Trip.has(d.id);
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML =
        `<img src="${d.img}" alt="${d.alt}" loading="lazy">` +
        `<div class="card-body"><h3>${d.name}</h3>` +
        `<span class="tag">${labels[d.category]}</span>` +
        `<div class="card-foot"><span class="price">from $${d.price} / day</span>` +
        `<button class="btn btn-small${added ? ' added' : ''}" data-id="${d.id}" aria-pressed="${added}">${added ? 'Added ✓' : 'Add to trip'}</button></div></div>`;
      grid.appendChild(card);
    });
    chips.forEach(c => {
      const on = c.dataset.filter === current;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on);
    });
    const n = Trip.get().length;
    bar.innerHTML = n
      ? `Places in your trip: <strong>${n}</strong>. <a href="plan.html">Plan your trip</a>`
      : 'Nothing added yet. Tap "Add to trip" on a place you like.';
  }

  chips.forEach(c => c.addEventListener('click', () => { current = c.dataset.filter; render(); }));

  grid.addEventListener('click', e => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    const d = DESTINATIONS.find(x => x.id === b.dataset.id);
    const added = Trip.toggle(d.id);
    showToast(added ? `${d.name} added to your trip` : `${d.name} removed from your trip`);
    render();
  });

  render();
})();
