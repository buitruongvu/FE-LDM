// console.log("work!");
// Giá trị Truthy, falsy
// Một giá trị khi được chuyển sang boolean
// Trả về true thì được xem là truthy
// trả về false thì được xem là falsy
// 1, Falsy
console.log("false", Boolean(false));
console.log("0", Boolean(0));
console.log('""', Boolean(""));
console.log("null", Boolean(null));
console.log("undefined", Boolean(undefined));
console.log("NaN", Boolean(NaN));
// 2, Truthy

// Toán tử số học
// So sanh
console.log("5" * 5);
let a = 5;
let b = "5";
let c = a === b; //number(5) == number("5")
console.log(c);

// a += 1
// a++, ++a
let i = 1;
let i1 = 1;
let result = i++; //giá trị trước khi thay đổi
let result1 = ++i1; // giá trị sau khi thay đổi
console.log(result);
console.log(result1);

let j = 4;
let resultJ = j++ - ++j - j++;
console.log(resultJ);

let m = 1;
// let resultM = m--;
let resultM = --m;
console.log(resultM);

console.log("ab" - 5);

// const isLoading = false;
// const number = 2;
// console.log(typeof number);
// console.log("hi");

// console.log("6" - 6, typeof (6 - "6"), Boolean(NaN));
// console.log(Number("true"));
// const $a$bc = 5667;
// console.log($a$bc);

// Tên biến bao gồm: a -> z A -> Z 0 -> 9 _ $
// Tên biến chỉ được bắt đầu bằng: a -> z A -> Z  _ $

//  bitwise operator
console.log("aaa" && true && "hi");
isLoggedIn = true;
nameUser = "Le Duc Minh";
console.log(isLoggedIn && nameUser);
// AND (&&)
// 1. Trả về true nếu tất cả đều là true
console.log(4 > 3 && 4 % 2 == 0 && 2 == 2);
// 2. Trả về giá trị cuối cùng nếu tất
//  cả các giá trị trước đó là Truthy
console.log("aaa" && true && "bb");
// 3. Trả về giá trị falsy đầu tiên
console.log("aaa" && NaN && null);
// OR (||)
let day = new Date().getDay();

switch (day) {
  case 0:
    console.log("Chủ nhật");
    break;
  case 1:
    console.log("Thứ hai");
    break;
  case 2:
    console.log("Thứ ba");
    break;
  case 3:
    console.log("Thứ tư");
    break;
  case 4:
    console.log("Thứ năm");
    break;
  case 5:
    console.log("Thứ sáu");
    break;
  case 6:
    console.log("Thứ bảy");
    break;
  default:
    console.log("Không xác định");
}

// Toán tử ba ngôi: <điều kiện> ? < giá trị nếu điều kiện đúng> : <Giá trị nếu điều kiện sai>
let number1 = 12;
let number2 = 15;
let resultNum = number1 > number2 ? number1 : number2;
console.log(resultNum);

// Câu 10: Viết Chương trình phân loại học lực
// - từ 4 đến 5.5 => Loại D
// - từ 5.5 đến 7 => Loại C
// - từ 7 đến 8.5 => Loại B
// - từ 8.5 đến 10 => Loại A
// Sử dụng 2 kiến thức đã học if else if và Toán tử 3 ngôn
let score = 7.5;
let rank;
let rankGrade =
  score >= 8.5
    ? (rank = "Loại A")
    : score >= 7
      ? (rank = "Loại B")
      : score >= 5.5
        ? (rank = "Loại C")
        : (rank = "Loại D");
console.log(rank);
