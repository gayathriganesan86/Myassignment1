function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
let number = 1;
console.log("The number is " + checkEvenOdd(number));

number = 6;
console.log("The number  is " + checkEvenOdd(number));
