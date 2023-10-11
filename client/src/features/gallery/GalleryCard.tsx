import React from "react";
import { NavLink } from "react-router-dom";

type Props = {
  path: string;
  src: string;
  title: string;
};

export const GalleryCard = ({ src, title, path }: Props) => {
  return (
    <div className="mb-3 pb-1.5 overflow-hidden bg-secondary-background">
      <NavLink to={`prothesis/${path}`}>
        <div className="flex flex-col items-center">
          <img src={src} alt={title} />
          <span className="text-white">{title}</span>
        </div>
      </NavLink>
    </div>
  );
};
