"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateLateFee = calculateLateFee;
function calculateLateFee(dueDate, returnDate, dailyRate = 10) {
    const daysLate = Math.max(0, Math.ceil((returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)));
    return daysLate * dailyRate;
}
//# sourceMappingURL=late-fee-calculator.js.map