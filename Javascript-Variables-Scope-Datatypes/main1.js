// console.log("Hello world!!");
// const h1 = document.getElementById("title");
// h1.style.color = "red";
// h1.innerHTML = "Learn React";
// console.log(h1);

// Declare (khai báo)
// Từ khoá var, let, const

// Hoisting
myFunction(10, 12);

function myFunction(number1, number2) {
  console.log(number1 + number2);
}

//  var (ES5)
var a;
console.log(a);

var b = 30;
var b = 20;
b = 10;
console.log(b);

// ES6 let and const
// let
let c;
console.log(c);

let d = 12;
d = 22;
console.log(d);

let isLogin = false;
isLogin = true;
if (isLogin) {
  console.log("Login sucessful!");
}

// const
const number1 = 10;
// number1 = 12;
console.log(number1);

// Scope
// Global scope
{
  var i = 101;
}
console.log(i);
// Block Scope

if (5 > 4) {
  var blockVar = 12;
}
console.log(blockVar);

// Function Scope
function myFunction1() {
  if (4 > 5) {
    var functionVar = 122;
  }
  console.log(functionVar);
}
console.log(myFunction1());
// console.log(functionVar);

// Data Types
// 1. Number
// 2. String
// 3. Boolean
// 4. underfine
// 5. null
// 6. Symbol
// 7. BigInt
// Non-Primitive Type
// 8. Object

const abc = null;
console.log(typeof abc);

const myOject = {
  age: 13,
  id: 1,
  certificate: {
    cerName: "Javascript",
  },
};
console.log(myOject["certificate"]["cerName"]);
