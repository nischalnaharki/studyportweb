console.log("Hello, World!");

//data types
let name = "John";
let age = 30;
let isStudent = true;
console.log(name, age, isStudent);
console.log(typeof name, typeof age, typeof isStudent);

//synchronous code vs asynchronous code
// js is single-threaded, meaning it can only execute one task at a time.
// hence it is synchronous.

var x = 10;
console.log(x);

var x = 20;
console.log(x);

let y = 30;
console.log(y);

// difference between var and let
// var is function-scoped, while let is block-scoped.
// var can be redeclared and updated, while let can only be updated but not redeclared in the same scope.

//var can be used for same variable name in same scope,
// while let cannot be used for same variable name in same scope.
