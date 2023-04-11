import styled from "styled-components";
import colors from "static/colors";

export const AboutWrapper = styled.div`
  width: 1000px;
  margin: 200px auto;

  &:hover {
    transition: box-shadow 0.8s ease-in-out;
    box-shadow: 12px 43px 50px 2px rgba(254, 114, 76, 0.29);
  }
`;

export const AboutInfoWrapper = styled.div`
  font-size: 20px;
  line-height: 29px;
  font-weight: 700;
  color: ${colors.darkInputText};
  font-style: ital;
  font-family: "Gill Sans", sans-serif;
  a {
    color: ${colors.orange};
  }
`;

export const AboutLinkWrapper = styled.div``;

export const AboutLinkItem = styled.a`
  display: block;
  margin: 3px 0;
  text-decoration: underline;
`; 

export const AboutInfoItem = styled.div`
  font-family: Gill Sans Extrabold, sans-serif;
  margin: 10px 0;
  font-weight: 500;
  font-size: 28px;
  display: flex;
  a {
    font-size: 22px;
    margin-left: 20px;
  }
`;