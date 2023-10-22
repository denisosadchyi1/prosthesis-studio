import { Outlet, useParams } from "react-router-dom";
import { Gallery } from "features/gallery/Gallery";
import React from "react";
import ProthesisArm from "features/prothesisArm/ProthesisArm";
import { useGetModelsQuery } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";

export const MyModelsPage = () => {
  const { userId } = useAuth();
  const { data = [], isLoading, isError, isFetching } = useGetModelsQuery({
    userId,
  });

  console.log(data, "data");

  const dataPath = data.map((item) => ({
    icon: item.icon,
    name: item.name,
    path: `prothesis/${userId}/${item.modelId}/${item._id.toString()}`,
  }));

  console.log(dataPath, "dataPath");

  return (
    <div className="relative flex w-full h-full overflow-hidden">
      <Gallery modelsIcon={dataPath} />
      {/* <ProthesisArm /> */}
      <Outlet />
    </div>
  );
};
