function calculateNumbers(var1, var2) {
    const sum = var1 + var2;
    const difference = var1 - var2;
    const product = var1 * var2;
    const quotient = var2 !== 0 ? var1 / var2 : 'undefined (division by zero)';
    
    return {
        sum,
        difference,
        product,
        quotient
    };
}

// Example usage:
const results = calculateNumbers(10, 5);
console.log(results);