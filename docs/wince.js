const filters = document.querySelector('.filters');
const options = [...filters.querySelectorAll('button')];
const events = [...document.querySelectorAll('.events li')];
const status = document.getElementById('filter-status');

function showCategory(selected) {
  const category = selected.dataset.filter;
  let count = 0;
  for (const event of events) {
    event.hidden = category !== 'all' && event.dataset.type !== category;
    event.classList.toggle('first-visible', !event.hidden && count === 0);
    if (!event.hidden) count++;
  }
  for (const option of options) {
    option.setAttribute('aria-pressed', String(option === selected));
  }
  status.textContent = count === 1 ? 'Showing 1 example payment.' : 'Showing ' + count + ' example payments.';
}

for (const option of options) {
  option.addEventListener('click', () => showCategory(option));
}
filters.hidden = false;
