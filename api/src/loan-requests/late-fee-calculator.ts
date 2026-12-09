// api/src/loan-requests/late-fee-calculator.ts
export function calculateLateFee(
  dueDate: Date,
  returnDate: Date,
  dailyRate = 10,
): number {
  const daysLate = Math.max(
    0,
    Math.ceil((returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)),
  );
  return daysLate * dailyRate;
}