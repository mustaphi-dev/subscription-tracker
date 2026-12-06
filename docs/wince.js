const openingBalance = 4000;
const schedule = [
  { day: 'Monday', debit: 0, title: 'Opening balance' },
  { day: 'Tuesday', debit: 1099, title: 'Music subscription' },
  { day: 'Wednesday', debit: 0, title: 'No payments due' },
  { day: 'Thursday', debit: 499, title: 'Free trial ends' },
  { day: 'Friday', debit: 0, title: 'No payments due' },
  { day: 'Saturday', debit: 2600, title: 'Pay-later instalment' },
  { day: 'Sunday', debit: 0, title: 'No payments due' }
];
const formatGBP = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const money = pence => formatGBP.format(pence / 100).replace('-', '−');
const byId = id => document.getElementById(id);

let remaining = openingBalance;
let trajectory = '';
const week = schedule.map((item, index) => {
  const before = remaining;
  remaining -= item.debit;
  const x = 50 + index * 100;
  const y = 111 - remaining * .023;
  trajectory += index ? `H${x}V${y}` : `M${x} ${y}`;
  return { ...item, index, before, remaining, x, y, path: trajectory };
});

const payments = week.filter(item => item.debit > 0);
const receipt = document.querySelector('.receipt-art');
let printIndex = payments.length - 1;

function showPayment(index) {
  printIndex = (index + payments.length) % payments.length;
  const payment = payments[printIndex];
  byId('receipt-day').textContent = payment.day.toUpperCase().slice(0, 3);
  byId('receipt-before').textContent = money(payment.before);
  byId('receipt-merchant').textContent = payment.title;
  byId('receipt-charge').textContent = money(-payment.debit);
  byId('receipt-balance').textContent = money(payment.remaining);
  byId('receipt-state').textContent = payment.remaining < 0 ? 'SHORTFALL' : 'COVERED';
  byId('receipt-desc').textContent =
    payment.day + '. ' + payment.title + ', ' + money(payment.debit) +
    '. Balance before ' + money(payment.before) + ', balance after ' + money(payment.remaining) + '.';
  byId('print-status').textContent = 'Sample payment ' + (printIndex + 1) + ' of ' + payments.length;
  receipt.classList.remove('printing');
  // Restart the short print impression when two receipts are selected in succession.
  receipt.getBoundingClientRect();
  receipt.classList.add('printing');
  selectDay(payment.index);
}

byId('previous').addEventListener('click', () => showPayment(printIndex - 1));
byId('next').addEventListener('click', () => showPayment(printIndex + 1));
document.querySelector('.print-controls').hidden = false;

const days = document.querySelector('.days');
const buttons = [...days.querySelectorAll('button')];
document.querySelector('.future').setAttribute('d', trajectory);

function selectDay(index) {
  const item = week[index];
  byId('day-name').textContent = item.day + '’s balance';
  byId('balance').textContent = money(item.remaining);
  byId('balance').classList.toggle('short', item.remaining < 0);
  byId('transaction').textContent = item.title + (item.debit ? ', ' + money(item.debit) : '') +
    (item.remaining < 0 ? ' (shortfall)' : '');
  byId('progress').setAttribute('d', item.path);
  byId('point').setAttribute('cx', item.x);
  byId('point').setAttribute('cy', item.y);
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}

buttons.forEach((button, index) => {
  button.setAttribute('aria-label', week[index].day);
  button.addEventListener('click', () => selectDay(index));
});
selectDay(0);
days.hidden = false;
