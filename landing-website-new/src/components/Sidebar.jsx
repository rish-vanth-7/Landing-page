import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; // We will create this CSS file next

const Sidebar = () => {
  return (
    <nav className="sidebar">
      <ul>
        <li>
          <NavLink to="/">
            🏠<span>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/about">
            🌍<span>About</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact">
            ✉️<span>Contact</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Sidebar;