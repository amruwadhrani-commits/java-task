// DOM 

// searching the DOM 
const element=document.getElementById("head1");
// console.log(element);
// -------------------------------------

// changing the html content
// element.innerText="changed text"
// element.textContent="don"
element.innerHTML="<p>New word</p>"


// --------------------------------
// Changing the style/css
element.style.backgroundColor='red'

// ------------------------------------
// create/changing and getting the attributes
// getattribute
// setattribute
element.setAttribute("class","new-class")
// console.log(element.getAttribute("class"));



// -----------------------------------
// CREATE NEW ELEMENTS
const newElem=document.createElement("h2")
newElem.innerText="heading 2"
// THEN HOW WE SHOW THIS 
// OpenChild
document.body.appendChild(newElem)



// ----------------------------------------
// REMOVING ELEMENTS
const parent=document.getElementById("parent")
const child=document.getElementById("child")
// HOW WE REMOVE ANY CHILD OR ANY PARENT
// parent.removechild(child)---->>>>> this will tell you exact path
//child.remove()---->> this will nit tell you exact path and it will remove all related class and id



// -----------------------------
// Event Handling--->>it is process we click and reaction
const button=document.getElementById("btn")
// function and behaviour
button.addEventListener("click",()=>{
    // alert("clicked!")
    const body=document.body
    body.style.backgroundColor="black"
})




