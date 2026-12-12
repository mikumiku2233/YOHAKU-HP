const periods = document.querySelector('.billing fieldset');
const message = document.querySelector('.billing [role="status"]');
const comparison = document.querySelector('.comparison tbody');
const yen = new Intl.NumberFormat('ja-JP');

function readAmount(cell) {
  return Number(cell.textContent.replace(/[,円]/g, ''));
}

// The two term tables supply the totals. The monthly-only plan stays visible.
const plans = Array.from(document.querySelectorAll('.term-tables table'), (table, index) => {
  const prices = comparison.rows[index].querySelectorAll('.price');
  return Array.from(prices, (price, column) => {
    const amount = price.querySelector('b');
    const totals = { 1: readAmount(amount) };
    for (const row of table.tBodies[0].rows) {
      totals[row.dataset.months] = readAmount(row.cells[column + 1]);
    }
    const invoice = document.createElement('small');
    price.after(invoice);
    return { amount, invoice, totals };
  });
});

function showPeriod() {
  const months = Number(periods.querySelector(':checked').value);
  for (const plan of plans) {
    for (const { amount, invoice, totals } of plan) {
      amount.textContent = yen.format(totals[months] / months);
      invoice.textContent = months === 1 ? '月払い' : '一括 ' + yen.format(totals[months]) + '円';
    }
  }
  const { totals } = plans[0][0];
  const discount = totals[1] - totals[months] / months;
  message.textContent = months === 1
    ? '学割と定期割引は併用できます。'
    : '定期は月額換算で' + yen.format(discount) + '円お得です。';
}

periods.addEventListener('change', showPeriod);
window.addEventListener('pageshow', showPeriod);
showPeriod();
periods.hidden = false;
