
let num = 7;
let isPrime = true;

// Conditional statement
if (num <= 1) {
    isPrime = false;
}
else {
    // Loop
    for (let i = 2; i <= Math.sqrt(num); i++) {

        // Modulus operator
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

// Conditional operator
let result = isPrime ? "Prime Number" : "Not a Prime Number";

console.log(num + " is " + result);



let num01 = 5;

// Loop
for (let i = 1; i <= 10; i++) {

    // Multiplication operator
    let result = num01 * i;

    console.log(num01 + " x " + i + " = " + result);
}
