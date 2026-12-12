const periods = document.querySelector('.billing fieldset');
const message = document.querySelector('.billing [role="status"]');
const yen = new Intl.NumberFormat('ja-JP');
const monthlyDiscount = { 1: 0, 3: 500, 6: 1000, 12: 2000 };

const prices = Array.from(document.querySelectorAll('[data-term-price]'), price => {
  const amount = price.querySelector('b');
  const monthlyRate = Number(amount.textContent.replaceAll(',', ''));
  const invoice = document.createElement('small');
  price.after(invoice);
  return { amount, monthlyRate, invoice };
});

function showPeriod() {
  const months = Number(periods.querySelector(':checked').value);
  const discount = monthlyDiscount[months];
  for (const { amount, monthlyRate, invoice } of prices) {
    const rate = monthlyRate - discount;
    amount.textContent = yen.format(rate);
    invoice.textContent = months === 1 ? '月払い' : '一括 ' + yen.format(rate * months) + '円';
  }
  message.textContent = months === 1
    ? '学割と定期割引は併用できます。'
    : '定期は月額換算で' + yen.format(discount) + '円お得です。';
}

periods.addEventListener('change', showPeriod);
window.addEventListener('pageshow', showPeriod);
showPeriod();
periods.hidden = false;
