// const score = 400
// // console.log(score);

// const balance = new Number(100)
// // console.log(balance);

// // console.log(balance.toString().length);
// // console.log(balance.toFixed(1));

// const otherNumber = 123.8966

// // console.log(otherNumber.toPrecision(4));

// const hundreds = 1000000
// // console.log(hundreds.toLocaleString('en-IN'));

// // +++++++++++++ Maths +++++++++++++++++++++++++++++

// // console.log(Math);
// // console.log(Math.abs(-4));
// // console.log(Math.round(4.6));
// // console.log(Math.ceil(4.2));
// // console.log(Math.floor(4.9));
// // console.log(Math.min(4, 3, 6, 8));
// // console.log(Math.max(4, 3, 6, 8));

// console.log(Math.random());
// console.log((Math.random()*10) + 1);
// console.log(Math.floor(Math.random()*10) + 1);

// const min = 10
// const max = 20

// console.log(Math.floor(Math.random() * (max - min + 1)) + min)


// JavaScript Numbers
// Integer aur decimal dono values ka type "number" hota hai.

let age = 24;
let price = 99.50;
let temperature = -5;

console.log(typeof age);         // number
console.log(typeof price);       // number
console.log(typeof temperature); // number


// toFixed()
// Decimal ke baad kitne digits chahiye, yeh set karta hai.
// Yeh value ko round karta hai aur result string hota hai, number nahi.

let itemPrice = 99.5678;

console.log(itemPrice.toFixed(2));       // "99.57"
console.log(itemPrice.toFixed(1));       // "99.6"
console.log(typeof itemPrice.toFixed(2)); // string


// Number()
// Numeric string ko number mein convert karta hai.

let value = "250";
let result = Number(value);

console.log(result);        // 250
console.log(typeof result); // number


// Math Object
// Math mein common mathematical operations ke methods milte hain.

// Math.round() nearest integer deta hai.
console.log(Math.round(4.3)); // 4
console.log(Math.round(4.7)); // 5

// Math.floor() value se chhota ya barabar nearest integer deta hai.
console.log(Math.floor(4.9)); // 4
console.log(Math.floor(7.1)); // 7

// Math.ceil() value se bada ya barabar nearest integer deta hai.
console.log(Math.ceil(4.1)); // 5
console.log(Math.ceil(6.2)); // 7


// Math.random()
// 0 (inclusive) se 1 (exclusive) ke beech random decimal deta hai.
console.log(Math.random());

// 1 se 10 ke beech random integer.
let randomNumber = Math.floor(Math.random() * 10) + 1;
console.log(randomNumber);

// Kisi bhi min aur max ke beech random integer (dono included).
let min = 10;
let max = 20;
console.log(Math.floor(Math.random() * (max - min + 1)) + min);


// Math.max() aur Math.min()
// max sabse badi aur min sabse chhoti value deta hai.
console.log(Math.max(10, 50, 30)); // 50
console.log(Math.min(10, 50, 30)); // 10


// Math.abs()
// Absolute value deta hai, yaani negative sign hata deta hai.
console.log(Math.abs(-25)); // 25
console.log(Math.abs(10));  // 10


// Math.sqrt()
// Number ka square root deta hai.
console.log(Math.sqrt(64)); // 8
console.log(Math.sqrt(81)); // 9


// Practice Questions - Answers

// Q1. 45.678 ko 2 decimal places tak dikhana.
let practicePrice = 45.678;
console.log(practicePrice.toFixed(2)); // "45.68"

// Q2. 8.3 ko nearest integer par round karna.
console.log(Math.round(8.3)); // 8

// Q3. 7.9 ko neeche round karna.
console.log(Math.floor(7.9)); // 7

// Q4. 6.2 ko upar round karna.
console.log(Math.ceil(6.2)); // 7

// Q5. String ko number mein convert karke uska type dekhna.
let x = "250";
let y = Number(x);
console.log(typeof y); // number

// Q6-Q9. Largest, smallest, absolute value aur square root.
console.log(Math.max(20, 80, 45, 10)); // 80
console.log(Math.min(15, 5, 25, 10));  // 5
console.log(Math.abs(-100));           // 100
console.log(Math.sqrt(81));            // 9

// Q10. Multiple number methods ek saath.
let a = 15.678;
let b = -20;
let c = 49;

console.log(a.toFixed(2));         // "15.68"
console.log(Math.abs(b));          // 20
console.log(Math.sqrt(c));         // 7
console.log(Math.max(10, 50, 30)); // 50
