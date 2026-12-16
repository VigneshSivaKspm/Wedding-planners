export function calculateDemoBudget(totalBudget, allocations) {
  const safeTotal = Number(totalBudget) || 0;
  const rows = allocations.map((item) => {
    const amount = Math.round((safeTotal * item.percentage) / 100);
    return {
      ...item,
      amount,
    };
  });
  const totalPercentage = allocations.reduce((acc, item) => acc + item.percentage, 0);
  const totalAmount = rows.reduce((acc, item) => acc + item.amount, 0);
  return {
    selectedBudget: safeTotal,
    rows,
    totalPercentage,
    totalAmount,
  };
}
