import { sum, mutiple } from "./calculator.js";
/*
1: let, const
2: Template String
3: Arrow Function
4:Object, Array destructuring assignment
5: Spread, Rest syntax
6: Promise & async await
*/
// 1: let, const
// let a = 12;
// console.log(a);
//2: Template String
const firstName = "Minh";
const lastName = "";
console.log(firstName + " " + lastName);
console.log(`${lastName ? lastName : "Nguyen Van"} ${firstName}`);
// 3: Arrow Function
const logText = (() => {
  console.log("hi Le Duc Minh");
})();
const calculateSum = (a, b) => {
  return a + b;
};

const calculateSum2 = (a, b) => a + b;
// console.log(calculateSum(12, 13));
// console.log(calculateSum2(1, 12));

const numbersArray = [12, 11, 15, 16];
const newNumbersArray = numbersArray.map((number) => {
  return number * 2;
});
console.log(newNumbersArray);

const double = (x) => x * 2;
console.log(double(12));
// 4:Object, Array destructuring assignment
//array
const numbers = [1, 12, 16, 15];
// console.log(numbers[0]);
// console.log(numbers[1]);
// console.log(numbers[2]);
// console.log(numbers[3]);
const [, , num3] = numbers;
console.log(num3);
const nums = [15, 22];
// [nums[0], nums[1]] = [nums[1], nums[0]];
console.log(nums);
//Object
// const user = {
//   userName: "Le Duc Minh",
//   age: 11,
//   cccd: 123456789,
//   address: {
//     city: "HN",
//     country: "VN",
//   },
// };
// const { age: myAge, userName: myName, cccdd = "123" } = user;
// const {
//   address: { city, country },
// } = user;
// console.log(myName, cccdd, myAge);
// console.log(city, country);
// Array Object
const users = [
  { id: 1, name: "Minh" },
  { id: 2, name: "Vu" },
];
const [{ name }, { id }] = users;
console.log(name, id);

const myFirstName = undefined;
const [] = myFirstName || [];
// 5: Spread, Rest syntax
//Spread operator
// shadow copy// deep copy
const numbers1 = [12, 13];
const numbers2 = [1, 3, 2, 4, 9];
const numbers3 = numbers1.concat(numbers2);
console.log(numbers3);

// const newNumbers1 = numbers1;
// newNumbers1.push(55);
// console.log(numbers1);
// shadow copy/
// deep copy
const newNumbers1 = [...numbers1];
newNumbers1.push(55);
console.log(numbers1);

// const numbers4 = [...numbers1, ...numbers2];
const numbers4 = [...numbers1, 15];
console.log(numbers4);

const numbers5 = [1, 3, 2, 4, 9];
const [, , , ...newArr] = numbers5;
console.log(newArr);

// Object
const user = {
  userName: "Le Duc Minh",
  age: 11,
  cccd: 123456789,
  address: {
    city: "HN",
    country: "VN",
  },
};
const student = {
  studentNumber: 112221,
};
const cloneUser = { ...user };
console.log(cloneUser);

const { cccd, ...rest } = user;
console.log(rest);
console.log(sum(12, 3));
console.log(mutiple(12, 3));
