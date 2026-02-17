import React from "react";
import "./Header.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <h1 className="app-name">My Dashboard</h1>
      <div className="user-icon">👤</div>
    </header>
  );
};

export default Header;
