import styled from "styled-components";
import colors from "static/colors";

export const HeaderWrapper = styled.div`
  position: absolute;
  z-index: 1;
  width: 95%;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const LogoWrapper = styled.div`
  width: 300px;
  text-transform: uppercase;
  font-size: 25px;
  font-weight: 700;
  color: ${colors.darkInputText};
  font-style: ital;
  font-family: "Gill Sans", sans-serif;
  background-color: rgba(254, 114, 76, 0.37);
  box-shadow: 8px -12px 63px 30px rgba(254, 114, 76, 0.5);
`;

export const ProfileWrapper = styled.nav`
  width: 400px;
`;

export const ProfileMenuWrapper = styled.ul`
  width: 350px;
  display: flex;
  justify-content: space-between;
`;

export const ProfileMenuItem = styled.li`
  width: 100px;
  list-style: none;
  text-transform: uppercase;
  font-size: 16px;
  font-weight: 700;
  color: ${colors.darkInputText};
  font-style: ital;
  font-family: "Gill Sans", sans-serif;
  cursor: pointer;
  a {
    text-decoration: none;
    color: ${colors.darkInputText};
  }
  &:hover {
    box-shadow: 5px 17px 27px 4px rgba(254, 114, 76, 0.51);
  }
`;
