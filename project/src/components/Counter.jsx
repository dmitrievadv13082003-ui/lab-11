import React, { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  return <div className="dark-demo">
    <h1 className="large-number" aria-live="polite">{count}</h1>
    <div className="counter-actions">
      <button aria-label="Уменьшить" onClick={() => setCount(previous => previous - 1)}>-</button>
      <button aria-label="Увеличить" onClick={() => setCount(previous => previous + 1)}>+</button>
    </div>
  </div>;
}
