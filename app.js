const form = document.querySelector('#split-form');
const result = document.querySelector('#result');
const money = value => new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(value);

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const amount = Number(document.querySelector('#amount').value);
    const tipPercent = Number(document.querySelector('#tip').value);
    const people = Number(document.querySelector('#people').value);
    const split = TipSplitter.calculateSplit(amount, tipPercent, people);
    const share = split.extraPeople === 0
      ? `每人 ${money(split.each)}`
      : `${split.extraPeople} 人各付 ${money(split.higherShare)}，其餘 ${people - split.extraPeople} 人各付 ${money(split.each)}`;
    result.innerHTML = `<h2>分攤結果</h2><p>小費：${money(split.tip)}　總金額：${money(split.total)}</p><p class="share">${share}</p><p class="note">已將零頭平均分配，合計會剛好等於總金額。</p>`;
  } catch (error) {
    result.innerHTML = `<p class="error" role="alert">${error.message}</p>`;
  }
});
