
function notify(message) {
  const screen = event?.currentTarget?.closest('.screen');
  const el = screen?.querySelector('.toast') || document.querySelector('.toast');

  document.querySelectorAll('.toast').forEach(t => {
    t.classList.remove('show');
  });

  el.textContent = message;
  el.classList.add('show');

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    el.classList.remove('show');
  }, 2100);
}

function choose(btn) {
  const group = btn.parentElement;

  group.querySelectorAll('button').forEach(x => {
    x.classList.remove('selected');
  });

  btn.classList.add('selected');
}

function toggleFav() {
  const button = document.getElementById('fav');

  button.textContent = button.textContent === '♡' ? '♥' : '♡';

  button.style.color = button.textContent === '♥'
    ? '#c8f169'
    : 'white';
}

let activeFilter = 'All';

function setFilter(type, btn) {
  activeFilter = type;

  document.querySelectorAll('.chip').forEach(x => {
    x.classList.remove('active');
  });

  btn.classList.add('active');

  filterCars();
}

function filterCars() {
  const search = document.getElementById('search');
  const query = search.value.toLowerCase();

  document.querySelectorAll('.car-card').forEach(card => {
    const matchesType =
      activeFilter === 'All' ||
      card.dataset.type === activeFilter;

    const matchesText =
      card.dataset.name.toLowerCase().includes(query);

    card.style.display =
      matchesType && matchesText ? 'flex' : 'none';
  });
}
