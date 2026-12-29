let score = 33

// console.log(typeof score );
// console.log(typeof (score));

let valueInNumber = Number(score)
// console.log(typeof valueInNumber);
// console.log(valueInNumber);


// "33" => 33
// "33abc" => NaN
// true => 1; false => 0

let isLoggedIn = "Akshay"

let booleanIsLoogedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoogedIn);

// 1 => true; 0 => false
// "" => false
// "Akshay" => true

let someNumber = 33

let stringNumber = String(someNumber)
// console.log(stringNumber);
// console.log(typeof stringNumber);


// ********************** Operations *********************

let value = 3
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**2);
// console.log(2/2);
// console.log(2%2);

let str1 = "hello"
let str2 = "Akshay"

let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log((3 + 4) * 4 % 2);

// console.log(true);

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
gameCounter++;
console.log(gameCounter);




// ===================== Type Conversion =====================

// Type Conversion: Programmer manually type change karta hai.
// 1. String to Number
// let age = "24";
// let convertedAge = Number(age);
// console.log(convertedAge);      // 24
// console.log(typeof convertedAge); // "number"

// 2. Number to String
// let num = 100;
// let convertedNum = String(num);
// console.log(convertedNum);      // "100"
// console.log(typeof convertedNum); // "string"

// 3. Conversion to Boolean
// console.log(Boolean(1));     // true
// console.log(Boolean(0));     // false
// console.log(Boolean(""));    // false
// console.log(Boolean("Hi"));  // true


// ===================== Type Coercion =====================

// Type Coercion: JavaScript automatically type change karta hai.
// + operator string ko prefer karta hai.
// "10" + 5 => "105"

// - operator string ko number me convert karta hai.
// "10" - 5 => 5


// ===================== Common Methods =====================

// Number()     -> Number me convert karta hai
// String()     -> String me convert karta hai
// Boolean()    -> Boolean me convert karta hai
// parseInt()   -> Integer part return karta hai
// parseFloat() -> Decimal value return karta hai

// console.log(parseInt("25.89"));   // 25
// console.log(parseFloat("25.89")); // 25.89
// console.log(Number("Hello"));      // NaN


// ===================== Short Comparison =====================

// Conversion  -> Manual  -> Number("10")
// Coercion    -> Automatic -> "10" - 5


// ===================== Practice =====================

// 1. console.log("20" + 10);       // "2010"
// 2. console.log("20" - 10);       // 10
// 3. console.log(Number("Hello")); // NaN
// 4. console.log(Boolean(""));     // false
// 5. let x = "100";
//    let y = Number(x);
//    console.log(typeof y);        // "number"