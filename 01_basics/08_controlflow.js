"use strict";


// ===================== JavaScript Control Flow =====================


// ===================== What is Control Flow? =====================

// Control flow program mein execution ko conditions ke basis par control karta hai.


// ===================== if Statement =====================

// if block tab execute hota hai jab condition true ho.

let age = 20;

if (age >= 18) {
    console.log("You can vote"); // You can vote
}


// ===================== if-else Statement =====================

// if condition false ho to else block execute hota hai.

let studentAge = 16;

if (studentAge >= 18) {
    console.log("Adult");
} else {
    console.log("Minor"); // Minor
}


// ===================== else-if Statement =====================

// Multiple conditions ko check karne ke liye else-if use hota hai.

let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B"); // Grade B
} else {
    console.log("Grade C");
}


// ===================== Nested if Statement =====================

// Nested if ka matlab ek if ke andar doosra if.

let admissionAge = 20;
let admissionMarks = 75;

if (admissionAge >= 18) {
    if (admissionMarks >= 60) {
        console.log("Admission Allowed"); // Admission Allowed
    }
}


// ===================== Nested if-else Statement =====================

let nestedAge = 20;
let nestedMarks = 40;

if (nestedAge >= 18) {
    if (nestedMarks >= 60) {
        console.log("Admission Allowed");
    } else {
        console.log("Marks are Low"); // Marks are Low
    }
} else {
    console.log("Age is Below 18");
}


// ===================== Switch Statement =====================

// Switch expression ke possible values ko check karta hai.

let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday"); // Tuesday
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid Day");
}


// ===================== Multiple Cases in Switch =====================

// Multiple cases ek hi block ko execute kar sakte hain.

let weekendDay = 6;

switch (weekendDay) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("Weekday");
        break;

    case 6:
    case 7:
        console.log("Weekend"); // Weekend
        break;

    default:
        console.log("Invalid Day");
}


// ===================== Important Keywords =====================

// if       -> Condition check karta hai.
// else     -> Condition false hone par execute hota hai.
// else if  -> Doosri condition check karta hai.
// switch   -> Expression ke multiple values check karta hai.
// case     -> Switch ki ek possible value define karta hai.
// break    -> Switch execution ko rokta hai.
// default  -> Koi case match na hone par execute hota hai.


// ===================== Important Points =====================

// - Conditions true ya false evaluate hoti hain.
// - else ko condition nahi chahiye hoti.
// - Nested if ka matlab ek if ke andar doosra if hota hai.
// - Switch strict comparison (===) use karta hai.
// - break unwanted fall-through ko rokta hai.
// - default optional hota hai.
// - break ke bina execution agle case mein bhi ja sakta hai.


// ===================== Practice Questions - Answers =====================

// Q1. Check whether a number is even or odd.
let practiceNumber = 11;

if (practiceNumber % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd"); // Odd
}


// Q2. Check whether a person is eligible to vote.
let practiceVoterAge = 20;

if (practiceVoterAge >= 18) {
    console.log("Eligible to vote"); // Eligible to vote
} else {
    console.log("Not eligible to vote");
}


// Q3. Find the greatest among three numbers.
let practiceA = 25;
let practiceB = 40;
let practiceC = 35;

if (practiceA >= practiceB && practiceA >= practiceC) {
    console.log(practiceA);
} else if (practiceB >= practiceA && practiceB >= practiceC) {
    console.log(practiceB); // 40
} else {
    console.log(practiceC);
}


// Q4. Create a grading system using if-else.
let practiceGradeMarks = 75;

if (practiceGradeMarks >= 90) {
    console.log("Grade A");
} else if (practiceGradeMarks >= 60) {
    console.log("Grade B"); // Grade B
} else if (practiceGradeMarks >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


// Q5. Create a calculator using switch.
let calculatorNumber1 = 10;
let calculatorNumber2 = 5;
let calculatorOperator = "+";

switch (calculatorOperator) {
    case "+":
        console.log(calculatorNumber1 + calculatorNumber2); // 15
        break;

    case "-":
        console.log(calculatorNumber1 - calculatorNumber2);
        break;

    case "*":
        console.log(calculatorNumber1 * calculatorNumber2);
        break;

    case "/":
        console.log(calculatorNumber1 / calculatorNumber2);
        break;

    default:
        console.log("Invalid Operator");
}


// Q6. Check admission eligibility using Nested If.
let eligibilityAge = 20;
let eligibilityMarks = 75;

if (eligibilityAge >= 18) {
    if (eligibilityMarks >= 60) {
        console.log("Admission Allowed"); // Admission Allowed
    } else {
        console.log("Marks are Low");
    }
} else {
    console.log("Age is Below 18");
}