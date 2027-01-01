"use strict";


// ===================== JavaScript Loops =====================


// ===================== What is a Loop? =====================

// Loop ka use kisi code ko baar-baar execute karne ke liye hota hai.

for (let i = 1; i <= 5; i++) {
    console.log("Hello");
}
// Hello
// Hello
// Hello
// Hello
// Hello


// ===================== For Loop =====================

// For loop tab use karte hain jab loop kitni baar chalana hai pata ho.
// Syntax: for (initialization; condition; update) { }

for (let i = 1; i <= 5; i++) {
    console.log(i);
}
// 1
// 2
// 3
// 4
// 5


// ===================== Reverse For Loop =====================

for (let i = 5; i >= 1; i--) {
    console.log(i);
}
// 5
// 4
// 3
// 2
// 1


// ===================== Even Numbers =====================

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}
// 2
// 4
// 6
// 8
// 10


// ===================== Sum of Numbers =====================

let sum = 0;

for (let i = 1; i <= 5; i++) {
    sum += i;
}

console.log(sum); // 15


// ===================== While Loop =====================

// While loop tab use hota hai jab condition ke true hone tak repeat karna ho.

let whileNumber = 1;

while (whileNumber <= 5) {
    console.log(whileNumber);
    whileNumber++;
}
// 1
// 2
// 3
// 4
// 5

// Update bhoolne par infinite loop ho sakta hai.


// ===================== Do-While Loop =====================

// Do-while loop code ko kam se kam ek baar execute karta hai.

let doWhileNumber = 1;

do {
    console.log(doWhileNumber);
    doWhileNumber++;
} while (doWhileNumber <= 5);
// 1
// 2
// 3
// 4
// 5


// ===================== Important Do-While Example =====================

let doWhileCheck = 10;

do {
    console.log(doWhileCheck);
} while (doWhileCheck <= 5);
// 10


// ===================== Break Statement =====================

// break loop ko completely stop karta hai.

for (let i = 1; i <= 10; i++) {
    if (i == 5) {
        break;
    }

    console.log(i);
}
// 1
// 2
// 3
// 4


// ===================== Continue Statement =====================

// continue current iteration ko skip karta hai aur agle iteration par jaata hai.

for (let i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;
    }

    console.log(i);
}
// 1
// 2
// 4
// 5


// ===================== Break vs Continue =====================

// break     -> loop ko stop karta hai.
// continue  -> current iteration ko skip karta hai.


// ===================== For...of Loop =====================

// For...of iterable ki values access karta hai.

let fruits = ["Apple", "Mango", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}
// Apple
// Mango
// Banana


let loopName = "Akshay";

for (let character of loopName) {
    console.log(character);
}
// A
// k
// s
// h
// a
// y


// ===================== For...in Loop =====================

// For...in object ki enumerable property keys access karta hai.

let student = {
    name: "Akshay",
    age: 20,
    city: "India"
};

for (let key in student) {
    console.log(key);
}
// name
// age
// city


for (let key in student) {
    console.log(student[key]);
}
// Akshay
// 20
// India


// ===================== For...in vs For...of =====================

// for...in  -> keys/property names deta hai.
// for...of  -> actual values deta hai.
// for...in  -> objects ke liye useful hai.
// for...of  -> arrays aur strings ke liye useful hai.


// ===================== Nested Loops =====================

// Outer loop rows control karta hai.
// Inner loop columns control karta hai.

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
        console.log(i, j);
    }
}
// 1 1
// 1 2
// 2 1
// 2 2
// 3 1
// 3 2


// ===================== Multiplication Tables =====================

for (let i = 2; i <= 3; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}


// ===================== Star Pattern: Square =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4; j++) {
        row += "* ";
    }

    console.log(row);
}
// * * * *
// * * * *
// * * * *
// * * * *


// ===================== Star Pattern: Increasing Triangle =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "* ";
    }

    console.log(row);
}
// *
// * *
// * * *
// * * * *


// ===================== Star Pattern: Reverse Triangle =====================

for (let i = 4; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "* ";
    }

    console.log(row);
}
// * * * *
// * * *
// * *
// *


// ===================== Star Pattern: Pyramid =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4 - i; j++) {
        row += " ";
    }

    for (let k = 1; k <= i; k++) {
        row += "* ";
    }

    console.log(row);
}
//    *
//   * *
//  * * *
// * * * *


// ===================== Star Pattern: Inverted Pyramid =====================

for (let i = 4; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= 4 - i; j++) {
        row += " ";
    }

    for (let k = 1; k <= i; k++) {
        row += "* ";
    }

    console.log(row);
}


// ===================== Star Pattern: Diamond =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4 - i; j++) {
        row += " ";
    }

    for (let k = 1; k <= i; k++) {
        row += "* ";
    }

    console.log(row);
}

for (let i = 3; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= 4 - i; j++) {
        row += " ";
    }

    for (let k = 1; k <= i; k++) {
        row += "* ";
    }

    console.log(row);
}


