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
        <NavLink id="home" className="menu-item" to="/teapot" exact>
          3D Teapot
        </NavLink>
        <NavLink id="home" className="menu-item" to="/sneakers" exact>
          3D Sneakers
        </NavLink>
        <NavLink id="home" className="menu-item" to="/prothesis" exact>
          3D Prothesis
        </NavLink>
        <NavLink id="home" className="menu-item" to="/profile" exact>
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
