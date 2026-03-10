import React from "react";
import main_logo from "../assests/icons8-a-100.png";
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm sticky-top">
      <div className="navbar-brand mx-5">
        <img src={main_logo} alt="" width={30} height={30} />
      </div>

      <button
        className="navbar-toggler border-0 bg-light border-light"
        id="menu"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menu-bar"
        aria-expanded="true"
        aria-controls="menu-bar"
        aria-label="menu"
      >
        <span className="navbar-toggler-icon border-0"></span>
      </button>

      <div className="navbar-collapse collapse mx-5" id="menu-bar">
        <ul className="navbar-nav ">
          <li className="nav-item">
            <a href="#profile" className="nav-link">
              Profile
            </a>
          </li>

          <li className="nav-item">
            <a href="#skills" className="nav-link">
              Skills
            </a>
          </li>

          <li className="nav-item">
            <a href="#project" className="nav-link">
              Projects
            </a>
          </li>

          <li className="nav-item">
            <a href="#education" className="nav-link">
              Education
            </a>
          </li>

          <li className="nav-item">
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
