const accountId = 144553
let accountEmail = "ankit.gmail.com"
var accountPassword = "22102025"
accountCity = "Jaipur"
// accountId = 2 // Not allowed
console.log(accountId);
accountEmail = "rushi.gmail.com"
accountPassword = "22112121"
accountCity = "Bangalore"
let accountState;
/*
Prefer not to use var
Because of issue in block-scope and functional scope.
Const cannot be declared without initializing while let and var can be. eg. const a; will throw an error
*/
console.table([accountId, accountPassword , accountEmail, accountCity, accountState]);

/* Q: Why avoid var: 
-var is function scoped-> Ignores boundaries like if statements or for loops.
eg. If you declare variable var i inside a for loop for most laguages it is only,
accessible in the loop. Whereas in JS i can be accesses outside of the loop as well
which throws errors.
-You can "Re-declare" same var variable multipe times in same scope-> Js does not throw
an error which can cause you to overrite data accidentally
*/


/* Hoisting in JS (Imp interview question):
Hoisting is JavaScript's default behavior of allocating memory for variable and function declarations during the compilation(Creation) phase—before the code executes—making it appear as though declarations are moved to the top of their current scope 
Only declarations are hoisted, while initializations (assignments) stay on their original line.
*/
/* 

1. Function Hoisting

• Function Declarations. The entire function body is hoisted, allowing you to call the function before it appears in the code.javascript
greet(); // "Hello!"

function greet() {
  console.log("Hello!");
}

• Function Expressions & Arrow Functions. Only the variable declaration is hoisted, not the function assignment. Calling it early fails.javascript
sayHi(); // TypeError: sayHi is not a function

var sayHi = function() {
  console.log("Hi!");
};


2. Variable Hoisting

• var Declarations. Hoisted to the top of their function or global scope and initialized with undefined.javascript
console.log(score); // undefined
var score = 100;
console.log(score); // 100

• let and const Declarations. Hoisted to the top of their block scope, but remain uninitialized in the 'Temporal Dead Zone (TDZ)' until the execution reaches the declaration line. Accessing them early throws a ReferenceError.javascript
console.log(age); // ReferenceError: Cannot access 'age' before initialization
let age = 25; */

// Temporal Dead Zone (TDZ)
/* The Temporal Dead Zone (TDZ) is the exact time window between when a let or const variable enters its block scope (at the start of the scope) and when the code execution actually reaches its declaration line. */
/* Which means, let/const variables are in the scope but they are not yet declared, i.e execution has not reached its declaration line yet.
{ 
  // <--- TDZ for `user` starts here (entering the block)
  console.log("Block started"); 
  
  console.log(user); // ReferenceError: Cannot access 'user' before initialization
  
  let user = "Alex"; // <--- TDZ for `user` ends here
  console.log(user); // "Alex"
}
*/