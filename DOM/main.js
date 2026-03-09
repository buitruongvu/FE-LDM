//1. Truy cập phần tử
//Truy cập theo ID:ID
const title = document.getElementById("main-title");
// title.textContent = "Title is changed";
console.log(title);
//Truy cập theo class name:
const items = document.getElementsByClassName("item");
console.log(items);
for (let i = 0; i < items.length; i++) {
  console.log(items[i]);
}
//Truy cập theo tag name
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
for (let i = 0; i < paragraphs.length; i++) {
  console.log(paragraphs[i]);
}
//Truy cập qua CSS Selector
const item1 = document.querySelector(".item");
console.log(item1);
const allItems = document.querySelectorAll(".item");
console.log(allItems);
for (let i = 0; i < allItems.length; i++) {
  console.log(allItems[i]);
}
allItems.forEach((element) => {
  console.log(element);
});

//2. Thay đổi style của phần tử
title.style.color = "red";
title.style.backgroundColor = "blue";
//3. Thay đổi thuộc tính của phần tử
const link = document.querySelector("a");
link.href = "http://youtube.com";
link.target = "_self";
link.setAttribute("class", "social-link");
link.setAttribute("data-index", 1);
console.log(link);
//4. thay đổi text của phần tử
link.textContent = "Youtube";
//5. Thay đổi HTML
title.innerHTML = "<span>changed</span>";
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
element.textContent = "Đây là phần tử được tảo bởi JS";
// element.setAttribute("custom-attr", "new-element");
element.className = "new-element";
element.style.color = "violet";
console.log(element);
const parentElement = document.querySelector(".parent-element");
parentElement.appendChild(element);
// Tìm phần tử cha (.parentElement; .closest(selector))
//Tìm phần tử con (.children; .firstElementChild; .lastElementChild; .nextElementSibling;.previousElementSibling )

// Lắng nghe sự kiện  (event listener)
// (.onclick)
// {value} = event.target
