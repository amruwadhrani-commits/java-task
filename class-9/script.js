// Array
// copy
// const employee={
//     name:"amru",
//     age:17,
//     phone:123334,
//     designation:{
//         design_name:"ramesh kumar",
//         salary:1200000000,
//     }
// }
// refernce/refernce copy
// const copy=employee
// copy.age=60;
// console.log(copy);

// --------------------
// 1)shallow copy---> in this copy we can not change the value of actual value but change by shallow copy .
// it is one dimnsional means no change in actual value but change through shallowcopy.
// shallowcopy doesnot change the value of nested data --->> means data in data .


// const shallowcopy={...employee}
// shallowcopy.age=60
// shallowcopy.name="amruuu"
// shallowcopy.designation.design_name="boss"
// console.log("actual value", employee);
// console.log("shallow copy",shallowcopy);


// in nested condition some problems coming
// ------------------------------
// 2) deep copy-->> deepcopy doesnot change the value of actual value but it can change the value of nested data . 
// JSON--->. javascript object notation--->> it is format or function pre built
// const deepcopy=JSON.parse(JSON.stringify(employee))
// deepcopy.designation.salary=1300000000000;
// deepcopy.designation.design_name="don"
// console.log("actual value",employee);
// console.log("deep copy",deepcopy);
// ------------------==========--------------------===========------------------========-----------------



//                               ARRAY
// ARRAY (non-primitive)--->>(mutable)
// collection of data(array-ordered collection)
// element ,index
// index=0,1,2,3,4,5,6,...........

// two ways to create array
// 1) array literal
// length--indcies
// const arr=["apple","grapes","mango"]
// console.log(arr);
// -----

// update the value 
// arr[1]="new value"
// console.log(arr);
// -----------------

// create the element
// arr[5]="fifth value"
// console.log(arr);
// ------------------------

// array methods

// const arr=["apple","grapes","mango"]
// arr.push("cherry") // add element to the end of the array
// arr.unshift("new value") // add element to the first place of array
// arr.pop() // removes the last elements of array
// arr.shift() // removes the first elements of array
// console.log(arr);
// console.log(arr.indexOf("grapes")); return the value of index
// console.log(arr.includes("cherry"));// check the existence of the element (boolean) TRUE OR FALSE

// for(let i = 0;i < arr.length;i++){
//     console.log(arr[i]); 
// }

// for of
// for(const element of arr){
//     console.log(element);  
// }
// for each
// arr.forEach((element)=>console.log(element));



// 2) array constructor
// const arr=new Array(3,5,4,6,4,3,5,1,3,4,4)
// console.log(arr);




