'use client'

import { useState } from "react";
import Counter from "./counter";
import Login from "./login";
import LoginV2 from "./login2";
import TodoList from "./todolist";

export default function Home() {
  const [name, setName] = useState("Nadia");

  const ubahNama = () => {
    setName("Nadine");
  };

  return (
    <div>
      <h1 className="text-6xl cursor-pointer font-bold text-blue-600" onClick={ubahNama}>Haloooo {name}</h1>
      <Counter />
      <Login />
      <TodoList />
    </div>

  );

}
