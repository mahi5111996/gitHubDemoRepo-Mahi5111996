


// variable types in the javascript based on scope 

const console = require("node:console");

// local variable - declared inside the function / block 
// global variable - declared outside of the function 


// 1) Local variable 


/* public static void getArea(int len, int wid){

int area = len*wid;

System.out.print(area);

}

*/


// How to create the function in Javascript  

function getArea( length, width){


    let area = length * width; // local variable 

}

let perimeter = 100;  // global variable 


// How to declare variable?

// keyword variable_name = value;

// 1) using var keyword - older approach 

var firstName = "Nilesh"
console.log(firstName)

// 2) using let keyword - newer approach 

let lastName = "Bhoite"
console.log(lastName)


// 3) using const keyword  - constant variable 

const urlVar = "www.google.com";
console.log(urlVar)



