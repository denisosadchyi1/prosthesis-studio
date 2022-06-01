import React from "react";
import { useHistory } from "react-router-dom";
import {
  AboutWrapper,
  AboutInfoWrapper,
  AboutLinkWrapper,
  AboutLinkItem,
} from "./styled";

export const About = () => {
  return (
    <AboutWrapper>
      <AboutInfoWrapper>
        Hi, this application is a software product for the topic of my thesis.
        The main functions performed by my application are the configurator of
        the 3D model of sneakers or teapot, with the help of special tools you can choose
        your own design that you like. I can use any T-shirt, cap, other model
        of sneakers, teapot etc. as a 3D model. My application is based on React and
        Canvas rendering for my 3D model. The application is written in the
        JavaScript programming language, namely using the React framework, I
        also used the typescript programming language, to type my data. For the
        backend of my application, I chose the programming language NodeJs, I
        choose Mongo for my database. <br /> I have used many modern
        technologies and libraries that are now widely used in real projects and
        are quite popular, namely: React, node-sass, materialize-css,
        react-router-dom, react-hook-form, react-three-fiber, styled-components,
        three, typescript, yup. <br /> To implement the 3D model, I used a
        fairly common library for working with 3D graphics, namely three -{" "}
        <a href="https://threejs.org/">https://threejs.org/</a>, for the
        rendering of my model, I used react-three-fiber -
        <a href="https://github.com/pmndrs/react-three-fiber">
          https://github.com/pmndrs/react-three-fiber
        </a>
        . <br /> Below I will provide links that were useful in developing this
        software product:
        <AboutLinkItem href="https://threejs.org/">ThreeJs</AboutLinkItem>
        <AboutLinkItem href="https://www.npmjs.com/package/@react-three/fiber">
          react-three-fiber
        </AboutLinkItem>
        <AboutLinkItem href="https://uk.reactjs.org/">React</AboutLinkItem>
        <AboutLinkItem href="https://v5.reactrouter.com/web/guides/quick-start">
          React-Router-Dom
        </AboutLinkItem>
        <AboutLinkItem href="https://github.com/drcmda/floating-shoe">
          Interesting implementation of 3d model configurator
        </AboutLinkItem>
        <AboutLinkItem href="https://www.youtube.com/watch?v=xy_tbV4pC54&t=255s">
          3D model configurator with React Three Fiber and gltfjsx
        </AboutLinkItem>
      </AboutInfoWrapper>
    </AboutWrapper>
  );
};
