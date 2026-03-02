//  1) object literal
//  const person={
//     name:"januu",
//     age:17,
//     isStudent:true,
// greet(){
// // console.log(`hello ${this.name} ! I am about ${this.age}`);
//  }
// }
// console.log(person);
// person.greet()
// ----------
// person.id=12;
// person.name="amru";
// delete person.isStudent;
// console.log(person);
// CRUD-create,read,update,delete
//--------------------------------
// 2) constructor method
// const employer=new Object()
// employer.name="amru";
// console.log(employer);
// -----------------------------------
// object method
// console.log(Object.keys());
// console.lo([objects.values());
// console.log(obbject.entries());
// -----------------------------------
// Freeze method
// Object.freeze(person)
// Object.seal(person)
// person.id=2
// console.log(person);
// --------------------------------
// Assign method
// const x={
//     name:"abc"
// }
// const y={
//     name:"def"
// }
// console.log(Object.assign(x,y));
// -------------------------------

// Nested object
// const employeee={
//     name:"amru",
//     age:30,
//     designation:{
//         design_name:'manager',
//         salary:80000,
//         confidentials:{
//             conf_line:"koi b ho",
//           password:" A "
//         }
//     }
// }
// // console.log(employeee.designation.salary);
// // console.log(employeee.designation.confidentials.password);

// // Destructuring---->>>> extracting the values
// const{name,designation:{confidentials:{password}}}=employeee
// console.log(name,password);


