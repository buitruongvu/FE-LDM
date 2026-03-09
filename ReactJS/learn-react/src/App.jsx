import "./App.css";
import ShowGreeting from "./components/ShowGreeting";
import UserCard from "./components/UserCard";
function App() {
  const users = [
    {
      name: "Bui Truong Vu1",
      age: "24",
    },
    {
      name: "Bui Truong Vu2",
      age: "24",
    },
    {
      name: "Bui Truong Vu3",
      age: "24",
    },
    {
      name: "Bui Truong Vu4",
      age: "24",
    },
  ];
  return (
    <>
      <ShowGreeting />
      <UserCard name="Le Duc Minh" age="12" />
      {users.map((user, index) => (
        <UserCard key={index} name={user.name} age={user.age} />
      ))}
    </>
  );
}

export default App;
