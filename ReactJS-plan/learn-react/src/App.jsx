import "./App.css";
import ShowGreeting from "./components/ShowGreeting";
import UserCard from "./components/UserCard";

function App() {
  const users = [
    {
      name: "Bui Truong Vu",
      age: 24,
    },
    {
      name: "Le Duc Minh",
      age: 12,
    },
    {
      name: "Nguyen Thi Yen Nhi",
      age: 17,
    },
    {
      name: "Bui Truong Vu",
      age: 24,
    },
  ];
  return (
    <>
      <UserCard name="Bui Truong Vu" age={24} />
      <UserCard name="Le Duc Minh" age={12} />
      <UserCard name="Bui Truong Vu" age={25} />
      {users.map((user, index) => (
        <UserCard key={index} name={user.name} age={user.age} />
      ))}
    </>
  );
}

export default App;
