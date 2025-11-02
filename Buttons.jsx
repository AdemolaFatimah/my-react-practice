import { useState } from "react";

import React from "react";

const Buttons = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount((prev) => prev + 1);
    console.log(increment);
  };
  const decrement = () => {
    setCount((prev) => prev - 1);
    console.log(decrement);
  };

  const [user, setUser] = useState({
    name: "Aisha",
    age: 8,
    color: "Pink",
    phone: "Iphone",
  });

  const updateUser = () => {
    setUser((user) => ({
      ...user,
      color: "Blue",
    }));
  };
  const updatePhone = () => {
    setUser((user) => ({
      ...user,
      phone: "Samsung",
    }));
  };
  return (
    <div>
      <p>{count}</p>
      <p>{user.color}</p>
      <p>{user.phone}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={updateUser}>Color</button>
      <button onClick={updatePhone}>Phone</button>
    </div>
  );
};

export default Buttons;
