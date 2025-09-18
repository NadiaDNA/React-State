import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
        //   setCount((prevCount) => prevCount + 1);
    };
    const decrement = () => {
        if (count === 0) return;
        setCount(count - 1);
        //   setCount((prevCount) => prevCount - 1);
    };

    return (
    <div className="text-2xl flex items-center gap-4 p-6">
      <button className="p-4 bg-slate-400 rounded" onClick={decrement}>-</button>
      <span className="m-4 font-bold">{count}</span>
      <button className="p-4 bg-slate-400 rounded" onClick={increment}>+</button>
    </div>
  )
}