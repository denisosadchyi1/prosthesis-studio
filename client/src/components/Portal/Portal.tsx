import React, { useEffect, useMemo } from "react";
import ReactDOM from "react-dom";

const appRoot = document.getElementById("root");
const menuRoot = document.querySelector("#menu");

export const Portal = ({ children }) => {
  const element = useMemo(() => document.createElement("div"), []);
  useEffect(() => {
    menuRoot.appendChild(element);

    return () => {
      menuRoot.removeChild(element);
    }
  }, []);
  return ReactDOM.createPortal(children, element);
};
