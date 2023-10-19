import { paths } from "common/routes/routes";
import TestPage from "pages/TestPage/TestPage";
import React from "react";
import { NavLink } from "react-router-dom";

export const HomePage = () => {
  return (
    <TestPage />
    // <div className="relative max-w-5xl mx-auto pt-20 sm:pt-24 lg:pt-32">
    //   <h1 className="text-slate-50 font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-center dark:text-white">
    //     Welcome to our cutting-edge 3D Prosthetic Customizer.
    //   </h1>
    //   <p className="mt-6 text-lg text-sky-600 text-center max-w-3xl mx-auto dark:text-slate-400">
    //     With our innovative tool, you can rapidly design and personalize your
    //     own 3D prosthetic model, all without having to leave this page. Tailor
    //     the prosthetic to your exact specifications, making it not only
    //     functional but uniquely yours.
    //   </p>
    //   <div className="mt-6 flex flex-wrap gap-4 justify-center text-sm">
    //     <NavLink
    //       to={paths._3dModelsPath}
    //       className="bg-sky-700 hover:bg-sky-600 focus:outline-none focus:ring-2 highlight-white/20 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 text-white font-semibold h-12 px-10 rounded-lg flex items-center justify-center"
    //     >
    //       <p className="w-40 text-center">Create New Model</p>
    //     </NavLink>
    //     <NavLink
    //       to={paths.myModelsPath}
    //       className="bg-sky-700 hover:bg-sky-600 focus:outline-none focus:ring-2 highlight-white/20 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 text-white font-semibold h-12 px-10 rounded-lg flex items-center justify-center sm:w-auto"
    //     >
    //       <p className="w-40 text-center">My Model</p>
    //     </NavLink>
    //   </div>
    // </div>
  );
};
