// Two methodologies of runtime execution 
// 1) console runtime
// 2) node enivonment
// console shows print any thing;
// console log is pre built function;
// console.log("Hello world")
// Ecmascript / Es6+ Now ES16
// types of programming 
// 1) Procedural programming=one by one run in systamic way
// 2) Functional programming
// 3) Object Oriented Programming
// -------------------------------
// concepts of procedural
//  variables(unique identifier)
// container-to store data - memory allocation

// rules of variable(value)(identifiers)
// variables are identifier
// Names can contain letters digit and underscore and dollor signs
// Names must begin with a letter
// Names can also begin with$ and -(but we will not use it in this tutorial)
// Names are case sensitive (y and Y are different variables)
// we can not use varaibles with reserved words means which are already made
// let val2$%
// reserved words (like javascript keywords ) are not used
// --------------------------------------
//  Keywords means reversed words-pre built
// declaraing keyword
// var , let , const
// let name=4;

// var-functional/global scope/redecalarted/reassigned
// let-block scope/can't redecalarationn/but reassigned
// const-block scope
{
    // block of code
}
// var a=0
// var a=3;// redeclaration
//  a=4; //reassigned

// let a = 5; (it can not redecalarated but it can reassigned)
// let a = 4;
// a = 4;


// const a = 5;
// const a = 6; can't reduclare
// a=10; cannot reasign
// ----------------------------
// Hoisted  with undefined 
// console.log(a);
// var a=0;




// let: NOT HOISTED
// console.log(a);
// let a=3;


// const:NOT Hoisted
// console.log(a);
// const a = 0;



// ------------------------------------------
// Datatypes
// 1) primitive datatype - pre-built/built in it means those  datatypes which made in javascript means already built
// 2) non-primitive datatype OR refernce datatype - built over primitive those datatypes which are derived from primitive data tyoes as non primitive datatyes oit is also known  as derived data types,
// number datatype ;;like 123334
// string datatype
// undefined datatype
// null datatype
// boolean datatype
// symbol datatype
// biglnt datatype


// let a = 34;
// console.log(type of a)


// ------------------------------
// Mutable and immutable datatypes
// mutable - able to change value in realtime(non - primitive (object,array))
// immutable-can't change value in realtime (primitive)
//  let a = 3;
a = 5;
console.log(a)






