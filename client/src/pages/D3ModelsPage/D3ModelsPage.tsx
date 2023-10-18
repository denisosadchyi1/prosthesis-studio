import { Outlet } from "react-router-dom";
import { Gallery } from "features/gallery/Gallery";
import React from "react";
import ProthesisArm from "features/prothesisArm/ProthesisArm";

export const D3ModelsPage = () => {
  return (
    <div className="relative flex w-full h-full overflow-hidden">
      <Gallery />
      {/* <ProthesisArm /> */}
      <Outlet />
    </div>
  );
  // return (
  //   <div>
  //     <Gallery />
  //     <div className="relative w-full h-full overflow-hidden">
  //       {/* <Outlet /> */}
  //       <ProthesisArm />
  //     </div>
  //   </div>
  // );
};
