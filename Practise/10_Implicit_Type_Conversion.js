


// type conversion 
// 1) Implicit 
// 2) Explicit 


// 1) Implicit type conversion => automatically 


let stringVar = "123";
console.log(typeof(stringVar));

let numberVar = 20;
console.log(typeof(numberVar));

let result;

 result = stringVar + numberVar; 

 console.log(typeof(result)); // string data type
  console.log(result); 

 result = stringVar + true; 
  console.log( result );
 console.log(typeof(result)); // string data type