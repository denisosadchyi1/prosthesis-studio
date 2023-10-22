import React from "react";
import { NavLink } from "react-router-dom";

type Props = {
  path: string;
  src: string;
  title: string;
};

export const GalleryCard = ({ src, title, path }: Props) => {
  return (
    <div className="overflow-hidden">
      <NavLink to={`prothesis/${path}`}>
        <div className="flex flex-col items-center aspect-h-1 aspect-w-1 rounded-lg bg-gray-700 group-hover:opacity-75">
          <img
            src={src}
            alt={title}
            className="h-full"
          />
          <span className="text-white">{title}</span>
        </div>
      </NavLink>
    </div>
  );
};
