import styled, { keyframes } from "styled-components";
import { ReactComponent as LoaderSvg } from "assets/icons/loader.svg";

const rotate360 = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

interface TitleProps {
  isHeader?: boolean;
  isQuestionnarie?: boolean;
  isCreateEvent?: boolean;
  isIndent?: boolean;
  isScroll?: boolean;
  isQuestionnaire?: boolean;
}

export interface InputProps {
  error?: boolean;
  width?: string;
}

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  margin: 10px auto;
  display: flex;
  justify-content: center;
`;


export const Loader = styled(LoaderSvg)<{ heightloader?: number; widthloader?: number }>`
  height: 3rem;
  width: 5rem;
  background: transparent;
`;


export const Layout = styled.div`
  max-width: 100 vw;
  height: 100 vh;
  padding: 0 px;
  overflow: hidden;
  font-family: Inter, Arial, sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 160%;
  background: rgb(247, 247, 247);
  position: absolute;
  z-index: 0;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0; 
`;

export const SpinnerLoader = styled.div`
  /* animation: ${rotate360} 1.2s linear infinite;
  transform: translateZ(0); */
  
  /* border-top: 2px solid grey;
  border-right: 2px solid grey;
  border-bottom: 2px solid grey;
  border-left: 4px solid black;
  background: transparent;
  width: 24px;
  height: 24px;
  border-radius: 50%; */
  display: inline-block;
  width: 80px;
  height: 80px;
  &:after {
    content: " ";
    display: block;
    width: 64px;
    height: 64px;
    margin: 8px;
    border-radius: 50%;
    border: 6px solid orange;
    border-color: orange transparent orange transparent;
    animation: ${rotate360} 1.2s linear infinite;
    transform: translateZ(0);
  }
`;
