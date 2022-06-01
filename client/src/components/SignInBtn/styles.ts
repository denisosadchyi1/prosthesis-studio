import styled from "styled-components";
import colors from "static/colors";

interface SignInBtnContainerProps {
  $disabled?: boolean;
  minWidth?: string;
  $bgColor?: string;
  $color?: string;
  $isLogin?: boolean;
}

export const SignInBtnWrapper = styled.button<SignInBtnContainerProps>`
	min-width: ${({ minWidth }) => minWidth};
  min-height: 56px;
  margin: 0 auto;
  ${({ $isLogin }) => $isLogin && { margin: `0 auto` }}
  background: ${({ $bgColor }) => $bgColor};
  color: ${({ $color }) => $color};
  box-shadow: -10px -10px 30px #ffffff, 10px 10px 30px rgba(174, 174, 192, 0.45);
  border-radius: 98px;
  border: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`;

export const SignInBtnContainer = styled.div<SignInBtnContainerProps>`
  background: ${({ $bgColor }) => $bgColor};
  color: ${({ $color }) => $color};
	min-width: ${({ $minWidth }) => $minWidth};
  height: 83%;
  border-radius: 98px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Roboto;
  font-style: normal;
  font-weight: bold;
  letter-spacing: -0.408px;
  font-size: 17px;
  line-height: 22px;
`;
