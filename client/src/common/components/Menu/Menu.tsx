import React from "react";
import { NavLink } from "react-router-dom";
import { slide as Menu } from "react-burger-menu";

import "./burger.css";
import HamburgerIcon from "assets/icons/hamburgerIcon.png";

export const HamburgerMenu = () => {
  return (
    <div className="testMenu">
      <Menu
        width="300px"
        style={{ zIndex: "10", position: "absolute" }}
        left
        customBurgerIcon={<img src={HamburgerIcon} alt="Hamburger Menu" />}
      >
        <NavLink id="home" className="menu-item" to="/teapot">
          3D Teapot
        </NavLink>
        <NavLink id="home" className="menu-item" to="/sneakers">
          3D Sneakers
        </NavLink>
        <NavLink id="home" className="menu-item" to="/prothesis">
          3D Prothesis
        </NavLink>
        <NavLink id="home" className="menu-item" to="/profile">
          Profile
        </NavLink>
        <NavLink id="about" className="menu-item" to="/about">
          About
        </NavLink>
        <NavLink id="contact" className="menu-item" to="/contacts">
          Contact
        </NavLink>
      </Menu>
    </div>
  );
};
