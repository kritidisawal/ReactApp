import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar: React.FC = () => {
  return (
    <nav className="sidebar bg-light">
    <h4 className="mt-4 mb-4">My Dashboard</h4>
      <ul className="nav flex-column">
        <li className="nav-item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "nav-link d-flex align-items-center active fw-bold"
                : "nav-link d-flex align-items-center"
            }
          >
            🏠 Dashboard
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive
                ? "nav-link d-flex align-items-center active fw-bold"
                : "nav-link d-flex align-items-center"
            }
          >
            👥 Users
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive
                ? "nav-link d-flex align-items-center active fw-bold"
                : "nav-link d-flex align-items-center"
            }
          >
            ⚙️ Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Sidebar;
