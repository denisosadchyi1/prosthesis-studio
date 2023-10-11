import { Outlet } from "react-router-dom";
import { Gallery } from "features/gallery/Gallery";
import React from "react";

export const D3ModelsPage = () => {
  return (
    <div className="flex w-full justify-between">
      <Gallery />
      <div>
        <Outlet />
      </div>
    </div>
  );
};
