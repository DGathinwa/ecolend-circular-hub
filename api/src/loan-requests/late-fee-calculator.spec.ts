import { calculateLateFee } from './late-fee-calculator';

describe('calculateLateFee', () => {
  it('returns 0 when returned on or before due date', () => {
    expect(calculateLateFee(new Date('2026-05-10'), new Date('2026-05-10'))).toBe(0);
    expect(calculateLateFee(new Date('2026-05-10'), new Date('2026-05-08'))).toBe(0);
  });

  it('charges $10 per overdue day by default', () => {
    expect(calculateLateFee(new Date('2026-05-10'), new Date('2026-05-14'))).toBe(40);
  });
});