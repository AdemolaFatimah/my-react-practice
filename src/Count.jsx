import { useState } from "react";

import React from "react";

const Count = () => {
  const [strawberryCount, setStrawberryCount] = useState(0);
  const addCount = () => {
    setStrawberryCount((prev) => prev + 1);
  };
  const subtractCount = () => {
    setStrawberryCount((prev) => prev - 1);
  };

  return (
    <div className="container">
      <h1>🍓 Count</h1>
      <p>There are {strawberryCount} strawberries</p>
      <div className="count-container">
        <button onClick={addCount} className="strawberry-btn">
          Increase Count
        </button>
        <button onClick={subtractCount} className="strawberry-btn1">
          Decrease Count
        </button>
      </div>
    </div>
  );
};

export default Count;
