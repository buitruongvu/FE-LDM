// numbers = [2, 3, 1, 4];
// numbers.forEach((number) => {
//   console.log(number * 2);
// });
// const newNumbers = numbers.map((number) => number ** 2);
// console.log(newNumbers);
//1. Truy cập phần tử
// Truy cập theo ID
const title = document.getElementById("main-title");
// title.textContent = "Title is changed"; // Thay đổi nội dung của 1 thẻ nào đó
console.log(title);
// Truy cập theo class name
const items = document.getElementsByClassName("item");
console.log(items);
for (i = 0; i < items.length; i++) {
  console.log(items[i]);
}
//Truy cập theo tag name
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
for (i = 0; i < paragraphs.length; i++) {
  console.log(paragraphs[i]);
}
// Truy cập qua CSS Selector
const item1 = document.querySelector(".item");
console.log(item1);
const allItems = document.querySelectorAll(".item");
console.log(allItems);
allItems.forEach((item) => {
  console.log(item);
});
for (i = 0; i < allItems.length; i++) {
  console.log(allItems[i]);
}
// 2. Thay đổi style của phần tử
title.style.color = "red";
title.style.backgroundColor = "blue";

//3. Thay đổi thuộc tính của phần tử
const link = document.querySelector("a");
link.href = "http://youtube.com";
link.target = "_self";
link.setAttribute("class", "social-link");
link.setAttribute("data-index", 1);
console.log(link);
//4. Thay đổi text của phần tử
link.textContent = "Youtube";
//5. Thay đổi HTML
title.innerHTML = `<span>Changed 1</span>
<span>Changed 2</span>
`;
//6. Thêm/xoá/chuyển đổi class
item1.classList.add("is-completed", "hello");
item1.classList.remove("hello");
item1.classList.toggle("is-completed");
//Kiểm tra class
if (item1.classList.contains("item-1")) {
  console.log("has item-1");
}
item1.remove();
//7. Tạo ra phần tử mới
const element = document.createElement("p");
element.textContent = "This element is created";
element.setAttribute("class", "new-element");
element.style.color = "violet";
console.log(element);
const parentElement = document.querySelector(".parent-element");
// console.log(parentElement);
parentElement.appendChild(element);

//final: Lắng nghe sự kiện (event listener)
// (.onclick)
// {value} = event.target
const clickTag = document.querySelector("button");
console.log(clickTag);
clickTag.onclick = () => {
  console.log("hi");
};
const formSubmit = document.getElementById("form-submit");
console.log(formSubmit);

formSubmit.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputValue = document.getElementById("input").value;
  console.log(inputValue);
});
