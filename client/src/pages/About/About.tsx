import React from "react";
import { AboutWrapper, AboutInfoWrapper, AboutLinkItem } from "./styled";

export const About = () => {
  return (
    <AboutWrapper>
      <div className="text-white text-lg font-sans">
        This web application, designed for my thesis project, is an innovative
        software product aimed at creating and customizing three-dimensional
        models of prosthetics, specifically to adapt to the individual needs of
        each user. Implemented using modern technologies and popular libraries,
        the application is built on the React framework and utilizes Canvas for
        rendering three-dimensional models. Key functionalities include a
        configurator allowing users to choose their preferred prosthetic design
        through specialized tools. Additionally, the selection of a 3D model for
        the prosthesis can be made from a diverse range of available models.
        TypeScript is employed for data typing, while the backend is developed
        using the Node.js programming language, and the database is structured
        with MongoDB and AWS S3. For three-dimensional modeling, the widely-used
        Three.js library is employed, and the rendering of models is facilitated
        by react-three-fiber. Furthermore, the project incorporates popular
        technologies and libraries such as React, node-sass, materialize-css,
        react-router-dom, react-hook-form, styled-components, and yup. Below are
        links that were valuable during the development of this software
        product: <br />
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
      </div>
      <div className="text-white font-mono mt-60">
        Contact Me: osadchydenis@gmail.com
      </div>
    </AboutWrapper>
  );
};
