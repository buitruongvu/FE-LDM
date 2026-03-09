// console.log("Hello world!!!!");
// const h1 = document.getElementById("title");
// h1.style.color = "red";
// h1.innerText = "learn React JS";
// console.log("title::", h1);

// Variables (Biến)
// var, let, const
// declare

//code đồng bộ (chạy tuần tự từng dòng từ trên xuống dưới)
var a;
console.log("name::", a); //undefined

//ES5
// Khi khai báo biến bằng từ khoá var thì có thể được phép khai báo lại
var b = 10;
b = 20; // gán lại giá trị cho b
var b = 30; // Khai báo lại
console.log("name::", b);

// ES6
// let
let color = "RED";
// let color;
// không khai báo lại được
// có thể gán lại giá trị
color = "BLUE";
console.log("color::", color);

// const
const PI = 3.14;
console.log(PI);

// Truy cập biến
const cf = 20;
const cs = 30;
const sum = cf + cs;
console.log(sum);
// Scope(Phạm vi truy cập)

// Global Scope (Toàn cục)
// Biến được khai báo ở bên ngoài hàm hoặc khối code thì có thể truy cập bất kỳ đâu trong code

let globalVar = "bien toan cuc";

{
  console.log(globalVar);
}

function myFunction() {
  console.log(globalVar);
  if (1 === 1) {
    console.log(globalVar);
  }
}
myFunction();

// Function Scope
// var tuân thủ theo function scope
// Block Scope
// let and const tuân thủ theo block scope

// Hoisting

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
