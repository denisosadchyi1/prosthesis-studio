import React, { useContext } from "react";
import { NavLink, useHistory } from "react-router-dom";

import { AuthContext } from "common/context/AuthContext";

export const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const history = useHistory();
  const logoutHandler = (event) => {
    event.preventDefault();
    logout();
    history.push("/");
  };
  return (
    <nav>
      <div className="nav-wrapper blue darken-1" style={{ padding: "0 20px" }}>
        <span className="brand-logo">Link Cut App</span>
        <ul id="nav-mobile" className="right hide-on-med-and-down">
          <li>
            <NavLink to="/create">Create</NavLink>
          </li>
          <li>
            <NavLink to="/links">Links</NavLink>
          </li>
          <li>
            <NavLink to="/login" onClick={logoutHandler}>
              Log Out
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};
