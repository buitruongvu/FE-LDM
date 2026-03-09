export default function ConditionalRendering() {
  const name = "Le Duc Minh";
  const isLogin = true;
  const isStudent = true;
  const age = 24;
  const fruits = ["Melon", "Cherry", "Apple", "Banana"];
  const role = "user";
  let message;
  if (isLogin) {
    message = <p>Xin chao User A</p>;
  } else {
    message = <p>vui long dang nhap</p>;
  }
  return (
    <>
      <h1>Learn react</h1>
      <p>Hello {name}</p>
      {isLogin ? <p>Da dang nhap</p> : <p>Ban chua dang nhap</p>}
      <h2>{isStudent ? "La hoc sinh" : "Khong la hoc sinh"}</h2>
      <p>Tuoi x 2: {age * 2}</p>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
      {role === "admin" && (
        <button style={{ backgroundColor: "red" }}>Xoa nguoi dung</button>
      )}
      {role === "admin" || <p style={{ color: "green" }}>Bạn không có quyền</p>}
      {message}
      <h2 style={{ color: isLogin ? "green" : "red" }}>Learn react</h2>
    </>
  );
}
