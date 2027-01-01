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


// ===================== JavaScript Strings: Remaining Methods =====================

// 1. concat() - Do ya zyada strings ko join karta hai.
let remainingFirstName = "Akshay";
let remainingLastName = "Kumar";
console.log(remainingFirstName.concat(" ", remainingLastName)); // Akshay Kumar


// 2. substring() - Start aur end indexes ke beech ka hissa nikaalta hai.
let remainingLanguage = "JavaScript";
console.log(remainingLanguage.substring(0, 4)); // Java
console.log(remainingLanguage.substring(4, 10)); // Script
// Note: Negative indexes ko substring() 0 treat karta hai.


// 3. replaceAll() - Saare matching values ko replace karta hai.
let remainingFruits = "Java Java Java";
console.log(remainingFruits.replaceAll("Java", "Python")); // Python Python Python


// 4. startsWith() - Check karta hai ki string specific text se start hoti hai ya nahi.
let remainingText = "JavaScript";
console.log(remainingText.startsWith("Java")); // true
console.log(remainingText.startsWith("Script")); // false


// 5. endsWith() - Check karta hai ki string specific text par end hoti hai ya nahi.
console.log(remainingText.endsWith("Script")); // true
console.log(remainingText.endsWith("Java")); // false


// 6. split() - String ko diye gaye separator ke basis par array mein todta hai.
let fruitsList = "Apple,Banana,Mango";
console.log(fruitsList.split(",")); // ["Apple", "Banana", "Mango"]


// 7. repeat() - String ko specified number of times repeat karta hai.
let repeatText = "Hello ";
console.log(repeatText.repeat(3)); // Hello Hello Hello


// 8. padStart() - Target length tak characters beginning mein add karta hai.
let paddedNumber = "5";
console.log(paddedNumber.padStart(3, "0")); // 005


// 9. padEnd() - Target length tak characters end mein add karta hai.
console.log(paddedNumber.padEnd(3, "0")); // 500


// ===================== Important Differences =====================

// slice() -> Negative indexes support karta hai.
// substring() -> Negative values ko 0 treat karta hai.
// replace() -> Default mein sirf first match replace karta hai.
// replaceAll() -> Saare matching values replace karta hai.
// split() -> String ko array mein convert karta hai.
// includes() -> true/false return karta hai.
// indexOf() -> Position ya -1 return karta hai.

// - slice() aur substring() dono string ka part nikaalte hain.
// - replace() aur replaceAll() original string ko modify nahi karte.
// - split(",") comma ke basis par string ko todta hai.
// - padStart() aur padEnd() target length achieve hone tak characters add karte hain.


// ===================== Practice Questions: Remaining Methods =====================

// Q1. concat()
let q1First = "Hello";
let q1Last = "World";
console.log(q1First.concat(" ", q1Last)); // Hello World

// Q2. substring()
let q2Text = "JavaScript";
console.log(q2Text.substring(4, 10)); // Script

// Q3. replaceAll()
let q3Text = "Apple Apple Apple";
console.log(q3Text.replaceAll("Apple", "Mango")); // Mango Mango Mango

// Q4. startsWith()
let q4Text = "JavaScript";
console.log(q4Text.startsWith("Java")); // true

// Q5. endsWith()
let q5Text = "Akshay Kumar";
console.log(q5Text.endsWith("Kumar")); // true

// Q6. split()
let q6Text = "Red,Green,Blue";
console.log(q6Text.split(",")); // ["Red", "Green", "Blue"]

// Q7. repeat()
let q7Text = "Hello ";
console.log(q7Text.repeat(4)); // Hello Hello Hello Hello

// Q8. padStart()
let q8Text = "25";
console.log(q8Text.padStart(5, "0")); // 00025

// Q9. padEnd()
let q9Text = "JS";
console.log(q9Text.padEnd(5, "*")); // JS***

// Q10. Mixed Practice
let nameToPractice = "Akshay Kumar";
console.log(nameToPractice.startsWith("Akshay")); // true
console.log(nameToPractice.endsWith("Kumar")); // true
console.log(nameToPractice.replace("Kumar", "Singh")); // Akshay Singh
console.log(nameToPractice.length); // 12


// ===================== Quick Revision =====================

// concat()     -> Strings join karta hai
// substring()  -> String ka hissa nikaalta hai
// replaceAll() -> Saare matching values replace karta hai
// startsWith() -> Starting text check karta hai
// endsWith()   -> Ending text check karta hai
// split()      -> String ko Array mein convert karta hai
// repeat()     -> String ko repeat karta hai
// padStart()   -> Start mein characters add karta hai
// padEnd()     -> End mein characters add karta hai
