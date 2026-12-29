// ===================== Comparison Operators =====================
// Comparison ka result hamesha true ya false hota hai.

console.log(2 > 1);  // true: 2, 1 se bada hai
console.log(2 >= 1); // true: 2, 1 se bada ya barabar hai
console.log(2 < 1);  // false: 2, 1 se chhota nahi hai
console.log(2 == 1); // false: dono values barabar nahi hain
console.log(2 != 1); // true: dono values barabar nahi hain


// ===================== String aur Number Comparison =====================
// Number ke saath numeric string compare ho to string number mein convert hoti hai.

console.log("2" > 1);  // true: "2" number 2 ban kar compare hota hai
console.log("02" > 1); // true: "02" bhi number 2 ban kar compare hota hai


// ===================== null ke saath Comparison =====================
// > aur >= jaise relational comparisons mein null number 0 ki tarah behave karta hai.

console.log(null > 0);  // false: 0 > 0 false hai
console.log(null == 0); // false: == ke is case mein null, 0 mein convert nahi hota
console.log(null >= 0); // true: 0 >= 0 true hai

// Dhyan do: null > 0 false hai, lekin null >= 0 true hai.
// Relational comparison aur == ke conversion rules ek jaise nahi hain.


// ===================== undefined ke saath Comparison =====================
// Number banane par undefined, NaN deta hai.
// NaN ke saath >, <, >=, <= comparisons ka result false hota hai.

console.log(undefined == 0); // false: undefined, 0 ke barabar nahi hai
console.log(undefined > 0);  // false: NaN > 0 false hota hai
console.log(undefined < 0);  // false: NaN < 0 bhi false hota hai


// ===================== == aur === ka farq =====================
// == kuch cases mein type conversion karke values compare karta hai.
console.log("2" == 2); // true: string "2" number 2 mein convert hoti hai

// === type aur value dono compare karta hai; type conversion nahi karta.
console.log("2" === 2); // false: "2" string hai, 2 number hai

// Aam taur par === use karna zyada clear aur predictable hota hai.
