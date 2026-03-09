import { useState } from "react";
import InputTodo from "./InputTodo";
import DisplayTodo from "./DisplayTodo";

export default function TodoList() {
  const [todos, setTodo] = useState(["learn HTML", "lear React"]);
  const [title, setTitle] = useState("");
  const addTodo = () => setTodo([...todos, title]);
  return (
    <div>
      <DisplayTodo todos={todos} />
      <InputTodo title={title} setTitle={setTitle} />

      <button onClick={addTodo}>Add todo</button>
    </div>
  );
}
