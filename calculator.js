// Write a function for each operation listed above using the Math module.
function absoluteValue(num) {
    return Math.abs(num);
}

function powerCalc(base, exponent) {
    return Math.pow(base, exponent);
}

function squareRoot(num) {
    return Math.sqrt(num);
}

function maxAndMin(...nums) {
    return {
        max: Math.max(...nums),
        min: Math.min(...nums)
    };
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function customRound(num, decimalPlaces) {
    return Math.round(num * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);
}

// Test each function
console.log(absoluteValue(-40.63));
console.log(powerCalc(40, 3));
console.log(squareRoot(2));
console.log(maxAndMin(5, 75, -12, 0.40, 63));
console.log(randomNumber(1, 50));
console.log(customRound(23.67891, 2));