// Functions - brain - engine -
// We want to perform any specific task with different values
// Resuability--->> it means that  one thing use into again again and  changes the value

// Parameters--->>> Varaibles -- in form of function the name of varaibles is parameters
// Arguements--->>> in form of function called  value store

// -------------------------------

// 1) Function Declaration--->>> function we create OR initialize called Function declaration .
// 2) Function call--->>> Then function we use then called function call

// ------------------------------------------
// Types of functions
// 1) Named function---->>> it is not part of ES6+ OR ECMA javascript
// Nmaed function is hoisted 
// Syntex
// function functionName(parameters){
//     // block of code
// }
// functionName(Arguements)
// Execution
// function declaration
// function greet(name){
    //  console.log(`Hello ${name}`);    // In function we can not use the console because only print
    //  alert(`hello ${name}`)
    // return--->>> it means we give any value
    // return `done`
// }
// function call
// console.log(greet("Bob"));

// greet("Alice")
// greet("Bob")
// greet("amru")
// --------------------------------------------------------------------------------------------------------------------------------


// 2) Expression Function---->>>>
// expression function is not hoisted
//  const Amru = function(name){
//      return `hello ${name}`
//  }
//  console.log(Amru('Ali'));
// --------------
// Another example
// const subtract = function(a,b){
//     return a-b
// }
// console.log(subtract(6,9));
// -------------------------------------------
//  ES6+ function
// 3) Arrow function
// execuation
// const multiply = (a,b)=> a*b;
// console.log(multiply(6,3));

//  const greet = (name)=>{
//     console.log(`hello ${name}`)
//  }
//  greet('Boss Amru')



