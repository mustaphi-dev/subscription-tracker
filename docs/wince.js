const scenes = {
  renewals: {
    alt: 'A polished chrome loop on a violet stage',
    caption: 'See recurring charges before they renew.'
  },
  trials: {
    alt: 'A glass hourglass filled with violet sand',
    caption: 'Catch a free trial before it starts charging.'
  },
  shortfalls: {
    alt: 'A dark metal balance dial with a violet needle',
    caption: 'Check whether your balance will cover what’s due.'
  }
};

const gallery = document.querySelector('.gallery');
const sculpture = document.querySelector('#sculpture-image');
const caption = document.querySelector('#sculpture-caption');
gallery.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const key = button.dataset.scene;
  sculpture.src = 'assets/' + key + '.jpg';
  sculpture.alt = scenes[key].alt;
  caption.textContent = scenes[key].caption;
  for (const option of gallery.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
});
gallery.hidden = false;

const openingPence = 4000;
const week = [
  { day: 'Monday', label: 'Opening balance', debit: 0 },
  { day: 'Tuesday', label: 'Music subscription', debit: 1099 },
  { day: 'Wednesday', label: 'No payments due', debit: 0 },
  { day: 'Thursday', label: 'Free trial ends', debit: 499 },
  { day: 'Friday', label: 'No payments due', debit: 0 },
  { day: 'Saturday', label: 'Pay-later instalment', debit: 2600 },
  { day: 'Sunday', label: 'No payments due', debit: 0 }
];
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
let balance = openingPence;
let path = '';
const points = week.map((entry, index) => {
  balance -= entry.debit;
  const x = (index + 0.5) * 600 / week.length;
  const y = 90 - balance * 0.02;
  path += index === 0 ? `M${x} ${y}` : `H${x}V${y}`;
  return { balance, x, y, path };
});
document.querySelector('.line-base').setAttribute('d', path);

const controls = document.querySelector('.days');
const buttons = Array.from(controls.querySelectorAll('button'));
const amount = document.querySelector('#balance');
const transaction = document.querySelector('#transaction');
const point = document.querySelector('#point');
const progress = document.querySelector('#progress');

function selectDay(index) {
  const entry = week[index];
  const selected = points[index];
  amount.textContent = money.format(selected.balance / 100);
  amount.classList.toggle('short', selected.balance < 0);
  const charge = entry.debit ? ' of ' + money.format(entry.debit / 100) : '';
  const shortfall = selected.balance < 0 ? ' (shortfall)' : '';
  transaction.textContent = entry.day + ', ' + entry.label.toLowerCase() + charge + shortfall;
  progress.setAttribute('d', selected.path);
  point.setAttribute('cx', selected.x);
  point.setAttribute('cy', selected.y);
  buttons.forEach((button, day) => {
    button.setAttribute('aria-pressed', String(day === index));
  });
}
buttons.forEach((button, index) => {
  button.setAttribute('aria-label', week[index].day);
  button.addEventListener('click', () => selectDay(index));
});
selectDay(0);
controls.hidden = false;
