console.log("work");
const myArr = ["apple", "banana", "cherry", "orange"];
let listItems = document.getElementById("list-items");
myArr.forEach((item) => {
  // console.log(item);
  let li = document.createElement("li");
  li.textContent = item;
  listItems.appendChild(li);
});

// for
for (let i = 0; i < myArr.length; i++) {
  console.log(myArr[i]);
}
// let a = parseInt(prompt("Nhap: "));
// console.log(a);
const drawTriangle = function (n) {
  let stars = "";
  for (let i = 0; i < n; i++) {
    stars += "*";
    console.log(stars);
  }
};
drawTriangle(5);

const userObj = {
  name: "Le Duc Minh",
  age: 11,
  class: "6H",
  school: "Trung Vuong",
};
for (let key in userObj) {
  console.log(`key: ${key} value: ${userObj[key]}`);
}

const arrNumbers = [1, 4, 44, 64, 55, 24, 32, 55, 19, 17, 74, 22, 23];
for (let number of arrNumbers) {
  console.log(number);
}
