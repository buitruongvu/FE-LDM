import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ConditionalRendering from "./ConditionalRendering.jsx";
import Count from "./components/Count.jsx";
import TodoList from "./components/TodoList.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <ConditionalRendering /> */}
    {/* <App /> */}
    {/* <Count /> */}
    <TodoList />
  </StrictMode>,
);
