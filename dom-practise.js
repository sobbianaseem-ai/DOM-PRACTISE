// Select the first div
let div = document.querySelector("div");
console.log(div);

// Get attributes
let className = div.getAttribute("class");
console.log("Class:", className);

// Select the div with id="box"
let box = document.querySelector("#box");

// Get id attribute
let id = box.getAttribute("id");
console.log("ID:", id);

// Get name attribute
let name = box.getAttribute("name");
console.log("Name:", name);

// Change attribute
box.setAttribute("name", "newJSdiv");

// Check updated attribute
console.log("Updated Name:", box.getAttribute("name"));

// Change text
box.innerText = "This text is changed using JavaScript";

// Access paragraph
let para = document.querySelector(".para");
console.log(para.innerText);

// Change paragraph text
para.innerText = "This paragraph is changed.";

// Select all divs with class box
let boxes = document.querySelectorAll(".box");

boxes.forEach((box, index) => {
    box.innerText = `New Box ${index + 1}`;
});
para.style.backgroundColor = "green";
para.style.fontSize = ("40px");

// how we insert ne element let=document.createElement(div)
let newBtn = document.createElement("button");
newBtn.innerText="click me";
console.log(newBtn);
let p=document.querySelector("p");
p.after(newBtn);

// create new heading
let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i> hi i am new</i>";
document.querySelector("body").prepend(newHeading);
// read append child
//read new child
