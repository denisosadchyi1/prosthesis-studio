import React from "react";
import {
  AboutWrapper,
  AboutInfoWrapper,
  AboutLinkItem,
  AboutInfoItem,
} from "./styled";

export const Contacts = () => {
  return (
    <AboutWrapper>
      <AboutInfoWrapper>
        <AboutInfoItem>
          LinkedIn:
          <AboutLinkItem href="https://www.linkedin.com/in/denis-osadchyi-9bb00a1aaƒ">
            https://www.linkedin.com/in/denis-osadchyi-9bb00a1aa
          </AboutLinkItem>
        </AboutInfoItem>
        <AboutInfoItem>
          GitHub:
          <AboutLinkItem href="https://github.com/denisosadchyi1">
            https://github.com/denisosadchyi1
          </AboutLinkItem>
        </AboutInfoItem>
        <AboutInfoItem>
          Gmail:
          <AboutLinkItem href="mailto:osadchydenis@gmail.com">
            osadchydenis@gmail.com
          </AboutLinkItem>
        </AboutInfoItem>
      </AboutInfoWrapper>
    </AboutWrapper>
  );
};
