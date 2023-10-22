import { Outlet, useParams } from "react-router-dom";
import { Gallery } from "features/gallery/Gallery";
import React from "react";
import ProthesisArm from "features/prothesisArm/ProthesisArm";
import { useGetModelsQuery } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";

export const D3ModelsPage = () => {
  const { userId } = useAuth();
  const { data, isLoading, isError, isFetching } = useGetModelsQuery({
    userId,
  });

  const params = useParams();

  console.log(params, "params");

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
