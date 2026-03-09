// let a = 1;
// let b = 2;
// let result = a + b;

// let a1 = 1;
// let b1 = 2;
// let result1 = a + b;

// let a2 = 1;
// let b2 = 2;
// let result2 = a + b;

// let a3 = 1;
// let b3 = 2;
// let result3 = a + b;
// 3 cách khai báo hàm phổ biến
// Cách 1. Function Declaration
function myFunction() {
  console.log("Hello");
}
let result = myFunction();
console.log(result);

let numTotal = 22;
function numFunction() {
  numTotal = 56;
  console.log(numTotal);
}
numFunction();
console.log(numTotal);
// Cách 2: Function Expression

const calNumbers = function (number1, number2) {
  return number1 + number2;
};
console.log(calNumbers(12, 18));

// Viết hàm kiểm tra số có chia hết cho 2 hay không..
const isDevidedByTwo = function (num) {
  return num % 2 === 0;
};
console.log(isDevidedByTwo(14));
// Cách 3: Arrow Function

const checkEvenNumber = (n) => {
  return n % 2 === 0;
};
console.log(checkEvenNumber(12));

const calculateNumbers = function (a, b, cb) {
  return cb(a, b);
};

const sumNumbers = function (a, b) {
  return a + b;
};
const subtractNumbers = function (a, b) {
  return a - b;
};
const mutipleNumbers = function (a, b) {
  return a * b;
};
const dividedNumbers = function (a, b) {
  return a / b;
};

console.log(calculateNumbers(12, 3, dividedNumbers));
let a = 12;
let b = 32;
console.log(a > b ? `${a} lon hon ${b}` : `${a} be hon ${b}`);
