function calculateTax(amount, taxRate) {
    // BUG: Tax rate should be divided by 100
    const tax = amount * taxRate;

    return tax;
}

function calculateTotal(amount, taxRate) {
    const tax = calculateTax(amount, taxRate);

    // BUG: Total should include the tax
    return amount - tax;
}

function calculateDiscount(amount, discountPercentage) {
    // BUG: Incorrect discount calculation
    return amount * discountPercentage;
}

function calculateAverage(numbers) {
    // BUG: Empty arrays should be handled
    const total = numbers.reduce((sum, number) => sum + number);

    return total / numbers.length;
}

module.exports = {
    calculateTax,
    calculateTotal,
    calculateDiscount,
    calculateAverage
};
