// functions
// two types of function
// 1) pre-built functions--->already defined by javascriipt)
// 2) user function
// 
// 4) Anonymous Function(call itself after selected time it has no any name but we called after specfic time)-callback---->it mean that function ke andr function
// execution
// setTimeout(function(){
// console.log("this runs after 3 second....");
// },4000)
// -----------------------------------
// 5) IIFE - (Immedtiately Invoked function expression)
// (function(){
//    alert("this runs without time and calling")
// })();
// ------------------------------------------
// recursion/recursive function ----->>(looping ki batt ayegi aisa  function banana charhe h jo loopme ho)
// 1) Base case:it terminates or stops the loop/condition
// 2) recursive case: condition to iterate (means chalana kisi cheez ko)
// function factorial(n){
//     // base case 
//     if(n===0){
//         return 1 // base case
//     }
//     // recursive case
//     return n*factorial(n-1)
// }
// console.log(factorial(10));
// ---------------------
// function factorial(n){
//     if(n===0)
//         return 1
//     return n*factorial(n-1)
// }
// console.log(factorial(3));
// ------------------------------------------------
// ADVANCE CONCEPT OF FUNCTION
// 1) closures
// closure itself a function that member the variable from outer scope/parent scope
// even after the parent scope has exited

// function outerFunction(outerVar){
//     return function innerFunction(innerVar){
//         return`Outer:${outerVar},Inner${innerVar}`
//     };
// }
// const closure = outerFunction("hello");
// console.log(closure("world"));
