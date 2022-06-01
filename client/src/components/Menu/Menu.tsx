import React from "react";
import { NavLink, useHistory } from "react-router-dom";
import { slide as Menu } from "react-burger-menu";

import "./burger.css";
import HamburgerIcon from "assets/icons/hamburgerIcon.png";

export const HamburgerMenu = () => {
  const history = useHistory();
  const showSettings = (event) => {
    event.preventDefault();
  };

  return (
    <div className="testMenu">
      <Menu
        width="300px"
        style={{ zIndex: "10", position: "absolute" }}
        left
        customBurgerIcon={<img src={HamburgerIcon} />}
      >
        <NavLink id="home" className="menu-item" to="/teapot" exact>
          3D Teapot
        </NavLink>
        <NavLink id="home" className="menu-item" to="/sneakers" exact>
          3D Sneakers
        </NavLink>
        <NavLink id="home" className="menu-item" to="/profile" exact>
          Profile
        </NavLink>
        <NavLink id="about" className="menu-item" to="/about">
          About
        </NavLink>
        <NavLink id="contact" className="menu-item" to="/contact">
          Contact
        </NavLink>
      </Menu>
    </div>
  );
};