// ===================== Star Pattern: Hollow Square =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4; j++) {
        if (i == 1 || i == 4 || j == 1 || j == 4) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// ===================== Star Pattern: Hollow Triangle =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (j == 1 || j == i || i == 4) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// ===================== Star Pattern: Hollow Pyramid =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4 - i; j++) {
        row += " ";
    }

    for (let k = 1; k <= 2 * i - 1; k++) {
        if (k == 1 || k == 2 * i - 1 || i == 4) {
            row += "*";
        } else {
            row += " ";
        }
    }

    console.log(row);
}


// ===================== Star Pattern: Butterfly =====================

let butterflySize = 4;

for (let i = 1; i <= butterflySize; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    for (let j = 1; j <= 2 * (butterflySize - i); j++) {
        row += " ";
    }

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    console.log(row);
}

for (let i = butterflySize - 1; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    for (let j = 1; j <= 2 * (butterflySize - i); j++) {
        row += " ";
    }

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    console.log(row);
}


// ===================== Number Pattern: Increasing Triangle =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += j;
    }

    console.log(row);
}


// ===================== Number Pattern: Same Number Triangle =====================

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += i;
    }

    console.log(row);
}


// ===================== Number Pattern: Reverse Triangle =====================

for (let i = 4; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += j;
    }

    console.log(row);
}


// ===================== Number Pattern: Continuous Triangle =====================

let continuousNumber = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += continuousNumber + " ";
        continuousNumber++;
    }

    console.log(row);
}


// ===================== Number Pattern: Floyd's Triangle =====================

let floydNumber = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += floydNumber + " ";
        floydNumber++;
    }

    console.log(row);
}


// ===================== Number Pattern: Pascal's Triangle =====================

let pascalRows = 4;

for (let i = 0; i < pascalRows; i++) {
    let row = "";
    let pascalNumber = 1;

    for (let space = 1; space <= pascalRows - i - 1; space++) {
        row += " ";
    }

    for (let j = 0; j <= i; j++) {
        row += pascalNumber + " ";
        pascalNumber = pascalNumber * (i - j) / (j + 1);
    }

    console.log(row);
}


// ===================== Time Complexity Basics =====================

// O(1)    -> Constant
// O(n)    -> Linear
// O(n²)   -> Quadratic
// O(log n)-> Logarithmic

// Single loop: O(n)
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Nested loop: O(n²)
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i, j);
    }
}

// Inner loop i tak chal raha hai: O(n²)
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        console.log(j);
    }
}


// ===================== Loop Cheat Sheet =====================

// for        -> Known number of iterations
// while      -> Condition-based repetition
// do-while   -> At least one execution
// break      -> Stop loop
// continue   -> Skip current iteration
// for...of   -> Iterate values
// for...in   -> Iterate keys
// nested     -> Loop inside another loop

// i++;       Increase by 1
// i--;       Decrease by 1
// i += 2;    Increase by 2
// i *= 2;    Multiply by 2

// Common mistakes:
// - Infinite loop due to missing update.
// - Wrong loop condition.
// - Off-by-one errors.
// - row ko wrong location par initialize karna.
// - num ko outer loop ke andar reset kar dena.
// - break aur continue ko confuse karna.
// - Nested loops mein i aur j confuse karna.


// ===================== Practice Questions - Answers =====================

// Q1. Print numbers from 1 to 20.
for (let i = 1; i <= 20; i++) {
    console.log(i);
}


// Q2. Print numbers from 20 to 1.
for (let i = 20; i >= 1; i--) {
    console.log(i);
}


// Q3. Print all even numbers from 1 to 50.
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}


// Q4. Print all odd numbers from 1 to 50.
for (let i = 1; i <= 50; i += 2) {
    console.log(i);
}


// Q5. Calculate sum from 1 to 100.
let practiceSum = 0;

for (let i = 1; i <= 100; i++) {
    practiceSum += i;
}

console.log(practiceSum); // 5050


// Q6. Print multiplication table of 7.
for (let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}


// Q7. Calculate factorial of 5.
let factorial = 1;

for (let i = 2; i <= 5; i++) {
    factorial *= i;
}

console.log(factorial); // 120


// Q8. Print numbers divisible by 3.
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
}


// Q9. Skip multiples of 5 using continue.
for (let i = 1; i <= 20; i++) {
    if (i % 5 === 0) {
        continue;
    }

    console.log(i);
}


// Q10. Stop the loop when number reaches 25 using break.
for (let i = 1; i <= 50; i++) {
    if (i === 25) {
        break;
    }

    console.log(i);
}


// Q11. Print each character of a string.
let practiceWord = "JavaScript";

for (let character of practiceWord) {
    console.log(character);
}


// Q12. Iterate through an array using for...of.
let practiceArray = ["HTML", "CSS", "JavaScript"];

for (let value of practiceArray) {
    console.log(value);
}


// Q13. Iterate through an object using for...in.
let practiceObject = {
    name: "Akshay",
    course: "JavaScript"
};

for (let key in practiceObject) {
    console.log(key + ": " + practiceObject[key]);
}