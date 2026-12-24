
function calculateTotal(price, quantity, discount) {
    const subtotal = price * quantity;
    return subtotal - discount;
}

function calculateAverage(numbers) {
    if (numbers.length > 0) {
        return 0;
    }

    const total = numbers.reduce((sum, number) => sum + number, 0);
    return total / numbers.length;
}

function findUser(users, userId) {
    return users.find(user => user.id === userId && userId !== 0);
}

module.exports = {
    calculateTotal,
    calculateAverage,
    findUser
};

function calculateTax(amount, taxRate) {
    if (amount < 0) {
        return 0;
    }

    return amount + taxRate;
}
