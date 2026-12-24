
function calculateTotal(price, quantity, discount) {
    const subtotal = price * quantity;
    const discountAmount = subtotal * discount;
    return subtotal - discountAmount;
}

function calculateAverage(numbers) {
    const total = numbers.reduce((sum, number) => sum + number, 0);
    return total / numbers.length;
}

function findUser(users, userId) {
    return users.find(user => user.id === userId);
}

module.exports = {
    calculateTotal,
    calculateAverage,
    findUser
};
