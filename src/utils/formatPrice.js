export function formatINR(amount, options = {}) {
  if (amount === null || amount === undefined) {
    return 'Custom scope — no fixed sample fee';
  }
  const { prefix = '₹' } = options;
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${prefix}${formatted}`;
}
