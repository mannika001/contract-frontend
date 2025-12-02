import React from "react";
import "./Navbar.css";
import { NavbarProps } from "../type";


const Navbar: React.FC<NavbarProps> = ({ active, setActive }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Contract Generator</div>
      <ul className="navbar-menu">
        <li
          className={active === "form" ? "active" : ""}
          onClick={() => setActive("form")}
        >
          Form
        </li>
        <li
          className={active === "legalDoc" ? "active" : ""}
          onClick={() => setActive("legalDoc")}
        >
          Legal Doc
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
