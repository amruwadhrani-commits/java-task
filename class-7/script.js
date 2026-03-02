// Object--->>>> collection of data
// Datatypes.
//  1)promitive and 2) nonprimitive datatypes
// Two methos of initialization create an object
// 1) objects literal
// const person={
//     name:"amru",
//     age:17,
//     isStudent:true,
//     'or konsa data ha':"pata nhi ha yarr"
// }
// console.log(person.name);
// Accessing values from the object
// adding the data and object
// two method to access the values individual in an constructor object
// 1) Dot notation
// FOR SUPPOSE
// const thing={
//     name:"amru",
//     age:17,
//     isStudent:true,
//     'or konsa kedaa ha':"keda ye ha apko bar bar open kr rhe ho"
// }
// console.log(thing.name);
// 2) bracket notationn
// const thing={
//     name:"amru",
//     age:17,
//     isStudent:true,
//     'or konsa kedaa ha':"keda ye ha apko bar bar open kr rhe ho"
// }
// console.log(thing["or konsa kedaa ha"]);

// Adding data in object,
// const thing={
//     name:"amru",
//     age:17,
//     isStudent:true,
//     'or konsa kedaa ha':"keda ye ha apko bar bar open kr rhe ho"
// }
// console.log(thing.age);
// ------------------------
// 2) constructor object(constructor method)
// const person=new Object()
// person.name="amru"
// console.log(person);
// ----------------
// Objects Method
// const person={
//     name:"amruboss",
//     age:18,
//     life:"distruib",
//     'kya chata ha ya ':"me ik cheez ko pana chahta hu"
// }
// objects keys
// console.log(Object.keys(person));
// objects values
// console.log(Object.values(person));
// objects entries
// console.log(Object.entries(person));
// object.freeze--prevant from adding,updating or deleting
// Object.freeze(person)
// person.name="don";
// console.log(person);

// Seal - same as freeze but it allows to update 
// Object.seal(person)
// person.name="anisha";
// console.log(person);
// ---------------------------------------
// ASSIGN METHOD
// const person={
//     name:"amru"
// }
// const designation={
//     desig_name:"manager",
//     salary:90000
// }
// Object.assign(person,designation)
// console.log(person);




