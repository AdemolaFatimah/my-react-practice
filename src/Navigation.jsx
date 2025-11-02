import React from "react";

const Navigation = () => {
  return (
    <div className="nav-container">
      <h1 className="logo">
        <span>F</span>atimah
      </h1>
      <nav className="nav-bar">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact Us</li>
        </ul>
      </nav>
      <button className="nav-button">Sign in</button>
    </div>
  );
};

export default Navigation;
