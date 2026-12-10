(function (root) {
  function calculateSplit(amount, tipPercent, people) {
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new TypeError('金額請輸入 0 或以上的整數。');
    }
    if (!Number.isFinite(tipPercent) || tipPercent < 0 || tipPercent > 100) {
      throw new TypeError('小費比例請輸入 0 到 100 之間的數字。');
    }
    if (!Number.isSafeInteger(people) || people < 1) {
      throw new TypeError('分攤人數請輸入 1 或以上的整數。');
    }
    const tip = Math.round(amount * tipPercent / 100);
    const total = amount + tip;
    const each = Math.floor(total / people);
    const extraPeople = total % people;
    return { amount, tip, total, people, each, extraPeople, higherShare: each + 1 };
  }
  root.TipSplitter = Object.freeze({ calculateSplit });
})(globalThis);
