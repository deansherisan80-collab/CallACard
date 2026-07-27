const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const compactFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatMoney(amount: number): string {
  return moneyFmt.format(amount);
}

export function formatChip(amount: number): string {
  if (amount >= 1000) return `${Math.round(amount / 1000)}k`;
  return String(amount);
}

export function formatCompactMoney(amount: number): string {
  return compactFmt.format(amount);
}
