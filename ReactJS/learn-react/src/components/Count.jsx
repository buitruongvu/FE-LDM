import { useState } from "react";

export default function Count() {
  //hooks
  const [count, setCount] = useState(10);
  const handleIncreate = () => {
    setCount(count + 1);
    // setCount((prev) => prev + 1);
    // setCount((prev) => prev + 1);
    // setCount((prev) => prev + 1);
  };
  const handleDencreate = () => {
    setCount(count - 1);
  };
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncreate}>Increate</button>
      <button onClick={handleDencreate}>Decreate</button>
    </div>
  );
}
