"use strict"; // Treat JavaScript code as newer JavaScript


// ===================== JavaScript Data Types =====================

// Data Types define what kind of data a variable stores.

let fullname = "Akshay";
let age = 24;
let isStudent = true;

console.log(fullname);
console.log(age);
console.log(isStudent);


// ===================== Primitive Data Types =====================

// 1. Number: integer and decimal values
let price = 99.50;
console.log(price); // 99.5


// 2. String: text
let city = "Delhi";
let message = `Hello World`;
console.log(city);
console.log(message);


// 3. Boolean: true or false
let isPassed = false;
console.log(isPassed);


// 4. Undefined: variable declared but value not assigned
let marks;
console.log(marks); // undefined


// 5. Null: intentional absence of value
let selectedProduct = null;
console.log(selectedProduct); // null


// 6. BigInt: very large integers
let largeNumber = 12345678901234567890n;
console.log(largeNumber);


// 7. Symbol: unique identifiers
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 === id2); // false


// ===================== Non-Primitive Data Types =====================

// 1. Object: key-value pairs
let student = {
    name: "Akshay",
    age: 24,
    city: "Delhi"
};
console.log(student.name); // Akshay


// 2. Array: ordered collection
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Mango
// Array indexing starts from 0.


// 3. Function: reusable block of code
function greet() {
    console.log("Hello Akshay");
}
greet();


// ===================== typeof Operator =====================

// typeof is used to check the data type of a value.
console.log(typeof fullname);  // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"

console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"
console.log(typeof []);        // "object"
console.log(typeof {});        // "object"
console.log(typeof 123n);      // "bigint"

// typeof null is "object" due to historical JavaScript behavior.
// Use Array.isArray() to check whether a value is an array.
console.log(Array.isArray(fruits)); // true


// ===================== Quick Revision =====================

// Number   -> 100
// String   -> "Hello"
// Boolean  -> true
// Undefined -> let x;
// Null     -> null
// BigInt   -> 123n
// Symbol   -> Symbol("id")
// Object   -> { name: "Akshay" }
// Array    -> [10, 20, 30]
// Function -> function greet() {}


// ===================== Practice =====================

// 1. Check the type of a number
let practiceAge = 25;
console.log(typeof practiceAge); // "number"

// 2. Read an undefined variable
let x;
console.log(x); // undefined

// 3. Read an array element
let numbers = [10, 20, 30];
console.log(numbers[1]); // 20

// 4. Check the type of null
console.log(typeof null); // "object"

// 5. Symbols with the same description are not equal
let symbolA = Symbol("id");
let symbolB = Symbol("id");
console.log(symbolA === symbolB); // false
