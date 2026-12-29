const accountId = 12323;
let accountEmail = "akshay@google.com";
var accountPassword = 12345;
accountCity = "vadodra";
let acoountState;

// accountId = 2 //not allowed

accountEmail = "ak@ak.com"
accountPassword = "12323"
accountCity = "delhi"

console.log(accountId);

// prefer not to use var
// beacause of issue in block scope aand funcional scope

console.table([accountId, accountEmail, accountPassword, accountCity, acoountState])


// Variable Naming Rules
// Valid names:
// let studentName = "Akshay";
// let age = 24;
// let firstNumber = 10;
// let _value = 100;


// Invalid names:
// let 1name = "Akshay";  // Invalid
// let my name = "Akshay"; // Invalid
// let let = 10;           // Invalid


// Rules:
// 1. Number se variable name start nahi kar sakta.
// 2. Spaces allowed nahi hain.
// 3. Reserved keywords use nahi kar sakte.
// 4. $ aur _ use kar sakte ho.
// 5. JavaScript is case-sensitive.
// Example:
// let age = 24;
// let Age = 30;


// Dono alag variables hain.

// Memory Trick 🧠
// - let = Value badal sakti hai.
// - const = Dobara assign nahi kar sakte.
// - var = Old style, generally avoid.