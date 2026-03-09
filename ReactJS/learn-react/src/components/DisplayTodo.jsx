import React from "react";

export default function DisplayTodo({ todos }) {
  return (
    <div>
      <ul>
        {todos.map((todo) => (
          <li key={todo}>
            <input type="checkbox" />
            {todo}
          </li>
        ))}
      </ul>
    </div>
  );
}
