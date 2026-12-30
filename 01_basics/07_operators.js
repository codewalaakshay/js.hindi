"use strict";


// ===================== JavaScript Operators (Part 2) =====================


// ===================== Logical Operators =====================

// Logical operators conditions ko combine ya reverse karne ke liye use hote hain.
// &&  -> AND
// ||  -> OR
// !   -> NOT


// AND (&&)
// Dono conditions true honi chahiye.

console.log(10 > 5 && 20 > 15); // true
console.log(10 > 5 && 20 < 15); // false


// OR (||)
// Kam se kam ek condition true honi chahiye.

console.log(10 > 5 || 20 < 15); // true
console.log(10 < 5 || 20 < 15); // false


// NOT (!)
// NOT Boolean value ko reverse kar deta hai.

console.log(!true);  // false
console.log(!false); // true


// ===================== Increment and Decrement =====================

// Increment (++)
// Variable ki value ko 1 se badhaata hai.

let incrementValue = 5;
incrementValue++;
console.log(incrementValue); // 6


// Decrement (--)
// Variable ki value ko 1 se kam karta hai.

let decrementValue = 5;
decrementValue--;
console.log(decrementValue); // 4


// Pre-increment (++x)
// Pehle value 1 se badhti hai, phir nayi value use hoti hai.

let preIncrement = 5;
console.log(++preIncrement); // 6
console.log(preIncrement);    // 6


// Post-increment (x++)
// Pehle current value use hoti hai, phir value 1 se badhti hai.

let postIncrement = 5;
console.log(postIncrement++); // 5
console.log(postIncrement);    // 6


// Pre-decrement (--a)
// Pehle value 1 se kam hoti hai, phir nayi value use hoti hai.

let preDecrement = 5;
console.log(--preDecrement); // 4


// Post-decrement (b--)
// Pehle current value use hoti hai, phir value 1 se kam hoti hai.

let postDecrement = 5;
console.log(postDecrement--); // 5
console.log(postDecrement);    // 4


// ===================== Ternary Operator (? :) =====================

// Ternary operator if-else ka chhota roop hai.
// Syntax: condition ? valueIfTrue : valueIfFalse

let age = 20;
let result = age >= 18 ? "Adult" : "Minor";

console.log(result); // Adult

// Age 18 ya usse zyada ho to "Adult", warna "Minor" milega.


// ===================== Operator Precedence =====================

// Operator precedence decide karta hai ki expression mein kaunsa operation pehle chalega.
// Multiplication aur division, addition aur subtraction se pehle execute hote hain.

console.log(10 + 5 * 2); // 20

// 5 * 2 = 10
// 10 + 10 = 20


// Parentheses () operation ki priority badal dete hain.

console.log((10 + 5) * 2); // 30

// 10 + 5 = 15
// 15 * 2 = 30


// ===================== Important Points =====================

// - && tabhi true deta hai jab dono conditions true hon.
// - || tabhi true deta hai jab kam se kam ek condition true ho.
// - ! true ko false aur false ko true bana deta hai.
// - ++ variable ki value 1 se badhaata hai.
// - -- variable ki value 1 se kam karta hai.
// - Pre-increment/decrement value change karne ke baad use hota hai.
// - Post-increment/decrement value pehle use hoti hai, phir change hoti hai.
// - Ternary operator condition ke hisaab se ek value return karta hai.
// - () kisi bhi expression ki priority badal sakte hain.


// ===================== Practice Questions - Answers =====================

// Q1. Logical AND
console.log(10 > 5 && 20 < 15); // false


// Q2. Logical OR
console.log(10 > 5 || 20 < 15); // true


// Q3. Post-increment
let practicePostIncrement = 5;
console.log(practicePostIncrement++); // 5
console.log(practicePostIncrement);    // 6


// Q4. Pre-increment
let practicePreIncrement = 5;
console.log(++practicePreIncrement); // 6


// Q5. Ternary Operator
let practiceAge = 16;
let practiceResult = practiceAge >= 18 ? "Adult" : "Minor";
console.log(practiceResult); // Minor


// Q6. Operator Precedence
console.log(10 + 5 * 2); // 20


// Q7. Post-decrement
let practicePostDecrement = 10;
console.log(practicePostDecrement--); // 10
console.log(practicePostDecrement);    // 9


// Q8. Combined Operators
let practiceA = 10;
let practiceB = 5;

console.log(practiceA > practiceB && practiceB < 10); // true
console.log(practiceA + practiceB * 2);               // 20