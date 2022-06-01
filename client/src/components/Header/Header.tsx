import React, { useContext } from "react";
import { NavLink, useHistory } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "context/AuthContext";

import {
  HeaderWrapper,
  LogoWrapper,
  ProfileWrapper,
  ProfileMenuWrapper,
  ProfileMenuItem,
} from "./styled";

export const Header = () => {
  const { logout } = useContext(AuthContext);
  const history = useHistory();
  console.log(history.location.pathname, "history");
  const logoutHandler = (event) => {
    event.preventDefault();
    logout();
    history.push("/");
  };

  const isHomePage = history.location.pathname === "/" ? true : false;
  console.log(isHomePage, "history.location.pathname");
  return (
    <HeaderWrapper $isHomePage={history.location.pathname === "/" ? true : false}>
      <LogoWrapper>3d constructor</LogoWrapper>
      <ProfileWrapper>
        <ProfileMenuWrapper>
          <ProfileMenuItem $isHomePage={isHomePage}>
            <NavLink to="/profile">Profile</NavLink>
          </ProfileMenuItem>
          <ProfileMenuItem $isHomePage={isHomePage}>
            <NavLink to="/sneakers">Create</NavLink>
          </ProfileMenuItem>
          <ProfileMenuItem onClick={logoutHandler}>Log Out</ProfileMenuItem>
        </ProfileMenuWrapper>
      </ProfileWrapper>
    </HeaderWrapper>
  );
};
