const name = "Akshay"
const repoCount = 50


// console.log(`Hello my name is ${fullnamename} and my repo count is ${repoCount}`);

// const gameName = new String('Akshay')

console.log(name[0]);
// console.log(gameName.__proto__);

// // console.log(gameName.length);
// // console.log(gameName.toUpperCase());

// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('t'));

// const newString = gameName.substring(0, 4)
// console.log(newString);

// const anotherString = gameName.slice(-8, 4)
// console.log(anotherString);

// const newStringOne = "   hitesh    "
// console.log(newStringOne);
// console.log(newStringOne.trim());

// const url = "https://hitesh.com/hitesh%20choudhary"

// console.log(url.replace('%20', '-'))

// console.log(url.includes('sundar'))

// console.log(gameName.split('-'));


"use strict";


// ===================== JavaScript Strings =====================

// String ka use text store karne ke liye hota hai.
// JavaScript mein strings ko 3 tarikon se likh sakte hain:

let fullname = "Akshay"; // Double quotes
let city = 'Vadodara'; // Single quotes
let message = `Hello`; // Backticks (template literal)

console.log(fullname);
console.log(city);
console.log(message);


// ===================== String Length =====================

// length string ke total characters batata hai.
// Spaces bhi character ke roop mein count hote hain.

let fullName = "Akshay Kumar";
console.log(fullName.length); // 12


// ===================== Access Characters =====================

// String indexing 0 se start hoti hai.

let word = "Akshay";
console.log(word[0]); // A
console.log(word[1]); // k
console.log(word[2]); // s
console.log(word.charAt(3)); // h


// ===================== Uppercase and Lowercase =====================

let userName = "Akshay";
console.log(userName.toUpperCase()); // AKSHAY
console.log(userName.toLowerCase()); // akshay


// ===================== trim() =====================

// trim() string ke start aur end ke extra spaces hataata hai.
// Beech ke spaces par iska asar nahi hota.

let textWithSpaces = "  Hello World  ";
console.log(textWithSpaces.trim()); // Hello World


// ===================== includes() and indexOf() =====================

let sentence = "I love JavaScript";

// includes() batata hai ki diya gaya text maujood hai ya nahi.
console.log(sentence.includes("love")); // true
console.log(sentence.includes("Python")); // false

// indexOf() pehli matching position deta hai.
// Text na mile to -1 return hota hai.
console.log(sentence.indexOf("love")); // 2
console.log(sentence.indexOf("Python")); // -1


// ===================== slice() =====================

// slice(start, end) string ka ek hissa nikaalta hai.
// end index result mein include nahi hota.

let language = "JavaScript";
console.log(language.slice(0, 4)); // Java
console.log(language.slice(4, 10)); // Script
console.log(language.slice(-6)); // Script


// ===================== replace() =====================

// replace() pehli matching value ko nayi value se replace karta hai.

let url = "https://example.com/my%20page";
console.log(url.replace("%20", "-")); // https://example.com/my-page


// ===================== String Concatenation =====================

// Do ya zyada strings ko + se jodna concatenation kehlata hai.

let firstName = "Akshay";
let lastName = "Kumar";
let joinedName = firstName + " " + lastName;

console.log(joinedName); // Akshay Kumar


// ===================== Template Literals =====================

// Template literals backticks (`) ka use karte hain.
// ${} ke andar variable ya expression likh sakte hain.

let personName = "Akshay";
let age = 24;
console.log(`My name is ${personName} and I am ${age} years old.`);
// My name is Akshay and I am 24 years old.


// ===================== String Immutability =====================

// Immutable ka matlab: original string ko directly modify nahi kar sakte.
// Strict mode mein index se character badalne ki koshish TypeError deti hai.

let greeting = "Hello";
// greeting[0] = "Y"; // TypeError: strings ke characters assign nahi kar sakte
console.log(greeting); // Hello

// Variable ko ek nayi string assign kar sakte hain.
greeting = "Yello";
console.log(greeting); // Yello

// Concatenation ek nayi string banata hai, phir variable ko assign karta hai.
let welcome = "Hello";
welcome = welcome + " World";
console.log(welcome); // Hello World


// ===================== Mutable vs Immutable =====================

// Mutable   -> value ko directly modify kar sakte hain (jaise Arrays)
// Immutable -> original value directly modify nahi hoti (jaise Strings)

let colors = ["Red", "Blue"];
colors[0] = "Green";
console.log(colors); // ["Green", "Blue"]


// ===================== Important Points =====================

// - Strings text store karte hain aur immutable hote hain.
// - String indexing 0 se shuru hoti hai.
// - length spaces ko bhi count karta hai.
// - slice(start, end) mein end index include nahi hota.
// - Strings ko badalne ke bajay nayi string assign kar sakte hain.
// - Arrays mutable hote hain, strings immutable hoti hain.


// ===================== Practice Questions =====================

// Q1. String ki length print karo.
let practiceName = "JavaScript";
console.log(practiceName.length); // 10

// Q2. Index 6 par kaunsa character hai?
let practiceText = "Hello World";
console.log(practiceText[6]); // W

// Q3. "JavaScript" se "Script" nikaalo.
let practiceWord = "JavaScript";
console.log(practiceWord.slice(4, 10)); // Script

// Q4. String ke character ko index se badalne ki koshish karo.
// Strict mode mein yeh TypeError dega, isliye line comment rakhi hai.
let immutableText = "Hello";
// immutableText[0] = "Y";
console.log(immutableText); // Hello

// Q5. Do strings concatenate karke result print karo.
let practiceGreeting = "Hello";
practiceGreeting = practiceGreeting + " World";
console.log(practiceGreeting); // Hello World
